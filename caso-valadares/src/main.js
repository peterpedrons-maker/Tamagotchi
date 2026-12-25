import './handoff.js';
import { createMouse } from './ui/mouse.js';
import { invite } from './ui/install.js';
import { createGuide } from './ui/guide.js';
import { CASE as C, CASES, take } from './data/cases.js';
import * as THREE from 'three';
import { createDirector } from './engine/director.js';
import { createWorld } from './engine/world.js';
import { createSound } from './engine/sound.js';

import { $, el, icon, emblem, btn, tool, pic, onClick } from './ui/kit.js';
import { blank, caseFile, best, options, keeps, forget, saveOptions } from './save.js';
import { POSES } from './engine/poses.js';
import { createCoat } from './ui/coat.js';
import { createMotes } from './ui/motes.js';
import { createHands } from './hands.js';
import { createMenus } from './ui/menus.js';
import { createPlan } from './ui/plan.js';
import { createPrizes } from './ui/prizes.js';
import { createFilm } from './film.js';
import { createStory } from './story.js';
import { createLamp } from './ui/lamp.js';
import { createPlates, benches } from './ui/plates.js';
import { createBerths } from './ui/berths.js';
import { createStops } from './stops.js';
import { createHonor } from './honor.js';
import { createOffice } from './office.js';
import { createClock, COST } from './clock.js';
import { createShades } from './engine/shades.js';
import { createBrolly } from './engine/brolly.js';

const V3 = THREE.Vector3, params = new URLSearchParams(location.search), calm = matchMedia('(prefers-reduced-motion: reduce)').matches, still = params.has('still');
const S = createSound(); S.tape = C.tape || ''; let W, prizes; onClick(() => S.click());

// ---------- progress ----------
let G = blank(C.start), hub = false; /* hub: she is at the office, and the case waits */ const save = () => { if (hub) return; caseFile.set(G); prizes?.check(G); };
const has = id => G.clues.includes(id) || G.notes.includes(id), entry = id => C.clues[id] || C.notes[id] || office.secrets[id], ready = id => !C.clues[id]?.after || G.done[id], name = id => { const e = entry(id); return G.done[id] && e.item || e.title; };
// what the bag, the menus and this file share
const X = { C, S, calm: calm || still, has, entry, ready, name, save, toast, overlay, goal, get G() { return G; }, get W() { return W; }, get state() { return state; }, begin: (f, id) => begin(f, id), title: () => title(), travel: r => travel(r), gain: (k, i, q) => gain(k, i, q), walkTo: (r, at, who) => walkTo(r, at, who), bagBack() { state = 'walk'; }, wear: on => wear(on) };
const motes = X.motes = createMotes(calm || still);
const bag = X.bag = createCoat(X); prizes = X.prizes = createPrizes(X); const clock = X.clock = createClock(X), story = X.story = createStory(X), menus = X.menus = createMenus(X), plan = createPlan(X), lamp = benches(createLamp(X), createPlates(X), createBerths(X), C), stops = X.stops = createStops(X); Object.defineProperty(X, 'hub', { get: () => hub }); const honor = createHonor(X); X.honor = honor; const office = X.office = createOffice(X); let film = null;
let toastT; function toast(t, id) { const T = $('toast'); T.replaceChildren(...(id ? [bag.thumb(id)] : []), el('span', '', t)); T.classList.toggle('pic', !!id); T.onclick = id && C.clues[id] ? () => { if (state === 'walk' && !busy) { T.hidden = true; bag.exam(id, G.clues, null); } } : null; T.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { T.hidden = true; }, 3600); }
const badge = () => { const n = bag.fresh(); $('badge').hidden = !n; $('badge').textContent = n; };
function gain(kind, id, quiet) { if (!id || G[kind].includes(id)) return false; G[kind].push(id); save(); badge(); if (kind === 'clues') pending = id; if (!quiet) { kind === 'clues' ? notice(id) : toast((kind === 'clues' ? 'Nova prova: ' : 'Anotado: ') + name(id), id); S.found(kind === 'clues'); } return true; }
const hid = [], taken = () => { W.taken([...office.data.secrets, ...G.clues.filter(id => !C.kit.late.includes(id) || G.done[id])]); const o = W.room?.nodes.item_pratinho; if (o && G.dark !== 2) o.visible = false; for (const n of hid.splice(0)) n.visible = true; for (const n of C.hide?.[W.room?.name]?.(G) || []) if (W.room.nodes[n]) { W.room.nodes[n].visible = false; hid.push(W.room.nodes[n]); } }, gone = id => W.takeable(id) && G.clues.includes(id) && (!C.kit.late.includes(id) || G.done[id]);

// ---------- screens on top of the walk ----------
function overlay(kind, node, on) { if (on) { hush(); $('toast').hidden = true; if (state === 'walk') { W.stop(); HUD(false); } if (kind !== 'pause') menus.isOpen && menus.esc(); state = kind; if (node) node.hidden = false; } else { if (node) node.hidden = true; state = 'walk'; if (W.mode === 'walk') { HUD(true); marks(); goal(); badge(); } } }

