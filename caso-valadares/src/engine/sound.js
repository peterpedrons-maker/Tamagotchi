// The sound of the house: recorded effects and loops (public/som), a played score that follows the scene, and one instrument for each voice.
import { FX } from '../gen/fx.js';
const URL_ = n => `${import.meta.env.BASE_URL}som/${n}.mp3`, RATE = 32000;
// seconds of music before a track may start over; the rest of the file is its last echo
const TRACK = { titulo: 128 * 60 / 82, casa: 192 * 60 / 112, misterio: 128 * 60 / 74, jardim: 144 * 60 / 96, conversa: 128 * 60 / 92, casaco: 96 * 60 / 100, acusacao: 64 * 60 / 84, final: 128 * 60 / 84 };
const LOOP = { chuva: 14, fogo: 12, fonte: 7.2, ronrom: 4.4 };
// each place: its music, how loud and how open the rain is, and what else can be heard
const PLACE = {
  fachada: { tune: 'titulo', rain: .62, open: 9000, floor: 'pedra' }, hall: { tune: 'casa', rain: .16, open: 900 }, salao: { tune: 'casa', rain: .13, open: 800 }, cozinha: { tune: 'casa', rain: .17, open: 1100, floor: 'pedra', fogo: .35 },
  biblioteca: { tune: 'misterio', rain: .24, open: 1500, fogo: .60 }, quarto: { tune: 'misterio', rain: .25, open: 1400 }, jardim: { tune: 'jardim', rain: .40, open: 4200, floor: 'pedra', fonte: .55 },
};
// what a thing sounds like when it is picked up
const TOUCH = { xicara: 'louca', bandeja: 'louca', brinco: 'perola', vaso: 'perola', joias: 'caixa', sonifero: 'lata', luvas: 'pano', relogio: 'vidro', quadro: 'papel' };

