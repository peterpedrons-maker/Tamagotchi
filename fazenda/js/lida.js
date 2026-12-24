// The work of the farm: what lies in front of her and what can be done with it, the walk to it, the tool out of the pocket,
// and what each movement does. What it earns and costs is settled in js/game.js, through `on`.
import * as THREE from 'three';
import { learn } from './hero.js';
import { WORK, LOAD, ROSE, createTools } from './work.js';
import { createPlots, createHarvest, createBox, eggGeometry } from './plot.js';
import { NESTS, HAY, SIGNS, SHOP } from './build.js';
import { paintMat } from './props.js';
const V3 = THREE.Vector3, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const TOOL = { arar: 'enxada', plantar: 'sementes', regar: 'regador', racao: 'sementes', ordenhar: 'balde', obra: 'martelo' }, FAR = { arar: .62, plantar: .66, regar: .82, colher: .66, ovo: .52, afago: .66, erguer: .55, racao: 1.0, obra: .62 };
export const HOME = new V3(1.77, 0, 2.85), COCHO = new V3(-6.55, 0, 3.75), VENDE = new V3(SHOP[0], 0, SHOP[1] + 1.15);
const DO = { arar: 'Arar', plantar: 'Plantar', regar: 'Regar', colher: 'Colher' };

export function createLida({ scene, env, hero, animals, bits, puffs, snd, cam, G, inp, say }) {
  learn(WORK); const tools = createTools(env, scene, hero.fig), root = hero.root, K = hero.K, B = hero.fig.B;
  const spots = []; for (const x of [.92, 2.62, 4.32]) for (let i = 0; i < 4; i++) spots.push([x, 1.62 - i * 1.17]);
  const plots = createPlots(env, scene, spots), harvest = createHarvest(env, scene), box = createBox(env, scene, harvest), v = new V3(), v2 = new V3(), q = new THREE.Quaternion();
  const eggG = eggGeometry(), eggM = paintMat(env, { cls: 1 });
  const W = { plots, box, harvest, tools, eggs: [], job: null, target: null, held: null, look: new V3(), lookOn: false, armed: false, seed: 'cenoura', power: { enxada: 1, regador: 1 }, on: {} }; let pull = 0, sent = 0, wetT = 0;
  for (const p of plots) p.onGrow = (p, s) => snd.grow(s);
  const putBox = (at, yaw) => { box.g.position.copy(at).setY(0); box.g.rotation.set(0, yaw, 0); }; putBox(HOME, .3);
  W.open = n => plots.forEach((p, i) => { p.open = i < n; p.g.visible = p.open; });
  W.egg = i => { const [x, z] = NESTS[i % NESTS.length], n = W.eggs.filter(e => e.nest === i % NESTS.length).length, m = new THREE.Mesh(eggG, eggM), e = { nest: i % NESTS.length, x: x + (n % 3 - 1) * .07 * (n ? 1 : 0), z: z + (n > 2 ? .07 : 0), m }; m.castShadow = true; m.position.set(e.x, .01, e.z); m.rotation.y = i * 2.1; scene.add(m); W.eggs.push(e); };
  const dropEgg = e => { scene.remove(e.m); W.eggs.splice(W.eggs.indexOf(e), 1); };
  W.reset = () => { for (const e of [...W.eggs]) dropEgg(e); harvest.drop(); W.held = null; box.empty(); box.held = false; putBox(HOME, .3); W.job = W.target = null; sent = 0; W.armed = false; hero.leave(); hero.bear(null); hero.take(null); K.quick = 16; K.bendy = 1.25; };
  W.home = () => { box.held = false; hero.bear(null); putBox(HOME, .3); };

  // ---------- machete out, machete away ----------
  W.arm = () => { if (W.armed) return; W.armed = true; W.job = W.target = null; snd.water(0); pull = 0; if (W.held) { harvest.drop(); W.held = null; } tools.balde.mesh.visible = false; if (box.held) { box.held = false; const b = box.g.position; putBox(v.set(b.x, 0, b.z), box.g.rotation.y); snd.box(); } hero.leave(); hero.bear(null); W.swap = 'facao'; hero.play('bolso', hero.heading); };
  W.disarm = () => { if (!W.armed) return; W.armed = false; hero.leave(); K.quick = 16; K.bendy = 1.25; W.swap = null; hero.play('bolso', hero.heading); };

  // ---------- what is in front of her ----------
  /** The thing the action button would do now: { what, label, x, y, z, obj }. */
  W.scan = () => {
    const P = root.position, y = hero.heading, L = []; let best = null; const put = (what, label, x, z, r, h = .9, obj = null, late = 0) => { const dx = x - P.x, dz = z - P.z, d = Math.hypot(dx, dz); if (d > r) return; const a = Math.abs(wrap(Math.atan2(dx, dz) - y)), s = d + (d > .25 ? a * .28 : 0) + late; if (!best || s < best.s) best = { what, label, x, y: h, z, obj, s }; };
    if (W.armed || G.over) return W.target = null;
    if (box.held) { put('vender', 'Vender tudo', VENDE.x, VENDE.z - .6, 1.9, 1.5); if (!best) best = { what: 'pousar', label: 'Pousar a caixa', x: P.x, y: 1.75, z: P.z }; return W.target = best; }
    for (const p of plots) if (p.open) { const n = p.needs(); if (n) put(n, n === 'plantar' ? W.on.label?.(n) || DO[n] : DO[n], p.x, p.z, 1.5, .55, p); }
    for (const e of W.eggs) put('ovo', 'Pegar o ovo', e.x, e.z, 1.15, .4, e, -.35);
    for (const h of animals.hens) if (!h.petted && !h.in) put('afago', 'Fazer carinho', h.x, h.z, .95, .75, h, .45);
    for (const c of animals.cows) { if (c.milk) put('ordenhar', 'Tirar leite', c.x, c.z, 1.7, 1.7, c, -.4); else if (!c.petted) put('carinho', 'Fazer carinho', c.x, c.z, 1.6, 1.7, c, .3); }
    const need = W.on.hungry?.(); if (need?.galinhas) put('racao', `Dar milho (${need.galinhas} de ração)`, COCHO.x, COCHO.z, 1.75, .8, 'galinhas'); if (need?.vacas) put('racao', `Encher o cocho (${need.vacas} de ração)`, HAY.x, HAY.z, 1.9, .8, 'vacas');
    if (box.n && sent <= 0) put('caixa', 'Pegar a caixa', box.g.position.x, box.g.position.z, 1.05, .7, null, .05);
    put('loja', 'Comprar', SHOP[0], SHOP[1] + .7, 1.55, 1.5, null, .2); for (const [n, [x, z]] of Object.entries(SIGNS)) { if (n === 'casa') put('casa', 'Entrar em casa', x, z + .5, 1.55, 2.0, n, .1); else { const t = W.on.sign?.(n); if (t) put('placa', t, x, z, 1.15, 1.25, n, .25); } }
    return W.target = best;
  };

  // ---------- doing it ----------
  const facingYaw = (p, a) => Math.atan2(p.x - a.x, p.z - a.z);
  /** Where to stand for it. */
  function stand(J) {
    const P = root.position, o = J.at0, d = FAR[J.act] ?? .6; if (J.what === 'ordenhar' || J.what === 'carinho') { const c = J.obj, along = J.what === 'ordenhar' ? -.40 : .44, fx = Math.sin(c.yaw), fz = Math.cos(c.yaw), sx = fz, sz = -fx, side = J.side ||= ((P.x - c.x) * sx + (P.z - c.z) * sz + (sx + sz) * 1.6 > 0 ? 1 : -1), w = J.what === 'ordenhar' ? .68 : .80; const lat = ((P.x - c.x) * sx + (P.z - c.z) * sz) * side, al = (P.x - c.x) * fx + (P.z - c.z) * fz; if (lat < .5) { const e = al < 0 ? -1 : 1, out = Math.abs(al) < 1.25; return { x: c.x + fx * e * 1.42 + sx * side * (out ? Math.min(lat, -.3) : .75), z: c.z + fz * e * 1.42 + sz * side * (out ? Math.min(lat, -.3) : .75), way: true }; } return { x: c.x + fx * along + sx * side * w, z: c.z + fz * along + sz * side * w, yaw: Math.atan2(-sx * side, -sz * side) }; }
    if (plots.includes(J.obj)) { let best = null; for (const [x, z] of [[-1, 0], [1, 0], [0, 1], [0, -1]]) { const X = o.x + x * d, Z = o.z + z * d, l = Math.hypot(X - P.x, Z - P.z); if (!best || l < best.l) best = { x: X, z: Z, l }; } best.yaw = facingYaw(o, best); return best; }
    if (J.what === 'racao') { if (J.obj === 'vacas') return { x: clamp(P.x, HAY.x - .8, HAY.x + .8), z: HAY.z - .92, yaw: 0 }; return { x: clamp(P.x, COCHO.x - .4, COCHO.x + .4), z: COCHO.z - 1.15, yaw: .35 }; }
    const a = J.what === 'obra' ? SIGNS[J.obj][2] : Math.atan2(P.x - o.x, P.z - o.z) || 0; return { x: o.x + Math.sin(a) * d, z: o.z + Math.cos(a) * d, yaw: a + Math.PI };
  }
  const start = (name, yaw, to) => { hero.play(name, yaw); if (to) hero.slip = { x: to.x - root.position.x, z: to.z - root.position.z }; };
  const go = (x, z) => { const dx = x - root.position.x, dz = z - root.position.z, d = Math.hypot(dx, dz); if (d < .085) { inp.x = inp.y = 0; return true; } const a = Math.atan2(dx, dz) - cam.yaw, l = clamp(d * 1.5, .22, .62); inp.x = Math.sin(a) * l; inp.y = Math.cos(a) * l; return false; };
  /** Does what the target asks for. Returns false when there was nothing to do. */
  W.do = (T = W.target) => {
    if (!T || W.armed || hero.act?.work && hero.t < hero.act.dur - .25 || W.job) return false; const w = T.what; if (w === 'loja' || w === 'placa' || w === 'casa') { W.on.panel(w, T.obj); return true; } if (w === 'plantar' && !W.on.canPlant()) return true; if (w === 'racao' && !W.on.canFeed(T.obj)) return true;
    if (w === 'pousar' || w === 'vender') { W.job = { what: w, act: 'pousar', phase: w === 'vender' ? 1 : 2, at: { x: VENDE.x, z: VENDE.z + .45, yaw: Math.PI }, t: 0 }; return true; }
    W.job = { what: w, act: w === 'caixa' ? 'erguer' : w === 'obra' ? 'martelar' : w, obj: T.obj, at0: { x: T.x, z: T.z }, phase: 0, n: 0, t: 0, kind: W.seed }; if (T.obj?.kind === 'vaca' || T.obj?.kind === 'galinha' && w === 'afago') T.obj.hold = 12; return true;
  };
  W.build = name => { const [x, z] = SIGNS[name]; W.job = null; W.do({ what: 'obra', obj: name, x, z }); };
  W.cancel = () => { if (W.job && !(hero.busy() && hero.act?.work)) { if (W.job.obj?.hold) W.job.obj.hold = 0; if (W.job.what === 'obra') return; W.job = null; } };
  function work(dt) {
    const J = W.job; if (!J || hero.busy()) return; inp.x = inp.y = 0; J.t += dt; if (J.t > (J.obj?.kind === 'vaca' ? 9 : 5) && J.phase < 2) { if (J.obj?.hold) J.obj.hold = 0; if (J.what !== 'obra') { W.job = null; return; } }
    if (J.phase === 0) { const want = J.what === 'racao' || TOOL[J.what] ? TOOL[J.what] : null, has = hero.tool?.name || null; J.phase = 1; if (want !== has) { W.swap = want; start('bolso', hero.heading); return; } }
    if (J.phase === 1) {
      if (J.what === 'caixa') { const b = box.g.position; if (!J.at) { const P = root.position, y = Math.atan2(P.x - b.x, P.z - b.z), k = box.g.rotation.y + Math.round((y - box.g.rotation.y) / Math.PI) * Math.PI; J.at = { x: b.x + Math.sin(k) * FAR.erguer, z: b.z + Math.cos(k) * FAR.erguer, yaw: k + Math.PI }; } }
      const a = J.what === 'vender' || J.what === 'caixa' ? J.at : plots.includes(J.obj) ? J.at ||= stand(J) : stand(J); if (!go(a.x, a.z) && !(J.what === 'obra' && J.t > 5) || a.way) return; J.phase = 2; J.yaw = a.yaw; J.n = 1; if (J.what === 'arar') J.obj.u.dir.value.set(Math.round(Math.sin(J.yaw)), Math.round(Math.cos(J.yaw))); start(J.act, J.yaw, J.what === 'vender' ? null : a); return; }
    if (J.phase === 2 && J.what === 'pousar' && !J.n) { J.n = 1; start('pousar', hero.heading); return; }
    if (J.what === 'arar' && J.n < W.strokes()) { J.n++; start('arar', J.yaw); return; }
    if (J.what === 'obra' && J.n < 2) { J.n++; start('martelar', J.yaw); return; }
    W.job = null; if (J.what === 'obra') W.on.built(J.obj);
  }
  W.strokes = () => W.power.enxada > 1 ? 2 : 3;

  // ---------- what the movements do ----------
  const palm = (s, out) => { B['finger3-1.' + s].getWorldPosition(out); return out.lerp(B['wrist.' + s].getWorldPosition(v2), .35); };
  const spray = (p, n, kind, f, h = 1.6) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, r = Math.random() * f; bits.drop(v2.set(p.x + (Math.random() - .5) * .16, p.y + Math.random() * .05, p.z + (Math.random() - .5) * .16), new V3(Math.cos(a) * r, h * (.4 + Math.random() * .8), Math.sin(a) * r), kind); } };
  const heart = (o, n) => { for (let i = 0; i < n; i++) puffs.heart(o.x + (Math.random() - .5) * .3, (o.kind === 'vaca' ? 1.55 : .55) + i * .12, o.z + (Math.random() - .5) * .3, o.kind === 'vaca' ? .13 : .09); };
  hero.onMark = what => {
    const J = W.job, p = plots.includes(J?.obj) ? J.obj : null, y = root.rotation.y, fx = Math.sin(y), fz = Math.cos(y);
    if (what === 'troca') { if (W.swap === 'facao') { hero.take(undefined); K.quick = 60; K.bendy = undefined; snd.swish(.5); } else { const t = W.swap ? tools[W.swap] : null; hero.take(t); hero.bear(t?.carry || null); } puffs.flash(palm(W.swap === 'sementes' ? 'L' : 'R', v).setY(v.y + .02), .10); return; }
    if (what === 'pano') return snd.play('pano', .8, 1.25); if (what === 'sopro') return snd.swish(.25);
    if (what === 'crava') { const m = tools.enxada.mesh.matrix; v.set(-.17, .77, 0).applyMatrix4(m).setY(.04); W.hit = v.clone(); spray(v, 11, 'terra', 1.3, 2.1); if (p && !p.tilled) spray(v, 9, 'folha', 1.2, 2.2); puffs.dust(v.x, v.z, 4, .7, -fx * .4, -fz * .4); snd.dig(); cam.shake = Math.min(1, cam.shake + .30); G.stop = Math.max(G.stop, .045); if (p) p.want = Math.max(p.want, (J.n - .55) / W.strokes()); return; }
    if (what === 'puxa') { if (p) { p.want = Math.min(1, J.n / W.strokes()); if (p.want === 1) W.on.did('arar', p); } if (W.hit) { spray(v.copy(W.hit).setY(.04), 6, 'terra', .8, 1.1); puffs.dust(W.hit.x - fx * .1, W.hit.z - fz * .1, 2, .5, -fx * .7, -fz * .7); } return snd.scrape(); }
    if (what === 'pega') return snd.rustle(.18);
    if (what.startsWith('semente')) { palm('R', v); for (let i = 0; i < 4; i++) bits.drop(v2.set(v.x + (Math.random() - .5) * .02, v.y - .05, v.z + (Math.random() - .5) * .02), new V3((Math.random() - .5) * .25, -.2, (Math.random() - .5) * .25), 'semente'); return snd.seed(); }
    if (what === 'cobre') { palm('R', v); spray(v.setY(.05), 5, 'terra', .5, .5); if (p && W.on.sow(J.kind, p)) { p.kind = J.kind; p.seeded = true; p.t = p.age = 0; p.hp = 2; } return snd.scrape(); }
    if (what.startsWith('tapa')) { palm('R', v); puffs.dust(v.x, v.z, 2, .35); return snd.pat(); }
    if (what === 'agarra') { pull = .001; return snd.rustle(.3); }
    if (what === 'solta') { pull = 0; const kind = p?.kind || 'cenoura'; W.held = harvest.take(kind); W.heldT = 0; if (p) { v.set(p.x, .05, p.z); p.lean.set(0, 0); p.tug = 0; p.clear(1); } spray(v, 16, 'terra', 1.6, 2.7); spray(v, 6, 'folha', 1.2, 2.4); puffs.dust(v.x, v.z, 8, 1.1); G.stop = Math.max(G.stop, .07); cam.shake = Math.min(1, cam.shake + .42); snd.pop(); hero.actor.mo.express('surprised'); return; }
    if (what === 'mostra') { hero.actor.mo.express('happy'); if (W.held) puffs.flash(v.copy(W.held.m.position).setY(W.held.m.position.y + .02), .26); snd.play('fim', .35, 1.5); return; }
    if (what === 'joga') { if (!W.held) return; const o = W.held; W.held = null; box.g.updateMatrixWorld(true); box.slot(v); const d = v.distanceTo(o.m.position); harvest.toss(o, v, .52 + d * .085, () => { box.add(o.kind); W.on.did('colher', o.kind, box.g.position); snd.box(); puffs.dust(box.g.position.x, box.g.position.z, 2, .4); }); return snd.swish(.3); }
    if (what === 'segura') { box.held = true; hero.bear(LOAD); return snd.box(); } if (what === 'peso') return hero.actor.mo.express('nervous');
    if (what === 'larga') { box.held = false; hero.bear(null); putBox(v.copy(box.g.position), box.g.rotation.y); snd.box(); snd.pat(); puffs.dust(v.x, v.z, 5, .6); if (J?.what === 'vender') { sent = 1.5; hero.actor.mo.express('happy'); W.on.did('vender', null, box.g.position); } return; }
    // the animals
    if (what.startsWith('grao')) { palm('R', v); const cows = J?.obj === 'vacas'; for (let i = 0; i < 9; i++) { const a = y + (what === 'grao1' ? -.5 : what === 'grao2' ? 0 : .5) + (Math.random() - .5) * .5, s = cows ? .9 + Math.random() * .5 : 1.4 + Math.random() * 1.1; bits.drop(v, new V3(Math.sin(a) * s, .9 + Math.random() * .8, Math.cos(a) * s), cows ? 'palha' : 'semente'); } snd.seed(); snd.rustle(.12); if (what === 'grao3' && J) { if (cows) animals.cows.forEach((c, i) => { animals.hay.push({ x: HAY.x + (i % 3 - 1) * .82, z: HAY.z - (i > 2 ? -1.35 : 1.30), yaw: i > 2 ? Math.PI : 0 }); }); else for (const h of animals.hens) animals.food.push({ x: COCHO.x + (Math.random() - .5) * 1.5, z: COCHO.z - .45 - Math.random() * .7, n: 4.5 }); W.hayT = 13; W.on.did('racao', J.obj); } return; }
    if (what === 'cata') { if (J?.obj?.m) { dropEgg(J.obj); W.held = harvest.take('ovo'); W.heldT = 1; snd.pat(); } return; } if (what === 'mostraovo') { hero.actor.mo.express('happy'); if (W.held) puffs.flash(v.copy(W.held.m.position), .16); return snd.play('fim', .28, 1.7); } if (what === 'guarda') { if (W.held) { harvest.drop(); W.held = null; box.add('ovo'); W.on.did('ovo'); snd.play('pano', .5, 1.3); } return; }
    if (what === 'toca') { if (J?.obj?.kind) { J.obj.hold = 2.5; hero.actor.mo.express('happy'); J.obj.kind === 'vaca' ? snd.moo(.5) : snd.cluck(.9); } return; } if (what.startsWith('amor')) { if (J?.obj?.kind) { heart(J.obj, what === 'amor' ? 2 : 3); snd.grow(what === 'amor' ? 1 : 2); if (what === 'amor2') W.on.did('amor', J.obj); } return; }
    if (what === 'poebalde') { const b = tools.balde.mesh; hero.take(null); b.visible = true; b.matrix.makeTranslation(root.position.x + fx * .56, .402, root.position.z + fz * .56); b.matrixWorldNeedsUpdate = true; if (J?.obj?.kind) J.obj.hold = 5; return snd.box(); }
    if (what.startsWith('jato')) { const s = +what.slice(4) % 2 ? 'R' : 'L'; palm(s, v); v.y -= .05; for (let i = 0; i < 7; i++) bits.drop(v2.set(v.x, v.y - i * .035, v.z), new V3((Math.random() - .5) * .1, -2.2, (Math.random() - .5) * .1), 'leite'); return snd.squirt(); }
    if (what === 'leite') { tools.balde.mesh.visible = false; hero.take(tools.leite); hero.bear(tools.leite.carry); hero.grown = 1; if (J?.obj?.kind) { J.obj.milk = false; J.obj.hold = 0; box.add('leite'); W.on.did('leite', J.obj); } snd.box(); hero.actor.mo.express('happy'); return; }
    if (what.startsWith('bate')) { v.set(-.084, .225, 0).applyMatrix4(tools.martelo.mesh.matrix); puffs.flash(v, .14); bits.burst(v, v2.set(-fx * .5, .5, -fz * .5), 4, 'straw', .5); cam.shake = Math.min(1, cam.shake + .25); G.stop = Math.max(G.stop, .035); return snd.knock(); }
  };
  hero.onEnd = name => { if (name === 'erguer') W.job = null; };

  /** Before she moves: where the work takes her. */
  W.plan = dt => { if (sent > 0) { sent -= dt; if (sent <= 0) { puffs.dust(box.g.position.x, box.g.position.z, 9, 1); box.empty(); putBox(HOME, .3); puffs.dust(HOME.x, HOME.z, 6, .8); box.shake = 1; } } if (W.hayT > 0 && (W.hayT -= dt) <= 0) animals.hay.length = 0; if (!W.armed) work(dt); };
  /** After she moved: everything that follows her hands. */
  W.after = dt => {
    if (box.held) { palm('R', v); const a = v.clone(); palm('L', v); v.add(a).multiplyScalar(.5); const y = root.rotation.y; box.g.position.set(v.x, Math.max(0, v.y - .115), v.z); box.g.rotation.set(0, y, clamp((v2.copy(palm('L', new V3())).y - a.y) * 1.2, -.2, .2)); }
    if (W.held) { const o = W.held, egg = o.kind === 'ovo'; W.heldT += dt; palm('R', v); const e = clamp((W.heldT - .16) / .2, 0, 1); if (e < 1) { const l = palm('L', new V3()); v.lerp(l, .5 * (1 - e)); } const f = root.rotation.y; o.m.position.copy(v); if (egg) { o.m.position.x += Math.sin(f) * .012; o.m.position.z += Math.cos(f) * .012; o.m.position.y += .045; o.m.scale.setScalar(1.15); } const sw = egg ? 0 : .35 * Math.exp(-W.heldT * 2.2) * Math.sin(W.heldT * 13); q.setFromEuler(new THREE.Euler(-.18 + sw, f, .1, 'YXZ')); o.m.quaternion.copy(q); }
  };
  W.update = dt => {
    const act = hero.act, J = W.job, p = plots.includes(J?.obj) ? J.obj : null, y = root.rotation.y; // the root holds on for a while
    if (pull && p) { const u = clamp((hero.t - .55) / .6, 0, 1), s = Math.sin(hero.t * 46) * .05 * u; p.tug = u + s; p.lean.set(-Math.sin(y) * (.10 * u + s * .6), -Math.cos(y) * (.10 * u + s * .6)); if (Math.random() < dt * 14 * u) { spray(v.set(p.x, .05, p.z), 1, 'terra', .5, .9); snd.rustle(.07); } if (hero.name !== 'colher') { pull = 0; p.tug = 0; p.lean.set(0, 0); } }
    const pour = act?.pour && hero.t > act.pour[0] && hero.t < act.pour[1]; snd.water(pour ? .16 : 0); if (pour) { const m = tools.regador.mesh.matrix; for (wetT += dt * 190; wetT > 1; wetT--) { const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * .034; v.set(Math.cos(a) * r, ROSE.y + Math.sin(a) * r * .75, ROSE.z + Math.sin(a) * -r * .3 + .01).applyMatrix4(m); const d = new V3(Math.cos(a) * r * 7, .30 + Math.sin(a) * r * 5, 1.10 + Math.random() * .25).transformDirection(m).multiplyScalar(1.05 + Math.random() * .2); bits.drop(v, d, 'gota'); } if (p) { const was = p.wet; p.wet = Math.min(1, p.wet + dt * .75); if (W.power.regador > 1) for (const o of plots) if (o !== p && o.open && o.tilled && Math.hypot(o.x - p.x, o.z - p.z) < 1.3) o.wet = Math.max(o.wet, p.wet); if (was < .5 && p.wet >= .5) W.on.did('regar', p); if (Math.random() < dt * 26) bits.drop(v.set(p.x + (Math.random() - .5) * .55, .07, p.z + (Math.random() - .5) * .55), new V3((Math.random() - .5) * .7, .9 + Math.random() * .5, (Math.random() - .5) * .7), 'gota'); } }
    for (const o of plots) if (o.open) o.update(dt); harvest.update(dt); box.update(dt); W.lookOn = false;
    if (J && J.what !== 'pousar' && J.what !== 'vender') { const o = J.obj?.x !== undefined ? J.obj : J.at0; if (o) { W.look.set(o.x, o.kind === 'vaca' ? .9 : J.what === 'obra' ? .85 : .15, o.z); W.lookOn = true; } } if (W.held && (hero.name === 'ovo' || hero.t > 1.3)) { W.look.copy(W.held.m.position); W.lookOn = true; }
  };
  return W;
}
