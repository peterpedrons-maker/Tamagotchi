import { CASE as C } from './data/case1.js';
import * as THREE from 'three';
import { createWorld } from './engine/world.js';
import { createSound } from './engine/sound.js';

const $ = id => document.getElementById(id), V3 = THREE.Vector3, params = new URLSearchParams(location.search), calm = matchMedia('(prefers-reduced-motion: reduce)').matches, still = params.has('still');
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
const btn = (text, fn, cls = '') => { const b = el('button', 'btn px ' + cls, text); b.type = 'button'; b.addEventListener('click', () => { S.click(); fn(b); }); return b; };
const S = createSound(); let W;

// ---------- progress ----------
const KEY = 'valadares-cap1', blank = () => ({ room: C.start, clues: [], done: {}, notes: [], ded: [], asked: {}, met: [], looked: [], miss: 0, solved: 0, began: false }); let G = blank();
const store = { get() { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } }, set() { try { localStorage.setItem(KEY, JSON.stringify(G)); } catch { /* private window: play on without saving */ } }, snd(v) { try { if (v === undefined) return localStorage.getItem('valadares-som') !== '0'; localStorage.setItem('valadares-som', v ? '1' : '0'); } catch { return true; } } };
const has = id => G.clues.includes(id) || G.notes.includes(id), entry = id => C.clues[id] || C.notes[id], ready = id => !C.clues[id]?.act || G.done[id], where = id => C.clues[id] ? C.rooms[C.clues[id].room] : C.people[C.notes[id].who].name;
const openDeds = () => Object.entries(C.deductions).filter(([k, d]) => !G.ded.includes(k) && d.pairs.some(p => p.every(has)));
let toastT; function toast(t) { $('toast').textContent = t; $('toast').hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { $('toast').hidden = true; }, 3200); }
function gain(kind, id, quiet) { if (!id || G[kind].includes(id)) return false; G[kind].push(id); store.set(); $('badge').hidden = false; if (!quiet) { toast((kind === 'clues' ? 'Nova pista: ' : 'Anotado: ') + entry(id).title); S.chime(true); } return true; }

// ---------- fade ----------
let fade = 0, fadeTo = 0; const wait = ms => new Promise(r => setTimeout(r, still ? 0 : ms)); async function dark(on) { fadeTo = on ? 1 : 0; if (still) fade = fadeTo; await wait(on ? 420 : 200); }

// ---------- dialogue panel ----------
let typing = null;
function say(p, text, onDone) {
  clearInterval(typing?.t); const a = el('span', '', ''), b = el('span', '', text); b.style.opacity = 0; p.replaceChildren(a, b); let n = 0; const end = () => { clearInterval(typing?.t); typing = null; p.textContent = text; onDone?.(); };
  if (calm || still) return end(); typing = { end, t: setInterval(() => { n += 2; if (n >= text.length) return end(); a.textContent = text.slice(0, n); b.textContent = text.slice(n); }, 34) };
}
function panel(title, sub, text, buttons, after) {
  const P = $('panel'); P.hidden = false; P.scrollTop = 0; const h = el('h2', '', title || ''); if (sub) h.append(el('small', '', sub)); const p = el('p'), o = el('div', 'opts'); o.append(...buttons); P.replaceChildren(...(title ? [h] : []), p, o); P.onclick = e => { if (typing && !e.target.closest('button')) typing.end(); }; say(p, text, after); return { p, o };
}
const closePanel = () => { clearInterval(typing?.t); typing = null; $('panel').hidden = true; };
// how far to push the picture up so the panel never covers the subject
const lift = () => { const h = $('panel').offsetHeight || 0; return Math.min(.27, (h + 14) / innerHeight / 2); };

