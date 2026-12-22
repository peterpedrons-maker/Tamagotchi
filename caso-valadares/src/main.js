import { CASE as C } from './data/case1.js';
import * as THREE from 'three';
import { createWorld } from './engine/world.js';
import { createSound } from './engine/sound.js';

import { $, el, icon, btn, tool, pic, onClick } from './ui/kit.js';
import { blank, caseFile, best, options } from './save.js';
import { POSES } from './engine/poses.js';
import { createCoat } from './ui/coat.js';
import { createMotes } from './ui/motes.js';
import { createHands } from './hands.js';
import { createMenus } from './ui/menus.js';

const V3 = THREE.Vector3, params = new URLSearchParams(location.search), calm = matchMedia('(prefers-reduced-motion: reduce)').matches, still = params.has('still');
const S = createSound(); let W; onClick(() => S.click());

// ---------- progress ----------
let G = blank(C.start); const save = () => caseFile.set(G);
const has = id => G.clues.includes(id) || G.notes.includes(id), entry = id => C.clues[id] || C.notes[id], ready = id => !C.clues[id]?.after || G.done[id], name = id => { const e = entry(id); return G.done[id] && e.item || e.title; };
const openDeds = () => Object.entries(C.deductions).filter(([k, d]) => !G.ded.includes(k) && d.pairs.some(p => p.every(has)));
// what the bag, the menus and this file share
const X = { C, S, calm: calm || still, has, entry, ready, name, save, toast, overlay, goal, get G() { return G; }, get W() { return W; }, get state() { return state; }, begin: f => begin(f), title: () => title(), travel: r => travel(r), bagBack() { state = 'walk'; }, wear: on => wear(on) };
const motes = X.motes = createMotes(calm || still);
const bag = X.bag = createCoat(X), menus = createMenus(X);
let toastT; function toast(t, id) { const T = $('toast'); T.replaceChildren(...(id ? [bag.thumb(id)] : []), el('span', '', t)); T.classList.toggle('pic', !!id); T.onclick = id && C.clues[id] ? () => { if (state === 'walk' && !busy) { T.hidden = true; bag.exam(id, G.clues, null); } } : null; T.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { T.hidden = true; }, 3600); }
const badge = () => { const n = bag.fresh(); $('badge').hidden = !n; $('badge').textContent = n; };
function gain(kind, id, quiet) { if (!id || G[kind].includes(id)) return false; G[kind].push(id); save(); badge(); if (!quiet) { toast((kind === 'clues' ? 'Nova prova: ' : 'Anotado: ') + name(id), id); S.found(kind === 'clues'); } return true; }
const taken = () => W.taken(G.clues.filter(id => !['vaso', 'gaveta'].includes(id) || G.done[id])), gone = id => W.takeable(id) && G.clues.includes(id) && (!['vaso', 'gaveta'].includes(id) || G.done[id]);

// ---------- screens on top of the walk ----------
function overlay(kind, node, on) { if (on) { $('toast').hidden = true; if (state === 'walk') { W.stop(); HUD(false); } if (kind !== 'pause') menus.isOpen && menus.esc(); state = kind; if (node) node.hidden = false; } else { if (node) node.hidden = true; state = 'walk'; if (W.mode === 'walk') { HUD(true); marks(); goal(); badge(); } } }

