// The office: where every case begins and ends. The wall map of Minas, the culprits, the loose ends,
// the shelf, the telephone and the wardrobe. The words are in data/office.js.
import { createCord } from './engine/cord.js';
import * as THREE from 'three';
import { links, PALM } from './engine/grip.js';
import { OFFICE as O } from './data/office.js';
import { CASES } from './data/cases.js';
import { MINAS } from './data/minas.js';
import { $, el, icon, btn, pic, stars, tabs } from './ui/kit.js';
import { HONOR as H } from './data/honor.js';
import { caseFile, best, officeFile } from './save.js';
import { RAMPS } from './engine/ink.js';
import { POSES } from './engine/poses.js';
const V3 = THREE.Vector3, NS = 'http://www.w3.org/2000/svg', svg = (t, a = {}, ...k) => { const e = document.createElementNS(NS, t); for (const n in a) e.setAttribute(n, a[n]); e.append(...k); return e; };
const clock = s => { const m = Math.floor((s || 0) / 60), h = Math.floor(m / 60); return h ? `${h} h ${m % 60} min` : `${m} min`; }, plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
/** a colour of the painted palette, for swatches on paper */
const tint = ([tone, , ramp]) => { const R = RAMPS[ramp], v = Math.min(4.99, (tone * .78 + .02) * 5), k = Math.floor(v), f = v - k, h = i => parseInt(R[i].slice(1), 16), a = h(k), b = h(k + 1); return '#' + [16, 8, 0].map(s => Math.round((a >> s & 255) * (1 - f) + (b >> s & 255) * f).toString(16).padStart(2, '0')).join(''); };