// ---------- walking around ----------
let state = 'load', targets = [], busy = false;
const HUD = on => { $('hud').hidden = !on; $('stick').hidden = !on; $('marks').hidden = !on; if (!on) $('hint').hidden = true; };
function walkMode() { state = 'walk'; closePanel(); W.mode = 'walk'; W.partner = null; W.torch = null; W.player.root.visible = true; W.cam.walk(); HUD(true); marks(); }
function marks() {
  const M = $('marks'); M.replaceChildren(); targets = []; const R = W.room.META;
  const add = (kind, id, label, at, seen) => { const b = el('button', `mk ${kind}${seen ? ' seen' : ''}`); b.type = 'button'; b.append(el('i'), el('span', '', label)); b.setAttribute('aria-label', label); M.append(b); const t = { kind, id, at, b }; b.addEventListener('click', () => use(t)); targets.push(t); };
  for (const [id, s] of Object.entries(R.spots)) { const c = C.clues[id], l = C.looks[id]; if (c) add('clue', id, c.title, s.at, G.clues.includes(id) && ready(id)); else if (l) add('look', id, l[0], s.at, G.looked.includes(id)); }
  for (const p of W.people) if (C.people[p.id] && p.pose !== 'sleep') add('talk', p.id, C.people[p.id].name, [p.at[0], 1.78, p.at[2]]);
  for (const d of R.doors) add('door', d.to, C.rooms[d.to], [d.at[0], d.at[1] + .1, d.at[2]]);
}
function use(t) {
  if (state !== 'walk' || busy) return; const p = W.player.root.position, d = Math.hypot(t.at[0] - p.x, t.at[2] - p.z), go = () => { if (state !== 'walk') return; W.stop(); t.kind === 'door' ? travel(t.id) : t.kind === 'talk' ? talk(t.id) : look(t.id); };
  if (d < (t.kind === 'door' ? 1.0 : 1.9) || W.going === t) return go(); W.going = t; const q = W.people.find(q => q.id === t.id); let [x, , z] = t.at; if (q) { const y = q.yaw * Math.PI / 180; x += Math.sin(y) * .95; z += Math.cos(y) * .95; } W.goTo(x, z, () => { W.going = null; go(); });
}
async function travel(to, opt = {}) {
  if (busy) return; busy = true; const from = W.room?.name; HUD(false); closePanel(); S.wood(); await dark(true); const slow = setTimeout(() => { $('load').hidden = false; $('load').textContent = `Indo para: ${C.rooms[to]}…`; }, 500);
  try { await W.enter(to, { from, done: G.done, ...opt }); } catch (e) { console.error(e); clearTimeout(slow); $('load').hidden = true; busy = false; dark(false); toast('Não consegui abrir este cômodo. Tente de novo.'); if (W.room && from !== 'fachada') walkMode(); return; }
  clearTimeout(slow); $('load').hidden = true; W.going = null; S.room(to); G.room = to; if (!opt.stage) store.set(); $('where').textContent = C.rooms[to]; busy = false; dark(false); if (!opt.stage) walkMode(); preload();
}
let pre = false; async function preload() { if (pre || still) return; pre = true; await wait(1500); for (const r of W.room.META.doors.map(d => d.to)) if (!W.rooms[r]) { try { const m = await W.getRoom(r); for (const p of m.META.people) await W.getActor(p.id); } catch { /* retried on entry */ } await wait(400); } pre = false; }

// ---------- close-ups ----------
function look(id) {
  const s = W.room.META.spots[id], c = C.clues[id], l = C.looks[id]; state = 'look'; HUD(false); W.mode = 'close'; W.player.root.visible = false; const back = () => btn('Voltar', walkMode, 'half');
  if (!c) { if (!G.looked.includes(id)) { G.looked.push(id); store.set(); } panel(l[0], '', l[1], [back()]); }
  else { const fresh = !G.clues.includes(id); if (gain('clues', id, true)) S.chime(true); else S.paper(); const done = c.act && G.done[id]; const opts = []; if (c.act && !done) opts.push(btn(c.act, () => { G.done[id] = 1; store.set(); W.act(id); S.wood(); S.chime(true); $('badge').hidden = false; panel(c.title, 'Você descobriu algo', c.after, [back()]); shot(s, id); }, 'go')); opts.push(back()); panel(c.title, fresh ? 'Pista anotada no caderno' : '', done ? c.after : c.text, opts); }
  shot(s, id);
}
const WIDE = { vale: 1.35, luvas: 1.3, sonifero: 1.25, foto: 1.1, bandeja: 1.15 }, EYE = { gato: [[-2.32, .62, 1.85], [-2.78, .2, .72]] };
const shot = (s, id) => { const e = EYE[id]; W.torch = s.at; W.cam.shot(new V3(...(e?.[0] || s.eye)), new V3(...(e?.[1] || s.look)), s.fov * (WIDE[id] || 1.1), lift()); };

