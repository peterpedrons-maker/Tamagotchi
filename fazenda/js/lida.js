// A day's work: which patch needs what, the walk to it, the tool out of the pocket, and what each movement does to the earth.
import * as THREE from 'three';
import { learn } from './hero.js';
import { WORK, LOAD, ROSE, createTools } from './work.js';
import { createPlots, createHarvest, createBox, BOX } from './plot.js';
const V3 = THREE.Vector3, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const TOOL = { arar: 'enxada', plantar: 'sementes', regar: 'regador', colher: null, caixa: null }, FAR = { arar: .62, plantar: .66, regar: .82, colher: .66, erguer: .55, pousar: .55 };
const HOME = new V3(1.62, 0, 2.72), DOOR = new V3(-1.0, 0, -2.75);

export function createLida({ scene, env, hero, bits, puffs, snd, cam, G, inp, say, onScore }) {
  learn(WORK); const tools = createTools(env, scene, hero.fig), root = hero.root, K = hero.K, B = hero.fig.B;
  const spots = []; for (let i = 0; i < 4; i++) spots.push([.92, 1.62 - i * 1.17, 'cenoura']); for (let i = 0; i < 4; i++) spots.push([2.62, 1.62 - i * 1.17, i % 2 ? 'cenoura' : 'beterraba']);
  const plots = createPlots(env, scene, spots), harvest = createHarvest(env, scene), box = createBox(env, scene, harvest), v = new V3(), v2 = new V3(), up = new V3(0, 1, 0), q = new THREE.Quaternion();
  for (const p of plots) p.g.visible = false; box.g.visible = false;
  const W = { plots, box, harvest, tools, on: false, job: null, stroke: 0, score: 0, held: null, look: new V3(), lookW: 0 }; let auto = [], pull = 0, sent = 0, wetT = 0, idle = 0;
  for (const p of plots) p.onGrow = (p, s) => { snd.grow(s); if (s === 2) puffs.dust(p.x, p.z, 3, .5); };
  const putBox = (at, yaw) => { box.g.position.copy(at).setY(0); box.g.rotation.set(0, yaw, 0); };

  W.enter = () => { W.on = true; hero.leave(); hero.bear(null); hero.take(null); K.quick = 16; K.bendy = 1.25; for (const p of plots) { p.g.visible = true; } plots.forEach((p, i) => { p.clear(0); if ([1, 4, 5, 6].includes(i)) p.ready('colher'); if (i === 2) { p.ready('regar'); p.t = 3.5; p.set(1); } p.till = p.want; p.wet = i === 2 ? 0 : p.wet; }); box.g.visible = true; box.empty(); box.held = false; putBox(HOME, .3); W.job = null; auto = []; root.position.set(-.55, 0, 1.2); hero.heading = 1.1; };
  W.exit = () => { W.on = false; W.job = null; hero.leave(); hero.bear(null); K.aR = K.aL = K.nod = K.on = K.spin = K.tilt = 0; K.L.H = K.L.N = undefined; K.L.curl = .62; K.quick = 60; K.bendy = undefined; hero.take(undefined); snd.water(0); harvest.drop(); W.held = null; for (const p of plots) p.g.visible = false; box.g.visible = false; };

  // ---------- what to do ----------
  const facingYaw = (p, a) => Math.atan2(p.x - a.x, p.z - a.z);
  /** Where to stand for a task: on the closest side of the patch, unless she works by herself. */
  function stand(p, what, side) { const d = FAR[what], P = root.position; let best = null; const list = side ? [side] : [[-1, 0], [1, 0], [0, 1], [0, -1]]; for (const [x, z] of list) { const X = p.x + x * d, Z = p.z + z * d, l = Math.hypot(X - P.x, Z - P.z) + (x < 0 ? 0 : x > 0 ? .5 : .25); if (!best || l < best.l) best = { x: X, z: Z, l }; } return best; }
  const near = (f = () => true) => { let b = null; for (const p of plots) if (f(p)) { const l = Math.hypot(p.x - root.position.x, p.z - root.position.z); if (!b || l < b.l) b = { p, l }; } return b?.p; };
  /** Asks for a task. With no patch in need of it, the closest one is put in the state it takes. */
  W.ask = (what, plot = null, side = null) => {
    if (what === 'faz' && box.held) { if (!hero.act) { W.job = W.next = null; start('pousar', hero.heading); } return; }
    if (what === 'faz') { const n = near(); what = n && Math.hypot(n.x - root.position.x, n.z - root.position.z) < 1.5 && n.needs() || (near(p => p.needs()) ? near(p => p.needs()).needs() : 'caixa'); if (what !== 'caixa') plot = near(p => p.needs() === what); }
    if (W.job?.what === what && !plot && W.job.phase < 3) return; W.next = null; const job = { what, side, phase: 0, n: 0 };
    if (what !== 'caixa') { const could = p => what === 'arar' ? p.stage < 0 && !p.seeded && !p.tilled : p.needs() === what; job.plot = plot || near(could) || near(p => what === 'arar' ? !p.ripe : what === 'colher' ? p.stage >= 0 : what === 'plantar' ? p.stage < 0 : true) || near(); if (!could(job.plot)) { job.plot.ready(what); puffs.dust(job.plot.x, job.plot.z, 5, .7); } }
    if (hero.busy() && W.job && W.job.phase === 3) { W.next = job; return; } W.job = job;
  };
  W.wanted = () => (W.next || W.job)?.what || null; W.cancel = () => { if (W.job && !(hero.busy() && hero.act?.work)) { W.job = null; W.next = null; } };
  const go = (x, z, slow = 1) => { const dx = x - root.position.x, dz = z - root.position.z, d = Math.hypot(dx, dz); if (d < .075) { inp.x = inp.y = 0; return true; } const a = Math.atan2(dx, dz) - cam.yaw, l = clamp(d * 1.5, .22, .60) * slow; inp.x = Math.sin(a) * l; inp.y = Math.cos(a) * l; return false; };
  const start = (name, yaw, to) => { hero.play(name, yaw); if (to) hero.slip = { x: to.x - root.position.x, z: to.z - root.position.z }; };
  function work(dt) {
    const J = W.job; if (!J || hero.busy()) return; const P = root.position; inp.x = inp.y = 0;
    if (J.phase === 0) { // the right tool, or empty hands
      if (box.held && J.what !== 'caixa') { start('pousar', hero.heading); return; } const want = box.held ? null : TOOL[J.what], has = hero.tool?.name || null; if (want !== has) { W.swap = want; start('bolso', hero.heading); J.phase = 1; return; } J.phase = 1; }
    if (J.what === 'caixa') {
      if (!box.held && !J.back) { const b = box.g.position, a = J.at ||= (() => { const y = Math.abs(P.x - b.x) > .1 || Math.abs(P.z - b.z) > .1 ? Math.atan2(P.x - b.x, P.z - b.z) : 0, k = box.g.rotation.y + Math.round((y - box.g.rotation.y) / Math.PI) * Math.PI; return { x: b.x + Math.sin(k) * FAR.erguer, z: b.z + Math.cos(k) * FAR.erguer }; })(); if (go(a.x, a.z)) { start('erguer', facingYaw(b, a), a); J.phase = 3; J.back = true; J.at = null; } return; }
      if (box.held) { const path = J.path ||= [...(P.x > .2 ? [new V3(-.55, 0, 1.9)] : []), new V3(DOOR.x - .52, 0, DOOR.z + .10)]; if (go(path[0].x, path[0].z, 1.25)) { path.shift(); if (!path.length) { start('pousar', facingYaw(DOOR, P)); W.job = null; } } return; }
      W.job = null; return; }
    const p = J.plot, a = J.at ||= stand(p, J.what, J.side); if (J.phase < 3) { if (go(a.x, a.z)) { J.phase = 3; J.yaw = facingYaw(p, a); if (J.what === 'arar') p.u.dir.value.set(Math.round(Math.sin(J.yaw)), Math.round(Math.cos(J.yaw))); start(J.what, J.yaw, a); J.n = 1; } return; }
    if (J.what === 'arar' && J.n < 3) { J.n++; start('arar', J.yaw); return; } W.job = W.next; W.next = null;
  }
  /** Nobody gives orders: she goes round the whole job, one patch at a time. */
  function pilot() {
    if (W.job || hero.busy() || sent > 0 || harvest.flying()) return; if (box.held) { W.ask('caixa'); return; } const side = [-1, 0];
    if (!auto.length) { if (box.n >= 2) { auto.push(['caixa']); } else { const p = near(p => !p.tilled && p.stage < 0) || near(p => p.tilled && !p.seeded); if (p) auto.push(...(p.tilled ? [] : [['arar', p]]), ['plantar', p], ['regar', p]); auto.push(['colher'], ['colher']); } }
    const [what, p] = auto[0]; if (what === 'colher') { const r = near(p => p.ripe); if (!r) { const g = near(p => p.stage >= 0 && p.wet < .3) || null; if (g) { auto[0] = ['regar', g]; auto.push(['colher']); } else { idle += 1 / 60; if (idle < 8) return; } } idle = 0; auto.shift(); if (r) W.ask('colher', r, side); return; }
    auto.shift(); if (what === 'caixa') { W.ask('caixa'); return; } if (p.needs() !== what && !(what === 'regar' && p.seeded)) return; W.ask(what, p, side);
  }

  // ---------- what the movements do ----------
  const palm = (s, out) => { B['finger3-1.' + s].getWorldPosition(out); return out.lerp(B['wrist.' + s].getWorldPosition(v2), .35); };
  const spray = (p, n, kind, f, h = 1.6) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, r = Math.random() * f; bits.drop(v2.set(p.x + (Math.random() - .5) * .16, p.y + Math.random() * .05, p.z + (Math.random() - .5) * .16), new V3(Math.cos(a) * r, h * (.4 + Math.random() * .8), Math.sin(a) * r), kind); } };
  hero.onMark = what => {
    const p = W.job?.plot, y = root.rotation.y, fx = Math.sin(y), fz = Math.cos(y);
    if (what === 'troca') { const t = W.swap ? tools[W.swap] : null; hero.take(t); hero.bear(t?.carry || null); puffs.flash(palm(t?.left ? 'L' : 'R', v).setY(v.y + .02), .10); return; }
    if (what === 'pano') return snd.play('pano', .8, 1.25); if (what === 'sopro') return snd.swish(.25);
    if (what === 'crava') { const m = tools.enxada.mesh.matrix; v.set(-.17, .77, 0).applyMatrix4(m).setY(.04); W.hit = v.clone(); spray(v, 11, 'terra', 1.3, 2.1); if (p && !p.tilled) spray(v, 9, 'folha', 1.2, 2.2); puffs.dust(v.x, v.z, 4, .7, -fx * .4, -fz * .4); snd.dig(); cam.shake = Math.min(1, cam.shake + .30); G.stop = Math.max(G.stop, .045); if (p) p.want = Math.max(p.want, (W.job.n - .55) / 3); return; }
    if (what === 'puxa') { if (p) p.want = Math.min(1, W.job.n / 3); if (W.hit) { spray(v.copy(W.hit).setY(.04), 6, 'terra', .8, 1.1); puffs.dust(W.hit.x - fx * .1, W.hit.z - fz * .1, 2, .5, -fx * .7, -fz * .7); } return snd.scrape(); }
    if (what === 'pega') return snd.rustle(.18);
    if (what.startsWith('semente')) { palm('R', v); for (let i = 0; i < 4; i++) bits.drop(v2.set(v.x + (Math.random() - .5) * .02, v.y - .05, v.z + (Math.random() - .5) * .02), new V3((Math.random() - .5) * .25, -.2, (Math.random() - .5) * .25), 'semente'); return snd.seed(); }
    if (what === 'cobre') { palm('R', v); spray(v.setY(.05), 5, 'terra', .5, .5); if (p) { p.seeded = true; p.t = 0; p.wet = 0; } return snd.scrape(); }
    if (what.startsWith('tapa')) { palm('R', v); puffs.dust(v.x, v.z, 2, .35); return snd.pat(); }
    if (what === 'agarra') { pull = .001; return snd.rustle(.3); }
    if (what === 'solta') { pull = 0; const kind = p?.kind || 'cenoura'; W.held = harvest.take(kind); W.heldT = 0; if (p) { v.set(p.x, .05, p.z); p.lean.set(0, 0); p.tug = 0; p.clear(1); } else v.set(root.position.x + fx * .66, .05, root.position.z + fz * .66); spray(v, 16, 'terra', 1.6, 2.7); spray(v, 6, 'folha', 1.2, 2.4); puffs.dust(v.x, v.z, 8, 1.1); G.stop = Math.max(G.stop, .07); cam.shake = Math.min(1, cam.shake + .42); snd.pop(); hero.actor.mo.express('surprised'); return; }
    if (what === 'mostra') { hero.actor.mo.express('happy'); if (W.held) puffs.flash(v.copy(W.held.m.position).setY(W.held.m.position.y + .02), .26); snd.play('fim', .35, 1.5); return; }
    if (what === 'joga') { if (!W.held) return; const o = W.held; W.held = null; box.g.updateMatrixWorld(true); box.slot(v); const d = v.distanceTo(o.m.position); harvest.toss(o, v, .52 + d * .085, () => { box.add(o.kind); W.score++; onScore(W.score); snd.box(); puffs.dust(box.g.position.x, box.g.position.z, 2, .4); }); return snd.swish(.3); }
    if (what === 'segura') { box.held = true; hero.bear(LOAD); return snd.box(); } if (what === 'peso') return hero.actor.mo.express('nervous');
    if (what === 'larga') { box.held = false; hero.bear(null); putBox(v.copy(box.g.position), box.g.rotation.y); snd.box(); snd.pat(); puffs.dust(v.x, v.z, 5, .6); if (Math.hypot(v.x - DOOR.x, v.z - DOOR.z) < .9) { sent = 2.0; hero.actor.mo.express('happy'); if (box.n) say('Colheita entregue!'); } }
  };
  hero.onEnd = name => { if (name === 'erguer' && W.job) W.job.phase = 2; };

  /** Before she moves: decides where to go. Returns whether the walking is hers and not the player's. */
  W.plan = dt => { if (sent > 0) { sent -= dt; if (sent <= 0) { puffs.dust(box.g.position.x, box.g.position.z, 9, 1); box.empty(); putBox(HOME, .3); puffs.dust(HOME.x, HOME.z, 6, .8); box.shake = 1; snd.play('fim', .5); } } if (G.auto) pilot(); work(dt); };
  /** After she moved: everything that follows her hands. */
  W.after = dt => {
    if (box.held) { palm('R', v); const a = v.clone(); palm('L', v); v.add(a).multiplyScalar(.5); const y = root.rotation.y; box.g.position.set(v.x, Math.max(0, v.y - .115), v.z); box.g.rotation.set(0, y, clamp((v2.copy(palm('L', new V3())).y - a.y) * 1.2, -.2, .2)); }
    if (W.held) { const o = W.held; W.heldT += dt; palm('R', v); const e = clamp((W.heldT - .16) / .2, 0, 1); if (e < 1) { const l = palm('L', new V3()); v.lerp(l, .5 * (1 - e)); } const f = root.rotation.y; o.m.position.copy(v); const sw = .35 * Math.exp(-W.heldT * 2.2) * Math.sin(W.heldT * 13); q.setFromEuler(new THREE.Euler(-.18 + sw, f, .1, 'YXZ')); o.m.quaternion.copy(q); }
  };
  W.update = dt => {
    const act = hero.act, p = W.job?.plot, y = root.rotation.y; // the root holds on for a while
    if (pull && p) { const u = clamp((hero.t - .55) / .6, 0, 1), s = Math.sin(hero.t * 46) * .05 * u; p.tug = u + s; p.lean.set(-Math.sin(y) * (.10 * u + s * .6), -Math.cos(y) * (.10 * u + s * .6)); if (Math.random() < dt * 14 * u) { spray(v.set(p.x, .05, p.z), 1, 'terra', .5, .9); snd.rustle(.07); } if (hero.name !== 'colher') { pull = 0; p.tug = 0; p.lean.set(0, 0); } }
    const pour = act?.pour && hero.t > act.pour[0] && hero.t < act.pour[1]; snd.water(pour ? .16 : 0); if (pour) { const m = tools.regador.mesh.matrix; for (wetT += dt * 190; wetT > 1; wetT--) { const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * .034; v.set(Math.cos(a) * r, ROSE.y + Math.sin(a) * r * .75, ROSE.z + Math.sin(a) * -r * .3 + .01).applyMatrix4(m); const d = new V3(Math.cos(a) * r * 7, .30 + Math.sin(a) * r * 5, 1.10 + Math.random() * .25).transformDirection(m).multiplyScalar(1.05 + Math.random() * .2); bits.drop(v, d, 'gota'); } if (p) { p.wet = Math.min(1, p.wet + dt * .75); if (Math.random() < dt * 26) bits.drop(v.set(p.x + (Math.random() - .5) * .55, .07, p.z + (Math.random() - .5) * .55), new V3((Math.random() - .5) * .7, .9 + Math.random() * .5, (Math.random() - .5) * .7), 'gota'); } }
    for (const o of plots) o.update(dt); harvest.update(dt); box.update(dt);
    if (p && (act?.work && hero.name !== 'bolso' || W.job.phase < 3)) W.look.set(p.x, hero.name === 'colher' && hero.t > 1.3 ? 1.35 : .15, p.z), W.lookOn = true; else if (W.job?.what === 'caixa' && !box.held) { W.look.copy(box.g.position).setY(.2); W.lookOn = true; } else W.lookOn = false; if (W.held && hero.t > 1.3) W.look.copy(W.held.m.position);
  };
  return W;
}
