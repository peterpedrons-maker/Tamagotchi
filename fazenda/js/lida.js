// The work of the farm: what lies in front of her and what can be done with it, the walk to it, the tool out of the pocket,
// and what each movement does. What it earns and costs is settled in js/game.js, through `on`.
import * as THREE from 'three';
import { learn } from './hero.js';
import { WORK, ROSE, createTools } from './work.js';
import { createField, createHarvest, eggGeometry } from './plot.js';
import { NESTS, HAY, SIGNS, SHOP } from './build.js';
import { CAMPO, POCO, CAIXA, depth } from './sitio.js';
import { Kit, R, S, paintMat } from './props.js';
const V3 = THREE.Vector3, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const TOOL = { rocar: 'foice', quebrar: 'marreta', cortar: 'machado', arar: 'enxada', plantar: 'sementes', regar: 'regador', encher: 'regador', racao: 'sementes', ordenhar: 'balde', obra: 'martelo' };
const FAR = { rocar: .72, catar: .52, quebrar: .98, cortar: 1.0, arar: .74, plantar: .66, regar: .82, colher: .66, ovo: .52, afago: .66, racao: 1.0, obra: .62, encher: 1.35, entregar: 1.15, fruta: 1.28 };
/** Work that goes on while the button is held; how much faster than it was drawn. */
const FIELD = new Set(['rocar', 'catar', 'quebrar', 'cortar', 'arar', 'plantar', 'regar', 'colher']), RATE = { rocar: 1.25, catar: 1.45, quebrar: 1.3, cortar: 1.3, arar: 1.35, plantar: 1.6, regar: 1.6, colher: 1.45, bolso: 1.3, entregar: 1.15, ovo: 1.25, fruta: 1.25 };
export const COCHO = new V3(-6.55, 0, 3.75);
const DO = { arar: 'Arar', plantar: 'Plantar', regar: 'Regar', colher: 'Colher' }, CLEAN = { mato: ['rocar', 'Cortar o mato'], galho: ['catar', 'Juntar os galhos'], pedra: ['quebrar', 'Quebrar a pedra'], toco: ['cortar', 'Cortar o toco'], rocha: ['quebrar', 'Quebrar a rocha'] };