// ---------- the case so far ----------
const short = () => Math.max(0, honor.need() - G.clues.length), plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
function objective() { if (!hub && G.met.includes('barros')) { const t = purpose(); return t.startsWith('Descubra') ? `${t.endsWith(')') ? t.slice(0, -1) + ';' : t + ' ('}${t.endsWith(')') ? ' ' : ''}${short() ? `${short() === 1 ? 'falta' : 'faltam'} ${plural(short(), 'prova', 'provas')} para poder acusar` : 'já dá para acusar'})` : t; } return purpose(); }
function purpose() { return hub ? office.goal() : C.goal ? C.goal(G) : !G.rooms.includes('hall') ? 'Siga até a porta do casarão' : G.dark === 1 ? 'Religue a luz da casa' : !G.met.includes('barros') ? `Fale com o Inspetor Barros, ${story.where('barros').replace(' de entrada', '')}` : 'Descubra quem levou a Estrela de Minas'; }
let lastGoal = ''; function goal(flash) { const t = objective(), base = t.replace(/ \(.*/, ''); $('goalText').textContent = t; if ((flash || base !== lastGoal) && lastGoal && !calm && !still) $('goal').animate([{ transform: 'translateX(-10px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'ease-out' }); lastGoal = base; }

// ---------- fade ----------
let fade = 0, fadeTo = 0; const wait = ms => new Promise(r => setTimeout(r, still ? 0 : ms)); async function dark(on) { fadeTo = on ? 1 : 0; if (still) fade = fadeTo; await wait(on ? 420 : 200); }

// ---------- dialogue panel ----------
let typing = null;
function say(p, text, onDone, dur = 0) { // dur: how long the voice takes; the letters keep pace with it
  clearInterval(typing?.t); const a = el('span', '', ''), b = el('span', '', text); b.style.opacity = 0; p.replaceChildren(a, b); let n = 0; const step = { calma: 1, normal: 2, ja: 9999 }[options.speed], end = () => { clearInterval(typing?.t); typing = null; p.textContent = text; onDone?.(); };
  if (calm || still || step > 99) return end(); const pace = dur && step === 2 ? Math.max(1, text.length / (dur * .94) * .034) : step, t0 = performance.now(); typing = { end, t: setInterval(() => { n = dur && step === 2 ? Math.floor((performance.now() - t0) / 34 * pace) : n + step; if (n >= text.length) return end(); a.textContent = text.slice(0, n); b.textContent = text.slice(n); }, 34) };
}
function panel(title, sub, text, buttons, after, dur) {
  const P = $('panel'); P.hidden = false; const p = el('p'), o = el('div', 'opts', ...buttons), body = el('div', 'body', p, o); P.replaceChildren(...(title ? [el('h2', 'plate', title, sub ? el('small', '', sub) : null)] : []), body); P.onclick = e => { if (typing && !e.target.closest('button')) typing.end(); }; const more = () => P.classList.toggle('more', body.scrollHeight - body.scrollTop - body.clientHeight > 14); body.onscroll = more; more(); say(p, text, () => { after?.(); more(); }, dur); return { p, o, more };
}
const closePanel = () => { clearInterval(typing?.t); typing = null; S.shut(); $('panel').hidden = true; if (W) W.cam.s.wantSide = 0; };
// a phone on its side: the panel sits on the right and the picture moves left; otherwise the panel is below and the picture moves up
const SHORT = matchMedia('(max-height:520px) and (min-aspect-ratio:5/4)');
const lift = () => { const P = $('panel'), h = P.offsetHeight || 0; if (W) W.cam.s.wantSide = SHORT.matches && h ? (innerWidth - P.offsetLeft) / innerWidth / 2 : 0; if (SHORT.matches) return 0; return Math.min(.27, (h + 14) / innerHeight / 2); };

// ---------- walking around ----------
let state = 'load', targets = [], busy = false;
const HUD = on => { $('hud').hidden = !on; $('stick').hidden = !on; $('marks').hidden = !on; $('guide').hidden = !on || !options.easy; document.body.classList.toggle('hub', hub); if (!on) { $('hint').hidden = true; $('act').hidden = true; } };
function walkMode() { state = 'walk'; W.staged = false; if (X.worn) { W.player.fig.own.flap.value = 0; W.player.setPose('stand'); W.glance = null; turnTo = null; } if (state !== 'title') shelter(true); hands.stop(); $('tip').hidden = true; closePanel(); S.near(false); if (!hands.playing) S.home(); W.mode = 'walk'; if (W.film.on) { W.film.end(); W.player.mo.talk(0); W.player.mo.listen(false); W.partner?.mo.listen(false); W.cam.s.yaw = W.player.heading + Math.PI + .3; } W.partner = null; W.torch = null; W.player.root.visible = true; W.cam.walk(); taken(); HUD(true); marks(); goal(); badge(); }
/** Leaves a close-up or a talk; whatever was found there is put away first, for all to see. */
let pending = null; function leave() { const id = pending; pending = null; if (!id) return walkMode(); stow(id); }
const ICON = { secret: 'hand', ear: 'ear', clue: 'lens', look: 'help', talk: 'talk', door: 'door' }, VERB = { secret: 'Olhar', desk: 'Ver', ear: 'Escutar', clue: 'Examinar', look: 'Olhar', talk: 'Falar', door: 'Entrar' };
const verb = t => t.kind === 'desk' && t.id === 'telefone' ? 'Atender' : t.kind === 'door' && hub ? 'Sair' : VERB[t.kind];
/** with the stethoscope: who is on the other side of a door */
const behind = to => { if (!honor.has('estetoscopio')) return ''; const L = Object.keys(C.people).filter(w => story.place(w) === to).map(w => C.people[w].name.replace('Inspetor ', '')); return L.length ? `: ${L.join(', ')}` : ': ninguém'; };
/** with the miner's lamp: how much evidence a place still holds */
const remain = () => Object.keys(W.room.META.spots).filter(id => { const c = C.clues[id]; return c && !G.clues.includes(id) && (!c.dark || G.dark === 2) && ripe(id); }).length, ripe = id => !C.later?.[id] || C.later[id](G); // what is not there yet
function marks() {
  const M = $('marks'); M.replaceChildren(); targets = []; lastNear = undefined; const R = W.room.META;
  const add = (kind, id, label, at, seen) => { const b = el('button', `mk ${kind}${seen ? ' seen' : ''}`); b.type = 'button'; b.append(el('i', '', icon(kind === 'desk' ? office.spots[id][0] : ICON[kind])), el('span', '', label)); b.setAttribute('aria-label', label); M.append(b); const t = { kind, id, at, b }; b.addEventListener('click', () => use(t)); targets.push(t); };
  if (hub) { for (const [id, s] of Object.entries(R.spots)) if (office.spots[id]) add('desk', id, office.spots[id][1], s.at); for (const d of R.doors) add('door', d.to, 'Pegar um caso', [d.at[0], d.at[1] + .1, d.at[2]]); return; }
  for (const [id, s] of Object.entries(R.spots)) if (office.secrets[id] && !office.data.secrets.includes(id)) add('secret', id, 'Tem alguma coisa aqui', s.at);
  for (const [id, s] of Object.entries(R.spots)) { const c = C.clues[id], l = C.looks[id]; if (!ripe(id)) continue; if (c) { if (!gone(id) && (!c.dark || G.dark === 2)) add('clue', id, c.title, s.at, G.clues.includes(id) && ready(id)); } else if (l) add('look', id, l[0], s.at, G.looked.includes(id)); }
  for (const p of W.people) if (C.people[p.id] && p.pose !== 'sleep') add('talk', p.id, C.people[p.id].name, [p.at[0], 1.78, p.at[2]]);
  for (const d of R.doors) { if (story.talkIn(d.to)) { const y = d.yaw * Math.PI / 180; add('ear', d.to, 'Vozes atrás da porta', [d.at[0] + Math.sin(y) * .12 + Math.cos(y) * .42, 1.02, d.at[2] + Math.cos(y) * .12 - Math.sin(y) * .42]); } add('door', d.to, C.rooms[d.to] + behind(d.to), [d.at[0], d.at[1] + .1, d.at[2]]); }
}
function use(t) {
  if (state !== 'walk' || busy) return; const p = W.player.root.position, d = Math.hypot(t.at[0] - p.x, t.at[2] - p.z), go = () => { if (state !== 'walk') return; W.stop(); t.kind === 'desk' ? office.use(t.id) : t.kind === 'door' ? hub ? office.map() : travel(t.id) : t.kind === 'ear' ? story.listen(t.id) : t.kind === 'talk' ? talk(t.id) : look(t.id); };
  if (t.kind === 'talk') { const q = W.people.find(q => q.id === t.id); if (q?.walk) { W.halt(q); t.at = [q.at[0], 1.78, q.at[2]]; } } if (d < (t.kind === 'door' || t.kind === 'ear' ? 1.0 : 1.9) || W.going === t) return go(); W.going = t; const q = W.people.find(q => q.id === t.id); let [x, , z] = t.at; const D = t.kind === 'door' && W.doors.find(t.id); if (D && !D.sill[1]) { const y = D.yaw * Math.PI / 180; x = D.sill[0] + Math.sin(y) * .70; z = D.sill[2] + Math.cos(y) * .70; } if (q) { const y = q.yaw * Math.PI / 180; x += Math.sin(y) * .95; z += Math.cos(y) * .95; } W.goTo(x, z, () => { W.going = null; go(); });
}
async function travel(to, opt = {}) {
  if (busy) return; const no = !opt.stage && C.shut && C.rooms[W.room?.name] && clock.shut(to); if (no) { S.fx('trinco', { v: .7 }); return toast(no); } busy = true; const from = W.room?.name, wet = umbrella && !opt.stage; HUD(false); if (umbrella && !wet) rain(false); closePanel(); hands.left(); const D = from && !opt.stage && !still && W.doors.find(to), by = D && D.sill, here = W.player?.root.position; let slow;
  if (D && W.mode === 'walk' && Math.hypot(by[0] - here.x, by[2] - here.z) < (by[1] ? 3.4 : 1.7)) await W.doors.open(D, () => S.fx(from === 'fachada' ? 'portasai' : 'porta', { v: .9 }), wet && brolly?.on ? POSES.umbrella.R : null); else S.fx(from && from !== 'fachada' ? 'porta' : 'portasai', { v: .9 }); await dark(true); if (umbrella) rain(false); slow = setTimeout(() => loading(to), 450);
  try { if (!opt.stage) { if (from && from !== to && C.rooms[from]) clock.spend(COST.door); story.pass(from, to); opt.cast = story.cast(to, (await W.getRoom(to)).META); stops.ride(to); } else { G.dark = G.dark && 2; } await W.enter(to, { from, done: G.done, ...opt }); clock.light(to); story.lights(); } catch (e) { console.error(e); W.doors.end(); clearTimeout(slow); $('load').hidden = true; busy = false; dark(false); toast('Não consegui abrir este cômodo. Tente de novo.'); if (W.room) walkMode(); return; }
  clearTimeout(slow); $('load').hidden = true; W.going = null; if (!opt.stage) { S.room(to); S.cast(...W.people.filter(p => C.people[p.id] && p.pose !== 'sleep').map(p => p.id)); } G.room = to; if (!opt.stage) { forced = story.interrupt(to); if (W.dark) sayDark(); if (!G.rooms.includes(to)) G.rooms.push(to); save(); } taken(); busy = false; dark(false); if (!opt.stage) { if (to === 'fachada') { shades ||= createShades(W.room, calm); rain(true, false); } walkMode(); banner(C.rooms[to], honor.has('lanterna') ? remain() ? `A lanterna mostra: ainda há ${plural(remain(), 'prova', 'provas')} aqui` : 'A lanterna mostra: nada mais aqui' : ''); } preload();
}
/** To the office, from a case, the title or the morning paper. */
async function desk() {
  if (busy) return; await asked(); if (busy) return; if (due()) await overture(); S.start(); wide.enter(); if (!hub && G.began && !G.solved) save(); busy = true; HUD(false); if (umbrella) rain(false); closePanel(); hands.left(); S.fx('porta', { v: .8 }); await dark(true); $('title').hidden = true; const slow = setTimeout(() => loading('escritorio'), 450);
  try { W.dark = S.still = false; await W.enter('escritorio', { from: 'rua', cast: [] }); hub = true; clock.light('escritorio'); tidy(); } catch (e) { console.error(e); clearTimeout(slow); busy = false; return title(); }
  clearTimeout(slow); $('load').hidden = true; W.going = null; S.room('escritorio'); office.enter(); if (grand) { grand = false; await nameplate(); } else { busy = false; dark(false); walkMode(); banner(office.name); } const soon = { cap1: ['fachada', 'hall'], cap2: ['praca', 'recepcao'], cap3: ['portaria', 'enfermaria'], cap4: ['bagagem', 'copa'] }[office.next]; W.getRoom(soon[0]).then(() => W.getRoom(soon[1])).catch(() => 0);
}
/** The opening scene: the party, the photograph, the empty chair. The title of the game comes over the office, and the telephone is already ringing. */
const due = () => !!film && !calm && !still && !office.data.calls.length && !office.data.opened; let grand = false; async function overture() {
  busy = true; HUD(false); closePanel(); hands.left(); S.start(); wide.enter(); S.fx('novocaso', { v: .5, jitter: 0 }); await dark(true); $('title').hidden = true; const slow = setTimeout(() => { loading(''); }, film.ready ? 5000 : 350);
  try { await film.stock(); state = 'opening'; clearTimeout(slow); $('load').hidden = true; cine(true); const P = film.play(); if (office.data.opened !== undefined || options.opening) film.ask(); while (film.on && film.scene < 0) await wait(20); await wait(120); dark(false); await P; office.data.opened = 1; office.store(); options.opening = 1; saveOptions(); grand = true; } catch (e) { console.error(e); clearTimeout(slow); $('load').hidden = true; }
  fade = fadeTo = 1; W.ink.mat.uniforms.fade.value = 1; document.getElementById('veil').hidden = true; cine(false); state = 'cut'; busy = false;
}
/** What a closed case leaves behind, once, between the morning paper and the office. `who` was arrested in place of the culprit. */
let stale = []; const tidy = () => { W.forget(stale.filter(n => !C.rooms[n] && !['fachada', 'escritorio'].includes(n))); stale = []; };
async function passage(id, who, again) {
  if (!film?.passages.has(id) || !again && (calm || still || office.data.passed?.[id])) return;
  busy = true; HUD(false); closePanel(); await dark(true); $('title').hidden = true; let slow = setTimeout(() => loading(''), 900);
  stale = film.passages.of(id, who).sets; try { state = 'opening'; const P = film.pass(id, who, () => { clearTimeout(slow); $('load').hidden = true; cine(true); if (again) film.ask(); }); while (!film.on && !$('load').hidden) await wait(20); let i = 0; while (!(film.on && film.scene >= 0) && i++ < 3000) await wait(20); await wait(60); dark(false); await P; } catch (e) { console.error(e); clearTimeout(slow); $('load').hidden = true; }
  (office.data.passed ||= {})[id] = 1; office.store(); fade = fadeTo = 1; W.ink.mat.uniforms.fade.value = 1; $('veil').hidden = true; cine(false); state = 'cut'; busy = false;
}
/** The office at night, the telephone, the name of the game; then the walk begins without a cut. */
async function nameplate() {
  const N = $('nameplate'), a = W.player; state = 'opening'; cine(true); W.mode = 'close'; a.root.visible = true; a.place(.30, 0, .55, 2.35); W.cam.shot(new V3(1.62, 1.28, -.05), new V3(2.02, 1.10, -1.15), 40, 0, 3); W.cam.snap(); busy = false; dark(false); S.fx('telefone', { v: 1, jitter: 0, air: .2 }); W.cam.shot(new V3(1.25, 1.42, .75), new V3(1.95, 1.22, -1.15), 44, 0, .8);
  N.hidden = false; await wait(calm ? 1200 : 3300); N.classList.add('off'); setTimeout(() => { N.hidden = true; N.classList.remove('off'); }, 700); cine(false); walkMode(); W.cam.s.yaw = a.heading + Math.PI + .25; W.cam.s.k = 1.6; banner(office.name);
}
/** From the map: go to a room, then walk to a point of it or up to someone. */
async function walkTo(room, at, who) { if (W.room?.name !== room) await travel(room); if (state !== 'walk' || busy) return; const t = who && targets.find(t => t.kind === 'talk' && t.id === who); if (t) use(t); else if (at) { W.going = null; W.goTo(...at); } }
/** The red thread on the map: where she has walked, every half metre or so. */
function thread() { if (W.staged) return; const r = G.rooms.indexOf(W.room.name), p = W.player.root.position, T = G.trail, l = T[T.length - 1], x = Math.round(p.x * 100), z = Math.round(p.z * 100); if (r < 0 || l && l[0] === r && Math.hypot(l[1] - x, l[2] - z) < 45) return; T.push([r, x, z]); if (T.length > 220) T.shift(); }
function loading(to) { const t = to === 'escritorio' ? 'Subindo a escada da padaria…' : C.tips[Math.floor(Math.random() * C.tips.length)]; $('load').replaceChildren(...(to ? [pic('rooms', to, 'bg')] : []), el('div', 'in', emblem(), el('h2', '', to ? C.rooms[to] || office.name : C.title), el('i', 'bar', el('b')), el('p', '', t))); progress(loaded); $('load').hidden = false; }
let loaded = 0; const progress = f => { loaded = f; const b = document.querySelector('#load .bar b'); if (b) b.style.width = Math.round(12 + 88 * f) + '%'; };
const cine = on => document.body.classList.toggle('cine', on);
let banT; function banner(t, sub = '') { const b = $('banner'); b.replaceChildren(el('span', '', t), ...(sub ? [el('small', '', sub)] : [])); b.hidden = false; clearTimeout(banT); banT = setTimeout(() => { b.hidden = true; }, still ? 1 : 2600); }
let pre = false; async function preload() { if (pre || still || hub) return; pre = true; await wait(1500); for (const r of W.room.META.doors.map(d => d.to)) if (!W.rooms[r]) { try { const m = await W.getRoom(r); await W.foresee(m); for (const p of m.META.people) await W.getActor(p.id); for (const w of Object.keys(C.people)) if (story.place(w) === r) await W.getActor(w); } catch { /* retried on entry */ } await wait(400); } pre = false; }

// ---------- close-ups ----------
const late = id => C.kit.late.includes(id), canTake = id => W.takeable(id) && (!late(id) || G.done[id]);
let tipT; function tip(t) { $('tip').textContent = t; $('tip').hidden = false; clearTimeout(tipT); tipT = setTimeout(() => { $('tip').hidden = true; }, 7500); }
function look(id) { $('notice').hidden = true;
  const s = W.room.META.spots[id], c = C.clues[id], l = C.looks[id]; state = 'look'; HUD(false); W.mode = 'close'; W.player.root.visible = false; hands.start(id, s); if (outside()) { umbrella = false; brolly?.show(false); }
  if (office.secrets[id]) { const s = office.secrets[id]; S.grab(id); panel(s.title, '', s.text, [btn('Guardar no bolso', () => { office.keep(id); pending = id; leave(); }, 'go', 'bag'), btn('Deixar aí', leave, 'half')]); }
  else if (!c) { if (!G.looked.includes(id)) { G.looked.push(id); clock.spend(COST.look); save(); } S.tap(); const bed = clock.bed(id); const words = typeof l[1] === 'function' ? l[1](G) : l[1]; panel(l[0], '', id === 'chave' ? G.dark === 1 ? l[3] : l[1] : G.done[id] && l[2] || words, [...(bed ? clock.options().map(([t, to, ic], i) => btn(t, () => clock.rest(to, bed, C.clock.wake), i ? 'half' : 'go', ic)) : []), ...(id === C.bench && lamp.can ? [btn(lamp.ask, () => { closePanel(); hands.stop(); W.mode = 'walk'; lamp.show(leave); }, 'go', 'bulb')] : []), btn('Voltar', leave, 'half')]); }
  else { const fresh = !G.clues.includes(id); if (gain('clues', id, true)) { S.found(true); clock.spend(COST.clue); } else S.grab(id); cluePanel(id, fresh); }
  if (!G.tip && !still) { G.tip = 1; save(); tip(W.coarse ? 'Use os dedos: arraste para espiar de lado, e mexa no que parecer solto.' : 'Use o mouse: arraste para espiar de lado, e mexa no que parecer solto.'); }
  aim(id, s, [0, 0]);
}
function cluePanel(id, fresh) {
  const c = C.clues[id], opts = canTake(id) ? [btn('Examinar na mão', () => { closePanel(); hands.stop(); W.mode = 'walk'; bag.exam(id, G.clues, leave); }, '', 'lens'), btn('Guardar no bolso', () => { pending = id; leave(); }, 'go', 'bag')] : [btn(fresh ? 'Guardar a foto' : 'Voltar', leave, fresh ? 'go' : 'half', fresh ? 'bag' : undefined)];
  panel(name(id), canTake(id) ? fresh ? 'Nova prova' : C.rooms[c.room] : fresh ? 'Vai uma foto para o casaco' : C.rooms[c.room], G.done[id] && c.after || c.text, opts);
}
// something moved for good, or a toy was set going
function opened(id, on) {
  const c = C.clues[id], l = C.looks[id]; if (c) { setTimeout(() => S.found(true), 260); G.seen = (G.seen || []).filter(x => x !== id); pending = id; cluePanel(id, true); badge(); } else { if (id === 'chave') story.restore(); panel(l[0], '', on === false ? l[1] : l[2], [btn('Voltar', leave, 'half')]); } save(); W.cam.s.wantShift = lift();
}
const WIDE = { vale: 1.35, luvas: 1.3, sonifero: 1.25, foto: 1.1, bandeja: 1.15 }, EYE = { gato: [[-2.32, .62, 1.85], [-2.78, .2, .72]], cama: [[-1.85, 1.62, .02], [-3.05, .66, -.92]] };
// leaning lets you peep past the edge of things
function aim(id, s, [a, b]) { const e = G.done[id] && C.near?.[id] || EYE[id], eye = new V3(...(e?.[0] || s.eye)), at = new V3(...(e?.[1] || s.look)), d = eye.clone().sub(at), r = d.length(), y = Math.atan2(d.x, d.z) + a, p = Math.max(-1.3, Math.min(1.45, Math.asin(d.y / r) + b)); W.torch = s.at; if (a || b) eye.set(at.x + Math.sin(y) * Math.cos(p) * r, at.y + Math.sin(p) * r, at.z + Math.cos(y) * Math.cos(p) * r); W.cam.shot(eye, at, (e?.[2] || s.fov) * (WIDE[id] || 1.1), lift(), a || b ? 9 : 4); }
/** a thing that will not be moved yet says why, once per try */
const held = id => { const t = !G.done[id] && C.lock?.[id]?.(G, story.place); if (!t) return ''; S.wrong(); const c = C.clues[id]; $('panel').querySelector('.body p').textContent = t; W.people.find(p => p.id === 'jussara' && id === 'caixao')?.actor.mo.express('sad'); if (c && id === 'papagaio') S.fx('bate', { v: .5 }); return t; };
const hands = createHands(X, { aim, opened, held });

// ---------- the coat ----------
// Íris turns to us, looks down, takes the lapel and swings one side of the coat open; the hem trails behind the hand.
// ui/coat.js then lets the lining grow into the inventory, and shrinks it back before she closes up.
const WIDE_OPEN = 1.72, sm = (a, b, t) => { const u = Math.max(0, Math.min(1, (t - a) / (b - a))); return u * u * (3 - 2 * u); }, bell = (a, b, c, t) => sm(a, b, t) * (1 - sm(b, c, t));
const swingUp = t => sm(0, .50, t) * 1.07 - .09 * sm(.44, .78, t) + .02 * sm(.74, 1, t); // past the mark, back, and still
let turnTo = null, peek = false, coat = null, facing = 0, lastWorn = -1e9; const hem = { a: 0, v: 0, was: 0, wave: 0, drag: 0 };
const mixPose = (a, b, u) => ({ ...Object.fromEntries(['at', 'hand', 'palm'].map(k => [k, a[k].map((v, i) => v + (b[k][i] - v) * u)])), curl: a.curl + (b.curl - a.curl) * u, thumb: a.thumb + (b.thumb - a.thumb) * u, lift: 1 });
const spun = (o, k, r = 1, t = -o.flap.value + hem.drag * .35) => { const hx = o.hinge.value.x / k, x = (POSES.edge.at[0] - hx) * r, z = POSES.edge.at[2] * r; return [hx + Math.cos(t) * x - Math.sin(t) * z, Math.sin(t) * x + Math.cos(t) * z]; }; // where a point of the open side is, seen from above
const WRIST = [.160, .246]; // where the left wrist is while the coat is closed: outside the cloth, fingers round the edge
function holdCoat(grab, swing, hip) { // 0..1 each: hand on the edge, side swung open, other hand on the hip
  const a = W.player, o = a.fig.own, P = a.mo.getPose(); if (!P?.live) return; o.flap.value = Math.max(0, swing) * WIDE_OPEN;
  // hand, wrist and cloth turn as one round the hinge, so the arm always stays on the outside: in front at first, behind the lining once it is open
  const hx = o.hinge.value.x / a.fig.kh, t = -o.flap.value + hem.drag * .35, c = Math.cos(t), s = Math.sin(t), rot = (x, z) => [c * x - s * z, s * x + c * z], [x, z] = rot(WRIST[0] - hx, WRIST[1]), E = POSES.edge, vec = v => { const [u, w] = rot(v[0], v[2]); return [u, v[1], w]; }, u = Math.min(1, swing);
  const held = { at: [hx + x, E.at[1] + .02 * bell(0, .5, 1, swing), z], hand: vec(E.hand), palm: vec(E.palm), curl: E.curl, thumb: E.thumb }, L = mixPose(POSES.hang, held, grab); L.at[2] += .07 * bell(0, .5, 1, grab); L.at[1] += .035 * bell(.15, .55, 1, grab);
  Object.assign(P.L, L, { pole: [.85 - .50 * u, -.30 + .12 * u, -.55 - .45 * u] }); Object.assign(P.R, mixPose(POSES.hang, POSES.hip, hip), { pole: [.55 + .41 * hip, -.55 + .57 * hip, -.6 + .32 * hip] });
}
function trail(dt) { // the hem is a pendulum hung from the hand; its speed makes the cloth ripple
  const o = W.player.fig.own, f = o.flap.value, v = dt > 0 ? (f - hem.was) / dt : 0; hem.was = f; for (let i = 0, h = dt / 3; i < 3; i++) { hem.v += ((f - hem.a) * 92 - hem.v * 8.5) * h; hem.a += hem.v * h; } hem.a = Math.max(0, hem.a); hem.drag += (Math.max(-.5, Math.min(.5, v * .085)) - hem.drag) * (1 - Math.exp(-dt * 13)); hem.wave += (Math.min(.030, (Math.abs(v) + Math.abs(hem.v)) * .0052) - hem.wave) * (1 - Math.exp(-dt * 6)); o.flow.value.set(hem.a, hem.wave, o.flow.value.z + dt * 9, hem.drag);
}
const COAT = { // seconds; every move overlaps the next one
  open: { d: 1.72, at: t => { turnTo = facing - .13 * bell(.05, .34, .62, t) + .24 * sm(.40, 1.05, t); holdCoat(sm(.10, .46, t), swingUp(Math.max(0, (t - .44) / .92)), sm(.34, .92, t)); },
    cues: [[0, () => { coatCam('gesture'); gaze('edge'); }], [.40, () => S.fx('abrecasaco', { v: 1 })], [.74, () => { gaze('us'); W.player.mo.express('happy'); }], [1.16, () => { coatCam('lining'); gaze('lining'); }]] },
  close: { d: 1.06, at: t => { turnTo = facing + .24 * (1 - sm(.10, .60, t)); holdCoat(1 - sm(.66, 1.0, t), 1 - sm(.06, .60, t) - .03 * bell(0, .06, .14, t), 1 - sm(.24, .74, t)); },
    cues: [[0, () => { coatCam('gesture', 7); gaze('edge'); }], [.12, () => S.fx('fechacasaco', { v: .9 })], [.56, () => { gaze('us'); }], [.72, () => { W.glance = null; W.mode = 'walk'; W.cam.walk(); }]] },
};
// ---------- putting a find away ----------
// She holds it up, opens the coat just enough, slips it into the inside pocket, lets the coat fall shut and pats it.
let prop = null; const carry = () => { if (!prop) return; const B = W.player.fig.B, a = new V3(), b = new V3(); W.player.root.updateMatrixWorld(true); B['finger2-3.R'].getWorldPosition(a); B['finger1-3.R'].getWorldPosition(b); const y = facing, k = prop.u, n = prop.node; a.add(b).multiplyScalar(.5); n.position.set(a.x - Math.cos(y) * .012, a.y + prop.h * k, a.z + Math.sin(y) * .012); n.rotation.set(-.12, y + .30 * Math.sin(prop.t += .02), .10, 'YXZ'); n.scale.setScalar(prop.k * k); n.visible = k > .02; };
COAT.stow = { d: 3.05, at: t => {
  const P = W.player.mo.getPose(); if (!P?.live) return; turnTo = facing + .10 * bell(.5, .95, 1.7, t); const inn = sm(.78, 1.24, t), out = sm(1.46, 1.86, t), pat = .030 * (bell(2.06, 2.16, 2.27, t) + bell(2.27, 2.37, 2.50, t)), end = sm(2.52, 3.0, t);
  holdCoat(sm(.42, .72, t) * (1 - sm(1.78, 2.08, t)), .46 * (sm(.56, 1.0, t) - sm(1.40, 1.80, t)), 0);
  let R = mixPose(POSES.show, POSES.tuck, inn); R.at[2] += .045 * bell(.78, 1.0, 1.24, t); if (out) { R = mixPose(POSES.tuck, POSES.pat, out); R.at[2] += .07 * bell(1.46, 1.66, 1.9, t); } R.at[2] += .030 * bell(1.95, 2.05, 2.16, t) * 1 - pat * .35 + .012; if (end) R = mixPose(R, POSES.hang, end); const q = end; Object.assign(P.R, R, { pole: POSES.show.pole.map((v, i) => v + ([.55, -.55, -.6][i] - v) * q) }); if (prop) prop.u = 1 - sm(1.12, 1.30, t);
}, cues: [[0, () => { coatCam('stow', 60); gaze('find'); }], [.50, () => S.fx('abrecasaco', { v: .55 })], [.95, () => gaze('edge')], [1.20, () => S.pocket()], [1.42, () => { notice(COAT.what, true); }], [1.62, () => S.fx('fechacasaco', { v: .45 })], [2.12, () => { gaze('us'); W.player.mo.express('happy'); S.fx('solta', { v: .5 }); }], [2.70, () => { W.glance = null; W.mode = 'walk'; W.cam.walk(); }]] };
/** the way to face so that a camera an arm and a half away stands on open floor */
function roomiest(p, want) { const N = W.room.nav, [w, d] = W.room.META.size; let best = want, score = -1; for (const o of [0, .35, -.35, .7, -.7, 1.1, -1.1, 1.5, -1.5, 2, -2, 2.5, -2.5, 3.14]) { let q = 0; for (const r of [.4, .7, 1, 1.3]) { const x = p.x + Math.sin(want + o) * r, z = p.z + Math.cos(want + o) * r; if (Math.abs(x) > w / 2 - .12 || Math.abs(z) > d / 2 - .12) break; q += N && N.room(x, z) < .12 ? .35 : 1; } if (q > score + .01) { score = q; best = want + o; } } return best; }
async function stow(id, force) {
  const a = W.player; if (!force && (calm || still) || !a) { walkMode(); S.pocket(); return notice(id, true); } W.film?.on && W.film.end(); walkMode(); busy = true; state = 'stow'; HUD(false); shelter(false); W.stop(); W.mode = 'coat'; a.root.visible = true; a.speed = 0; COAT.what = id; let node = null; try { const [m, photo] = bag.form(id); node = await W.studio.lend(m, photo); } catch { /* an empty hand, then */ }
  // she faces wherever the camera has the most room
  facing = turnTo = a.heading = roomiest(a.root.position, W.cam.s.yaw); grip(); Object.assign(a.mo.getPose().R, POSES.show, { lift: 1 }); peek = false; a.mo.express('neutral');
  if (node) { const b = new THREE.Box3(); node.scale.setScalar(1); node.updateWorldMatrix(true, true); b.setFromObject(node); const s = b.getSize(new V3()), w = { brinco: .045, vaso: .05, papagaio: .05, feijao: .024, replica: .05, sonifero: .075, xicara: .13, joias: .17, santo: .15 }[id] || .165, k = w / Math.max(s.x, s.y, .01); prop = { node, k, h: s.y * k * .46, u: 1, t: 0 }; W.scene.add(node); }
  await play('stow', 1); if (prop) { prop.node.removeFromParent(); prop.node.scale.setScalar(1); prop = null; } a.fig.own.flap.value = 0; a.fig.own.flow.value.set(0, 0, 0, 0); turnTo = null; busy = false; walkMode(); a.mo.express('neutral');
}
/** The card that says something new is in the coat, and how many there are now. `kept` = it is in the pocket already. */
let noteT; function notice(id, kept) {
  if (office.secrets[id]) return loose(id);
  const N = $('notice'), n = G.clues.length, all = Object.keys(C.clues).length - (C.spare || 0), again = kept && COAT.told?.has(id + (G.done[id] ? '+' : '')); (COAT.told ||= new Set()).add(id + (G.done[id] ? '+' : '')); clearTimeout(noteT); const pips = el('i', 'pips', ...Array.from({ length: all }, (_, i) => el('b', i < n - 1 ? 'on' : i === n - 1 ? 'on last' : i === honor.need() - 1 ? 'min' : ''))); pips.setAttribute('aria-hidden', 'true');
  N.replaceChildren(bag.thumb(id), el('span', 'tx', el('small', '', !kept ? 'Você ganhou uma prova' : G.done[id] && C.clues[id]?.after ? 'Descoberta no casaco' : 'Nova prova no casaco'), el('strong', '', name(id)), pips, el('span', 'n', `${n} de ${all} provas${n === honor.need() ? '. Já dá para acusar alguém' : ''}`))); N.hidden = false; N.classList.remove('off'); void N.offsetWidth; N.getAnimations().forEach(a => a.cancel()); if (!calm && !still) N.animate([{ transform: 'translate(-50%,40px) scale(.7) rotate(-5deg)', opacity: 0 }, { transform: 'translate(-50%,-8px) scale(1.04) rotate(1deg)', opacity: 1, offset: .6 }, { transform: 'translate(-50%,0) scale(1) rotate(-.6deg)', opacity: 1 }], { duration: 460, easing: 'cubic-bezier(.3,.8,.3,1)' });
  noteT = setTimeout(() => { const to = $('bBag').getBoundingClientRect(), r = N.getBoundingClientRect(), end = () => { N.hidden = true; if (to.width && kept) { $('bBag').animate([{ transform: 'none' }, { transform: 'scale(1.14) rotate(-3deg)' }, { transform: 'none' }], { duration: 340 }); S.fx('bolso', { v: .35 }); } }; if (calm || still || !to.width || !kept) return end(); N.animate([{ transform: 'translate(-50%,0) scale(1)', opacity: 1 }, { transform: `translate(calc(-50% + ${to.left + to.width / 2 - r.left - r.width / 2}px),${to.top + to.height / 2 - r.top - r.height / 2}px) scale(.12)`, opacity: .2 }], { duration: 420, easing: 'cubic-bezier(.6,0,.8,.4)', fill: 'forwards' }).finished.then(end, end); }, kept ? 3000 : 3400);
}
/** the same card for something that belongs to no case */
function loose(id) { const N = $('notice'); clearTimeout(noteT); N.replaceChildren(bag.thumb(id), el('span', 'tx', el('small', '', 'Isto não é deste caso'), el('strong', '', name(id)), el('span', 'n', 'Vai para o seu escritório'))); N.hidden = false; N.getAnimations().forEach(a => a.cancel()); if (!calm && !still) N.animate([{ transform: 'translate(-50%,40px) scale(.7) rotate(-5deg)', opacity: 0 }, { transform: 'translate(-50%,0) scale(1) rotate(-.6deg)', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.3,.8,.3,1)' }); S.found(false); noteT = setTimeout(() => { N.hidden = true; }, 4200); }
/** a point beside Íris: to her left, up, forward (from where she was turned when she began) */
const beside = (s, h, d) => { const p = W.player.root.position, y = facing; return new V3(p.x + Math.cos(y) * s + Math.sin(y) * d, p.y + h, p.z - Math.sin(y) * s + Math.cos(y) * d); };
const gaze = at => { W.glance = at === 'us' ? W.camera.position : at === 'find' ? beside(.0, 1.18, .42) : at === 'edge' ? beside(.16, .92, .55) : beside(.50, .90, .42); };
function coatCam(shot, k) { if (shot === 'stow') W.cam.shot(beside(-.16, 1.36, 1.52), beside(.03, 1.25, 0), 35, SHORT.matches ? .06 : .10, k); else if (shot === 'lining') W.cam.shot(beside(.30, 1.00, .66), beside(.31, .93, 0), 34, 0, 5.2); else W.cam.shot(beside(.02, 1.30, 1.62), beside(.12, 1.12, 0), 40, 0, k || 4.6); }
const play = (kind, rate = 1) => new Promise(done => { coat = { ...COAT[kind], cues: [...COAT[kind].cues], t: 0, rate, done }; });
function moveCoat(dt) { if (!coat) { if (W.player.mo.getPose()?.live) trail(dt); return; } const K = coat; K.t = Math.min(K.d, K.t + dt * K.rate); while (K.cues.length && K.t >= K.cues[0][0]) K.cues.shift()[1](); K.at(K.t); trail(dt); carry(); if (K.t >= K.d) { coat = null; K.done(); } }
const grip = () => { Object.assign(hem, { a: 0, v: 0, was: 0, wave: 0, drag: 0 }); W.player.mo.setPose({ live: true, L: { ...structuredClone(POSES.hang), lift: 1 }, R: { ...structuredClone(POSES.hang), lift: 1 } }); };
async function wear(on) {
  const a = W.player;
  if (on) { const quick = performance.now() - lastWorn < 60000; W.stop(); shelter(false); busy = true; state = 'bag'; HUD(false); $('toast').hidden = true; peek = true; W.mode = 'coat'; a.root.visible = true; a.speed = 0; facing = turnTo = W.cam.s.yaw; grip(); a.mo.express('neutral'); await play('open', quick ? 1.5 : 1); busy = false; state = 'walk'; return; } // the full gesture once in a while, a brisk one when she has just done it
  if (!a.mo.getPose()?.live) { W.mode = 'walk'; W.cam.walk(); return; } busy = true; peek = true; await play('close', 1.12); lastWorn = performance.now(); a.fig.own.flap.value = 0; a.fig.own.flow.value.set(0, 0, 0, 0); a.setPose('stand'); shelter(true); a.mo.express('neutral'); turnTo = null; peek = false; W.glance = null; W.mode = 'walk'; W.cam.walk(); busy = false;
}
addEventListener('pointerdown', () => { if (coat) coat.rate = 2.6; }, { capture: true }); // in a hurry: a tap speeds the gesture up
/** the open lining as it is on the screen now: top left, top right, bottom right, bottom left */
X.lining = () => { const a = W.player, o = a.fig.own, k = a.fig.kh, y = a.heading, p = a.root.position; return [[.12, 1.24], [1, 1.17], [1, .52], [.12, .50]].map(([r, h]) => { const [s, d] = spun(o, k, r); const q = W.project([p.x + (Math.cos(y) * s + Math.sin(y) * d) * k, p.y + h * k, p.z + (Math.cos(y) * d - Math.sin(y) * s) * k]); return [q.x, q.y]; }); };
X.peek = on => { peek = on; }; Object.defineProperty(X, 'worn', { get: () => !!W.player?.mo.getPose()?.live });

// ---------- conversations ----------
const expr = (who, e) => W.people.find(p => p.id === who)?.actor.mo.express(e);
function face(who, side = .30, first = true) {
  const p = W.people.find(p => p.id === who), a = p.actor; W.partner = a; W.mode = 'talk'; if (state === 'talk' && W.film.begin(p)) return; W.film.end(); W.player.root.visible = false; a.root.updateMatrixWorld(true); const h = a.head(), y = a.heading + side, d = p.pose === 'sleep' || p.seated ? .95 : 1.12; h.y -= .085; const S0 = W.room.META.size, eye = new V3(h.x + Math.sin(y) * d, h.y + .05, h.z + Math.cos(y) * d); eye.x = Math.max(-S0[0] / 2 + .2, Math.min(S0[0] / 2 - .2, eye.x)); eye.z = Math.max(-S0[1] / 2 + .2, Math.min(S0[1] / 2 - .2, eye.z)); W.cam.shot(eye, h, 30, lift(), first ? 4 : 5);
}
const VOICE = { augusto: { name: 'Dr. Augusto', role: 'O dono da casa' }, iris: { name: 'Íris', role: 'Detetive' } }, voiceOf = who => C.voices?.[who] || VOICE[who];
function speak(who, [mood, text], buttons, after) { if (!who) { W.people.forEach(p => p.actor.mo.talk(0)); $('panel').classList.remove('me'); const r = panel('', '', text, buttons, after, S.speak('', text)); if (W.cam.s.mode === 'shot') W.cam.s.wantShift = lift(); return r; }
  const P = C.people[who] || voiceOf(who), a = W.people.find(p => p.id === who)?.actor, dur = S.speak(who, text); if (a) { expr(who, mood); a.mo.talk(calm || still ? 0 : dur ? dur + .4 : text.length * .017 + .3, dur ? S.mouth : null); } else if (!dur) S.tap(); if (W.film.on) { const I = W.player.mo, mine = who === 'iris', o = W.partner?.mo; if (mine) { I.talk(calm || still ? 0 : dur ? dur + .4 : text.length * .017 + .3, dur ? S.mouth : null); o?.talk(0); } else I.talk(0); I.listen(!mine); o?.listen(mine); } const r = panel(P.name, P.role, text, buttons, after, dur); $('panel').classList.toggle('me', who === 'iris'); if (W.film.on) W.film.line(who, mood, dur || text.length * .06); if (W.cam.s.mode === 'shot') W.cam.s.wantShift = lift(); return r; }
/** a line or a whole exchange; Íris answers from behind the camera. Ends on `buttons` */
const beats = v => { const L = typeof v[0] === 'string' ? [v] : v; return { lines: L.filter(Array.isArray), gift: L.find(x => !Array.isArray(x)) || (typeof v[0] === 'string' && v[2]) || null }; };
function converse(who, v, buttons, onEnd) {
  const { lines, gift } = beats(v); let i = 0; const next = () => { const [m, t] = lines[i++], end = i >= lines.length; if (m === 'iris') W.people.find(p => p.id === who)?.actor.mo.talk(0); speak(m === 'iris' ? 'iris' : who, [m, t], end ? (typeof buttons === 'function' ? buttons() : buttons) : [btn('Continuar', next, 'go', 'next')]); if (end) { if (gift?.clue) gain('clues', gift.clue); if (gift?.note) gain('notes', gift.note); onEnd?.(); } else $('panel').querySelector('.opts .btn')?.focus({ preventScroll: true }); }; next();
}
const turn = (who, list) => { const T = (G.turn ||= {}), n = T[who] || 0; T[who] = n + 1; return list[n % list.length]; };
function talk(who) {
  const P = C.people[who]; state = 'talk'; HUD(false); hush(); S.near(true); S.cast(who); { const q = W.people.find(q => q.id === who); W.halt(q); q.face = null; } if (story.sore(who)) { face(who); return speak(who, ['suspicious', turn(who + '!', P.closed)], [btn('Encerrar', () => { expr(who, 'neutral'); leave(); }, 'half')]); } const first = !G.met.includes(who); if (first) { G.met.push(who); clock.spend(COST.meet); save(); } face(who); converse(who, first ? P.hello : ['neutral', turn(who, P.again)], () => menu(who));
}
// a question that follows from a conclusion opens as soon as she holds what leads to it; sewing the two together is up to the player
const knows = id => !id || has(id) || G.ded.includes(id) || G.looked.includes(id) || !!C.deductions[id]?.pairs.some(p => p.every(has));
function menu(who, last) {
  const P = C.people[who], A = G.asked[who] ||= [], out = P.ask.map((q, i) => knows(q.need) && (honor.shut(who, i) ? btn(q.q, () => { S.wrong(); converse(who, honor.shut(who, i), () => menu(who)); }, 'asked', 'lock') : btn(q.q, () => { if (!A.includes(i)) { A.push(i); clock.spend(COST.ask); } save(); converse(who, q.a, () => menu(who, i), () => { if (q.note) gain('notes', q.note); }); }, A.includes(i) ? 'asked' : '', story.lied(who, i) ? 'mask' : A.includes(i) ? 'check' : 'talk'))).filter(Boolean);
  const more = honor.open(who); if (more) out.push(btn(more.q, () => { G.told = { ...G.told, [who]: 1 }; clock.spend(COST.ask); save(); converse(who, more.a, () => menu(who)); }, 'fame' + (G.told?.[who] ? ' asked' : ''), G.told?.[who] ? 'check' : 'star'));
  if (last !== undefined && (!P.inspector || P.hurt) && !story.lied(who, last) && G.clues.length) out.unshift(btn('“Isso é mentira.”', () => story.accuse(who, last, menu), 'liar', 'mask'));
  if (P.inspector) out.push(btn('Quero acusar alguém', () => accuse(), short() ? '' : 'go', short() ? 'lock' : 'cuffs', short() ? `${G.clues.length} de ${honor.need()} provas necessárias` : honor.chances() - G.miss < 2 ? 'Última chance' : '')); else if (G.clues.length) out.push(btn('Mostrar uma prova', () => pick(who), 'go', 'bag'));
  out.push(btn('Encerrar', () => { expr(who, 'neutral'); leave(); }, 'half')); return out;
}
function tray(title, sub, ask, seen, choose, back, list = G.clues, moved = null) {
  const r0 = panel(title, sub, ask, back ? [back] : []); $('panel').classList.remove('me'); r0.o.before(el('div', 'minis', ...list.map(id => { const b = el('button', 'mini' + (seen.includes(id) ? ' seen' : ''), bag.thumb(id), el('span', 'nm', name(id))); b.type = 'button'; if (seen.includes(id)) b.append(icon('check')); else if (moved?.[id]) { b.classList.add('moved'); b.append(icon('heart')); } b.setAttribute('aria-label', name(id) + (seen.includes(id) ? ', já mostrado' : moved?.[id] ? ', mexe com a pessoa' : '')); b.addEventListener('click', () => { S.grab(id); choose(id); }); return b; }))); W.cam.s.wantShift = lift();
}
function pick(who) {
  const P = C.people[who], shown = G.asked[who + '+'] ||= []; tray(`Mostrar a ${P.name}`, '', 'O que você quer mostrar?', shown, id => { if (!shown.includes(id)) { shown.push(id); clock.spend(COST.show); } save(); converse(who, P.react[id] || turn(who + '?', P.other), () => menu(who)); }, btn('Voltar', () => { speak(who, ['neutral', turn(who, P.again)], menu(who)); }, 'half'), G.clues, honor.has('alicate') ? P.react : null);
}
// what people mutter while Íris walks by
let mutter = null, quiet = 6, forced = null; const present = who => W.people.some(p => p.id === who && p.pose !== 'sleep');
const sayDark = () => { const T = G.turn ||= {}, q = W.people.find(p => C.dark[p.id] && !T['*' + p.id]); if (q) { T['*' + q.id] = 1; forced = [[q.id, C.dark[q.id]]]; } };
 const hush = () => { if (mutter) S.shut(); mutter = null; $('mutter').hidden = true; };
function chatter(dt) {
  const M = $('mutter'); if (state !== 'walk' || busy) { if (mutter) hush(); return; } if (!mutter) { const p = W.player.root.position; if (forced) { mutter = { lines: forced, i: -1, t: .6, who: forced[0][0] }; forced = null; return; } if ((quiet -= dt) > 0) return; const L = W.dark ? [] : [...(C.chatter[W.room.name] || []), ...C.duets].filter(l => l.every(([w]) => present(w))); if (!L.length || !W.people.some(q => C.people[q.id] && Math.hypot(q.at[0] - p.x, q.at[2] - p.z) < 4.6)) { quiet = 2; return; } mutter = { lines: turn('~' + W.room.name, L), i: -1, t: 0 }; }
  const m = mutter; if ((m.t -= dt) <= 0) { if (++m.i >= m.lines.length) { hush(); quiet = 13 + Math.random() * 9; return; } const [who, text] = m.lines[m.i]; m.who = who; const dur = S.speak(who, text, .7); m.t = Math.max(2.2 + text.length * .045, dur + .5); M.replaceChildren(el('b', '', C.people[who].name), text); M.hidden = false; const a = W.people.find(q => q.id === who)?.actor; a?.mo.talk(calm ? 0 : dur ? dur + .4 : text.length * .03, dur ? S.mouth : null); }
  const a = W.people.find(q => q.id === m.who)?.actor; if (!a) return hush(); const h = a.head(); h.y += .26; const q = W.project([h.x, h.y, h.z]), [w] = W.size(), half = M.offsetWidth / 2 + 10; M.style.visibility = q.ok && q.y > 90 ? '' : 'hidden'; if (q.ok) M.style.transform = `translate(${Math.max(half, Math.min(w - half, q.x)).toFixed(1)}px,${q.y.toFixed(1)}px) translate(-50%,-100%)`;
}

// ---------- accusation ----------
// As soon as the coat holds enough evidence, whatever it is, and whether or not it was sewn together. Nothing says who is right,
// and there are two names only, or one after a case that ended badly: the last mistake closes the case for good.
function accuse() {
  const B = 'barros', A = C.accuse, F = C.fallen; let slips = 0; if (short()) return speak(B, honor.few, menu(B)); const LAST = honor.chances(); G.miss = Math.min(G.miss, LAST - 1);
  const who = () => [...A.who.map(([id, t]) => btn(t, () => A.joke.includes(id) ? (S.fx('carimbo'), S.wrong(), converse(B, A.wrong[id], () => menu(B))) : sure(id, t))), btn('Ainda não', () => speak(B, ['neutral', A.wait], menu(B)), 'half')];
  const sure = (id, t) => speak('', ['', LAST - G.miss < 2 ? `Acusar ${t}? É a última chance. Se for a pessoa errada, ela vai presa assim mesmo, e isso não se desfaz.` : `Acusar ${t}? Se for a pessoa errada, ${LAST - G.miss === 2 ? 'só sobra mais uma chance' : `ainda sobram ${LAST - G.miss - 1} chances`}.`], [btn('Tenho certeza', () => charge(id), 'go', 'cuffs'), btn('Deixe eu pensar mais', () => speak(B, ['neutral', A.wait], menu(B)), 'half')]);
  const charge = id => { S.fx('carimbo'); (A.alias?.[id] || id) === A.culprit ? converse(B, A.stunned, [btn('Continuar', () => step(0), 'go', 'next')]) : miss(id, A.wrong[id]); };
  const miss = (id, lines) => { S.wrong(); G.miss++; if (G.miss >= LAST) return fallen(id); if (C.people[id]?.closed) (G.sore ||= {})[id] = G.time + 240; save(); converse(B, [...(typeof lines[0] === 'string' ? [lines] : lines), ...(LAST - G.miss < 2 ? F.warn : [F.warn[0]])], () => menu(B)); };
  // the right name still needs the story and something to show for it: one stumble costs a star, two and the inspector comes back empty-handed
  const slip = (text, go) => { if (++slips >= 2) return miss(A.culprit, F.falls); speak(B, ['suspicious', text], [btn('Continuar', go, 'go', 'next')]); };
  const step = i => { const Q = A.steps[i]; if (!Q) return G.clues.length ? tray(C.people[B].name, C.people[B].role, A.proofAsk[1], [], id => { S.fx('carimbo'); A.proofs.includes(id) ? finale(slips) : slip(A.proofMiss, () => finale(slips)); }) : miss(A.culprit, F.falls); speak(B, Q.ask, Q.options.map(([id, t]) => btn(t, () => { S.fx('carimbo'); if (id === Q.right) return step(i + 1); slip(Q.miss, () => step(i + 1)); }))); };
  converse(B, G.miss ? A.ask : [...honor.stake, ...A.ask], who);
}
/** The second mistake. Somebody is taken away, the paper is pleased, and nobody says who it really was. */
async function fallen(id) {
  const F = C.fallen, out = (q, p, pose) => ({ id: q, at: p.slice(0, 3), yaw: p[3], pose }), rest = Object.keys(C.people).filter(q => q !== id && q !== 'barros' && q !== C.accuse.culprit && !C.accuse.alias?.[q] && !honor.inside(q)).slice(0, F.seen.length), here = !!C.people[id] && id !== C.accuse.culprit, L = [...F.taken[id], ...F.last]; let i = 0, last = '';
  G.fallen = id; save(); office.fail(C.id, id); /* settled before a word is said: closing the game does not undo it */ const bed = F.still && story.cast(F.room, (await W.getRoom(F.room)).META).find(p => p.id === F.still); /* whoever lies there goes on lying there */ await travel(F.room, { stage: [...(bed ? [{ ...bed }] : []), ...(here ? [out(id, F.me, 'clasp')] : []), out('barros', F.him, 'stand'), ...rest.map((q, k) => out(q, F.seen[k], 'clasp'))], at: F.at }); state = 'end'; cine(true); HUD(false); S.near(true); S.cast('final', 'barros', id); S.music('misterio', 1.5);
  const next = () => { if (i >= L.length) return closed(id); const [who, mood, text] = L[i++]; W.people.forEach(p => { if (p.id !== who) p.actor.mo.express('sad'); }); speak(who, [mood, text], [btn('Continuar', next, 'go')]); if (who && who !== 'iris' && who !== last) { face(who, .28, i === 1); if (!last) W.cam.snap(); last = who; } else if (!who) { W.partner = null; W.mode = 'close'; W.cam.shot(new V3(...F.end[0]), new V3(...F.end[1]), F.end[2], lift(), 1.2); } }; next();
}
function closed(id) {
  S.near(false); S.fx('jornal'); cine(false); closePanel(); state = 'news'; menus.fallen(id, async () => { if (!honor.solved(C.id)) await passage(C.id, id); desk(); });
}
async function finale(slips = 0) {
  const stars = Math.max(1, 3 - Math.min(1, G.miss) - Math.min(1, slips)); await travel(C.finale.room, { stage: honor.stage(C.stage), at: C.finale.at }); stops.ride('carro'); for (const p of W.people) if (p.later) p.actor.root.visible = !(p.out = true); state = 'end'; cine(true); HUD(false); S.music('acusacao', .8); S.near(true); S.cast('final'); S.thunder(1); let i = 0, last = '';
  const next = () => { if (i >= C.ending.length) return result(stars); const [who, mood, text, act] = honor.line(i, C.ending[i++]); if (i - 1 === C.finalMusicAt) S.music('final', 2.5); if (who && who !== 'iris') W.people.forEach(p => { if (p.id !== who) p.actor.mo.express('neutral'); }); speak(who, [mood, text], [btn('Continuar', next, 'go')]); if (who && who !== 'iris' && who !== last) { face(who, C.finale.other.includes(who) ? -.28 : .28, i === 1); if (!last) W.cam.snap(); last = who; } if (act) (ACTS[act] || rise)(who); }; next();
}
/** In a corridor there is no room for a camera: whoever stands between it and the one who speaks is left out of the shot. */
function part() {
  const c = W.camera.position, h = W.partner?.head(); if (!h) return; const d = h.clone().sub(c), n = d.length(); d.divideScalar(n || 1);
  for (const p of W.people) { if (p.out || p.extra) continue; if (p.actor === W.partner) { p.actor.root.visible = true; continue; } const q = p.actor.head().sub(c), t = Math.max(0, Math.min(n - .1, q.x * d.x + q.z * d.z)); p.actor.root.visible = Math.hypot(q.x - d.x * t, q.z - d.z * t) > (t < .05 ? .52 : .36); }
}
/** somebody comes in through a door; something is uncovered */
const ACTS = {
  entra(who) { const p = W.people.find(q => q.id === who); if (!p) return; W.partner = p.actor; p.out = false; p.actor.root.visible = true; for (let i = 0; i < 30; i++) p.actor.update(1 / 30, null); S.fx('porta', { v: 1 }); W.film?.end(); const [e, l, f] = C.finale.enter; W.cam.shot(new V3(...e), new V3(...l), f, lift(), 60); W.cam.snap(); },
  menino() { S.fx('pano', { v: .9 }); const [e, l, f] = C.finale.child; W.film?.end(); W.cam.shot(new V3(...e), new V3(...l), f, lift(), 3); },
};
/** Somebody who has not walked for eleven years gets up to complain about it: first the feet, then the face. */
function rise(who) {
  const p = W.people.find(q => q.id === who), [x, z, yaw] = C.finale.rise, N = W.room.nodes; if (!p) return; G.risen = true; if (N.manta8) N.manta8.visible = false; if (N.manta8b) N.manta8b.visible = true; p.actor.setPose('stand'); p.actor.place(x, 0, z, yaw * Math.PI / 180); for (let i = 0; i < 40; i++) p.actor.update(1 / 30, null); S.fx('pano', { v: 1 }); S.thunder?.(0); const [e, l, f] = C.finale.feet; W.cam.shot(new V3(...e), new V3(...l), f, lift(), 60); W.cam.snap();
}
function result(stars) {
  G.solved = Math.max(G.solved, stars); save(); S.near(false); S.music('jornal', 3); S.fx('jornal'); for (const p of W.people) p.actor.root.visible = true; W.mode = 'close'; W.cam.shot(new V3(...C.finale.end[0]), new V3(...C.finale.end[1]), C.finale.end[2], 0, 1.6); 
  const first = !office.data.cases[C.id]; if (C.id === 'cap1') best.set(stars); office.solve(C.id, { stars, clues: [...G.clues], ded: G.ded.length, found: G.found.length, miss: G.miss, time: G.time }); cine(false); closePanel(); state = 'news'; menus.news(stars, async () => { if (first) await passage(C.id); desk(); }, first);
}

// ---------- full screen, lying down ----------
// The first tap fills the screen and turns it on its side where the browser allows; a phone held upright is asked to turn.
const wide = X.wide = {
  get can() { return !!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen) && document.fullscreenEnabled !== false; }, get on() { return !!(document.fullscreenElement || document.webkitFullscreenElement); },
  async enter(force) { const r = document.documentElement; if ((options.full || force) && !this.on && this.can && !still) { try { await (r.requestFullscreen ? r.requestFullscreen({ navigationUI: 'hide' }) : r.webkitRequestFullscreen()); } catch { /* not here: play in the page */ } } try { await screen.orientation?.lock?.('landscape'); } catch { /* the person turns the phone */ } setTimeout(upright, 700); },
  async leave() { try { await (document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen()); } catch { /* already out */ } },
};
const TALL = matchMedia('(orientation:portrait) and (max-width:600px) and (pointer:coarse)'); let stay = false;
function upright() { const ask = TALL.matches && !stay && !splash && !still, T = $('turn'); if (ask === !T.hidden) return; T.hidden = !ask; if (ask) $('turnStay').onclick = () => { stay = true; S.click(); upright(); }; }
TALL.addEventListener?.('change', upright);

// ---------- title and opening ----------
let umbrella = false, shades = null, splash = !still && !params.has('bare'); let brolly = null; const roofed = () => { const p = W.player.root.position; return W.room.yard.roofed(p.x, p.z, brolly && !brolly.open ? .22 : 0); };
const swish = c => { const F = { pano: [['pano', { v: .5 }]], abre: [['bate', { v: .55, rate: .72 }], ['abrecasaco', { v: .8, rate: 1.35 }]], fecha: [['fechacasaco', { v: .6, rate: 1.3 }], ['trinco', { v: .5, late: .34 }]], gotas: [['pano', { v: .6, rate: 1.5 }], ['pano', { v: .5, rate: 1.7, late: .16 }]] }[c]; for (const [n, o] of F || []) S.fx(n, o); };
const rain = (on, us = true) => { umbrella = on; if (W.rooms.fachada && shades) shades.show(on); if (on) { brolly ||= createBrolly(W.room.nodes.guarda_chuva, W.player, W.room.yard, swish, calm); brolly.show(true, roofed()); W.glance = us ? W.camera.position : null; } else { brolly?.show(false); W.glance = null; } };
/** out in the garden the umbrella is up, except while both her hands are needed */
const outside = () => W.room?.name === 'fachada', shelter = on => { if (!outside()) { if (W.dark) W.player.setPose(on ? 'lamp' : 'stand'); return; } if (!on) { umbrella = false; brolly?.show(false); return; } if (!brolly) return rain(true, false); if (umbrella && brolly.on && W.player.pose === 'umbrella') return; umbrella = true; brolly.show(true, roofed()); };
/** the front garden in the rain, behind the title and the opening */
async function front() { W.dark = S.still = false; await W.enter('fachada', { at: [.95, 4.9, .10] }); clock.light('fachada'); office.dress(); shades ||= createShades(W.room, calm); rain(true); S.weather('menu'); S.room('fachada'); tidy(); }
async function title() {
  if (hub) G = { ...blank(C.start), ...(caseFile.get() || {}) }; hub = false; busy = true; HUD(false); closePanel(); cine(false); await dark(true); await front(); state = 'title'; W.mode = 'close'; orbit = 0; const T = $('title'); T.hidden = false; T.classList.toggle('wait', splash); menus.title(); $('load').hidden = true; busy = false; titleCam(0); W.cam.snap(); dark(false); due() ? film.stock().catch(() => 0) : W.getRoom(C.id === 'cap1' ? 'hall' : C.start).catch(() => 0);
  if (splash) { const go = e => { if (!$('install').hidden || e.type === 'keydown' && !['Enter', 'Space'].includes(e.code)) return; e.preventDefault(); removeEventListener('keydown', go); T.removeEventListener('click', go); splash = false; T.classList.remove('wait'); S.start(); wide.enter(); S.fx('novocaso', { v: .7, jitter: 0 }); W.flash(1); S.thunder(.7); setTimeout(() => $('titleMenu').querySelector('button')?.focus({ preventScroll: true }), 60); }; T.addEventListener('click', go); addEventListener('keydown', go); }
}
// she stands under her umbrella, the house behind her; a wide screen leaves the left for the menu
let orbit = 0; function titleCam(dt) { orbit += dt; const s = calm ? 0 : Math.sin(orbit * .16), p = innerWidth / innerHeight < .8; if (p) W.cam.shot(new V3(.62 + s * .16, 1.15, 8.7), new V3(.62 + s * .04, 1.62, 0), 44, 0, 3); else if (SHORT.matches) W.cam.shot(new V3(1.10 + s * .1, 1.15, 7.7), new V3(1.12, 1.62, 0), 42, 0, 3); else W.cam.shot(new V3(-.05 + s * .18, 1.12, 7.9), new V3(-.15 + s * .05, 1.86, 0), 42, 0, 3); }
/** the chapter's title card; a tap moves on */
const card = () => new Promise(done => { const K = $('card'); K.replaceChildren(el('div', 'in', emblem(), el('p', 'n', C.chapter), el('h2', '', C.title), el('p', 'd', 'Minas Gerais, 1957'))); K.hidden = false; let end = () => { end = () => 0; K.classList.add('off'); setTimeout(() => { K.hidden = true; K.classList.remove('off'); done(); }, calm ? 0 : 420); }; K.onclick = () => end(); requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(() => end(), 3400))); });
/** a new game, from the first telephone call */
X.anew = async () => { forget(); office.wipe(); swap('cap1'); G = blank(C.start); lastGoal = ''; hub = false; W.resetParts(); await office.refit(); await desk(); };
/** another case comes to the table: its words, its voices, its pockets; the other scenery is let go */
function swap(id) { const old = Object.keys(C.rooms); if (id === C.id || !take(id)) return; S.tape = C.tape || ''; W.costume = C.costume || {}; W.riders = C.riders || null; bag.recase(); lastGoal = ''; W.forget(old.filter(n => !C.rooms[n] && n !== 'fachada')); }
async function begin(fresh, id) {
  if (busy) return; await asked(); if (busy) return; if (id) swap(id); S.start(); wide.enter(); S.fx('novocaso', { v: .8, jitter: 0 }); const old = caseFile.get(); $('title').hidden = true; const away = hub || W.room.name !== 'fachada'; hub = false; HUD(false); closePanel(); if (!fresh && old?.began && !old.solved && !old.fallen) { G = { ...blank(C.start), ...old }; if (!old.rooms) G.rooms = [...new Set(['hall', ...G.clues.map(k => C.clues[k]?.room), ...G.met.map(w => C.at[w])])].filter(Boolean); return travel(C.rooms[G.room] ? G.room : C.id === 'cap1' ? 'hall' : C.start); }
  G = blank(C.start); if (old?.began && !old.solved && !old.fallen) { G.miss = old.miss; G.extra = old.extra || 0; } /* a name already given to the chief stays given */ if (C.first) { G.clues.push(...C.first); G.looked = []; } lastGoal = ''; W.resetParts(); state = 'intro'; if (C.shots) { busy = true; await dark(true); if (umbrella) rain(false); await W.enter(C.start, { at: C.startAt, cast: story.cast(C.start, (await W.getRoom(C.start)).META) }); clock.light(C.start); S.room(C.start); W.mode = 'close'; W.player.root.visible = false; W.cam.shot(new V3(...C.shots[0][0]), new V3(...C.shots[0][1]), C.shots[0][2], 0); W.cam.snap(); busy = false; dark(false); } else if (away) { busy = true; await dark(true); await front(); W.mode = 'close'; busy = false; dark(false); } S.cast('abertura'); if (!still) await card(); S.near(true); cine(true); let i = 0; const shots = C.shots || [[[-2.6, 1.0, 10], [0, 3.6, -3], 44], [[3.4, 2.2, 3.6], [-.6, 3.1, -4], 46], [[1.25, 1.55, 3.0], [.3, 1.35, 4.1], 32], [[-.75, 1.62, 5.9], [.7, 2.2, -4], 46]];
  const next = () => { if (i >= C.intro.length) { G.began = true; save(); cine(false); return travel(C.start, { from: null, at: C.startAt || [.15, 8.3, Math.PI] }).then(() => { $('hint').textContent = options.easy ? 'Use as setas de baixo para escolher. O botão do meio leva a Íris até lá.' : W.coarse ? 'Use o direcional para andar, arraste para olhar em volta e toque nos símbolos.' : mouseOn() ? 'Ande com WASD e olhe em volta com o mouse. Aponte para um símbolo e clique, ou aperte E.' : 'Ande com WASD ou clique no chão. Arraste para olhar em volta e clique nos símbolos.'; $('hint').hidden = false; setTimeout(() => { $('hint').hidden = true; }, 11000); }); } const [e, l, f] = shots[i]; const dur = S.speak('narra', C.intro[i]); panel(i ? '' : C.chapter, i ? '' : C.title, C.intro[i++], [btn(i === C.intro.length ? 'Começar a investigar' : 'Continuar', next, 'go', i === C.intro.length ? 'lens' : 'next'), ...(i === 1 ? [btn('Pular', () => { i = C.intro.length; next(); }, 'half')] : [])], null, dur); W.cam.shot(new V3(...e), new V3(...l), f, lift(), 1.4); }; next();
}

// ---------- input ----------
const keys = new Set(), stick = { x: 0, y: 0, id: null };
addEventListener('keydown', e => {
  if (e.code === 'Escape') { if (bag.busy) return; if (menus.isOpen) menus.esc(); else if (state === 'bag' || state === 'exam') bag.esc(); else if (state === 'watch') clock.esc(); else if (state === 'lamp') lamp.hide(); else if (state === 'map') plan.esc(); else if (state === 'desk') office.esc(); else if (state === 'look' && hub) walkMode(); else if (state === 'closet' || state === 'talk' && hub) $('panel').querySelector('.opts .btn:last-child')?.click(); else if (state === 'opening') film.on && film.skip(); else if (state === 'ear' || state === 'film') $('capStop').click(); else if (state === 'look' || state === 'talk') { W.people.forEach(p => p.pose !== 'sleep' && p.actor.mo.express('neutral')); leave(); } else if (state === 'walk' && !busy) menus.pause(); return; }
  if (e.ctrlKey || e.metaKey || menus.isOpen) return; if (state === 'opening') { if (['Enter', 'Space'].includes(e.code) && e.target.id === 'filmSkip') return; film.ask(); return; } if (state === 'lamp') { if (lamp.key(e.code)) e.preventDefault(); return; } if (state === 'exam') { const d = { ArrowLeft: [-26, 0], ArrowRight: [26, 0], ArrowUp: [0, -26], ArrowDown: [0, 26] }[e.code]; if (d && e.target.tagName !== 'INPUT') { e.preventDefault(); W.studio.drag(...d); } if (e.code === 'Equal' || e.code === 'NumpadAdd') W.studio.zoom(1.2); if (e.code === 'Minus' || e.code === 'NumpadSubtract') W.studio.zoom(1 / 1.2); if (!(e.code === 'Enter' && e.target.tagName === 'BUTTON')) bag.hand.key(e.code); return; }
  if (state === 'look' && !hub) { if (!(e.code === 'Enter' && e.target.tagName === 'BUTTON') && hands.key(e.code)) e.preventDefault(); return; }
  if (e.code === 'KeyM' && state === 'bag' && $('reveal').hidden) return void bag.hide(); if (e.code === 'KeyN' && state === 'map') return plan.close(); if (state !== 'walk') return; if (options.easy && !busy) { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.code]; if (d) { e.preventDefault(); return guide.step(d); } if (e.code === 'KeyE' || e.code === 'Enter' && e.target.tagName !== 'BUTTON') { e.preventDefault(); if (!e.repeat) guide.act(); return; } if (/^(Key[WASD]|Arrow)/.test(e.code)) guide.loose(); } keys.add(e.code); if (/Arrow|Space/.test(e.code) && !(e.code === 'Space' && e.target.tagName === 'BUTTON')) e.preventDefault(); if (e.repeat || busy) return;
  if (e.code === 'KeyE') { const t = nearest(); if (t) use(t); } if (hub) { if (e.code === 'KeyN' || e.code === 'KeyM') office.map(); return; } if (e.code === 'KeyM' || e.code === 'KeyC') bag.show(); if (e.code === 'KeyN' && !C.noMap) plan.show(); if (e.code === 'KeyR') clock.show();
});
addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => keys.clear());
const pad = $('stick'), knob = pad.firstElementChild, moveStick = e => { if (e.pointerId !== stick.id) return; const r = pad.getBoundingClientRect(), R = r.width / 2; let x = (e.clientX - r.left - R) / (R * .7), y = (e.clientY - r.top - R) / (R * .7); const l = Math.hypot(x, y); stick.x = x; stick.y = -y; if (l > 1.5) { stick.x *= 1.5 / l; stick.y *= 1.5 / l; } const k = Math.min(1, l) / (l || 1); knob.style.transform = `translate(${x * k * R * .56}px, ${y * k * R * .56}px)`; };
pad.addEventListener('pointerdown', e => { stick.id = e.pointerId; pad.setPointerCapture(e.pointerId); $('hint').hidden = true; moveStick(e); }); pad.addEventListener('pointermove', moveStick); const endStick = e => { if (e.pointerId === stick.id) { stick.id = null; stick.x = stick.y = 0; knob.style.transform = ''; } }; pad.addEventListener('pointerup', endStick); pad.addEventListener('pointercancel', endStick); pad.addEventListener('lostpointercapture', endStick);
const canvas = $('c'), pts = new Map(); let pinch = 0, travelled = 0, heldAt = 0;
canvas.addEventListener('pointerdown', e => { if (state === 'opening') { film.ask(); return; } if (eyes?.held) { heldAt = Date.now(); if (typing) typing.end(); return; } canvas.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); travelled = pts.size > 1 ? 99 : 0; pinch = 0; if (typing) typing.end(); if (pts.size === 1) { if (state === 'look' && !hub) hands.down(e.clientX, e.clientY); if (state === 'exam') bag.hand.down(e.clientX, e.clientY); } });
canvas.addEventListener('pointermove', e => { const p = pts.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY; travelled += Math.abs(dx) + Math.abs(dy); if (state === 'closet') return office.spin(dx); if (state === 'watch') { if (pts.size === 1) clock.drag(dx, dy); return; } if (state === 'look') { if (pts.size === 1 && !hub) hands.move(e.clientX, e.clientY, dx, dy); return; } if (state !== 'walk' && state !== 'exam' || state === 'walk' && options.easy) return; const T = state === 'exam' && W.studio; if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) T ? T.zoom(d / pinch) : W.cam.zoom(pinch / d); pinch = d; return; } if (T) return bag.hand.move(e.clientX, e.clientY, dx, dy); if (travelled > 7 && !(e.pointerType === 'mouse' && eyes?.held)) { const k = .3 + options.cam * .14; W.dragging = true; W.dragAt = Date.now(); W.cam.orbit(dx * k, dy * k); } });
const up = e => { const p = pts.get(e.pointerId); pts.delete(e.pointerId); pinch = 0; if (!pts.size) W.dragging = false; const tap = e.type === 'pointerup' && travelled < 8; if (p && !pts.size && state === 'look' && !hub) return hands.up(e.clientX, e.clientY, tap); if (p && !pts.size && state === 'watch') { if (tap) clock.tap(); return; } if (p && !pts.size && state === 'exam') return bag.hand.up(e.clientX, e.clientY, tap); if (e.type === 'pointerup' && p && travelled < (options.easy ? 26 : 8) && state === 'walk' && !busy && !eyes?.held && !(e.pointerType === 'mouse' && Date.now() - heldAt < 300)) stroll(e.clientX, e.clientY); };
let pingAt = null; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); canvas.addEventListener('contextmenu', e => e.preventDefault()); canvas.addEventListener('wheel', e => { e.preventDefault(); const z = Math.exp(Math.max(-120, Math.min(120, e.deltaY)) * .0014); if (state === 'walk') { if (!options.easy) W.cam.zoom(z); } else if (state === 'exam') W.studio.zoom(1 / z); }, { passive: false });
canvas.addEventListener('dblclick', () => { if (state === 'exam') W.studio.reset(); });
for (const [id, f] of [['bBag', () => bag.show()], ['bMap', () => hub ? office.map() : !C.noMap ? plan.show() : toast('Esta cidade ainda não tem mapa.')], ['bMenu', () => menus.pause()], ['goal', () => hub ? office.map() : bag.show(G.ded.length ? 'conclusoes' : 'itens')]]) $(id).addEventListener('click', () => { if (state === 'walk' && !busy && !bag.busy) { S.click(); f(); } });
$('act').addEventListener('click', () => { const t = nearest(); if (t) use(t); });