// ---------- what to do next ----------
function objective() {
  const lib = Object.entries(C.clues).filter(([k, c]) => c.room === 'biblioteca' && !c.hidden && (!G.clues.includes(k) || !ready(k))).length, fam = Object.entries(C.people).filter(([, p]) => !p.inspector), met = fam.filter(([k]) => G.met.includes(k)).length;
  if (!G.met.includes('barros')) return 'Fale com o Inspetor Barros, no hall'; if (G.ded.length >= C.needDeductions) return 'Faça sua acusação ao Inspetor Barros'; if (lib) return `Examine a biblioteca (faltam ${lib})`.replace('(faltam 1)', '(falta 1)'); if (met < fam.length) return `Converse com a família (${met} de ${fam.length})`;
  if (openDeds().length) return `Costure provas no casaco (${G.ded.length} de ${C.needDeductions})`; const c = Object.keys(C.clues); return G.clues.length < c.length ? `Procure mais provas pela casa (${G.clues.length} de ${c.length})` : 'Mostre as provas à família e ouça as reações';
}
let lastGoal = ''; function goal(flash) { const t = objective(), base = t.replace(/ \(.*/, ''); $('goalText').textContent = t; if ((flash || base !== lastGoal) && lastGoal && !calm && !still) $('goal').animate([{ transform: 'translateX(-10px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'ease-out' }); lastGoal = base; }

// ---------- fade ----------
let fade = 0, fadeTo = 0; const wait = ms => new Promise(r => setTimeout(r, still ? 0 : ms)); async function dark(on) { fadeTo = on ? 1 : 0; if (still) fade = fadeTo; await wait(on ? 420 : 200); }

// ---------- dialogue panel ----------
let typing = null;
function say(p, text, onDone) {
  clearInterval(typing?.t); const a = el('span', '', ''), b = el('span', '', text); b.style.opacity = 0; p.replaceChildren(a, b); let n = 0; const step = { calma: 1, normal: 2, ja: 9999 }[options.speed], end = () => { clearInterval(typing?.t); typing = null; p.textContent = text; onDone?.(); };
  if (calm || still || step > 99) return end(); typing = { end, t: setInterval(() => { n += step; if (n >= text.length) return end(); a.textContent = text.slice(0, n); b.textContent = text.slice(n); }, 34) };
}
function panel(title, sub, text, buttons, after) {
  const P = $('panel'); P.hidden = false; const p = el('p'), o = el('div', 'opts', ...buttons), body = el('div', 'body', p, o); P.replaceChildren(...(title ? [el('h2', 'plate', title, sub ? el('small', '', sub) : null)] : []), body); P.onclick = e => { if (typing && !e.target.closest('button')) typing.end(); }; say(p, text, after); return { p, o };
}
const closePanel = () => { clearInterval(typing?.t); typing = null; $('panel').hidden = true; };
// how far to push the picture up so the panel never covers the subject
const lift = () => { const h = $('panel').offsetHeight || 0; return Math.min(.27, (h + 14) / innerHeight / 2); };

// ---------- walking around ----------
let state = 'load', targets = [], busy = false;
const HUD = on => { $('hud').hidden = !on; $('stick').hidden = !on; $('marks').hidden = !on; if (!on) { $('hint').hidden = true; $('act').hidden = true; } };
function walkMode() { state = 'walk'; hands.stop(); $('tip').hidden = true; closePanel(); if (!hands.playing) S.home(); W.mode = 'walk'; W.partner = null; W.torch = null; W.player.root.visible = true; W.cam.walk(); taken(); HUD(true); marks(); goal(); badge(); }
const ICON = { clue: 'lens', look: 'help', talk: 'talk', door: 'door' }, VERB = { clue: 'Examinar', look: 'Olhar', talk: 'Falar', door: 'Entrar' };
function marks() {
  const M = $('marks'); M.replaceChildren(); targets = []; lastNear = undefined; const R = W.room.META;
  const add = (kind, id, label, at, seen) => { const b = el('button', `mk ${kind}${seen ? ' seen' : ''}`); b.type = 'button'; b.append(el('i', '', icon(ICON[kind])), el('span', '', label)); b.setAttribute('aria-label', label); M.append(b); const t = { kind, id, at, b }; b.addEventListener('click', () => use(t)); targets.push(t); };
  for (const [id, s] of Object.entries(R.spots)) { const c = C.clues[id], l = C.looks[id]; if (c) { if (!gone(id)) add('clue', id, c.title, s.at, G.clues.includes(id) && ready(id)); } else if (l) add('look', id, l[0], s.at, G.looked.includes(id)); }
  for (const p of W.people) if (C.people[p.id] && p.pose !== 'sleep') add('talk', p.id, C.people[p.id].name, [p.at[0], 1.78, p.at[2]]);
  for (const d of R.doors) add('door', d.to, C.rooms[d.to], [d.at[0], d.at[1] + .1, d.at[2]]);
}
function use(t) {
  if (state !== 'walk' || busy) return; const p = W.player.root.position, d = Math.hypot(t.at[0] - p.x, t.at[2] - p.z), go = () => { if (state !== 'walk') return; W.stop(); t.kind === 'door' ? travel(t.id) : t.kind === 'talk' ? talk(t.id) : look(t.id); };
  if (d < (t.kind === 'door' ? 1.0 : 1.9) || W.going === t) return go(); W.going = t; const q = W.people.find(q => q.id === t.id); let [x, , z] = t.at; if (q) { const y = q.yaw * Math.PI / 180; x += Math.sin(y) * .95; z += Math.cos(y) * .95; } W.goTo(x, z, () => { W.going = null; go(); });
}
async function travel(to, opt = {}) {
  if (busy) return; busy = true; const from = W.room?.name; HUD(false); closePanel(); hands.left(); S.fx(from && from !== 'fachada' ? 'porta' : 'portasai', { v: .9 }); await dark(true); const slow = setTimeout(() => loading(to), 450);
  try { await W.enter(to, { from, done: G.done, ...opt }); } catch (e) { console.error(e); clearTimeout(slow); $('load').hidden = true; busy = false; dark(false); toast('Não consegui abrir este cômodo. Tente de novo.'); if (W.room && from !== 'fachada') walkMode(); return; }
  clearTimeout(slow); $('load').hidden = true; W.going = null; if (!opt.stage) S.room(to); G.room = to; if (!opt.stage) save(); taken(); busy = false; dark(false); if (!opt.stage) { walkMode(); banner(C.rooms[to]); } preload();
}
function loading(to) { const t = C.tips[Math.floor(Math.random() * C.tips.length)]; $('load').replaceChildren(...(to ? [pic('rooms', to, 'bg')] : []), el('div', 'in', el('h2', '', to ? C.rooms[to] : C.title), el('i', 'bar'), el('p', '', t))); $('load').hidden = false; }
let banT; function banner(t) { const b = $('banner'); b.replaceChildren(el('span', '', t)); b.hidden = false; clearTimeout(banT); banT = setTimeout(() => { b.hidden = true; }, still ? 1 : 2600); }
let pre = false; async function preload() { if (pre || still) return; pre = true; await wait(1500); for (const r of W.room.META.doors.map(d => d.to)) if (!W.rooms[r]) { try { const m = await W.getRoom(r); for (const p of m.META.people) await W.getActor(p.id); } catch { /* retried on entry */ } await wait(400); } pre = false; }

// ---------- close-ups ----------
const late = id => ['vaso', 'gaveta'].includes(id), canTake = id => W.takeable(id) && (!late(id) || G.done[id]);
let tipT; function tip(t) { $('tip').textContent = t; $('tip').hidden = false; clearTimeout(tipT); tipT = setTimeout(() => { $('tip').hidden = true; }, 7500); }
function look(id) {
  const s = W.room.META.spots[id], c = C.clues[id], l = C.looks[id]; state = 'look'; HUD(false); W.mode = 'close'; W.player.root.visible = false; hands.start(id, s);
  if (!c) { if (!G.looked.includes(id)) { G.looked.push(id); save(); } S.tap(); panel(l[0], '', G.done[id] && l[2] || l[1], [btn('Voltar', walkMode, 'half')]); }
  else { const fresh = !G.clues.includes(id); if (gain('clues', id, true)) S.found(true); else S.grab(id); cluePanel(id, fresh); }
  if (!G.tip && !still) { G.tip = 1; save(); tip(W.coarse ? 'Use os dedos: arraste para espiar de lado, e mexa no que parecer solto.' : 'Use o mouse: arraste para espiar de lado, e mexa no que parecer solto.'); }
  aim(id, s, [0, 0]);
}
function cluePanel(id, fresh) {
  const c = C.clues[id], opts = canTake(id) ? [btn('Examinar na mão', () => { closePanel(); hands.stop(); W.mode = 'walk'; bag.exam(id, G.clues, walkMode); }, '', 'lens'), btn('Guardar no bolso', () => { S.pocket(); walkMode(); toast(`${name(id)} foi para o bolso`, id); }, 'go', 'bag')] : [btn('Voltar', walkMode, 'half')];
  panel(name(id), canTake(id) ? fresh ? 'Nova prova' : C.rooms[c.room] : fresh ? 'Foto presa no casaco' : C.rooms[c.room], G.done[id] && c.after || c.text, opts);
}
// something moved for good, or a toy was set going
function opened(id, on) {
  const c = C.clues[id], l = C.looks[id]; if (c) { setTimeout(() => S.found(true), 260); G.seen = (G.seen || []).filter(x => x !== id); cluePanel(id, true); badge(); } else panel(l[0], '', on === false ? l[1] : l[2], [btn('Voltar', walkMode, 'half')]); save(); W.cam.s.wantShift = lift();
}
const WIDE = { vale: 1.35, luvas: 1.3, sonifero: 1.25, foto: 1.1, bandeja: 1.15 }, EYE = { gato: [[-2.32, .62, 1.85], [-2.78, .2, .72]], cama: [[-1.85, 1.62, .02], [-3.05, .66, -.92]] };
// leaning lets you peep past the edge of things
function aim(id, s, [a, b]) { const e = EYE[id], eye = new V3(...(e?.[0] || s.eye)), at = new V3(...(e?.[1] || s.look)), d = eye.clone().sub(at), r = d.length(), y = Math.atan2(d.x, d.z) + a, p = Math.max(-1.3, Math.min(1.45, Math.asin(d.y / r) + b)); W.torch = s.at; if (a || b) eye.set(at.x + Math.sin(y) * Math.cos(p) * r, at.y + Math.sin(p) * r, at.z + Math.cos(y) * Math.cos(p) * r); W.cam.shot(eye, at, s.fov * (WIDE[id] || 1.1), lift(), a || b ? 9 : 4); }
const hands = createHands(X, { aim, opened });

// ---------- the coat ----------
let turnTo = null, peek = false, arms = null; const HANG = { at: [.215, .84, .07], hand: [.05, -1, .15], palm: [-.9, 0, -.2], curl: .4 };
// the hands travel instead of jumping: from the sides to the lapels, then outwards
const reachFor = (name, sec) => { const A = W.player.mo.getPose(), from = A?.live ? structuredClone(A) : { L: HANG, R: HANG }; arms = { from, to: POSES[name], t: 0, d: sec }; if (!A?.live) W.player.mo.setPose({ live: true, L: { ...structuredClone(HANG), lift: 1 }, R: { ...structuredClone(HANG), lift: 1 } }); };
function moveArms(dt) { if (!arms) return; arms.t = Math.min(1, arms.t + dt / arms.d); const u = arms.t * arms.t * (3 - 2 * arms.t), P = W.player.mo.getPose(); if (P?.live) for (const s of ['L', 'R']) { const a = arms.from[s], b = arms.to[s]; for (const k of ['at', 'hand', 'palm']) P[s][k] = a[k].map((v, i) => v + (b[k][i] - v) * u); P[s].curl = a.curl + (b.curl - a.curl) * u; } if (arms.t >= 1) arms = null; }
 /** Íris turns to us and takes hold of the lapels; the coat itself is ui/coat.js */
async function wear(on) {
  const a = W.player; if (!on) { peek = false; turnTo = null; arms = null; if (a.mo.getPose()) a.setPose('stand'); W.mode = 'walk'; W.cam.walk(); return; }
  W.stop(); busy = true; state = 'bag'; HUD(false); $('toast').hidden = true; peek = true; W.mode = 'coat'; a.root.visible = true; a.speed = 0; turnTo = W.cam.s.yaw; const p = a.root.position, y = turnTo, d = .98; reachFor('lapels', .36); a.mo.express('happy'); W.cam.shot(new V3(p.x + Math.sin(y) * d, 1.38, p.z + Math.cos(y) * d), new V3(p.x, 1.20, p.z), 40, 0, 7); await wait(430); reachFor('open', .30); await wait(330); a.mo.express('neutral'); peek = false; busy = false; state = 'walk';
}

// ---------- conversations ----------
const expr = (who, e) => W.people.find(p => p.id === who)?.actor.mo.express(e);
function face(who, side = .30, first = true) {
  const p = W.people.find(p => p.id === who), a = p.actor; W.partner = a; W.mode = 'talk'; W.player.root.visible = false; a.root.updateMatrixWorld(true); const h = a.head(), y = a.heading + side, d = p.pose === 'sleep' || p.seated ? .95 : 1.12; h.y -= .085; const S0 = W.room.META.size, eye = new V3(h.x + Math.sin(y) * d, h.y + .05, h.z + Math.cos(y) * d); eye.x = Math.max(-S0[0] / 2 + .2, Math.min(S0[0] / 2 - .2, eye.x)); eye.z = Math.max(-S0[1] / 2 + .2, Math.min(S0[1] / 2 - .2, eye.z)); W.cam.shot(eye, h, 30, lift(), first ? 4 : 5);
}
function speak(who, [mood, text], buttons, after) { const P = C.people[who] || { name: 'Dr. Augusto', role: 'O dono da casa' }; const a = W.people.find(p => p.id === who)?.actor; expr(who, mood); a?.mo.talk(calm || still ? 0 : text.length * .017 + .3); S.voice(who, mood); const r = panel(P.name, P.role, text, buttons, after); if (W.cam.s.mode === 'shot') W.cam.s.wantShift = lift(); return r; }
function talk(who) {
  const P = C.people[who]; state = 'talk'; HUD(false); S.music('conversa'); const first = !G.met.includes(who); if (first) { G.met.push(who); save(); } speak(who, first ? P.hello : ['neutral', { barros: 'E então, detetive? Alguma novidade?', lia: 'Voltou! Tem manchete nova?', celeste: 'Pois não, detetive?', otavio: 'Detetive! A festa melhora quando você chega.', severino: 'Às ordens, detetive.' }[who]], menu(who)); face(who);
}
function menu(who) {
  const P = C.people[who], A = G.asked[who] ||= [], out = P.ask.map((q, i) => btn(q.q, () => { if (!A.includes(i)) A.push(i); save(); speak(who, q.a, menu(who)); if (q.note) gain('notes', q.note); }, A.includes(i) ? 'asked' : '', A.includes(i) ? 'check' : 'talk'));
  if (P.inspector) { out.push(btn('Me dá uma dica?', () => speak(who, ['happy', hint()], menu(who)), '', 'bulb')); out.push(btn('Quero acusar alguém', () => accuse(), 'go', 'pin')); }
  else if (G.clues.length) out.push(btn('Mostrar uma prova', () => pick(who), 'go', 'bag'));
  out.push(btn('Encerrar', () => { expr(who, 'neutral'); walkMode(); }, 'half')); return out;
}
function pick(who) {
  const P = C.people[who], shown = G.asked[who + '+'] ||= [], r0 = panel(`Mostrar a ${P.name}`, '', 'O que você quer mostrar?', [btn('Voltar', () => { speak(who, ['neutral', 'Diga, detetive.'], menu(who)); }, 'half')]);
  r0.o.before(el('div', 'minis', ...G.clues.map(id => { const b = el('button', 'mini' + (shown.includes(id) ? ' seen' : ''), bag.thumb(id), el('span', 'nm', name(id))); b.type = 'button'; if (shown.includes(id)) b.append(icon('check')); b.setAttribute('aria-label', name(id) + (shown.includes(id) ? ', já mostrado' : '')); b.addEventListener('click', () => { S.grab(id); if (!shown.includes(id)) shown.push(id); save(); const r = P.react[id]; speak(who, r || P.other, menu(who)); if (r?.[2]?.clue) gain('clues', r[2].clue); if (r?.[2]?.note) gain('notes', r[2].note); }); return b; }))); W.cam.s.wantShift = lift();
}
function hint() {
  const d = openDeds(); if (d.length) { const p = d[0][1].pairs.find(p => p.every(has)); const un = p.find(id => !ready(id)); return un ? C.nudge[un] : `Já tentou costurar “${name(p[0])}” com “${name(p[1])}”? Abra o casaco e pegue a agulha.`; }
  const miss = Object.entries(C.clues).filter(([k, c]) => !c.hidden && !G.clues.includes(k)); if (miss.length) { const room = miss[0][1].room; return `Você já olhou ${{ hall: 'este hall', biblioteca: 'a biblioteca', salao: 'o salão', cozinha: 'a cozinha', jardim: 'o jardim de inverno', quarto: 'o quarto de Dona Celeste' }[room]} com calma? Sinto que ficou algo para trás.`; }
  const shy = G.clues.find(id => !ready(id)); if (shy) return C.nudge[shy];
  if (!has('metade')) return 'A Lia ficou estranha quando ouviu falar de carta. Mostre a ela o que você achou.'; if (!has('n_lia')) return 'Pergunte à Lia se ela notou alguma coisa estranha. Jornalista nota tudo.'; if (!has('n_brinde')) return 'Pergunte a Dona Celeste onde ela estava. E preste atenção na hora.'; if (!has('n_porta')) return 'Severino sabe se a xícara ficou sozinha. Pergunte a ele.';
  return G.ded.length < C.needDeductions ? 'As pistas estão todas aí. Falta costurar umas nas outras, aí no seu casaco.' : 'Acho que você já sabe quem foi. É só ter coragem de dizer.';
}

// ---------- accusation ----------
function accuse() {
  const B = 'barros'; if (G.ded.length < C.needDeductions) return speak(B, ['suspicious', `Calma. Acusar alguém desta família pede mais que um palpite. Traga pelo menos ${C.needDeductions} conclusões costuradas. Por enquanto ${G.ded.length === 0 ? 'não há nenhuma' : G.ded.length === 1 ? 'há uma' : `há ${G.ded.length}`}.`], menu(B));
  const list = Object.entries(C.people).filter(([, p]) => !p.inspector); speak(B, ['suspicious', 'Certo. Vou reunir todo mundo na biblioteca. Quem pegou a Estrela de Minas?'], [...list.map(([id, p]) => btn(p.name, () => {
    if (id !== C.accuse.culprit) { G.miss++; save(); S.fx('carimbo'); S.wrong(); return speak(B, ['sad', C.accuse.wrong[id] + ' Melhor revisar os bolsos.'], menu(B)); }
    S.fx('carimbo'); speak(B, ['surprised', `${p.name}? Isso vai dar o que falar. E por que ela faria isso?`], C.accuse.motives.map(([m, t]) => btn(t, () => { const okM = m === C.accuse.motive; speak(B, [okM ? 'neutral' : 'suspicious', 'E qual prova coloca a pessoa na biblioteca antes das 22h15?'], C.accuse.proofs.map(([q, t2]) => btn(t2, () => finale(okM, q === C.accuse.proof)))); })));
  })), btn('Ainda não', () => speak(B, ['neutral', 'Sem pressa. A chuva não vai a lugar nenhum.'], menu(B)), 'half')]);
}
const STAGE = [{ id: 'augusto', at: [-1.95, .45, .55], yaw: 62, pose: 'awake', seated: true }, { id: 'celeste', at: [-.55, 0, 1.95], yaw: 165, pose: 'clasp' }, { id: 'barros', at: [1.35, 0, 1.25], yaw: 235, pose: 'stand' }];
async function finale(okM, okP) {
  const stars = Math.max(1, 3 - Math.min(1, G.miss) - (okM && okP ? 0 : 1)); await travel('biblioteca', { stage: STAGE, at: [.6, 2.2, Math.PI] }); state = 'end'; HUD(false); S.music('acusacao', .8); S.thunder(1); let i = 0;
  const lines = [...(okM ? [] : [['barros', 'neutral', C.accuse.wrongMotive]]), ...(okP ? [] : [['barros', 'neutral', C.accuse.wrongProof]]), ...C.ending];
  const next = () => { if (i >= lines.length) return result(stars); const [who, mood, text] = lines[i++]; if (who === 'augusto' && mood === 'happy') S.music('final', 2.5); W.people.forEach(p => { if (p.id !== who) p.actor.mo.express('neutral'); }); speak(who, [mood, text], [btn('Continuar', next, 'go')]); face(who, who === 'barros' ? -.28 : .28, i === 1); }; next();
}
function result(stars) {
  G.solved = Math.max(G.solved, stars); save(); S.music('final'); S.fx('jornal'); W.mode = 'close'; W.cam.shot(new V3(2.6, 1.75, 2.7), new V3(-1.0, 1.0, .9), 46, 0, 1.6); 
  best.set(stars); closePanel(); state = 'news'; menus.news(stars, () => title());
}

// ---------- title and opening ----------
async function title() {
  busy = true; HUD(false); closePanel(); await dark(true); await W.enter('fachada', { at: [.35, 4.1, 172 * Math.PI / 180] }); S.room('fachada'); state = 'title'; W.mode = 'close'; orbit = 0; $('title').hidden = false; menus.title(); $('load').hidden = true; busy = false; dark(false); titleCam(0); W.cam.snap(); W.getRoom('hall').catch(() => 0);
}
let orbit = 0; function titleCam(dt) { orbit += dt; const s = calm ? 0 : Math.sin(orbit * .10), p = innerWidth / innerHeight < .8; W.cam.shot(new V3(-1.1 + s * .7, 1.25, p ? 8.6 : 8.0), new V3(-.1 + s * .15, p ? 3.7 : 2.9, -1), p ? 44 : 50, 0, 3); }
async function begin(fresh) {
  if (busy) return; S.start(); S.fx('novocaso', { v: .8, jitter: 0 }); const old = caseFile.get(); $('title').hidden = true; if (!fresh && old?.began && !old.solved) { G = { ...blank(C.start), ...old }; const r = G.room === 'fachada' ? C.start : G.room; return travel(r); }
  G = blank(C.start); lastGoal = ''; W.resetParts(); state = 'intro'; let i = 0; const shots = [[[-2.6, 1.0, 10], [0, 3.6, -3], 44], [[3.4, 2.2, 3.6], [-.6, 3.1, -4], 46], [[1.25, 1.55, 3.0], [.3, 1.35, 4.1], 32], [[-.75, 1.62, 5.9], [.7, 2.2, -4], 46]];
  const next = () => { if (i >= C.intro.length) { G.began = true; save(); return travel(C.start, { from: null, at: [.4, 3.3, Math.PI] }).then(() => { $('hint').textContent = W.coarse ? 'Use o direcional para andar, arraste para olhar em volta e toque nos símbolos.' : 'Ande com WASD ou clique no chão. Arraste para olhar em volta e clique nos símbolos.'; $('hint').hidden = false; setTimeout(() => { $('hint').hidden = true; }, 11000); }); } const [e, l, f] = shots[i]; panel(i ? '' : C.chapter, i ? '' : C.title, C.intro[i++], [btn(i === C.intro.length ? 'Entrar no casarão' : 'Continuar', next, 'go', i === C.intro.length ? 'door' : 'next'), ...(i === 1 ? [btn('Pular', () => { i = C.intro.length; next(); }, 'half')] : [])]); W.cam.shot(new V3(...e), new V3(...l), f, lift(), 1.4); }; next();
}

// ---------- input ----------
const keys = new Set(), stick = { x: 0, y: 0, id: null };
addEventListener('keydown', e => {
  if (e.code === 'Escape') { if (bag.busy) return; if (menus.isOpen) menus.esc(); else if (state === 'bag' || state === 'exam') bag.esc(); else if (state === 'map') menus.leaveMap(); else if (state === 'look' || state === 'talk') { W.people.forEach(p => p.pose !== 'sleep' && p.actor.mo.express('neutral')); walkMode(); } else if (state === 'walk' && !busy) menus.pause(); return; }
  if (e.ctrlKey || e.metaKey || menus.isOpen) return; if (state === 'exam') { const d = { ArrowLeft: [-26, 0], ArrowRight: [26, 0], ArrowUp: [0, -26], ArrowDown: [0, 26] }[e.code]; if (d && e.target.tagName !== 'INPUT') { e.preventDefault(); W.studio.drag(...d); } if (e.code === 'Equal' || e.code === 'NumpadAdd') W.studio.zoom(1.2); if (e.code === 'Minus' || e.code === 'NumpadSubtract') W.studio.zoom(1 / 1.2); if (!(e.code === 'Enter' && e.target.tagName === 'BUTTON')) bag.hand.key(e.code); return; }
  if (state === 'look') { if (!(e.code === 'Enter' && e.target.tagName === 'BUTTON') && hands.key(e.code)) e.preventDefault(); return; }
  if (e.code === 'KeyM' && state === 'bag' && $('reveal').hidden) return void bag.hide(); if (e.code === 'KeyN' && state === 'map') return menus.leaveMap(); if (state !== 'walk') return; keys.add(e.code); if (/Arrow|Space/.test(e.code) && !(e.code === 'Space' && e.target.tagName === 'BUTTON')) e.preventDefault(); if (e.repeat || busy) return;
  if (e.code === 'KeyE') { const t = nearest(); if (t) use(t); } if (e.code === 'KeyM' || e.code === 'KeyC') bag.show(); if (e.code === 'KeyN') menus.map();
});
addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => keys.clear());
const pad = $('stick'), knob = pad.firstElementChild, moveStick = e => { if (e.pointerId !== stick.id) return; const r = pad.getBoundingClientRect(), R = r.width / 2; let x = (e.clientX - r.left - R) / (R * .7), y = (e.clientY - r.top - R) / (R * .7); const l = Math.hypot(x, y); stick.x = x; stick.y = -y; if (l > 1.5) { stick.x *= 1.5 / l; stick.y *= 1.5 / l; } const k = Math.min(1, l) / (l || 1); knob.style.transform = `translate(${x * k * R * .56}px, ${y * k * R * .56}px)`; };
pad.addEventListener('pointerdown', e => { stick.id = e.pointerId; pad.setPointerCapture(e.pointerId); $('hint').hidden = true; moveStick(e); }); pad.addEventListener('pointermove', moveStick); const endStick = e => { if (e.pointerId === stick.id) { stick.id = null; stick.x = stick.y = 0; knob.style.transform = ''; } }; pad.addEventListener('pointerup', endStick); pad.addEventListener('pointercancel', endStick); pad.addEventListener('lostpointercapture', endStick);
const canvas = $('c'), pts = new Map(); let pinch = 0, travelled = 0;
canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); travelled = pts.size > 1 ? 99 : 0; pinch = 0; if (typing) typing.end(); if (pts.size === 1) { if (state === 'look') hands.down(e.clientX, e.clientY); if (state === 'exam') bag.hand.down(e.clientX, e.clientY); } });
canvas.addEventListener('pointermove', e => { const p = pts.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY; travelled += Math.abs(dx) + Math.abs(dy); if (state === 'look') { if (pts.size === 1) hands.move(e.clientX, e.clientY, dx, dy); return; } if (state !== 'walk' && state !== 'exam') return; const T = state === 'exam' && W.studio; if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) T ? T.zoom(d / pinch) : W.cam.zoom(pinch / d); pinch = d; return; } if (T) return bag.hand.move(e.clientX, e.clientY, dx, dy); if (travelled > 7) { const k = .3 + options.cam * .14; W.dragging = true; W.dragAt = Date.now(); W.cam.orbit(dx * k, dy * k); } });
const up = e => { const p = pts.get(e.pointerId); pts.delete(e.pointerId); pinch = 0; if (!pts.size) W.dragging = false; const tap = e.type === 'pointerup' && travelled < 8; if (p && !pts.size && state === 'look') return hands.up(e.clientX, e.clientY, tap); if (p && !pts.size && state === 'exam') return bag.hand.up(e.clientX, e.clientY, tap); if (e.type === 'pointerup' && p && travelled < 8 && state === 'walk' && !busy) { const g = W.ground(e.clientX, e.clientY); if (g) { W.going = null; if (W.goTo(...g)) { const k = $('ping'); pingAt = [...W.path.at(-1)]; k.getAnimations().forEach(a => a.cancel()); k.animate([{ opacity: 1, scale: .4 }, { opacity: 0, scale: 1.6 }], { duration: calm ? 1 : 700 }); } } } };
let pingAt = null; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); canvas.addEventListener('contextmenu', e => e.preventDefault()); canvas.addEventListener('wheel', e => { e.preventDefault(); const z = Math.exp(Math.max(-120, Math.min(120, e.deltaY)) * .0014); if (state === 'walk') W.cam.zoom(z); else if (state === 'exam') W.studio.zoom(1 / z); }, { passive: false });
canvas.addEventListener('dblclick', () => { if (state === 'exam') W.studio.reset(); });
for (const [id, f] of [['bBag', () => bag.show()], ['bMap', () => menus.map()], ['bMenu', () => menus.pause()], ['goal', () => bag.show(G.ded.length || openDeds().length ? 'costurar' : 'itens')]]) $(id).addEventListener('click', () => { if (state === 'walk' && !busy && !bag.busy) { S.click(); f(); } });
$('act').addEventListener('click', () => { const t = nearest(); if (t) use(t); });