// ---------- conversations ----------
const expr = (who, e) => W.people.find(p => p.id === who)?.actor.mo.express(e);
function face(who, side = .30, first = true) {
  const p = W.people.find(p => p.id === who), a = p.actor; W.partner = a; W.mode = 'talk'; W.player.root.visible = false; a.root.updateMatrixWorld(true); const h = a.head(), y = a.heading + side, d = p.pose === 'sleep' || p.seated ? .95 : 1.12; h.y -= .085; const S0 = W.room.META.size, eye = new V3(h.x + Math.sin(y) * d, h.y + .05, h.z + Math.cos(y) * d); eye.x = Math.max(-S0[0] / 2 + .2, Math.min(S0[0] / 2 - .2, eye.x)); eye.z = Math.max(-S0[1] / 2 + .2, Math.min(S0[1] / 2 - .2, eye.z)); W.cam.shot(eye, h, 30, lift(), first ? 4 : 5);
}
function speak(who, [mood, text], buttons, after) { const P = C.people[who] || { name: 'Dr. Augusto', role: 'O dono da casa' }; const a = W.people.find(p => p.id === who)?.actor; expr(who, mood); a?.mo.talk(calm || still ? 0 : text.length * .017 + .3); const r = panel(P.name, P.role, text, buttons, after); if (W.cam.s.mode === 'shot') W.cam.s.wantShift = lift(); return r; }
function talk(who) {
  const P = C.people[who]; state = 'talk'; HUD(false); const first = !G.met.includes(who); if (first) { G.met.push(who); store.set(); } speak(who, first ? P.hello : ['neutral', { barros: 'E então, detetive? Alguma novidade?', lia: 'Voltou! Tem manchete nova?', celeste: 'Pois não, detetive?', otavio: 'Detetive! A festa melhora quando você chega.', severino: 'Às ordens, detetive.' }[who]], menu(who)); face(who);
}
function menu(who) {
  const P = C.people[who], A = G.asked[who] ||= [], out = P.ask.map((q, i) => btn(q.q, () => { if (!A.includes(i)) A.push(i); store.set(); speak(who, q.a, menu(who)); if (q.note) gain('notes', q.note); }, A.includes(i) ? 'asked' : ''));
  if (P.inspector) { out.push(btn('Me dá uma dica?', () => speak(who, ['happy', hint()], menu(who)))); out.push(btn('Quero acusar alguém', () => accuse(), 'go')); }
  else if (G.clues.length) out.push(btn('Mostrar uma pista', () => pick(who), 'go'));
  out.push(btn('Encerrar', () => { expr(who, 'neutral'); walkMode(); }, 'half')); return out;
}
function pick(who) {
  const P = C.people[who], shown = G.asked[who + '+'] ||= []; panel(`Mostrar a ${P.name}`, '', 'Qual pista?', [...G.clues.map(id => btn(C.clues[id].title, () => { if (!shown.includes(id)) shown.push(id); store.set(); const r = P.react[id]; speak(who, r || P.other, menu(who)); if (r?.[2]?.clue) gain('clues', r[2].clue); if (r?.[2]?.note) gain('notes', r[2].note); }, shown.includes(id) ? 'asked' : '')), btn('Voltar', () => { speak(who, ['neutral', 'Diga, detetive.'], menu(who)); }, 'half')]); W.cam.s.wantShift = lift();
}
function hint() {
  const d = openDeds(); if (d.length) { const p = d[0][1].pairs.find(p => p.every(has)); const un = p.find(id => !ready(id)); return un ? `Eu examinaria melhor: ${C.clues[un].title.toLowerCase()}. Tem mais coisa ali.` : `Já tentou cruzar “${entry(p[0]).title}” com “${entry(p[1]).title}” no caderno?`; }
  const miss = Object.entries(C.clues).filter(([k, c]) => !c.hidden && !G.clues.includes(k)); if (miss.length) { const room = miss[0][1].room; return `Você já olhou ${{ hall: 'este hall', biblioteca: 'a biblioteca', salao: 'o salão', cozinha: 'a cozinha', jardim: 'o jardim de inverno', quarto: 'o quarto de Dona Celeste' }[room]} com calma? Sinto que ficou algo para trás.`; }
  if (!has('metade')) return 'A Lia ficou estranha quando ouviu falar de carta. Mostre a ela o que você achou.'; if (!has('n_lia')) return 'Pergunte à Lia se ela notou alguma coisa estranha. Jornalista nota tudo.'; if (!has('n_brinde')) return 'Pergunte a Dona Celeste onde ela estava. E preste atenção na hora.'; if (!has('n_porta')) return 'Severino sabe se a xícara ficou sozinha. Pergunte a ele.';
  return G.ded.length < C.needDeductions ? 'As pistas estão todas aí. Falta juntar umas com as outras no caderno.' : 'Acho que você já sabe quem foi. É só ter coragem de dizer.';
}