export function createSound() {
  let ac = null, out, song, soft, verb, sheet = null, lead = 0, on = true, vol = [.7, .8], place = null, amb = {}, rainF, tune = null, want = null, decks = [], last = {}, lastWho = '', talkAt = 0, inside = false; const bufs = new Map(), wait = new Map();
  // decoded at 32 kHz: plenty for this music, and half the memory
  const load = n => bufs.has(n) ? Promise.resolve(bufs.get(n)) : wait.get(n) || (wait.set(n, fetch(URL_(n)).then(r => { if (!r.ok) throw new Error(n); return r.arrayBuffer(); }).then(b => { const O = window.OfflineAudioContext || window.webkitOfflineAudioContext, c = new O(1, 1, RATE); return new Promise((ok, no) => { const p = c.decodeAudioData(b, ok, no); p?.then?.(ok, no); }); }).then(b => { bufs.set(n, b); wait.delete(n); return b; }).catch(e => { wait.delete(n); throw e; })), wait.get(n));
  const ramp = (p, v, t) => { const n = ac.currentTime; p.cancelScheduledValues(n); p.setValueAtTime(p.value, n); p.linearRampToValueAtTime(v, n + t); };

  function start() {
    if (ac) { if (ac.state !== 'running') ac.resume?.(); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return; try { ac = new A(); } catch { ac = null; return; }
    const lim = ac.createDynamicsCompressor(); lim.threshold.value = -9; lim.ratio.value = 6; lim.attack.value = .004; lim.release.value = .2; lim.connect(ac.destination);
    out = ac.createGain(); out.gain.value = on ? vol[1] : 0; out.connect(lim); song = ac.createGain(); song.gain.value = on ? vol[0] : 0; soft = ac.createBiquadFilter(); soft.type = 'lowpass'; soft.frequency.value = 15000; soft.Q.value = .4; soft.connect(song); song.connect(lim);
    // a little of the room around every effect
    verb = ac.createConvolver(); const n = Math.floor(ac.sampleRate * .9), ir = ac.createBuffer(2, n, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let l = 0; for (let i = 0; i < n; i++) { const k = i / n; l += ((Math.random() * 2 - 1) - l) * (.55 - .4 * k); d[i] = i < 300 ? 0 : l * Math.exp(-k * 6.5); } } verb.buffer = ir; const vg = ac.createGain(); vg.gain.value = .5; verb.connect(vg).connect(out);
    load('efeitos').then(b => { const d = b.getChannelData(0); let i = 0; while (i < RATE && Math.abs(d[i]) < .4) i++; lead = i < RATE ? i / RATE : .05; sheet = b; }).catch(() => 0);
    rainF = ac.createBiquadFilter(); rainF.type = 'lowpass'; rainF.frequency.value = 900; rainF.connect(out); if (place) room(place, true);
  }
  /** One recorded effect. v = loudness, rate = pitch, pan -1..1, air = how much of the room. */
  function fx(name, { v = 1, rate = 1, pan = 0, air = .16, late = 0, jitter = .05 } = {}) {
    const L = FX[name]; if (!ac || !sheet || !L || ac.state !== 'running') return null; let i = Math.floor(Math.random() * L.length); if (L.length > 1 && i === last[name]) i = (i + 1) % L.length; last[name] = i; const [a, d] = L[i], s = ac.createBufferSource(), g = ac.createGain(); s.buffer = sheet; s.playbackRate.value = rate * (1 + (Math.random() * 2 - 1) * jitter); g.gain.value = v * (1 - jitter * Math.random()); let e = s.connect(g); if (pan && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan)); e = e.connect(p); } e.connect(out); if (air) { const w = ac.createGain(); w.gain.value = air; e.connect(w).connect(verb); } s.start(ac.currentTime + late, lead + a, d); return { s, g };
  }
  const duck = (k, t) => { if (!ac) return; const n = ac.currentTime, p = song.gain, v = on ? vol[0] : 0; p.cancelScheduledValues(n); p.setValueAtTime(p.value, n); p.linearRampToValueAtTime(v * k, n + .08); p.setValueAtTime(v * k, n + t); p.linearRampToValueAtTime(v, n + t + 1.2); };

  // ---------- loops ----------
  function loop(name, v, t = 1.5) {
    if (!ac) return; const A = amb[name] ||= {}; A.v = v; if (A.g) return ramp(A.g.gain, v, t); if (!v) return;
    load(name).then(b => { if (A.g) return; const s = ac.createBufferSource(), g = A.g = ac.createGain(), at = Math.max(.01, (b.duration - LOOP[name]) / 2); s.buffer = b; s.loop = true; s.loopStart = at; s.loopEnd = at + LOOP[name]; g.gain.value = 0; s.connect(g).connect(name === 'chuva' ? rainF : out); s.start(0, at + Math.random() * 3); ramp(g.gain, A.v, t); }).catch(() => 0);
  }

  // ---------- music ----------
  const memory = {}; // where each track was left, so a conversation does not send the house back to bar one
  function music(name, t = 1.8) { want = name; if (!ac || name === tune) return; const was = tune; tune = name; for (const d of decks) fadeOut(d, t); decks = decks.filter(d => d.live); if (was && !['titulo', 'acusacao', 'final'].includes(was)) memory[was] = true; if (name) load(name).then(() => { if (want === name && tune === name && !decks.some(d => d.live && d.name === name)) deck(name, memory[name]?.at || 0, t * .8); }).catch(() => { tune = null; }); for (const k of [...bufs.keys()]) if (TRACK[k] && k !== name && k !== was) bufs.delete(k); }
  function deck(name, from, t) { const b = bufs.get(name); if (!b) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; g.gain.value = 0; s.connect(g).connect(soft); s.start(0, from); g.gain.setValueAtTime(0, ac.currentTime); g.gain.linearRampToValueAtTime(1, ac.currentTime + Math.max(.03, t)); const d = { name, s, g, t0: ac.currentTime - from, live: true }; s.onended = () => { d.live = false; }; decks.push(d); }
  function fadeOut(d, t) { if (!d.live) return; d.live = false; memory[d.name] = { at: (ac.currentTime - d.t0) % TRACK[d.name] }; ramp(d.g.gain, 0, t); try { d.s.stop(ac.currentTime + t + .1); } catch { /* already over */ } }
  function tick() { if (!ac || ac.state !== 'running') return; decks = decks.filter(d => d.live); const d = decks.at(-1); if (d && !d.next && ac.currentTime - d.t0 >= TRACK[d.name] - .04) { d.next = true; deck(d.name, 0, .02); } }

  function room(name, now) { place = name; const P = PLACE[name] || PLACE.hall; if (!ac) return; const t = now ? .8 : 1.6; music(P.tune, t); loop('chuva', P.rain * 1.5, t); ramp(rainF.frequency, P.open, t); for (const k of ['fogo', 'fonte']) loop(k, P[k] || 0, t); loop('ronrom', 0, .4); }
  const S = {
    start, fx, music, tick, loop, duck, get on() { return on; }, set on(v) { on = v; if (ac) { ramp(out.gain, v ? vol[1] : 0, .1); ramp(song.gain, v ? vol[0] : 0, .1); } }, volume(m, f) { vol = [m, f]; if (ac) { ramp(out.gain, on ? f : 0, .08); ramp(song.gain, on ? m : 0, .08); } },
    room, home: () => music((PLACE[place] || PLACE.hall).tune, 1.4), get place() { return PLACE[place]; },
    /** Under the coat everything is heard through cloth. */
    inside(v) { if (!ac || v === inside) return; inside = v; if (amb.chuva?.g) ramp(rainF.frequency, v ? 420 : PLACE[place]?.open || 900, .35); },
    step(hard) { const f = PLACE[place]?.floor || 'passo'; fx(f, { v: f === 'pedra' ? .30 : .42, rate: hard ? 1.04 : .98, jitter: .09, air: .12 }); },
    click() { fx('botao', { v: .55, air: .05 }); }, tap() { fx('toque', { v: .6, air: .05 }); }, page() { fx('vira', { v: .7 }); }, paper() { fx('papel', { v: .8 }); },
    /** The sound of taking a given piece of evidence. */
    grab(id) { fx(TOUCH[id] || 'papel', { v: .8 }); }, pocket() { fx('bolso', { v: .9 }); },
    prize() { duck(.5, 1.4); fx('achado', { v: .7, rate: 1.18, jitter: 0, air: .12 }); },
    found(big) { duck(.45, big ? 1.6 : 1); fx(big ? 'achado' : 'anotado', { v: .8, jitter: 0, air: .1 }); }, detail() { duck(.55, 1); fx('detalhe', { v: .8, jitter: 0, air: .1 }); }, wrong() { duck(.4, 1.2); fx('errado', { v: .8, jitter: 0 }); }, solved() { duck(.2, 3.6); fx('conclusao', { v: 1, jitter: 0, air: .1 }); },
    /** Everyone has an instrument. It answers when they start talking or when their mood turns. */
    voice(who, mood) { const k = `${who}_${mood === 'sleep' ? 'neutral' : mood}`, n = ac ? ac.currentTime : 0; if (k === lastWho && n - talkAt < 9) return; lastWho = k; talkAt = n; fx(k, { v: .62, jitter: .01, air: .22, late: .12 }); },
    thunder(near = Math.random()) { fx('trovao', { v: (place === 'fachada' ? .9 : .5) * (.6 + .4 * near), rate: .85 + near * .2, air: 0, late: .25 + (1 - near) * 1.1 }); },
    get debug() { return { ac, bufs, decks, tune, sheet, lead, amb, song, out }; },
  };
  document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend?.() : ac.resume?.(); });
  return S;
}