// ---------- frame ----------
const nearest = () => { const p = W.player.root.position; let best = null, bd = 1.9; for (const t of targets) { const d = Math.hypot(t.at[0] - p.x, t.at[2] - p.z); if (d < bd) { bd = d; best = t; } } return best; };
let lastNear = null; function drawMarks() { const near = nearest(), p = W.player.root.position, [w, h] = W.size(); for (const t of targets) { const q = W.project(t.at), D = t.kind === 'door' && W.room.META.doors.find(d => d.to === t.id), c = W.camera.position, y = D ? D.yaw * Math.PI / 180 : 0, front = !D || (c.x - t.at[0]) * Math.sin(y) + (c.z - t.at[2]) * Math.cos(y) > .1; /* seen from behind its own wall, a door has no marker */ const ok = front && q.ok && q.x > -20 && q.x < w + 20 && q.y > 100 && q.y < h + 10; t.b.style.visibility = ok ? '' : 'hidden'; if (ok) t.b.style.transform = `translate(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px)`; if (ok) { const s = t.b.lastChild, half = (s._w ||= s.offsetWidth) / 2 + 8; s.style.marginLeft = (q.x < half ? half - q.x : q.x > w - half ? w - half - q.x : 0) + 'px'; } t.b.classList.toggle('near', t === near); t.b.classList.toggle('far', Math.hypot(t.at[0] - p.x, t.at[2] - p.z) > 3.2); } if (near !== lastNear) { lastNear = near; const A = $('act'); A.hidden = !near; if (near) { A.className = near.kind; A.replaceChildren(el('i', '', icon(ICON[near.kind])), el('span', '', VERB[near.kind], el('small', '', near.b.getAttribute('aria-label')))); if (!W.coarse) A.append(el('kbd', '', 'E')); } } if (pingAt) { const q = W.project([pingAt[0], 0, pingAt[1]]); $('ping').style.transform = `translate(${q.x}px,${q.y}px)`; } }
const hidden = () => !peek && ['bag', 'map', 'pause', 'news'].includes(state); // nothing moves behind a full screen
function frame(dt) {
  fade += Math.sign(fadeTo - fade) * Math.min(Math.abs(fadeTo - fade), dt * 3); W.ink.mat.uniforms.fade.value = fade; S.tick(); motes.tick(dt); hands.tick(dt); if (state === 'exam') return bag.tick(dt); if (!W.room || hidden()) return; if (state === 'walk') G.time += dt; const k = c => keys.has(c) ? 1 : 0, on = state === 'walk' && !busy; W.input.x = on ? stick.x + k('KeyD') + k('ArrowRight') - k('KeyA') - k('ArrowLeft') : 0; W.input.y = on ? stick.y + k('KeyW') + k('ArrowUp') - k('KeyS') - k('ArrowDown') : 0; W.input.run = keys.has('ShiftLeft') || keys.has('ShiftRight'); if (state !== 'walk') keys.clear();
  if (state === 'title') titleCam(dt); if (turnTo !== null && W.player) { const a = W.player, d = Math.atan2(Math.sin(turnTo - a.heading), Math.cos(turnTo - a.heading)); a.heading += d * (1 - Math.exp(-dt * 11)); moveArms(dt); } W.tick(dt); if (state === 'walk') drawMarks();
}
(async () => {
  try {
    W = createWorld(canvas, calm); W.onStep = () => S.step(W.player.speed > 2); W.onThunder = () => S.thunder(); W.onDoor = to => { if (state === 'walk' && !busy) travel(to); }; addEventListener('resize', () => { W.resize(); if (state === 'exam' || state === 'bag') bag.layout(); else if (state !== 'walk' && !$('panel').hidden) W.cam.s.wantShift = lift(); }); W.resize(); menus.apply(); fade = 1; for (const t of document.querySelectorAll('[data-ic]')) t.prepend(icon(t.dataset.ic)); for (const k of ['pointerdown', 'pointerup', 'keydown']) addEventListener(k, () => S.start(), { capture: true }); addEventListener('visibilitychange', () => { if (document.hidden && G.began && !G.solved) save(); });
    if (!params.has('bare')) await title(); $('load').hidden = true; window.__p = { W, C, S, hands, motes, frame, render: W.render, get G() { return G; }, set G(v) { G = v; }, travel, look, talk, bag, menus, options, begin, title, finale, face, speak, accuse, walkMode, wear, dark, THREE, get state() { return state; }, set state(v) { state = v; } };
    if (still) return; let last = 0; const loop = t => { requestAnimationFrame(loop); const raw = (t - last) / 1000; last = t; const dt = Math.min(.05, raw || .016); if (raw < .5) W.pace(raw); frame(dt); if (peek || !['bag', 'map', 'news'].includes(state)) W.render(); }; requestAnimationFrame(loop);
  } catch (e) { console.error(e); $('load').hidden = true; $('err').hidden = false; $('err').textContent = 'Não consegui montar o casarão neste navegador. Atualize o navegador ou abra em outro aparelho.'; }
})();