// ---------- accusation ----------
function accuse() {
  const B = 'barros'; if (G.ded.length < C.needDeductions) return speak(B, ['suspicious', `Calma. Acusar alguém desta família pede mais que um palpite. Traga pelo menos ${C.needDeductions} deduções no caderno. Por enquanto ${G.ded.length === 0 ? 'não há nenhuma' : G.ded.length === 1 ? 'há uma' : `há ${G.ded.length}`}.`], menu(B));
  const list = Object.entries(C.people).filter(([, p]) => !p.inspector); speak(B, ['suspicious', 'Certo. Vou reunir todo mundo na biblioteca. Quem pegou a Estrela de Minas?'], [...list.map(([id, p]) => btn(p.name, () => {
    if (id !== C.accuse.culprit) { G.miss++; store.set(); S.chime(false); return speak(B, ['sad', C.accuse.wrong[id] + ' Melhor revisar o caderno.'], menu(B)); }
    speak(B, ['surprised', `${p.name}? Isso vai dar o que falar. E por que ela faria isso?`], C.accuse.motives.map(([m, t]) => btn(t, () => { const okM = m === C.accuse.motive; speak(B, [okM ? 'neutral' : 'suspicious', 'E qual prova coloca a pessoa na biblioteca antes das 22h15?'], C.accuse.proofs.map(([q, t2]) => btn(t2, () => finale(okM, q === C.accuse.proof)))); })));
  })), btn('Ainda não', () => speak(B, ['neutral', 'Sem pressa. A chuva não vai a lugar nenhum.'], menu(B)), 'half')]);
}
const STAGE = [{ id: 'augusto', at: [-1.95, .45, .55], yaw: 62, pose: 'awake', seated: true }, { id: 'celeste', at: [-.55, 0, 1.95], yaw: 165, pose: 'clasp' }, { id: 'barros', at: [1.35, 0, 1.25], yaw: 235, pose: 'stand' }];
async function finale(okM, okP) {
  const stars = Math.max(1, 3 - Math.min(1, G.miss) - (okM && okP ? 0 : 1)); await travel('biblioteca', { stage: STAGE, at: [.6, 2.2, Math.PI] }); state = 'end'; HUD(false); S.thunder(); let i = 0;
  const lines = [...(okM ? [] : [['barros', 'neutral', C.accuse.wrongMotive]]), ...(okP ? [] : [['barros', 'neutral', C.accuse.wrongProof]]), ...C.ending];
  const next = () => { if (i >= lines.length) return result(stars); const [who, mood, text] = lines[i++]; W.people.forEach(p => { if (p.id !== who) p.actor.mo.express('neutral'); }); speak(who, [mood, text], [btn('Continuar', next, 'go')]); face(who, who === 'barros' ? -.28 : .28, i === 1); }; next();
}
function result(stars) {
  G.solved = Math.max(G.solved, stars); store.set(); S.chime(true); W.mode = 'close'; W.cam.shot(new V3(2.6, 1.75, 2.7), new V3(-1.0, 1.0, .9), 46, lift(), 1.6); const all = Object.keys(C.clues).length;
  const { p, o } = panel('Caso encerrado', C.title, `Pistas: ${G.clues.length} de ${all}. Deduções: ${G.ded.length} de ${Object.keys(C.deductions).length}. Acusações erradas: ${G.miss}. ${C.next}.`, [btn('Voltar ao título', () => title(), 'go')]); const s = el('div'); s.id = 'stars'; s.setAttribute('aria-label', `${stars} de 3 estrelas`); s.append('★'.repeat(stars)); const b = el('b', '', '★'.repeat(3 - stars)); s.append(b); p.before(s);
}

