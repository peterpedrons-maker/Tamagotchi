"""A lean loop for Qwen3-TTS on the processor: own key/value store, no framework around each step, finished lines leave the batch."""
import torch, types, time
def rope(pos, dim=128, theta=1e6):
    f = pos[..., None].float() * (1 / theta ** (torch.arange(0, dim, 2).float() / dim)); f = torch.cat([f, f], -1); return f.cos(), f.sin()
def rot(x, c, s): a, b = x.chunk(2, -1); return x * c + torch.cat((-b, a), -1) * s
class Stack:
    def __init__(s, layers, norm): s.L = list(layers); s.norm = norm
    def start(s, B, n, dt): s.K = [torch.zeros(B, 8, n, 128, dtype=dt) for _ in s.L]; s.V = [torch.zeros(B, 8, 128 if 0 else n, 128, dtype=dt) for _ in s.L]; s.n = 0
    def keep(s, idx): s.K = [k[idx] for k in s.K]; s.V = [v[idx] for v in s.V]
    def step(s, x, c, sn, mask):  # x B,t,H ; mask B,1,t,n (added to the scores) or None
        B, t, _ = x.shape; a, b = s.n, s.n + t; c = c[:, None].to(x.dtype); sn = sn[:, None].to(x.dtype)
        for i, l in enumerate(s.L):
            A = l.self_attn; h = l.input_layernorm(x); q = A.q_norm(A.q_proj(h).view(B, t, 16, 128)).transpose(1, 2); k = A.k_norm(A.k_proj(h).view(B, t, 8, 128)).transpose(1, 2); v = A.v_proj(h).view(B, t, 8, 128).transpose(1, 2)
            q = rot(q, c, sn); s.K[i][:, :, a:b] = rot(k, c, sn); s.V[i][:, :, a:b] = v; q = q.reshape(B, 8, 2 * t, 128); w = torch.matmul(q, s.K[i][:, :, :b].transpose(-1, -2)).float() * 128 ** -.5
            if mask is not None: w = (w.view(B, 8, 2, t, b) + mask[:, :, None]).view(B, 8, 2 * t, b)
            o = torch.matmul(w.softmax(-1).to(x.dtype), s.V[i][:, :, :b]).view(B, 16, t, 128).transpose(1, 2).reshape(B, t, -1); x = x + A.o_proj(o); h = l.post_attention_layernorm(x); M = l.mlp; x = x + M.down_proj(torch.nn.functional.silu(M.gate_proj(h)) * M.up_proj(h))
        s.n = b; return s.norm(x)
def pick(lg, temp, k): v, i = lg.float().topk(k, -1); return i.gather(-1, torch.multinomial((v / temp).softmax(-1), 1)) if temp > 0 else i[:, :1]
def install(model, log=None):
    T = model.talker; P = T.code_predictor; big = Stack(T.model.layers, T.model.norm); sub = Stack(P.model.layers, P.model.norm); SC = rope(torch.arange(18)[None])
    def subcodes(hid, first, temp, k):
        B = hid.shape[0]; sub.start(B, 17, hid.dtype); x = P.small_to_mtp_projection(torch.cat([hid, T.get_input_embeddings()(first)], 1)); E = P.model.get_input_embeddings(); out = []; m = torch.full((1, 1, 2, 2), 0.); m[0, 0, 0, 1] = -1e9
        for j in range(15):
            n = sub.n; h = sub.step(x, SC[0][:, n:n + x.shape[1]], SC[1][:, n:n + x.shape[1]], m if j == 0 else None); tok = pick(P.lm_head[j](h[:, -1]), temp, k); out.append(tok)
            if j < 14: x = P.small_to_mtp_projection(E[j](tok))
        return torch.cat(out, 1)
    @torch.inference_mode()
    def generate(self, inputs_embeds, attention_mask, trailing_text_hidden, tts_pad_embed, max_new_tokens=1000, temperature=.9, top_k=50, subtalker_temperature=.9, subtalker_top_k=50, eos_token_id=2150, repetition_penalty=1.05, do_sample=True, **kw):
        if not do_sample: temperature = subtalker_temperature = 0
        B, n, _ = inputs_embeds.shape; dt = inputs_embeds.dtype; big.start(B, n + max_new_tokens + 1, dt); pos = (attention_mask.cumsum(-1) - 1).clamp(min=0); c, s = rope(pos); pad = torch.where(attention_mask.bool(), 0., -1e9)[:, None, None]; m = pad + torch.triu(torch.full((n, n), -1e9), 1)[None, None]; m[:, :, torch.arange(n), torch.arange(n)] = 0
        h = big.step(inputs_embeds, c, s, m)[:, -1:]; act = torch.arange(B); cnt = attention_mask.sum(-1); limit = kw.get('limits'); seen = torch.zeros(B, 3072, dtype=torch.bool); CODES = [[] for _ in range(B)]; gone = torch.zeros(B, dtype=torch.bool); lens = [0] * B; tt = trailing_text_hidden
        for g in range(max_new_tokens):
            lg = T.codec_head(h[:, 0]).float(); lg = torch.where(seen, torch.where(lg > 0, lg / repetition_penalty, lg * repetition_penalty), lg); lg[:, 2048:2150] = -1e9; lg[:, 2151:] = -1e9
            if g < 2: lg[:, 2150] = -1e9
            f = pick(lg, temperature, top_k); seen.scatter_(1, f, True); done = f[:, 0] == eos_token_id
            if done.any():
                k = (~done).nonzero()[:, 0]
                if not len(k): break
                act, h, f, seen, pad, cnt, tt = act[k], h[k], f[k], seen[k], pad[k], cnt[k], tt[k]; big.keep(k)
            sc = subcodes(h, f, subtalker_temperature, subtalker_top_k); cd = torch.cat([f, sc], 1); [CODES[r].append(cd[q]) for q, r in enumerate(act.tolist())]
            E = P.model.get_input_embeddings(); x = T.get_input_embeddings()(f); x = x + sum(E[i](sc[:, i:i + 1]) for i in range(15)); x = x + (tt[:, g:g + 1] if g < tt.shape[1] else tts_pad_embed)
            pad = torch.cat([pad, torch.zeros(len(act), 1, 1, 1)], -1); c, s = rope((cnt + g)[:, None]); h = big.step(x, c, s, pad)
        N = max(map(len, CODES)) + 1; stop = torch.full((16,), 2150); full = torch.stack([torch.stack(C + [stop] * (N - len(C))) for C in CODES]); z = torch.zeros(B, 1, 8)
        return types.SimpleNamespace(hidden_states=[((z,), None)] + [((z,), full[:, i]) for i in range(N)])
    T.generate = types.MethodType(generate, T); return model