const guide = createGuide({ get W() { return W; }, calm: calm || still, on: () => !!options.easy && state === 'walk' && !busy, targets: () => targets, nearest: () => nearest(), use: t => use(t), face: t => [t.kind === 'desk' ? office.spots[t.id][0] : ICON[t.kind], verb(t), t.b.getAttribute('aria-label')] });
/** simple or free controls, changed in the options or in the question at the start */
X.controls = () => { document.body.classList.toggle('easy', !!options.easy); thumb = null; lastNear = undefined; guide.forget(); for (const t of targets) t.b.classList.remove('chosen'); if (W && state === 'walk' && !$('hud').hidden) HUD(true); $('guide').hidden = $('hud').hidden || !options.easy; };
const asked = () => { keeps.ask(); if (!keeps.ok) setTimeout(() => toast('Este navegador não está guardando o progresso. Abra o jogo fora da aba anônima.'), 9000); return ask_(); }, ask_ = () => options.easy === null && !still && !params.has('bare') ? menus.choose() : true;
// ---------- the mouse turns the camera ----------
let aimed = null, eyes = null; const mouseOn = () => !W?.coarse && options.mouse !== false && !options.easy;
const sight = () => { aimed = null; const c = eyes?.held && eyes.at(); if (!c) return; let best = 74; const p = W.player.root.position; for (const t of targets) { if (t.b.style.visibility === 'hidden') continue; const q = W.project(t.at), d = Math.hypot(q.x - c[0], q.y - c[1]); if (d < best && Math.hypot(t.at[0] - p.x, t.at[2] - p.z) < (t.kind === 'door' ? 5 : 3.4)) { best = d; aimed = t; } } };
const stroll = (x, y) => { const g = W.ground(x, y); if (!g) return; W.going = null; guide.loose(); if (W.goTo(...g)) { const k = $('ping'); pingAt = [...W.path.at(-1)]; k.getAnimations().forEach(a => a.cancel()); k.animate([{ opacity: 1, scale: .4 }, { opacity: 0, scale: 1.6 }], { duration: calm ? 1 : 700 }); } };
if (!still) eyes = createMouse(canvas, { on: () => state === 'walk' && !!W && mouseOn() && !menus.isOpen && !splash, turn: (dx, dy) => { if (busy) return; const k = (.3 + options.cam * .14) * .52; W.mouse = true; W.cam.s.quick = true; W.cam.orbit(dx * k, dy * k); $('hint').dataset.moved = 1; }, click: () => { if (busy) return; const t = nearest(); if (t) use(t); else stroll(innerWidth / 2, innerHeight / 2); }, lost: () => { if (state === 'walk' && !busy && !menus.isOpen) menus.pause(); } });