// ---------- notebook ----------
let tab = 'pistas', sel = []; const TABS = { pistas: 'Pistas', deducoes: 'Deduções', suspeitos: 'Suspeitos' };
function book(open = true) {
  if (!open) { $('book').hidden = true; state = 'walk'; $('bBook').focus(); return; } W.stop(); state = 'book'; sel = []; $('badge').hidden = true; $('book').hidden = false; S.paper(); if (tab === 'deducoes' && !G.ded.length) tab = 'pistas'; drawBook(); $('bClose').focus();
}
function drawBook(msg) {
  $('tabs').replaceChildren(...Object.entries(TABS).map(([k, t]) => { const b = el('button', '', t); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', k === tab); b.addEventListener('click', () => { tab = k; sel = []; S.click(); drawBook(); $('page').scrollTop = 0; }); return b; }));
  const P = $('page'), grid = el('div', 'grid'); P.replaceChildren();
  if (tab === 'pistas') {
    const all = [...G.clues, ...G.notes]; P.append(el('p', 'lead', all.length < 2 ? 'As pistas e falas importantes aparecem aqui. Com duas ou mais, dá para cruzar uma com a outra.' : 'Escolha duas anotações que se explicam uma à outra.'));
    for (const id of all) { const c = entry(id), b = el('button', 'card px'); b.type = 'button'; b.setAttribute('aria-pressed', sel.includes(id)); b.append(el('h3', '', c.title), el('p', '', G.done[id] && c.after ? c.after : c.text), el('small', '', where(id))); b.addEventListener('click', () => { S.click(); sel = sel.includes(id) ? sel.filter(x => x !== id) : [...sel.slice(-1), id]; const y = P.scrollTop; drawBook(); P.scrollTop = y; }); grid.append(b); } P.append(grid);
    if (msg || sel.length === 2) { const m = el('div', 'px'); m.id = 'msg'; m.setAttribute('role', 'status'); m.append(el('span', '', msg || `${entry(sel[0]).title} + ${entry(sel[1]).title}`)); if (sel.length === 2) m.append(btn('Cruzar', cross, 'go')); P.append(m); }
  } else if (tab === 'deducoes') { P.append(el('p', 'lead', G.ded.length ? G.ded.length >= C.needDeductions ? 'Já dá para fazer a acusação. O Inspetor Barros está no hall.' : `Com ${C.needDeductions} deduções, o Inspetor Barros aceita ouvir sua acusação.` : 'Nenhuma ainda. Na aba Pistas, escolha duas anotações e toque em Cruzar.')); for (const id of G.ded) { const c = el('div', 'card ded px'); c.append(el('h3', '', C.deductions[id].title), el('p', '', C.deductions[id].text)); grid.append(c); } P.append(grid); }
  else { for (const [id, p] of Object.entries(C.people)) { if (p.inspector) continue; const c = el('div', 'card px'), n = G.notes.filter(k => C.notes[k].who === id); c.append(el('h3', '', p.name), el('small', '', p.role), el('p', '', !G.met.includes(id) ? 'Você ainda não conversou com essa pessoa.' : n.length ? n.map(k => C.notes[k].text).join(' ') : 'Nada de importante anotado até agora.')); grid.append(c); } P.append(grid); }
}
function cross() {
  const hit = Object.entries(C.deductions).find(([, d]) => d.pairs.some(p => p.every(x => sel.includes(x)))), un = sel.find(id => !ready(id));
  if (hit && un) { S.chime(false); return drawBook(`Quase. Examine melhor primeiro: ${C.clues[un].title.toLowerCase()}.`); }
  if (hit && G.ded.includes(hit[0])) { sel = []; return drawBook('Você já tinha chegado a essa conclusão.'); } if (!hit) { S.chime(false); sel = []; return drawBook('Essas duas não se explicam. Tente outra combinação.'); }
  G.ded.push(hit[0]); store.set(); S.chime(true); sel = []; tab = 'deducoes'; drawBook(); $('page').scrollTop = 1e6;
}
function map() {
  W.stop(); state = 'map'; HUD(false); panel('Para onde?', '', 'Você está em: ' + C.rooms[W.room.name] + '.', [...['hall', 'biblioteca', 'salao', 'cozinha', 'jardim', 'quarto'].filter(r => r !== W.room.name).map(r => { const t = Object.entries(C.clues).filter(([, c]) => c.room === r && !c.hidden); return btn(`${C.rooms[r]} (${t.filter(([k]) => G.clues.includes(k)).length} de ${t.length} pistas)`, () => travel(r)); }), btn('Ficar aqui', walkMode, 'half')]);
}

// ---------- title and opening ----------
async function title() {
  busy = true; HUD(false); closePanel(); await dark(true); await W.enter('fachada', { at: [.35, 4.1, 172 * Math.PI / 180] }); S.room('fachada'); state = 'title'; W.mode = 'close'; orbit = 0; const old = store.get(); $('title').hidden = false; $('bNew').hidden = !old?.began; $('bGo').textContent = old?.began && !old.solved ? 'Continuar' : 'Começar'; if (old?.solved) $('bNew').hidden = true; $('load').hidden = true; busy = false; dark(false); titleCam(0); W.cam.snap(); W.getRoom('hall').catch(() => 0);
}
let orbit = 0; function titleCam(dt) { orbit += dt; const s = calm ? 0 : Math.sin(orbit * .10), p = innerWidth / innerHeight < .8; W.cam.shot(new V3(-1.1 + s * .7, 1.25, p ? 8.6 : 8.0), new V3(-.1 + s * .15, p ? 3.7 : 2.9, -1), p ? 44 : 50, 0, 3); }
async function begin(fresh) {
  if (busy) return; S.start(); const old = store.get(); $('title').hidden = true; if (!fresh && old?.began && !old.solved) { G = { ...blank(), ...old }; const r = G.room === 'fachada' ? C.start : G.room; return travel(r); }
  G = blank(); W.resetParts(); state = 'intro'; let i = 0; const shots = [[[-2.6, 1.0, 10], [0, 3.6, -3], 44], [[3.4, 2.2, 3.6], [-.6, 3.1, -4], 46], [[1.25, 1.55, 3.0], [.3, 1.35, 4.1], 32], [[-.75, 1.62, 5.9], [.7, 2.2, -4], 46]];
  const next = () => { if (i >= C.intro.length) { G.began = true; store.set(); return travel(C.start, { from: null, at: [.4, 3.3, Math.PI] }).then(() => { $('hint').textContent = W.coarse ? 'Use o direcional para andar, arraste para olhar em volta e toque nos pontos brilhantes.' : 'Ande com WASD ou clique no chão. Arraste para olhar em volta e clique nos pontos brilhantes.'; $('hint').hidden = false; setTimeout(() => { $('hint').hidden = true; }, 11000); }); } const [e, l, f] = shots[i]; panel(i ? '' : C.chapter, i ? '' : C.title, C.intro[i++], [btn(i === C.intro.length ? 'Entrar no casarão' : 'Continuar', next, 'go'), ...(i === 1 ? [btn('Pular', () => { i = C.intro.length; next(); }, 'half')] : [])]); W.cam.shot(new V3(...e), new V3(...l), f, lift(), 1.4); }; next();
}

// ---------- input ----------
const keys = new Set(), stick = { x: 0, y: 0, id: null };
addEventListener('keydown', e => { if (e.code === 'Escape') { if (state === 'book') book(false); else if (state === 'look' || state === 'talk' || state === 'map') { W.people.forEach(p => p.pose !== 'sleep' && p.actor.mo.express('neutral')); walkMode(); } return; } if (state !== 'walk' || e.ctrlKey || e.metaKey) return; keys.add(e.code); if (/Arrow|Space/.test(e.code) && !(e.code === 'Space' && e.target.tagName === 'BUTTON')) e.preventDefault(); if (e.repeat) return; if (e.code === 'KeyE') { const t = nearest(); if (t) use(t); } if (e.code === 'KeyC' || e.code === 'KeyQ') book(); });
addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => keys.clear());
const pad = $('stick'), knob = pad.firstElementChild, moveStick = e => { if (e.pointerId !== stick.id) return; const r = pad.getBoundingClientRect(), R = r.width / 2; let x = (e.clientX - r.left - R) / (R * .7), y = (e.clientY - r.top - R) / (R * .7); const l = Math.hypot(x, y); stick.x = x; stick.y = -y; if (l > 1.5) { stick.x *= 1.5 / l; stick.y *= 1.5 / l; } const k = Math.min(1, l) / (l || 1); knob.style.transform = `translate(${x * k * R * .56}px, ${y * k * R * .56}px)`; };
pad.addEventListener('pointerdown', e => { stick.id = e.pointerId; pad.setPointerCapture(e.pointerId); $('hint').hidden = true; moveStick(e); }); pad.addEventListener('pointermove', moveStick); const endStick = e => { if (e.pointerId === stick.id) { stick.id = null; stick.x = stick.y = 0; knob.style.transform = ''; } }; pad.addEventListener('pointerup', endStick); pad.addEventListener('pointercancel', endStick); pad.addEventListener('lostpointercapture', endStick);
const canvas = $('c'), pts = new Map(); let pinch = 0, travelled = 0;
canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); travelled = pts.size > 1 ? 99 : 0; pinch = 0; if (typing) typing.end(); });
canvas.addEventListener('pointermove', e => { const p = pts.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY; travelled += Math.abs(dx) + Math.abs(dy); if (state !== 'walk') return; if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) W.cam.zoom(pinch / d); pinch = d; return; } if (travelled > 7) { W.dragging = true; W.dragAt = Date.now(); W.cam.orbit(dx, dy); } });
const up = e => { const p = pts.get(e.pointerId); pts.delete(e.pointerId); pinch = 0; if (!pts.size) W.dragging = false; if (e.type === 'pointerup' && p && travelled < 8 && state === 'walk' && !busy) { const g = W.ground(e.clientX, e.clientY); if (g) { W.going = null; if (W.goTo(...g)) { const k = $('ping'); pingAt = [...W.path.at(-1)]; k.getAnimations().forEach(a => a.cancel()); k.animate([{ opacity: 1, scale: .4 }, { opacity: 0, scale: 1.6 }], { duration: calm ? 1 : 700 }); } } } };
let pingAt = null; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); canvas.addEventListener('contextmenu', e => e.preventDefault()); canvas.addEventListener('wheel', e => { e.preventDefault(); if (state === 'walk') W.cam.zoom(Math.exp(Math.max(-120, Math.min(120, e.deltaY)) * .0014)); }, { passive: false });
const sound = v => { S.on = v; store.snd(v); $('bSnd').textContent = v ? 'Som' : 'Mudo'; $('bSnd2').textContent = v ? 'Som ligado' : 'Som desligado'; $('bSnd').setAttribute('aria-pressed', v); $('bSnd2').setAttribute('aria-pressed', v); };
$('bGo').addEventListener('click', () => begin(false)); $('bNew').addEventListener('click', () => begin(true)); for (const b of ['bSnd', 'bSnd2']) $(b).addEventListener('click', () => { S.start(); sound(!S.on); }); $('bBook').addEventListener('click', () => state === 'walk' && !busy && book()); $('bClose').addEventListener('click', () => book(false)); $('bMap').addEventListener('click', () => state === 'walk' && !busy && map());