const PICK = [[2.72, 1.30, -1.98], [1.98, 1.10, -.80], 40]; // over the desk, from the window side
/** The receiver, link by link, as it is modelled in tools/office.py. */
const TILT = 1.18, ROLL = .12 /* how the hand lies on the handle */, SKEW = 24 * Math.PI / 180 /* it lies askew on the desk; in the hand its handle is straightened */, RECEIVER = [[-.140, -.012, 0, .034], [-.105, .0155, 0, .032], [-.078, .0215, 0, .0175], [-.05, .0235, 0, .0162], [0, .026, 0, .0150], [.05, .0235, 0, .0162], [.078, .0215, 0, .0175], [.105, .0155, 0, .032], [.140, -.012, 0, .034]];
export function createOffice(X) {
  const { C, S } = X, D = Object.assign({ secrets: [], found: [], links: [], choice: null, wear: {}, calls: [], cases: {}, coats: null }, officeFile.get()); let ringing = null, ringT = 0, open = null;
  const save = () => { officeFile.set(D); X.prizes?.check(X.G); };
  // a case closed wrong before there was no way back: one last name for whoever was already playing
  if (!D.rules) { for (const id of Object.keys(D.fell || {})) { const g = caseFile.get(id); if (g) caseFile.put(id, { ...g, fallen: null, miss: 1 }); } D.fell = {}; D.rules = 2; officeFile.set(D); }
  const closed = id => X.honor.closed(id), who_ = (id, w) => CASES[id].accuse.who.find(q => q[0] === w)[1];
  // results from before the office existed
  if (!D.cases.cap1 && best.get().stars) { const g = caseFile.get('cap1'), full = g?.solved > 0; D.cases.cap1 = { stars: best.get().stars, ...(full ? { clues: g.clues, ded: g.ded.length, found: g.found.length, miss: g.miss, time: g.time } : {}) }; }

  // ---------- clothes ----------
  const met = n => !n || (n[0] === 'medalha' ? X.prizes.has(n[1]) : n[0] === 'caso' ? !!D.cases[n[1]] : D.choice === n[1]), kinds = Object.keys(O.clothes);
  const LISTS = { corte: O.outfits, cabelo: O.hair, cor: O.dye, ...O.clothes }, chose = (k, id) => LISTS[k].list.find(p => p.id === id && met(p.need)) || LISTS[k].list[0];
  const cut = () => chose('corte', D.wear.corte), key = k => kinds.includes(k) && cut().set ? `${cut().id}.${k}` : k; // every outfit remembers its own colours
  const piece = k => chose(k, D.wear[key(k)]), worn = () => ({ set: cut().set, hair: piece('cabelo').id });
  /** what a piece looks like on the outfit she has on: [[material, look]] */
  function cloth(k, p) {
    if (k === 'casaco') { const t = p.set.trim; return [...Object.entries(p.set), ...(t ? [['satin', [t[0] * .92, 6, t[2], .8]]] : [])]; }
    if (!O.clothes[k]) return Object.entries(p.set || {}); const fit = cut().fits[k], l = Object.values(p.set)[0]; return fit && l ? [[fit[1], [l[0], fit[2] ?? l[1], l[2], fit[3] ?? l[3]]]] : [];
  }
  function dress() {
    const a = X.W?.player, f = a?.fig; if (!f?.look) return; f.plain ||= f.look.value.map(v => v.clone()); f.look.value.forEach((v, i) => v.copy(f.plain[i])); const M = f.META.mats;
    for (const k of ['cor', ...kinds]) for (const [m, l] of cloth(k, piece(k))) { const i = M.indexOf(m); if (i >= 0) f.look.value[i].set(...l); }
    a.locks.look.copy(f.look.value[M.indexOf('hair')]); const c = f.look.value[M.indexOf('coat')]; document.documentElement.style.setProperty('--coat', tint([c.x, c.y, c.z]));
  }
  /** Puts on the outfit and the hairstyle that were chosen. They are loaded when they are first needed. */
  async function refit() { const w = worn(); try { await X.W.change(w.set, w.hair); return true; } catch { return false; } finally { dress(); } }
  const unlocked = () => Object.values(LISTS).flatMap(L => L.list.filter(p => p.need && met(p.need)).map(p => p.id));

  // ---------- the room itself ----------
  function paint() {
    const N = X.W.room.nodes, show = (n, on) => { for (const k of [n, 'tex_' + n]) if (N[k]) N[k].visible = !!on; }, won = D.cases.cap1, has = X.prizes.has;
    for (let i = 1; i <= 10; i++) { const w = D.cases['cap' + i]; for (const n of ['preso', 'p_preso', 'manchete']) show(n + i, w); show('vaga' + i, !w); } for (const id of Object.keys(O.secrets)) { show('ponta_' + id, D.secrets.includes(id)); show('p_ponta_' + id, D.secrets.includes(id)); } O.links.forEach((l, i) => show('fio' + [1, 2, 3][['santo+bilhetes', 'bilhetes+recorte', 'santo+recorte'].indexOf(l.pair.join('+'))], D.links.includes(i) && D.choice !== 'keep'));
    for (const [n, on] of Object.entries({ m_estrela: won, m_taca: has('lince'), m_lupa: has('digital') || has('lupa'), m_relogio: has('noite') || has('cafe'), m_linha: has('ponto'), m_gato: has('gato'), m_vela: has('luz'), m_santo: D.choice })) show(n, on);
  }
  const open_ = c => !c.soon && (!c.need || closed(c.need)), going_ = id => { const g = caseFile.get(id); return g?.began && !g.solved && !g.fallen ? g : null; };
  /** the case that waits for her: one already begun, or the first she has not solved */ const next = () => (O.cases.find(c => going_(c.id)) || O.cases.find(c => open_(c) && !closed(c.id)) || O.cases[0]).id;
  const letter = () => closed('cap1') && !closed('cap2') && !caseFile.get('cap2')?.began;
  const due = () => { const old = caseFile.get('cap1'), fresh = !old?.began && !closed('cap1'); if (fresh) return D.calls.includes('comeco') ? null : 'comeco'; if (D.choice && !D.calls.includes('segredo')) { if (D.choice === 'tell') return 'segredo_barros'; if (!X.honor.inside('severino')) return 'segredo_severino'; } for (const [i, v] of [[1, 'volta'], [2, 'volta2'], [3, 'volta3'], [4, 'volta4']]) { const c = 'cap' + i, k = D.cases[c] ? v : closed(c) ? 'falha' + i : ''; if (k && !D.calls.includes(k) && (D.cases[c] || !D.calls.includes(v))) return k; } if (closed('cap4')) return null; if (closed('cap3') && !O.cases[3].soon && !D.calls.includes('chamado4') && !caseFile.get('cap4')?.began) return 'chamado4'; if (closed('cap3')) return null; if (closed('cap2') && !D.calls.includes('chamado3') && !caseFile.get('cap3')?.began) return 'chamado3'; return null; };
  function enter() { paint(); refit(); chosen = next(); shown = [...O.cases].reverse().find(c => closed(c.id))?.id || 'cap1'; ringing = due(); if (letter() && !D.letter) { D.letter = 1; tell(O.news.letter, 'papel', 1500); } ringT = 1.4; S.cast('escritorio'); mail(); const now = unlocked(); if (D.coats && now.some(i => !D.coats.includes(i))) tell(O.news.coat, 'abrecasaco', 5600); D.coats = now; save(); }
  /** a word at the top of the room, never over a page or a talk */
  const tell = (t, fx, ms) => setTimeout(() => { if (!X.hub) return; if (X.state !== 'walk' || X.busy) return tell(t, fx, 1500); X.toast(t); S.fx(fx, { v: .7 }); }, ms);
  /** what the last case left at the door: a letter from jail or a parcel */
  function mail() { const seen = D.mail ||= []; for (const [k, w] of X.honor.jailed()) if (!seen.includes('carta' + k)) { seen.push('carta' + k); shown = k; tell(H.news.letter, 'papel', 9600); } for (const k of Object.keys(H.tools)) if (D.cases[k] && !seen.includes('pacote' + k)) { seen.push('pacote' + k); tell(`${H.news.tool}: ${H.tools[k].name}`, 'bolso', 9600); } }
  function tick(dt) { if (!ringing || !X.hub) return; const f = X.W.room.nodes.fone, p = X.W.player.root.position, d = Math.hypot(p.x - 2.05, p.z + 1.15); if (X.state === 'walk' && !X.busy) { ringT -= dt; if (ringT < 0) { ringT = 3.6; S.fx('telefone', { v: Math.max(.45, 1 - d * .09), jitter: 0, air: .2 }); } } if (f) f.rotation.z = ringT > 1.9 && ringT < 3.5 && !X.quietly ? Math.sin(performance.now() * .09) * .035 : 0; }
  const goal = () => ringing ? 'Atenda o telefone' : O.cases.some(c => going_(c.id)) ? 'Volte ao caso pelo mapa da parede' : letter() ? 'Um telegrama chegou. Veja o mapa' : O.cases.every(c => c.soon || closed(c.id)) ? 'Nenhum caso novo, por enquanto' : 'Escolha um caso no mapa da parede';
  const SPOTS = { telefone: ['phone', 'Telefone'], mapa: ['map', 'Mapa de Minas'], culpados: ['user', 'Culpados'], pontas: ['needle', 'Pontas soltas'], estante: ['medal', 'Estante'], guarda_roupa: ['bag', 'Guarda-roupa'], maquina: ['quill', 'Máquina de escrever'], radio: ['radio', 'Rádio'], sofa: ['moon', 'Sofá-cama'] };
  const use = id => ({ telefone: phone, mapa: map, culpados: culprits, pontas: board, estante: () => X.menus.prizes(), guarda_roupa: closet, maquina: () => close_up('maquina', ...(D.cases.cap4 ? O.type5 : D.cases.cap3 ? O.type4 : D.cases.cap2 ? O.type3 : D.cases.cap1 ? O.type2 : O.type)), radio, sofa })[id]();

  // ---------- a closer look, in the room ----------
  function near(id, wide = 1.12) { const s = X.W.room.META.spots[id]; X.W.mode = 'close'; X.W.player.root.visible = false; X.W.torch = null; X.W.cam.shot(new V3(...s.eye), new V3(...s.look), s.fov * wide, X.lift(), 4); }
  function close_up(id, title, text, more = []) { X.enterState('look'); S.tap(); const r = X.panel(title, '', text, [...more, btn('Voltar', X.walkMode, 'half')]); near(id); return r; }
  const WAVES = [['escritorio', 'Rádio Inconfidência, para pensar'], ['jardim', 'Uma valsa de salão'], ['misterio', 'Jazz de madrugada'], [null, 'Desligado']]; let wave = 0;
  function radio() { close_up('radio', 'Rádio', WAVES[wave][1] + '.', [btn('Mudar de estação', () => { wave = (wave + 1) % WAVES.length; S.fx('trinco', { v: .7 }); S.fx('chiado', { v: .8 }); S.tune('escritorio', WAVES[wave][0]); $('panel').querySelector('p').textContent = WAVES[wave][1] + '.'; }, '', 'turn')]); }

  /** the light outside is hers to choose: she sleeps until it changes */
  function sofa() { const day = D.sun; close_up('sofa', 'Sofá-cama', day ? O.sofa[1] : O.sofa[0], [btn(day ? 'Descansar até a noite' : 'Dormir até de manhã', () => X.cut('walk', async () => { D.sun = day ? 0 : 1; save(); X.W.daylight(D.sun, true); S.day = D.sun; S.room('escritorio'); S.fx('pano', { v: .6 }); X.W.player.place(.55, 0, 1.05, Math.PI); X.W.cam.s.yaw = .3; await new Promise(r => setTimeout(r, X.still ? 0 : 900)); X.walkMode(); }).then(() => X.banner(D.sun ? 'De manhã' : 'De noite')), 'go', 'moon')]); }

  // ---------- the telephone ----------
  async function phone() {
    if (!ringing) return close_up('telefone', 'Telefone', O.silent[Math.floor(Math.random() * O.silent.length)], X.honor.favors().length ? [btn('Cobrar um favor', favors, 'go', 'phone')] : []);
    const id = ringing, call = O.calls[id] || H.calls[id], W = X.W, a = W.player, f = W.room.nodes.fone, home = f.position.clone(); ringing = null; S.fx('trinco', { v: .7 });
    // the receiver rides on her head, from the ear to the corner of the mouth; the hand closes round its handle and the elbow hangs
    const P_ = structuredClone(POSES.phone), eye = new V3(), t = new V3(), qh = new THREE.Quaternion(), EAR = new V3(-.088, -.030, -.082), LIP = new V3(-.052, -.120, .058), ax = EAR.clone().sub(LIP).normalize(), mid = EAR.clone().add(LIP).multiplyScalar(.5), out = new V3(-1, -.18, .10).addScaledVector(ax, -new V3(-1, -.18, .10).dot(ax)).normalize(), qr = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(ax, out, ax.clone().cross(out))), k = a.fig.kh, back = new THREE.Quaternion(), h = new V3(), p = new V3(), ear = new V3(), un = new THREE.Matrix4(), body = links(RECEIVER), at = new V3(), way = [0, 1, 2, 3].map(() => new V3());
    let lift = 1; const rise = { from: new V3(), q0: new THREE.Quaternion(), q1: new THREE.Quaternion() };
    P_.R.grip = w => body(at.copy(w).applyMatrix4(un)) * .66 * k; /* the receiver is solid */ const cord = createCord(f.children[0]), foot = home.clone().add(new V3(-.075, -.085, -.03)); W.scene.add(cord.mesh); mid.addScaledVector(out, .010); f.children[0].rotation.y = SKEW; const hold = () => {
      a.root.updateMatrixWorld(true); const B = a.fig.B, R = P_.R; B['eye.L'].getWorldPosition(eye).add(B['eye.R'].getWorldPosition(t)).multiplyScalar(.5); B.head.getWorldQuaternion(qh); f.position.copy(eye).add(t.copy(mid).multiplyScalar(k).applyQuaternion(qh)); f.quaternion.copy(qh).multiply(qr); f.scale.setScalar(.66 * k); if (lift < 1) { t.copy(f.position); f.position.lerpVectors(rise.from, t, lift); f.position.y += .035 * Math.sin(Math.PI * lift); f.quaternion.slerpQuaternions(rise.q0, rise.q1.copy(f.quaternion), lift); } f.updateMatrixWorld(true); un.copy(f.matrixWorld).invert();
      back.copy(a.root.quaternion).invert().multiply(f.quaternion); ear.set(1, 0, 0).applyQuaternion(back); p.set(0, -Math.cos(ROLL), -Math.sin(ROLL)).applyQuaternion(back); h.crossVectors(p, ear); h.multiplyScalar(Math.sin(TILT)).addScaledVector(ear, Math.cos(TILT)).normalize();
      R.hand = [-h.x, h.y, h.z]; R.palm = [-p.x, p.y, p.z]; a.root.worldToLocal(t.set(0, .0245, 0).applyMatrix4(f.matrixWorld)).multiplyScalar(1 / k); t.y -= (a.mo.state.rise || 0) / k; [-t.x, t.y, t.z].forEach((v, i) => { R.at[i] = v - R.hand[i] * .076 - R.palm[i] * (PALM + .0108); }); /* the handle lies across the palm, against it */
      if (picking) picking(); if (picking && lift < .45) return a.locks.part(null); t.copy(EAR).multiplyScalar(k * 1.1).applyQuaternion(qh).add(eye); h.set(-.075, -.135, -.005).multiplyScalar(k).applyQuaternion(qh).add(eye); p.set(.45, 0, -1).applyQuaternion(qh); a.locks.part(t, h, .062 * k, p); if (picking) return; f.updateMatrixWorld(true); cord.lay(f.localToWorld(h.set(-.141, -.014, 0)), foot, .085, [[-.055, 1.13, .298], [-.13, .93, .295], [-.33, .80, .17], [-.43, .83, -.20]].map((q, i) => a.root.localToWorld(way[i].set(...q).multiplyScalar(k)))); /* down her front, under the elbow and round to the desk */
    };
    // first she takes it: she bends over the desk, the open hand comes down on the handle, closes, and brings it to her ear
    let picking = null; const sm = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
    const brief = X.calm && !window.__film; if (!brief) { let u = 0, up; const taken = new Promise(r => { up = r; }), R = P_.R, base = new V3(); await X.cut('talk', () => {
      a.setPose('stand'); a.mo.setPose(P_); a.speed = 0; W.stop(); a.place(1.90, 0, -.60, Math.PI); a.root.visible = true; W.mode = 'coat'; W.glance = null; rise.from.copy(home).add(new V3(0, -.012, 0)); rise.q0.setFromAxisAngle(new V3(0, 1, 0), Math.PI - SKEW); hold(); for (let i = 0; i < 20; i++) { a.update(1 / 30, null); hold(); } R.fit = null; a.update(1 / 30, null); hold(); // solved at the ear; the hand keeps that grip
      picking = () => { R.w = sm(.10, .74, u); R.open = 1 - sm(.70, .96, u); R.at[1] += .20 * (1 - sm(.46, .84, u)); R.at[2] -= .17 * (1 - sm(.28, .66, u)); /* up in front of her first, then out and down on it */ cord.mesh.visible = lift > .03; P_.lean = .46 * sm(.0, .70, u) * (1 - sm(1.02, 1.75, u)); W.glance = u < 1.15 ? rise.from : null; f.updateMatrixWorld(true); cord.lay(f.localToWorld(h.set(-.141, -.014, 0)), base.copy(home).add(p.set(.085, -.085, -.03)), .012 + .05 * lift); };
      const step = dt => { u += dt; if (u > .72 && u - dt <= .72) S.fx('trinco', { v: .8 }); lift = sm(1.0, 1.78, u); hold(); if (u > 2.0) up(); }; u = 0; lift = 0; for (let i = 0; i < 12; i++) { hold(); a.update(1 / 30, null); } hold(); W.hold = step; W.cam.shot(new V3(...PICK[0]), new V3(...PICK[1]), PICK[2], X.lift(), 60); W.cam.snap(); });
      await taken; picking = null; cord.mesh.visible = true; lift = 1; R.w = 1; R.open = 0; P_.lean = 0; a.place(2.44, 0, -.50, .12); W.hold = null; }
    const settle = async (n, g) => { if (X.state === 'talk' && !brief) return g(); await X.cut(n, g); };
    await settle('talk', () => { a.setPose('stand'); a.mo.setPose(P_); a.speed = 0; W.stop(); a.place(2.44, 0, -.50, .12); a.root.visible = true; W.mode = 'coat'; W.glance = null; hold(); for (let i = 0; i < 30; i++) { a.update(1 / 30, null); hold(); } P_.R.fit = null; a.update(1 / 30, null); hold(); W.hold = hold; view(0); W.cam.snap(); });
    // the camera moves a little with every turn of the talk
    function view(i) { const p = a.root.position, wide = innerWidth > innerHeight * 1.25 ? [.15, .06, .02, .10][i % 4] : 0, L = [[[.34, 1.44, 1.42], [-.06, 1.31, 0], 36], [[-.55, 1.42, 1.15], [.0, 1.37, 0], 31], [[-.20, 1.43, 1.06], [-.04, 1.39, 0], 29], [[.72, 1.62, 1.75], [-.30, 1.12, -.2], 44]][i % 4]; W.cam.shot(new V3(p.x + L[0][0] + wide, L[0][1], p.z + L[0][2]), new V3(p.x + L[1][0] + wide, L[1][1], p.z + L[1][2]), L[2], X.lift(), i ? 2.2 : 60); }
    let i = 0; const P = C.people[call.who]; const next = () => {
      if (i >= call.lines.length) return bye(); const [m, t] = call.lines[i++], mine = m === 'iris', dur = S.speak(mine ? 'iris' : call.who, t, mine ? 1 : .95); a.mo.talk(mine && !X.quietly ? (dur ? dur + .3 : t.length * .05) : 0, dur ? S.mouth : null); a.mo.listen(!mine); a.mo.express(mine ? 'neutral' : m === 'sad' ? 'sad' : m === 'happy' ? 'happy' : 'neutral');
      X.panel(mine ? 'Íris' : P.name, mine ? 'Detetive' : call.where, t, [btn(i === call.lines.length ? 'Desligar' : 'Continuar', next, 'go', i === call.lines.length ? 'phone' : 'next')], null, dur); $('panel').classList.toggle('me', mine); if (i > 1 && i % 2) view((i - 1) / 2 | 0); $('panel').querySelector('.opts .btn')?.focus({ preventScroll: true });
    }; next();
    async function bye() { S.shut(); S.fx('trinco', { v: .8 }); D.calls.push(id.startsWith('segredo') ? 'segredo' : id); save(); await X.cut('walk', () => { W.hold = null; a.locks.part(null); cord.dispose(); f.position.copy(home); f.children[0].rotation.y = 0; f.rotation.set(0, 0, 0); f.scale.setScalar(1); a.mo.talk(0); a.mo.listen(false); a.mo.express('neutral'); a.setPose('stand'); W.cam.s.yaw = .22 + .3; }); ringing = due(); ringT = 4; X.goal(true); }
  }

  // ---------- favours, one call each ----------
  function favors() {
    X.panel('Favores', '', H.phone.ask, [...X.honor.favors().map(f => btn(f.name, () => favor(f), '', f.icon, f.does)), btn('Voltar', X.walkMode, 'half')]);
  }
  function favor(f) {
    const k = X.honor.going(), say = ([, t], b) => { const dur = S.speak(f.who, t, .95); X.panel(f.name, f.where, t, b, null, dur); }, back = btn(H.phone.keep, favors, 'half'); S.fx('trinco', { v: .7 });
    if (!k) return say(f.hello, [el('p', 'fine', H.phone.none), back]);
    const spend = who => { const r = X.honor.spend(f.id, who); if (!r) return favors(); S.found(true); say(r, [el('p', 'fine', r[2] + (r[3] ? '' : who ? `: ${who_(k, who)}` : '')), btn('Desligar', X.walkMode, 'go', 'phone')]); }, c = O.cases.find(c => c.id === k);
    say(f.hello, f.kind === 'alibi' ? [...CASES[k].accuse.who.filter(([w]) => !CASES[k].accuse.joke.includes(w)).map(([w, t]) => btn(t, () => spend(w), '', 'user')), back] : [btn('Usar agora', () => spend(), 'go', f.icon, `${f.does}, em “${c.title}”`), back]);
  }

  // ---------- full pages: map, culprits, loose ends ----------
  const page = $('desk'), body = $('deskPage'); let closing = null;
  function show(kind, title, kids, after) { const first = page.hidden; page.className = 'screen ' + kind; page.querySelector('h2').replaceChildren(icon(SPOTS[kind][0]), title); body.replaceChildren(...kids); page.setAttribute('aria-label', title); closing = after || null; open = kind; if (first) { X.overlay('desk', page, true); S.fx(kind === 'mapa' ? 'mapa' : 'papel', { v: .8 }); page.querySelector('.close').focus({ preventScroll: true }); if (!X.quietly) body.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' }); } }
  function shut() { open = null; S.fx('papel', { v: .6 }); X.overlay(null, page, false); paint(); closing?.(); }
  page.querySelector('.close').addEventListener('click', shut);

  // the state of Minas on the wall; every case is a pin
  let chosen = 'cap1';
  function map() {
    const s = svg('svg', { viewBox: '-14 -14 1028 847', 'aria-hidden': 'true' }), P = L => 'M' + L.map(p => p.join(' ')).join('L'), flow = L => { let d = `M${L[0]}`; L.forEach((p, i) => { const n = L[i + 1]; if (i && n) d += `Q${p} ${(p[0] + n[0]) / 2},${(p[1] + n[1]) / 2}`; else if (i) d += `L${p}`; }); return d; };
    const land = P(MINAS.line) + 'Z'; s.append(svg('defs', {}, svg('clipPath', { id: 'mgc' }, svg('path', { d: land })))); s.append(svg('path', { d: land, class: 'under' }), svg('path', { d: land, class: 'land' })); const inner = svg('g', { 'clip-path': 'url(#mgc)' }); inner.append(svg('path', { d: land, class: 'edge' }));
    // little hills, the way old maps drew them
    let hills = ''; for (let i = 0; i < 150; i++) { const a = i * 2.39996, r = Math.sqrt(i / 150) * 560, x = Math.round(620 + Math.cos(a) * r), y = Math.round(500 + Math.sin(a) * r * .8); if (MINAS.towns.some(t => x > t[1] - 26 && x < t[1] + 175 && Math.abs(y - t[2]) < 26) || O.cases.some(c => Math.abs(c.at[0] - x) < 60 && Math.abs(c.at[1] - y) < 60)) continue; hills += `M${x - 11} ${y}q5 -13 11 -13t11 13M${x + 3} ${y - 10}l5 9`; } inner.append(svg('path', { d: hills, class: 'hills' })); for (const r of MINAS.rivers) inner.append(svg('path', { d: flow(r), class: 'river' })); for (const r of MINAS.rails) inner.append(svg('path', { d: flow(r), class: 'rail' })); s.append(inner, svg('path', { d: land, class: 'line' }));
    const bh = MINAS.towns[0], c = O.cases.find(c => c.id === chosen), [x0, y0, x1, y1] = [bh[1], bh[2], ...c.at]; for (const [n, x, y, big] of MINAS.towns) { if (!big) s.append(svg('circle', { cx: x, cy: y, r: 5, class: 'dot' })); const t = svg('text', { x: x + (big ? 54 : 13), y: y + (big ? 6 : 7), class: big ? 'big' : '' }); t.textContent = n; s.append(t); }
    s.append(svg('path', { d: `M${x0} ${y0}Q${(x0 + x1) / 2 - (y1 - y0) * .35} ${(y0 + y1) / 2 + (x1 - x0) * .35} ${x1} ${y1}`, class: 'thread', pathLength: 1 }));
    const rose = svg('g', { transform: 'translate(120 640)', class: 'rose' }); rose.append(svg('circle', { r: 58 }), svg('path', { d: 'M0-76L13-13 76 0 13 13 0 76-13 13-76 0-13-13z' }), svg('path', { d: 'M0-76L13-13 0 0zM76 0L13 13 0 0zM0 76L-13 13 0 0zM-76 0L-13-13 0 0z', class: 'dark' })); s.append(rose);
    const at = ([x, y]) => `left:${(x + 14) / 10.28}%;top:${(y + 14) / 8.47}%`, box = el('div', 'state', s), old = going_(c.id), locked = !c.soon && !open_(c);
    const home = el('span', 'home', icon('house')); home.style.cssText = at([x0, y0]); box.append(home);
    for (const k of O.cases) { const done = D.cases[k.id], shut_ = !open_(k), b = el('button', 'pinb' + (shut_ ? ' soon' : done ? ' done' : closed(k.id) ? ' lost' : '') + (k.id === chosen ? ' on' : ''), icon(shut_ ? 'lock' : 'pin'), el('span', '', shut_ ? `Capítulo ${k.n}` : k.title)); b.type = 'button'; b.style.cssText = at(k.at); b.setAttribute('aria-pressed', k.id === chosen); b.addEventListener('click', () => { chosen = k.id; S.click(); map(); }); box.append(b); }
    const all = Object.keys(CASES[c.id]?.clues || {}).length, won = D.cases[c.id], lost = X.honor.fell(c.id), go = fresh => { open = null; X.overlay(null, page, false); X.begin(fresh, c.id); }, acts = c.soon ? [el('p', 'plus', 'Em breve')] : locked ? [el('p', 'plus', O.locked)] : lost ? [btn('Ver o que aconteceu', () => { shown = c.id; S.click(); culprits(); }, '', 'folder')] : old ? [btn('Voltar ao caso', () => go(false), 'go', 'play', `${old.clues.length} de ${all} provas, ${clock(old.time)}`), btn('Começar do zero', () => X.menus.sure(() => go(true)), '', 'folder')] : [btn(won ? 'Investigar de novo' : 'Pegar o caso', () => go(true), 'go', won ? 'folder' : 'lens')];
    show('mapa', 'Mapa de Minas', [box, el('aside', 'slipc', el('small', '', `Capítulo ${c.n}`), el('h3', '', c.title), el('p', 'town', c.soon ? c.town : `${c.town}, ${c.date}`), c.soon || locked || won || lost ? null : fame(c.id), el('p', '', c.text), c.room && !locked ? pic('rooms', c.room, 'view') : null, won ? el('p', 'res', stars(won.stars), ' Caso encerrado') : lost ? el('p', 'res bad', 'Mal resolvido. Este caso não se reabre.') : null, el('div', 'acts', ...acts))]);
  }

  /** what her name is worth in the case she is about to take */
  function fame(id) {
    const n = X.honor.name(id); if (!n) return null; return el('div', 'fama ' + n, el('b', '', n === 'bad' ? 'O nome da Íris está manchado' : 'O nome da Íris está em alta'), el('span', '', n === 'bad' ? `O Barros quer ${X.honor.need(id)} provas em vez de ${CASES[id].fallen.need}, só aceita uma acusação, e algumas pessoas se recusam a responder.` : 'Algumas pessoas vão contar mais do que contariam a outra detetive.'));
  }

  // who did it, why, and what was left behind
  let shown = 'cap1';
  function culprits() {
    const cards = O.cases.map(c => { const w = D.cases[c.id], f = X.honor.fell(c.id), b = el('button', 'mugc' + (w || f ? '' : ' none') + (f ? ' bad' : '') + (c.id === shown ? ' on' : ''), el('i', 'tack'), w ? pic('people', c.face) : f ? pic('people', f) : el('span', 'who', '?'), el('span', 'nm', w ? c.who : f ? f === CASES[c.id].accuse.culprit ? 'Mal resolvido' : 'Prisão por engano' : `Capítulo ${c.n}`)); b.type = 'button'; b.setAttribute('aria-pressed', c.id === shown); b.addEventListener('click', () => { shown = c.id; S.click(); culprits(); }); return b; });
    const c = O.cases.find(c => c.id === shown), w = D.cases[c.id], row = (a, b) => el('div', '', el('dt', '', a), el('dd', '', b)); let paper;
    const f = X.honor.fell(c.id), free = f === CASES[c.id]?.accuse.culprit, note = H.letters[c.id]?.[f]; if (f) paper = el('article', 'dossier', el('i', 'stamp', 'Mal resolvido'), el('small', '', `Capítulo ${c.n}: ${c.title}`), el('h3', '', who_(c.id, f)), el('p', 'town', free ? 'Liberação por falta de provas' : 'Prisão por engano'), note ? el('div', 'carta', el('small', '', 'Carta da cadeia'), el('p', '', note)) : null, el('p', '', CASES[c.id].fallen.news[f][2]), el('p', 'end', free ? 'Quem fez isso está solto, e sabe disso.' : 'Este retrato não devia estar aqui. O de quem fez isso, sim. Está solto.'));
    else if (!w) paper = el('article', 'dossier', el('h3', '', c.title), el('p', '', c.soon ? 'Este caso ainda não chegou à mesa. Quando chegar, alguém vai ganhar uma moldura.' : 'A moldura está vazia. Quem vai para o mural, só você pode dizer.'));
    else {
      const Q = CASES[c.id], all = Object.keys(Q.clues), left = {}; for (const id of w.clues ? all.filter(i => !w.clues.includes(i)) : []) { const r = Q.rooms[Q.clues[id].room]; left[r] = (left[r] || 0) + 1; } const L = Object.entries(left);
      paper = el('article', 'dossier', el('i', 'stamp', 'Encerrado'), el('small', '', `Capítulo ${c.n}: ${c.title}`), el('h3', '', c.who), el('p', 'town', c.role), stars(w.stars), el('p', '', c.why), el('p', '', c.how), el('p', 'end', c.end), w.clues ? el('dl', '', row('Provas', `${w.clues.length} de ${all.length}`), row('Detalhes', `${w.found} de ${Object.values(Q.details).flat().length}`), row('Conclusões', `${w.ded} de ${Object.keys(Q.deductions).length}`), row('Tempo', clock(w.time))) : null, w.clues ? el('p', 'left', el('b', '', L.length ? 'Ficou para trás: ' : 'Nada ficou para trás.'), L.map(([r, n]) => `${plural(n, 'prova', 'provas')} em ${r}`).join('; ')) : null);
    }
    show('culpados', 'Culpados', [el('div', 'mugs', ...cards), paper]);
  }

  // the other board: things that belong to no case. Red thread, two by two
  let sewing = false, first = null, msg = '', lastSew = null;
  const linkOf = (a, b) => O.links.findIndex(l => l.pair.includes(a) && l.pair.includes(b));
  function board() {
    const ids = Object.keys(O.secrets), have = D.secrets.filter(i => O.secrets[i]), all = O.links.every((_, i) => D.links.includes(i)), wall = el('div', 'cork'), th = svg('svg', { class: 'fios', 'aria-hidden': 'true' });
    ids.forEach((id, i) => { if (!have.includes(id)) { if (have.length) wall.append(el('span', 'ponta none p' + i)); return; } const s = O.secrets[id], f = s.details.filter(d => D.found.includes(`${id}.${d.key}`)).length, b = el('button', 'ponta p' + i, el('i', 'tack'), pic('items', id), el('span', 'nm', s.title), el('span', 'dots', ...s.details.map((_, k) => el('i', k < f ? 'on' : '')))); b.type = 'button'; b.dataset.id = id; if (sewing) b.setAttribute('aria-pressed', first === id); b.addEventListener('click', () => pick(id)); wall.append(b); }); wall.append(th);
    const list = D.links.map(i => O.links[i]), side = el('aside', 'slipc');
    if (!have.length) side.append(el('p', '', O.boardEmpty)); else if (D.choice) { const v = O.solved; side.append(el('small', '', 'Ponta solta'), el('h3', '', v.title), pic('people', v.pic, 'face'), el('p', 'end', v[D.choice].done), el('p', '', v.text[1])); }
    else { side.append(el('p', 'say', msg || (sewing ? first ? `Agora a outra ponta da linha.` : 'Linha na mão. Toque em duas coisas que se explicam.' : 'Toque numa ponta solta para olhar de perto.'))); for (const l of list) side.append(el('div', 'lk', el('h4', '', l.title), el('p', '', l.text))); side.append(el('div', 'acts', all ? btn('Dar nome a esta ponta', name, 'go', 'pin') : have.length > 1 ? btn(sewing ? 'Soltar a linha' : 'Pegar a linha', () => { sewing = !sewing; first = null; msg = ''; S.fx(sewing ? 'agulha' : 'solta', { v: .8 }); board(); }, sewing ? '' : 'go', 'needle') : null)); [...side.lastChild.childNodes].forEach(n => n.nodeType === 3 && n.remove()); }
    show('pontas', 'Pontas soltas', [wall, side]); requestAnimationFrame(threads);
    function threads() { const o = wall.getBoundingClientRect(), mid = id => { const r = wall.querySelector(`[data-id="${id}"] .tack`)?.getBoundingClientRect(); return r && [r.left - o.left + r.width / 2, r.top - o.top + r.height / 2]; }; th.replaceChildren(); if (D.choice === 'keep') return; for (const i of D.links) { const [a, b] = O.links[i].pair.map(mid); if (!a || !b) continue; const d = `M${a}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + 26} ${b}`; for (const c of ['sh', 'th', 'hi']) th.append(svg('path', { d, class: c + (lastSew === i ? ' new' : ''), pathLength: 1 })); } lastSew = null; }
  }
  function pick(id) {
    if (!sewing) { S.grab(id); page.hidden = true; return X.bag.exam(id, D.secrets, () => board()); }
    if (!first || first === id) { first = first === id ? null : id; S.fx('agulha', { v: .7 }); msg = ''; return board(); }
    const a = first, i = linkOf(a, id), seen = k => O.secrets[k].details.some(d => D.found.includes(`${k}.${d.key}`)); first = null;
    if (D.links.includes(i)) { msg = 'Essas duas já estão ligadas.'; S.fx('solta'); } else if (!seen(a) || !seen(id)) { msg = 'A linha não segura. Falta conhecer melhor o que está pendurado aqui.'; S.wrong(); } else { D.links.push(i); lastSew = i; msg = ''; save(); S.fx('costura', { v: 1, jitter: 0 }); setTimeout(() => S.solved(), 500); if (D.links.length === O.links.length) sewing = false; } board();
  }
  function name() {
    const who = Object.keys(C.people).concat('augusto'); let said = 'As três coisas passaram pela mesma mão, naquela casa. Pela mão de quem?';
    const ask = () => { const r = el('aside', 'slipc wide', el('h3', '', 'De quem é a mão?'), el('p', 'say', said), el('div', 'faces', ...who.map(w => { const b = el('button', 'mini', pic('people', w), el('span', 'nm', C.people[w]?.name || 'Dr. Augusto')); b.type = 'button'; b.addEventListener('click', () => { S.fx('carimbo'); if (w === O.solved.pic) return reveal(); S.wrong(); said = 'O nó se desmancha. Essa mão não explica as três coisas.'; ask(); }); return b; }))); body.lastChild.replaceWith(r); }; ask();
  }
  function reveal() {
    const v = O.solved, wall = body.firstChild; S.solved(); const pickIt = c => { D.choice = c; save(); S.fx(c === 'keep' ? 'solta' : 'lapis', { v: 1 }); board(); };
    show('pontas', 'Pontas soltas', [wall, el('aside', 'slipc wide', el('div', 'named', pic('people', v.pic, 'face'), el('h3', '', v.title)), ...v.text.map(t => el('p', '', t)), el('h4', '', v.ask), el('div', 'acts', btn(v.keep.label, () => pickIt('keep'), '', 'needle', v.keep.sub), btn(v.tell.label, () => pickIt('tell'), '', 'letter', v.tell.sub)))]); body.lastChild.scrollTop = 0;
  }

  // ---------- the wardrobe ----------
  let tab = 'corte', yaw = 0, trying = 0;
  async function closet() {
    const W = X.W; let pages = null; tab = 'corte'; await X.cut('closet', () => { const a = W.player; W.stop(); a.setPose('stand'); a.speed = 0; a.place(-2.02, 0, 1.22, Math.PI + .25); yaw = a.heading; a.root.visible = true; W.mode = 'coat'; S.fx('range', { v: .7 }); a.mo.express('neutral'); for (let i = 0; i < 20; i++) a.update(1 / 30, null); draw(''); frame(60); W.cam.snap(); });
    W.glance = W.camera.position; frame(60);
    function frame(k = 4) { const up = tab === 'cabelo'; W.cam.shot(new V3(up ? -1.88 : -1.62, up ? 1.52 : 1.22, up ? -.30 : -1.75), new V3(-2.06, up ? 1.40 : .90, 1.22), up ? 28 : 38, X.lift(), k); }
    function tile(k, p, cur, look, mark = null) {
      const ok = met(p.need), b = el('button', (look.nodeType ? 'cl pc' : `cl w${look[1]}`) + (ok ? '' : ' shut'), el('i', '', ok ? look.nodeType ? look : mark ? el('b') : null : icon('lock')), el('span', 'nm', ok ? p.label || p.name : '?')); b.type = 'button';
      if (!look.nodeType) b.style.setProperty('--c', ok ? tint(look) : '#8d8069'); if (mark) b.style.setProperty('--b', tint(mark)); b.setAttribute('aria-pressed', p === cur); b.setAttribute('aria-label', ok ? p.label || p.name : `Bloqueado. ${p.need[2]}`);
      b.addEventListener('click', () => { if (!ok) { S.fx('tranca', { v: .5 }); return draw(p.need[2] + '.'); } put(k, p, b); }); return b;
    }
    async function put(k, p, b) {
      const now = ++trying, back = D.wear[key(k)]; D.wear[key(k)] = p.id; const says = p.text ? `${p.name}. ${p.text}` : (p.label || p.name) + '.';
      if (k === 'corte' || k === 'cabelo') { b.classList.add('wait'); const good = await refit(); if (now !== trying) return; if (!good) { D.wear[key(k)] = back; await refit(); if (X.state === 'closet') draw('Não deu para abrir essa gaveta. Confira a internet e tente de novo.'); return; } }
      save(); dress(); if (X.state !== 'closet') return; S.fx(k === 'cabelo' || k === 'cor' ? 'pano' : 'fechacasaco', { v: .6, rate: 1.1 }); W.player.heading = yaw; W.player.mo.jolt?.(.25); draw(says);
    }
    function draw(text) {
      const old = pages?.scrollTop, a = W.player, F = a.fig, look = m => { const v = F.plain[F.META.mats.indexOf(m)]; return [v.x, v.y, v.z, v.w]; }, set = cut(), T = el('div', 'rail'), grid = (...k) => el('div', 'cloths', ...k);
      const first = { corte: 'corte', cabelo: 'cabelo', cores: 'casaco' }[tab], cur = piece(first), r = X.panel('Guarda-roupa', '', text || (tab === 'cores' ? 'Cada roupa guarda as cores dela.' : cur.text || cur.name), [btn('Pronto', done, 'go', 'check')]);
      tabs(T, [['corte', 'Roupas', 'bag'], ['cabelo', 'Cabelo', 'user'], ['cores', 'Cores', 'brush']], tab, k => { const same = k === tab; tab = k; pages = null; S.fx('pano', { v: .5 }); draw(''); if (!same) frame(); });
      const L = []; if (tab === 'corte') L.push(grid(...O.outfits.list.map(p => tile('corte', p, cur, pic('roupas', p.id))))); if (tab === 'cabelo') L.push(grid(...O.hair.list.map(p => tile('cabelo', p, cur, pic('cabelos', p.id)))), el('h3', 'sec', O.dye.label), grid(...O.dye.list.map(p => tile('cor', p, piece('cor'), p.set.hair || look('hair')))));
      if (tab === 'cores') for (const k of kinds) { const fit = k === 'casaco' ? ['Casaco', 'coat'] : set.fits[k]; if (!fit) continue; L.push(el('h3', 'sec', fit[0]), grid(...O.clothes[k].list.map((p, i) => { const c = Object.fromEntries(cloth(k, p)), q = !i && (set.set || k !== 'casaco') ? { ...p, label: 'Original', ref: p } : p; return tile(k, q, piece(k) === p ? q : null, c[fit[1]] || look(fit[1]), k === 'casaco' ? c.button || look('button') : null); }))); }
      r.o.before(T, ...L); pages = r.o.parentNode; if (old) pages.scrollTop = old; r.more();
    }
    async function done() { S.fx('range', { v: .5 }); await X.cut('walk', () => { W.glance = null; W.cam.s.yaw = W.player.heading + Math.PI + .3; }); }
  }
  const spin = dx => { yaw += dx * .011; X.W.player.heading = yaw; };

  return {
    data: D, secrets: O.secrets, spots: SPOTS, enter, tick, use, goal, map, dress, refit, worn, spin, save, name: O.name, get next() { return next(); },
    get open() { return open; }, esc: () => { if (sewing) { sewing = false; first = null; board(); } else shut(); },
    /** something odd, put away: it waits on the second board */
    keep(id) { if (D.secrets.includes(id)) return false; D.secrets.push(id); save(); return true; },
    /** the wrong person was taken: it hangs on the wall for good */
    fail(id, who) { if (D.cases[id]) return; (D.fell ||= {})[id] ||= who; save(); },
    /** a new game: the office as it was on the first day */
    store: save, wipe() { for (const k of Object.keys(D)) delete D[k]; Object.assign(D, { secrets: [], found: [], links: [], choice: null, wear: {}, calls: [], cases: {}, coats: null, rules: 2 }); chosen = shown = 'cap1'; ringing = null; },
    solve(id, r) { const o = D.cases[id]; if (!o || !o.clues || r.stars > o.stars || r.stars === o.stars && r.clues.length >= o.clues.length) D.cases[id] = { ...r, stars: Math.max(r.stars, o?.stars || 0) }; save(); },
  };
}