// ---------- frame ----------
const nearest = () => { if (aimed) return aimed; const p = W.player.root.position; let best = null, bd = 1.9; for (const t of targets) { const d = Math.hypot(t.at[0] - p.x, t.at[2] - p.z) + (t.kind === 'secret' ? .65 : 0); if (d < bd) { bd = d; best = t; } } return best; };
// nothing to tap may sit under the thumb pad
let thumb = null; addEventListener('resize', () => { thumb = null; });
let lastNear = null; function drawMarks() { if (!thumb) { const k = $('stick').getBoundingClientRect(); if (k.width) thumb = [k.right + 14, k.top - 14]; } sight(); const near = nearest(), p = W.player.root.position, [w, h] = W.size(); for (const t of targets) { if (t.kind === 'talk') { const o = W.people.find(o => o.id === t.id); if (o) { t.at[0] = o.at[0]; t.at[2] = o.at[2]; } } const q = W.project(t.at), D = t.kind === 'door' && W.room.META.doors.find(d => d.to === t.id), c = W.camera.position, y = D ? D.yaw * Math.PI / 180 : 0, front = !D || (c.x - t.at[0]) * Math.sin(y) + (c.z - t.at[2]) * Math.cos(y) > .1; /* seen from behind its own wall, a door has no marker */ const ok = front && (t.kind !== 'ear' || Math.hypot(t.at[0] - p.x, t.at[2] - p.z) < 2.8) && (t.kind !== 'secret' || Math.hypot(t.at[0] - p.x, t.at[2] - p.z) < 1.25) && q.ok && q.x > -20 && q.x < w + 20 && q.y > 100 && q.y < h + 10 && !(thumb && q.x < thumb[0] && q.y > thumb[1]); t.b.style.visibility = ok ? '' : 'hidden'; if (ok) t.b.style.transform = `translate(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px)`; if (ok) { const s = t.b.lastChild, half = (s._w ||= s.offsetWidth) / 2 + 8; s.style.marginLeft = (q.x < half ? half - q.x : q.x > w - half ? w - half - q.x : 0) + 'px'; } t.b.classList.toggle('near', t === near); t.b.classList.toggle('far', Math.hypot(t.at[0] - p.x, t.at[2] - p.z) > 3.2); } if (near !== lastNear) { lastNear = near; const A = $('act'); A.hidden = !near; if (near) { A.className = near.kind; A.replaceChildren(el('i', '', icon(near.kind === 'desk' ? office.spots[near.id][0] : ICON[near.kind])), el('span', '', verb(near), el('small', '', near.b.getAttribute('aria-label')))); if (!W.coarse) A.append(el('kbd', '', 'E')); } } if (pingAt) { const q = W.project([pingAt[0], 0, pingAt[1]]); $('ping').style.transform = `translate(${q.x}px,${q.y}px)`; } }
const hidden = () => !peek && ['bag', 'map', 'desk', 'pause', 'news'].includes(state); // nothing moves behind a full screen
function frame(dt) {
  if (state === 'opening') film?.tick(dt);
  fade += Math.sign(fadeTo - fade) * Math.min(Math.abs(fadeTo - fade), dt * 2.5); W.ink.mat.uniforms.fade.value = fade; S.tick(); motes.tick(dt); eyes?.tick(dt); hands.tick(dt); if (state === 'watch') return clock.tick(dt); if (state === 'exam') return bag.tick(dt); if (!W.room || hidden()) return; if (state === 'walk' && !hub) G.time += dt; if (hub) office.tick(dt); else stops.tick(dt); const k = c => keys.has(c) ? 1 : 0, on = state === 'walk' && !busy; W.input.x = on ? stick.x + k('KeyD') + k('ArrowRight') - k('KeyA') - k('ArrowLeft') : 0; W.input.y = on ? stick.y + k('KeyW') + k('ArrowUp') - k('KeyS') - k('ArrowDown') : 0; W.input.run = keys.has('ShiftLeft') || keys.has('ShiftRight'); if (state !== 'walk') keys.clear();
  if (outside() && state !== 'opening') { const dry = state !== 'title' && roofed(); if (umbrella && brolly) { shades?.tick(dt); brolly.tick(dt, W.time(), dry); } if (!busy || state === 'title') S.weather(state === 'title' || state === 'intro' ? 'menu' : dry ? 'coreto' : 'fora'); } if (state === 'title') titleCam(dt); guide.tick(dt); if (turnTo !== null && W.player) { const a = W.player, d = Math.atan2(Math.sin(turnTo - a.heading), Math.cos(turnTo - a.heading)); a.heading += d * (1 - Math.exp(-dt * 11)); moveCoat(dt); } W.tick(dt); if (state === 'end' && C.finale.narrow) part(); if (state === 'opening') film?.after(); if (umbrella) brolly?.hold(); if (!hub) { story.tick(dt); chatter(dt); } if (state === 'walk') { drawMarks(); if (!busy && !hub) thread(); }
}
// what the story needs from the stage
Object.assign(X, { umbrella: on => rain(on, false), replay: async () => { office.data.opened = 0; delete office.data.opened; await overture(); grand = false; await title(); }, watch: id => !!film?.passages.has(id), passage: async id => { const back = hub; await passage(id, honor.fell(id), true); back ? await desk() : await title(); }, notice, settled() { pending = null; }, scene: (to, o) => travel(to, o), desk, panel, lift, walkMode: () => walkMode(), enterState: s => { W.stop(); state = s; HUD(false); }, tray: (a, b, c, list, f, back) => tray(a, b, c, [], f, back, list), converse, speak, leave, gain, marks, sayDark, banner, pic, nick: who => { expr(who, 'surprised'); S.duck(.3, 1.2); }, arms: () => { if (!outside()) W.player.setPose(W.dark ? 'lamp' : 'stand'); },
  /** closes the picture, changes the scene, and opens it again: all the way (hold 0) or only as far as a keyhole */
  async cut(next, change, hold = 0) { busy = true; state = 'cut'; hush(); W.stop(); HUD(false); closePanel(); await dark(true); try { await change(); } catch (e) { fadeTo = 0; busy = false; W.memory(0); $('cap').hidden = $('capStop').hidden = true; walkMode(); throw e; } fadeTo = hold; if (still) fade = hold; await wait(260); busy = false; if (next === 'walk') walkMode(); else state = next; },
  async home(room, at) { stops.ride(room); await W.enter(room, { at, done: G.done, cast: story.cast(room, W.rooms[room].META || (await W.getRoom(room)).META) }); story.lights(); taken(); if (outside()) rain(true, false); else X.arms(); } });