// ---------- frame ----------
const nearest = () => { const p = W.player.root.position; let best = null, bd = 1.9; for (const t of targets) { const d = Math.hypot(t.at[0] - p.x, t.at[2] - p.z); if (d < bd) { bd = d; best = t; } } return best; };
function drawMarks() { const near = nearest(), p = W.player.root.position, [w, h] = W.size(); for (const t of targets) { const q = W.project(t.at), D = t.kind === 'door' && W.room.META.doors.find(d => d.to === t.id), c = W.camera.position, y = D ? D.yaw * Math.PI / 180 : 0, front = !D || (c.x - t.at[0]) * Math.sin(y) + (c.z - t.at[2]) * Math.cos(y) > .1; /* seen from behind its own wall, a door has no marker */ const ok = front && q.ok && q.x > -20 && q.x < w + 20 && q.y > 60 && q.y < h + 10; t.b.style.visibility = ok ? '' : 'hidden'; if (ok) t.b.style.transform = `translate(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px)`; if (ok) { const s = t.b.lastChild, half = (s._w ||= s.offsetWidth) / 2 + 8; s.style.marginLeft = (q.x < half ? half - q.x : q.x > w - half ? w - half - q.x : 0) + 'px'; } t.b.classList.toggle('near', t === near); t.b.classList.toggle('far', Math.hypot(t.at[0] - p.x, t.at[2] - p.z) > 3.2); } if (pingAt) { const q = W.project([pingAt[0], 0, pingAt[1]]); $('ping').style.transform = `translate(${q.x}px,${q.y}px)`; } }
function frame(dt) {
  if (!W.room) return; const k = c => keys.has(c) ? 1 : 0, on = state === 'walk' && !busy; W.input.x = on ? stick.x + k('KeyD') + k('ArrowRight') - k('KeyA') - k('ArrowLeft') : 0; W.input.y = on ? stick.y + k('KeyW') + k('ArrowUp') - k('KeyS') - k('ArrowDown') : 0; W.input.run = keys.has('ShiftLeft') || keys.has('ShiftRight'); if (state !== 'walk') keys.clear();
  if (state === 'title') titleCam(dt); W.tick(dt); fade += Math.sign(fadeTo - fade) * Math.min(Math.abs(fadeTo - fade), dt * 3); W.ink.mat.uniforms.fade.value = fade; if (state === 'walk') drawMarks(); S.tickMusic();
}
(async () => {
  try {
    W = createWorld(canvas, calm); W.onStep = () => S.step(['hall', 'biblioteca', 'salao'].includes(W.room.name)); W.onThunder = () => S.thunder(); W.onDoor = to => { if (state === 'walk' && !busy) travel(to); }; addEventListener('resize', () => { W.resize(); if (state !== 'walk' && !$('panel').hidden) W.cam.s.wantShift = lift(); }); W.resize(); sound(store.snd()); fade = 1;
    if (!params.has('bare')) await title(); $('load').hidden = true; window.__p = { W, C, S, frame, render: W.render, get G() { return G; }, set G(v) { G = v; }, travel, look, talk, book, map, begin, title, finale, face, speak, accuse, walkMode, dark, THREE, get state() { return state; }, set state(v) { state = v; } };
    if (still) return; let last = 0; const loop = t => { requestAnimationFrame(loop); const raw = (t - last) / 1000; last = t; const dt = Math.min(.05, raw || .016); if (raw < .5) W.pace(raw); frame(dt); W.render(); }; requestAnimationFrame(loop);
  } catch (e) { console.error(e); $('load').hidden = true; $('err').hidden = false; $('err').textContent = 'Não consegui montar o casarão neste navegador. Atualize o navegador ou abra em outro aparelho.'; }
})();