export function createLida({ scene, env, hero, animals, builds, farm, bits, puffs, snd, cam, G, inp, say }) {
  learn(WORK); const tools = createTools(env, scene, hero.fig), root = hero.root, K = hero.K, B = hero.fig.B, field = createField(env, scene, CAMPO, farm), harvest = createHarvest(env, scene), v = new V3(), v2 = new V3(), q = new THREE.Quaternion(), eggG = eggGeometry(), eggM = paintMat(env, { cls: 1 });
  const W = { field, harvest, tools, eggs: [], job: null, target: null, held: null, hold: false, look: new V3(), lookOn: false, armed: false, seed: 'cenoura', power: { enxada: 1, regador: 1, marreta: 1 }, on: {} }; let pull = 0, wetT = 0, last = null, lastT = 0, fill = 0;
  field.onGrow = (p, s) => snd.grow(s);
  // four corners round the bed that the next stroke is meant for
  const mark = (() => { const k = new Kit(90), h = CAMPO[4] / 2 - .05, p = { t: 1.15, r: R.ivory, k: S.plain, id: .58 }; for (const a of [-1, 1]) for (const b of [-1, 1]) { k.rod([a * h, .02, b * h], [a * (h - .22), .02, b * h], .022, .022, p, 5); k.rod([a * h, .02, b * h], [a * h, .02, b * (h - .22)], .022, .022, p, 5); } const m = k.mesh(paintMat(env)); m.castShadow = false; m.visible = false; scene.add(m); return m; })();
  W.egg = i => { const [x, z] = NESTS[i % NESTS.length], n = W.eggs.filter(e => e.nest === i % NESTS.length).length, m = new THREE.Mesh(eggG, eggM), e = { nest: i % NESTS.length, x: x + (n % 3 - 1) * .07 * (n ? 1 : 0), z: z + (n > 2 ? .07 : 0), m }; m.castShadow = true; m.position.set(e.x, .01, e.z); m.rotation.y = i * 2.1; scene.add(m); W.eggs.push(e); };
  const dropEgg = e => { scene.remove(e.m); W.eggs.splice(W.eggs.indexOf(e), 1); };
  W.reset = () => { for (const e of [...W.eggs]) dropEgg(e); harvest.drop(); W.held = null; W.job = W.target = last = null; W.armed = W.hold = false; pull = fill = 0; snd.water(0); tools.balde.mesh.visible = false; hero.leave(); hero.bear(null); hero.take(null); K.quick = 16; K.bendy = 1.25; };

  /** Hands free and at rest, wherever she stands: nothing else on the farm changes. */
  W.calm = () => { if (W.held) { harvest.drop(); W.held = null; } W.job = W.target = last = null; W.hold = false; W.swap = null; pull = fill = 0; snd.water(0); tools.balde.mesh.visible = false; hero.leave(); hero.bear(null); hero.take(null); mark.visible = false; };

  // ---------- machete out, machete away ----------
  W.arm = () => { if (W.armed) return; W.armed = true; W.job = W.target = null; snd.water(0); pull = 0; if (W.held) { harvest.drop(); W.held = null; } tools.balde.mesh.visible = false; hero.leave(); hero.bear(null); W.swap = 'facao'; hero.play('bolso', hero.heading); };
  W.disarm = () => { if (!W.armed) return; W.armed = false; hero.leave(); K.quick = 16; K.bendy = 1.25; W.swap = null; hero.play('bolso', hero.heading); };

  // ---------- what is in front of her ----------
  /** The nearest spot at the water's edge, if she stands close to it. */
  const shore = P => { const d = depth(P.x, P.z); if (d < -1.35 || d > .6) return null; const gx = depth(P.x + .3, P.z) - depth(P.x - .3, P.z), gz = depth(P.x, P.z + .3) - depth(P.x, P.z - .3), l = Math.hypot(gx, gz) || 1; return { x: P.x + gx / l * (.45 - d), z: P.z + gz / l * (.45 - d) }; };
  /** The thing the action button would do now: { what, label, x, y, z, obj }. */
  W.scan = () => {
    const P = root.position, y = hero.heading, fx = P.x + Math.sin(y) * .55, fz = P.z + Math.cos(y) * .55, on = W.on, need = on.hungry?.() || {}; let best = null; lastT -= 1 / 60; if (lastT < 0) last = null;
    const put = (what, label, x, z, r, h = .9, obj = null, late = 0) => { const dx = x - P.x, dz = z - P.z, d = Math.hypot(dx, dz); if (d > r) return; const a = Math.abs(wrap(Math.atan2(dx, dz) - y)), s = d + (d > .25 ? a * .28 : 0) + late; if (!best || s < best.s) best = { what, label, x, y: h, z, obj, s }; };
    if (W.armed || G.over || G.treino) { mark.visible = false; return W.target = null; } if (W.room) { mark.visible = false; return W.target = W.room.pick(P, y); }
    // beds and what lies about: the one right in front, or the next one for the work she is at
    const soil = (what, label, o, h) => { const dx = o.x - P.x, dz = o.z - P.z, d = Math.hypot(dx, dz); if (d > (W.hold || last ? 2.1 : 1.75)) return; const s = Math.hypot(o.x - fx, o.z - fz) * .8 + d * .35 - (last === what ? W.hold ? 1.6 : .55 : 0) + (what === 'plantar' && !on.seeds() ? 1.2 : 0) + (what === 'arar' ? d < .5 ? .4 : .12 : 0); if (!best || s < best.s) best = { what, label, x: o.x, y: h, z: o.z, obj: o, s, soil: true }; };
    for (const o of field.lixo) if (Math.abs(o.x - P.x) < 2.2 && Math.abs(o.z - P.z) < 2.2) { const [w, t] = CLEAN[o.kind]; soil(w, t, o, o.kind === 'rocha' ? 1.0 : .7); }
    const c0 = Math.floor((P.x - CAMPO[0]) / CAMPO[4]), l0 = Math.floor((P.z - CAMPO[1]) / CAMPO[4]); for (let l = l0 - 2; l <= l0 + 2; l++) for (let c = c0 - 2; c <= c0 + 2; c++) { if (c < 0 || l < 0 || c >= field.NC || l >= field.NL) continue; const p = field.cells[l * field.NC + c], n = p.needs(); if (!n) continue; if (n === 'regar' && !on.water()) { soil('seco', 'Regador vazio', p, .55); continue; } soil(n, n === 'plantar' ? on.label() : DO[n], p, .55); }
    if (!on.full()) { const sh = shore(P); if (sh) put('encher', 'Encher o regador', sh.x, sh.z, 2.6, .8, 'lagoa', .3); put('encher', 'Encher o regador', POCO[0], POCO[1], 2.3, 1.7, 'poco', -.2); }
    for (const e of W.eggs) put('ovo', 'Pegar o ovo', e.x, e.z, 1.15, .4, e, -.35);
    for (const h of animals.hens) if (!h.petted && !h.in) put('afago', 'Fazer carinho', h.x, h.z, .95, .75, h, .45);
    for (const c of animals.cows) { if (c.milk) put('ordenhar', 'Tirar leite', c.x, c.z, 1.7, 1.7, c, -.4); else if (!c.petted) put('carinho', 'Fazer carinho', c.x, c.z, 1.6, 1.7, c, .3); }
    if (need.galinhas) put('racao', `Dar milho (${need.galinhas} de ração)`, COCHO.x, COCHO.z, 1.75, .8, 'galinhas'); if (need.vacas) put('racao', `Encher o cocho (${need.vacas} de ração)`, HAY.x, HAY.z, 1.9, .8, 'vacas');
    for (const o of builds.trees) if (!o.off) put('fruta', 'Colher laranjas', o.x, o.z, 2.0, 1.9, o, -.1);
    if (on.goods()) put('entregar', 'Pôr na caixa de venda', CAIXA[0], CAIXA[1], 2.0, 1.6, null, -.3);
    if (builds.canoa.u < .1) put('loja', 'Comprar na canoa', SHOP[0], SHOP[1] - .6, 2.0, 1.9, null, .1); for (const n in SIGNS) { const [x, z] = SIGNS[n]; if (n === 'casa') put('casa', 'Entrar em casa', x, z + .5, 1.55, 2.0, n, .1); else { const t = on.sign(n); if (t) put('placa', t, x, z, 1.25, 1.25, n, .1); } }
    const T = best?.soil ? best : null, m = T && (T.obj.bed ? T.obj : T.obj.cell); mark.visible = !!m && !W.job && G.on; if (m) { const e = 1 + .02 * Math.sin(env.time.value * 5); mark.position.set(m.x, .03, m.z); mark.scale.set(e, 1, e); }
    return W.target = best;
  };

  // ---------- doing it ----------
  const facingYaw = (p, a) => Math.atan2(p.x - a.x, p.z - a.z);
  /** Where to stand for it. */
  function stand(J) {
    const P = root.position, o = J.at0, d = FAR[J.what] ?? .6; if (J.what === 'ordenhar' || J.what === 'carinho') { const c = J.obj, along = J.what === 'ordenhar' ? -.40 : .44, fx = Math.sin(c.yaw), fz = Math.cos(c.yaw), sx = fz, sz = -fx, side = J.side ||= ((P.x - c.x) * sx + (P.z - c.z) * sz + (sx + sz) * 1.6 > 0 ? 1 : -1), w = J.what === 'ordenhar' ? .68 : .80; const lat = ((P.x - c.x) * sx + (P.z - c.z) * sz) * side, al = (P.x - c.x) * fx + (P.z - c.z) * fz; if (lat < .5) { const e = al < 0 ? -1 : 1, out = Math.abs(al) < 1.25; return { x: c.x + fx * e * 1.42 + sx * side * (out ? Math.min(lat, -.3) : .75), z: c.z + fz * e * 1.42 + sz * side * (out ? Math.min(lat, -.3) : .75), way: true }; } return { x: c.x + fx * along + sx * side * w, z: c.z + fz * along + sz * side * w, yaw: Math.atan2(-sx * side, -sz * side) }; }
    if (FIELD.has(J.what)) { // from the side she is on; the axe and the sledge need the same room on every side
      let best = null; for (const [x, z] of [[-1, 0], [1, 0], [0, 1], [0, -1]]) { const X = o.x + x * d, Z = o.z + z * d, g = farm.ground(X, Z), l = Math.hypot(X - P.x, Z - P.z) + Math.hypot(g.x - X, g.z - Z) * 6; if (!best || l < best.l) best = { x: X, z: Z, l }; } best.yaw = facingYaw(o, best); return best; }
    if (J.what === 'racao') { if (J.obj === 'vacas') return { x: clamp(P.x, HAY.x - .8, HAY.x + .8), z: HAY.z - .92, yaw: 0 }; return { x: clamp(P.x, COCHO.x - .4, COCHO.x + .4), z: COCHO.z - 1.15, yaw: .35 }; }
    if (J.what === 'entregar') return { x: clamp(P.x, o.x - .3, o.x + .3), z: o.z + FAR.entregar, yaw: Math.PI }; if (J.what === 'encher' && J.obj === 'lagoa') { const l = Math.hypot(P.x - o.x, P.z - o.z) || 1; return { x: o.x + (P.x - o.x) / l * .95, z: o.z + (P.z - o.z) / l * .95, yaw: facingYaw(o, P) }; }
    let a = J.what === 'obra' ? SIGNS[J.obj][2] : Math.atan2(P.x - o.x, P.z - o.z) || 0; if (J.what === 'fruta') a = cam.yaw + clamp(wrap(a - cam.yaw), -.8, .8); return { x: o.x + Math.sin(a) * d, z: o.z + Math.cos(a) * d, yaw: a + Math.PI };
  }
  const start = (name, yaw, to) => { hero.play(name, yaw); if (to) hero.slip = { x: to.x - root.position.x, z: to.z - root.position.z }; };
  const go = (x, z) => { const dx = x - root.position.x, dz = z - root.position.z, d = Math.hypot(dx, dz); if (d < .10) { inp.x = inp.y = 0; return true; } const a = Math.atan2(dx, dz) - cam.yaw, l = clamp(d * 1.9, .25, .85); inp.x = Math.sin(a) * l; inp.y = Math.cos(a) * l; return false; };
  /** How fast this movement goes. */
  W.rate = () => hero.act?.work ? RATE[W.job && hero.name !== 'bolso' ? W.job.what : hero.name] || 1 : 1;
  /** Does what the target asks for. Returns false when there was nothing to do. */
  W.do = (T = W.target) => {
    if (T?.room) { if (hero.act?.work || W.job) return false; W.hold = false; W.on.room(T); return true; }
    if (!T || W.armed || hero.act?.work && hero.t < hero.act.dur - .25 || W.job) return false; const w = T.what, on = W.on; if (w === 'loja' || w === 'placa' || w === 'casa') { W.hold = false; on.panel(w, T.obj); return true; } if (w === 'seco') { W.hold = false; say('O regador está vazio. Encha no poço ou na beira da lagoa.'); snd.no(); return true; }
    if (w === 'plantar' && !on.canPlant() || w === 'racao' && !on.canFeed(T.obj) || !on.able(w, T.obj)) { W.hold = false; return true; }
    W.job = { what: w, act: { catar: 'ovo', obra: 'martelar', quebrar: T.obj?.kind === 'rocha' ? 'quebraralto' : 'quebrar', encher: T.obj === 'poco' ? 'encherpoco' : 'encher' }[w] || w, obj: T.obj, at0: { x: T.x, z: T.z }, phase: 0, n: 0, t: 0, kind: W.seed, bed: T.obj?.bed ? T.obj : null, lixo: T.obj?.B ? T.obj : null }; if (T.obj?.kind === 'vaca' || w === 'afago') T.obj.hold = 12; last = FIELD.has(w) ? w : null; lastT = 5; return true;
  };
  W.build = name => { const [x, z] = SIGNS[name]; W.job = null; W.do({ what: 'obra', obj: name, x, z }); };
  W.cancel = () => { if (W.job && !(hero.busy() && hero.act?.work)) { if (W.job.obj?.hold) W.job.obj.hold = 0; if (W.job.what === 'obra') return; W.job = null; } };
  /** How many strokes the thing in front of her still takes. */
  const more = J => J.what === 'quebrar' || J.what === 'cortar' ? field.lixo.includes(J.lixo) : J.what === 'obra' ? J.n < 2 : false;
  function work(dt) {
    const J = W.job; if (!J) { if (W.hold && !hero.busy() && W.target?.soil && FIELD.has(W.target.what) && !G.stopped) W.do(); return; } if (hero.busy()) return; inp.x = inp.y = 0; J.t += dt; if (J.t > (J.obj?.kind === 'vaca' ? 9 : 4) && J.phase < 2) { if (J.obj?.hold) J.obj.hold = 0; if (J.what !== 'obra') { W.job = null; return; } }
    if (J.phase === 0) { const want = TOOL[J.what] || null, has = hero.tool?.name || null; J.phase = 1; if (want !== has) { W.swap = want; start('bolso', hero.heading); return; } }
    if (J.phase === 1) { const a = J.bed || J.lixo || J.what === 'encher' || J.what === 'entregar' || J.what === 'fruta' ? J.at ||= stand(J) : stand(J); if (!go(a.x, a.z) && !(J.what === 'obra' && J.t > 5) && !(J.lixo && J.t > 1.6) || a.way) return; J.phase = 2; J.yaw = a.yaw; J.n = 1; if (J.bed && J.what === 'arar') for (const p of W.span(J)) p.dir = [Math.round(Math.sin(J.yaw)), Math.round(Math.cos(J.yaw))]; start(J.act, J.yaw, J.lixo && J.t > 1.6 ? null : J.obj === 'lagoa' ? { x: a.x + Math.sin(a.yaw) * .27, z: a.z + Math.cos(a.yaw) * .27 } : a); W.on.tire(J.what); return; }
    if (more(J)) { if (J.what !== 'obra' && !W.on.able(J.what, J.obj)) { W.job = null; W.hold = false; return; } J.n++; start(J.act, J.yaw); W.on.tire(J.what); return; }
    W.job = null; if (J.what === 'obra') W.on.built(J.obj);
  }
  /** The beds that one movement reaches: one alone, three side by side, or three by three. */
  W.span = J => { const p = J.bed, sx = Math.round(Math.cos(J.yaw)), sz = -Math.round(Math.sin(J.yaw)), fx = Math.round(Math.sin(J.yaw)), fz = Math.round(Math.cos(J.yaw)), L = [p], wide = J.what === 'plantar' || J.what === 'regar' || J.what === 'arar' && W.power.enxada > 1, deep = J.what === 'regar' && W.power.regador > 1 ? 2 : 0; if (!wide) return L; for (let d = 0; d <= deep; d++) for (const s of [0, -1, 1]) { const o = field.by(p, sx * s + fx * d, sz * s + fz * d); if (o && o !== p && !o.lixo) L.push(o); } return L; };

  // ---------- what the movements do ----------
  const palm = (s, out) => { B['finger3-1.' + s].getWorldPosition(out); return out.lerp(B['wrist.' + s].getWorldPosition(v2), .35); };
  const spray = (p, n, kind, f, h = 1.6) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, r = Math.random() * f; bits.drop(v2.set(p.x + (Math.random() - .5) * .16, p.y + Math.random() * .05, p.z + (Math.random() - .5) * .16), new V3(Math.cos(a) * r, h * (.4 + Math.random() * .8), Math.sin(a) * r), kind); } };
  const heart = (o, n) => { for (let i = 0; i < n; i++) puffs.heart(o.x + (Math.random() - .5) * .3, (o.kind === 'vaca' ? 1.55 : .55) + i * .12, o.z + (Math.random() - .5) * .3, o.kind === 'vaca' ? .13 : .09); };
  const gone = J => { const o = J.lixo; if (!field.lixo.includes(o)) return; field.take(o); W.on.did(J.what, o.kind, { x: o.x, y: .8, z: o.z }); };
  hero.onMark = what => {
    const J = W.job, p = J?.bed || null, y = root.rotation.y, fx = Math.sin(y), fz = Math.cos(y);
    if (what === 'troca') { if (W.swap === 'facao') { hero.take(undefined); K.quick = 60; K.bendy = undefined; snd.swish(.5); } else { const t = W.swap ? tools[W.swap] : null; hero.take(t); hero.bear(t?.carry || null); } puffs.flash(palm(W.swap === 'sementes' ? 'L' : 'R', v).setY(v.y + .02), .10); return; }
    if (what === 'mexe') { W.on.stir?.(); return; } if (what === 'provou') { hero.take(null); hero.bear(null); hero.actor.mo.express('happy'); W.on.served?.(); return; }
    if (what === 'pano') return snd.play('pano', .8, 1.25); if (what === 'sopro') return snd.swish(.25);
    if (what === 'corta') { const o = J?.lixo; if (o) { v.set(o.x, .14, o.z); for (let i = 0; i < 3; i++) spray(v2.clone().set(o.x + (Math.random() - .5) * .5, .12, o.z + (Math.random() - .5) * .5), 7, 'folha', 1.4, 2.4); gone(J); } snd.rustle(.42); return snd.swish(.4); }
    if (what === 'racha') { const o = J?.lixo; if (!o) return; v.set(o.x, o.kind === 'rocha' ? .5 : .28, o.z); const wood = o.kind === 'toco', hit = W.power.marreta > 1 && !wood ? 4 : 1; o.hp -= hit; o.k = 1; puffs.flash(v, .20); spray(v.clone(), 9, wood ? 'palha' : 'pedra', 1.6, 2.4); snd.knock(); if (!wood) snd.dig(); cam.shake = Math.min(1, cam.shake + .40); G.stop = Math.max(G.stop, .055); if (o.hp <= 0) { spray(v.clone(), 16, wood ? 'palha' : 'pedra', 2.2, 2.8); puffs.dust(o.x, o.z, 10, 1.2); snd.pop(); gone(J); } return; }
    if (what === 'crava') { const m = tools.enxada.mesh.matrix; v.set(-.17, .77, 0).applyMatrix4(m).setY(.04); W.hit = v.clone(); spray(v, 11, 'terra', 1.3, 2.1); puffs.dust(v.x, v.z, 4, .7, -fx * .4, -fz * .4); snd.dig(); cam.shake = Math.min(1, cam.shake + .26); G.stop = Math.max(G.stop, .045); if (p) for (const o of W.span(J)) { o.want = Math.max(o.want, .45); o.live = true; } return; }
    if (what === 'puxa') { if (p) { let n = 0; for (const o of W.span(J)) { if (o.seeded) continue; if (!o.tilled) n++; o.want = 1; o.live = true; } W.on.did('arar', n); } if (W.hit) { spray(v.copy(W.hit).setY(.04), 6, 'terra', .8, 1.1); puffs.dust(W.hit.x - fx * .1, W.hit.z - fz * .1, 2, .5, -fx * .7, -fz * .7); } return snd.scrape(); }
    if (what === 'pega') return snd.rustle(.18);
    if (what.startsWith('semente')) { palm('R', v); for (let i = 0; i < 4; i++) bits.drop(v2.set(v.x + (Math.random() - .5) * .02, v.y - .05, v.z + (Math.random() - .5) * .02), new V3((Math.random() - .5) * .25, -.2, (Math.random() - .5) * .25), 'semente'); return snd.seed(); }
    if (what === 'cobre') { palm('R', v); spray(v.setY(.05), 5, 'terra', .5, .5); if (p) for (const o of W.span(J)) if (o.tilled && !o.seeded && !o.lixo && W.on.sow(J.kind, o)) { o.kind = J.kind; o.seeded = true; o.t = 0; o.live = true; puffs.dust(o.x, o.z, 2, .4); } return snd.scrape(); }
    if (what.startsWith('tapa')) { palm('R', v); puffs.dust(v.x, v.z, 2, .35); return snd.pat(); }
    if (what === 'agarra') { pull = .001; return snd.rustle(.3); }
    if (what === 'solta') { pull = 0; const kind = p?.kind || 'cenoura'; W.held = harvest.take(kind); W.heldT = 0; if (p) { v.set(p.x, .05, p.z); p.lean.x = p.lean.y = 0; p.tug = 0; p.clear(1); } spray(v, 16, 'terra', 1.6, 2.7); spray(v, 6, 'folha', 1.2, 2.4); puffs.dust(v.x, v.z, 8, 1.1); G.stop = Math.max(G.stop, .07); cam.shake = Math.min(1, cam.shake + .42); snd.pop(); hero.actor.mo.express('surprised'); return; }
    if (what === 'mostra') { hero.actor.mo.express('happy'); if (W.held) puffs.flash(v.copy(W.held.m.position).setY(W.held.m.position.y + .02), .26); snd.play('fim', .35, 1.5); return; }
    // hand to pocket, and back
    if (what === 'cata') { if (J?.what === 'catar') { W.held = harvest.take('galho'); W.heldT = 1; const o = J.lixo; if (field.lixo.includes(o)) { field.take(o); spray(v.set(o.x, .05, o.z), 4, 'folha', .7, 1.2); } return snd.knock(); } if (J?.obj?.m) { dropEgg(J.obj); W.held = harvest.take('ovo'); W.heldT = 1; snd.pat(); } return; }
    if (what === 'apanha') { if (J?.obj) { J.obj.off = true; W.held = harvest.take('laranja'); W.heldT = 1; spray(v.set(J.obj.x, 1.8, J.obj.z), 8, 'folha', .8, .6); } return snd.rustle(.35); }
    if (what === 'mostraovo') { if (J?.what === 'catar') return; hero.actor.mo.express('happy'); if (W.held) puffs.flash(v.copy(W.held.m.position), .16); return snd.play('fim', .28, 1.7); }
    if (what === 'guarda') { if (!W.held) return; const k = W.held.kind; v.copy(W.held.m.position); harvest.drop(); W.held = null; W.on.did({ galho: 'catar', ovo: 'ovo', laranja: 'fruta' }[k] || 'colher', k, { x: v.x, y: 1.2, z: v.z }); return snd.play('pano', .5, 1.3); }
    if (what === 'tira') { W.bag = W.on.unload(); return snd.play('pano', .6, 1.2); }
    if (what === 'joga' || what === 'joga2') { const L = W.bag?.splice(0, what === 'joga' ? 4 : 4) || []; L.forEach((k, i) => { const o = harvest.take(k); palm(what === 'joga' ? 'R' : 'L', v); o.m.position.copy(v).add(v2.set((Math.random() - .5) * .1, .05 * i, (Math.random() - .5) * .1)); harvest.toss(o, v2.set(CAIXA[0] + (Math.random() - .5) * .8, .55, CAIXA[1] + (Math.random() - .5) * .3), .55 + i * .07, () => { snd.box(); puffs.dust(o.m.position.x, o.m.position.z, 1, .3); }); }); if (what === 'joga2') { hero.actor.mo.express('happy'); W.on.did('entregar'); } return snd.swish(.3); }
    if (what === 'mergulha') { fill = 1; if (J?.obj === 'lagoa') { v.set(J.at0.x, -.12, J.at0.z); puffs.ring(v.x, v.z, .6); } return snd.water(.14); } if (what === 'cheio') { fill = 0; snd.water(0); snd.grow(1); tools.regador.mesh.getWorldPosition(v); for (let i = 0; i < 12; i++) bits.drop(v2.set(root.position.x + fx * .55 + (Math.random() - .5) * .2, .55, root.position.z + fz * .55 + (Math.random() - .5) * .2), new V3((Math.random() - .5) * .6, .3 + Math.random() * .5, (Math.random() - .5) * .6), 'gota'); return W.on.did('encher'); }
    // the animals
    if (what.startsWith('grao')) { palm('R', v); const cows = J?.obj === 'vacas'; for (let i = 0; i < 9; i++) { const a = y + (what === 'grao1' ? -.5 : what === 'grao2' ? 0 : .5) + (Math.random() - .5) * .5, s = cows ? .9 + Math.random() * .5 : 1.4 + Math.random() * 1.1; bits.drop(v, new V3(Math.sin(a) * s, .9 + Math.random() * .8, Math.cos(a) * s), cows ? 'palha' : 'semente'); } snd.seed(); snd.rustle(.12); if (what === 'grao3' && J) { if (cows) animals.cows.forEach((c, i) => { animals.hay.push({ x: HAY.x + (i % 3 - 1) * .82, z: HAY.z - (i > 2 ? -1.35 : 1.30), yaw: i > 2 ? Math.PI : 0 }); }); else for (const h of animals.hens) animals.food.push({ x: COCHO.x + (Math.random() - .5) * 1.5, z: COCHO.z - .45 - Math.random() * .7, n: 4.5 }); W.hayT = 13; W.on.did('racao', J.obj); } return; }
    if (what === 'toca') { if (J?.obj?.kind) { J.obj.hold = 2.5; hero.actor.mo.express('happy'); J.obj.kind === 'vaca' ? snd.moo(.5) : snd.cluck(.9); } return; } if (what.startsWith('amor')) { if (J?.obj?.kind) { heart(J.obj, what === 'amor' ? 2 : 3); snd.grow(what === 'amor' ? 1 : 2); if (what === 'amor2') W.on.did('amor', J.obj); } return; }
    if (what === 'poebalde') { const b = tools.balde.mesh; hero.take(null); b.visible = true; b.matrix.makeTranslation(root.position.x + fx * .56, .402, root.position.z + fz * .56); b.matrixWorldNeedsUpdate = true; if (J?.obj?.kind) J.obj.hold = 5; return snd.box(); }
    if (what.startsWith('jato')) { const s = +what.slice(4) % 2 ? 'R' : 'L'; palm(s, v); v.y -= .05; for (let i = 0; i < 7; i++) bits.drop(v2.set(v.x, v.y - i * .035, v.z), new V3((Math.random() - .5) * .1, -2.2, (Math.random() - .5) * .1), 'leite'); return snd.squirt(); }
    if (what === 'leite') { tools.balde.mesh.visible = false; hero.take(tools.leite); hero.bear(tools.leite.carry); hero.grown = 1; if (J?.obj?.kind) { J.obj.milk = false; J.obj.hold = 0; W.on.did('leite', J.obj); } snd.box(); hero.actor.mo.express('happy'); return; }
    if (what.startsWith('bate')) { v.set(-.084, .225, 0).applyMatrix4(tools.martelo.mesh.matrix); puffs.flash(v, .14); bits.burst(v, v2.set(-fx * .5, .5, -fz * .5), 4, 'straw', .5); cam.shake = Math.min(1, cam.shake + .25); G.stop = Math.max(G.stop, .035); return snd.knock(); }
  };

  /** Before she moves: where the work takes her. */
  W.plan = dt => { if (W.hayT > 0 && (W.hayT -= dt) <= 0) animals.hay.length = 0; if (!W.armed) work(dt); };
  /** After she moved: everything that follows her hands. */
  W.after = dt => { if (!W.held) return; const o = W.held, small = o.kind === 'ovo' || o.kind === 'laranja'; W.heldT += dt; palm('R', v); const e = clamp((W.heldT - .16) / .2, 0, 1); if (e < 1) { const l = palm('L', new V3()); v.lerp(l, .5 * (1 - e)); } const f = root.rotation.y; o.m.position.copy(v); if (small) { o.m.position.x += Math.sin(f) * .012; o.m.position.z += Math.cos(f) * .012; o.m.position.y += .045; o.m.scale.setScalar(1.15); } const sw = small ? 0 : .35 * Math.exp(-W.heldT * 2.2) * Math.sin(W.heldT * 13); q.setFromEuler(new THREE.Euler((o.kind === 'galho' ? 1.3 : -.18) + sw, f, .1, 'YXZ')); o.m.quaternion.copy(q); };
  W.update = dt => {
    const act = hero.act, J = W.job, p = J?.bed || null, y = root.rotation.y; // the root holds on for a while
    if (pull && p) { const u = clamp((hero.t - .55) / .6, 0, 1), s = Math.sin(hero.t * 46) * .05 * u; p.tug = u + s; p.live = true; p.lean.x = -Math.sin(y) * (.10 * u + s * .6); p.lean.y = -Math.cos(y) * (.10 * u + s * .6); if (Math.random() < dt * 14 * u) { spray(v.set(p.x, .05, p.z), 1, 'terra', .5, .9); snd.rustle(.07); } if (hero.name !== 'colher') { pull = 0; p.tug = 0; p.lean.x = p.lean.y = 0; } }
    const pour = act?.pour && hero.t > act.pour[0] && hero.t < act.pour[1]; if (!fill) snd.water(pour ? .16 : 0); if (pour) { const m = tools.regador.mesh.matrix; for (wetT += dt * 190; wetT > 1; wetT--) { const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * .034; v.set(Math.cos(a) * r, ROSE.y + Math.sin(a) * r * .75, ROSE.z + Math.sin(a) * -r * .3 + .01).applyMatrix4(m); const d = new V3(Math.cos(a) * r * 7, .30 + Math.sin(a) * r * 5, 1.10 + Math.random() * .25).transformDirection(m).multiplyScalar(1.05 + Math.random() * .2); bits.drop(v, d, 'gota'); }
      if (p) { const T = W.span(J), was = p.wet; for (const o of T) if (o.tilled) { o.wet = Math.min(1, Math.max(o.wet, was + dt * 1.15)); o.live = true; } if (!J.paid && p.wet >= .5) { J.paid = 1; W.on.did('regar', T.filter(o => o.tilled).length); } if (Math.random() < dt * 40) { const o = T[Math.floor(Math.random() * T.length)]; bits.drop(v.set(o.x + (Math.random() - .5) * .6, .07, o.z + (Math.random() - .5) * .6), new V3((Math.random() - .5) * .7, .9 + Math.random() * .5, (Math.random() - .5) * .7), 'gota'); } } }
    field.update(dt); harvest.update(dt); W.lookOn = false; if (hero.name !== 'encher' && hero.name !== 'encherpoco') fill = 0;
    if (J) { const o = J.obj?.x !== undefined ? J.obj : J.at0; if (o) { W.look.set(o.x, o.kind === 'vaca' ? .9 : J.what === 'obra' ? .85 : J.what === 'fruta' ? 1.6 : .15, o.z); W.lookOn = true; } } if (W.held && (hero.name === 'ovo' || hero.t > 1.3)) { W.look.copy(W.held.m.position); W.lookOn = true; }
  };
  return W;
}