Object.defineProperties(X, { busy: { get: () => busy }, still: { value: still }, quietly: { value: calm }, muttering: { get: () => !!mutter } });
(async () => {
  try {
    W = createWorld(canvas, calm); W.wear = office.worn(); W.costume = C.costume || {}; W.riders = C.riders || null; W.onLoad = progress; W.film = createDirector(W, { calm, lift }); film = createFilm(X); if (calm) W.ink.mat.uniforms.hole.value = 0; W.onStep = () => S.step(W.player.speed > 2); W.onBump = (kind, hard, who) => { S.bump(kind, hard); if (who && !who.surprised && state === 'walk') { who.surprised = true; who.actor.mo.express('surprised'); setTimeout(() => { who.surprised = false; if (W.mode !== 'talk' || W.partner !== who.actor) who.actor.mo.express(who.expr || 'neutral'); }, 1100); } }; W.onRustle = () => S.rustle(); W.onThunder = () => S.thunder(); W.onDoor = to => { if (state === 'walk' && !busy) hub ? office.map() : travel(to); }; addEventListener('resize', () => { W.resize(); if (state === 'watch') clock.layout(); else if (state === 'exam' || state === 'bag') bag.layout(); else if (state !== 'walk' && !$('panel').hidden) W.cam.s.wantShift = lift(); }); if (still) W.pace.level = 4; else { W.pace.start(options.quality); if (W.pace.died && options.quality === 'alta') options.quality = 'auto'; } W.resize(); menus.apply(); X.controls(); if (!W.coarse) document.body.classList.add('pc'); canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); W.pace.lost(); if (G.began && !G.solved && !hub) save(); const E = $('err'); E.replaceChildren(el('div', '', el('p', '', 'A placa de vídeo precisou parar. O jogo está salvo e volta com a imagem mais leve.'), btn('Abrir de novo', () => location.reload(), 'go', 'play'))); E.hidden = false; }); fade = 1; for (const e of document.querySelectorAll('.emb:empty')) e.replaceWith(emblem()); for (const t of document.querySelectorAll('[data-ic]')) t.prepend(icon(t.dataset.ic)); for (const k of ['pointerdown', 'pointerup', 'keydown']) addEventListener(k, () => S.start(), { capture: true }); addEventListener('visibilitychange', () => { if (document.hidden && G.began && !G.solved && !hub) save(); });
    if (!params.has('bare')) await title(); $('load').hidden = true; window.__p = { get film() { return film; }, overture, fallen, CASES, lamp, stops, W, C, S, hands, motes, frame, render: W.render, get G() { return G; }, set G(v) { G = v; }, travel, look, talk, bag, menus, options, begin, title, desk, office, honor, X, get hub() { return hub; }, finale, face, speak, accuse, walkMode, wear, stow, notice, leave, gain, use, plan, dark, card, loading, prizes, save, THREE, story, clock, get state() { return state; }, set state(v) { state = v; } };
    if (still) return; let last = 0; const loop = t => {
      requestAnimationFrame(loop); if (!W.pace.turn(t)) return; const raw = last ? t - last : 16; last = t; const n = Math.min(4, Math.max(1, Math.ceil(raw / 50))), dt = Math.min(.05, Math.max(.001, raw / 1000 / n)); for (let i = 0; i < n; i++) frame(dt);
      if (!peek && ['bag', 'map', 'desk', 'news'].includes(state)) return W.pace.rest(); W.pace.begin(); W.render(); W.pace.end(); if (!busy) W.pace.note(raw); else W.pace.rest();
    }; if (W.pace.soft && !params.has('bare')) menus.slow(); requestAnimationFrame(loop);
  } catch (e) { console.error(e); $('load').hidden = true; $('err').hidden = false; $('err').textContent = 'Não consegui montar o casarão neste navegador. Atualize o navegador ou abra em outro aparelho.'; }
})();

if (!still && !params.has('bare') || params.has('instalar')) invite();
// installed from its own web address the game also opens offline
if (location.hostname.endsWith('.github.io') && 'serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => 0);
