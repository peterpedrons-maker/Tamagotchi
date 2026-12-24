// The demonstration: a yard and Íris, who works it by day (js/lida.js) and fights with her machete the scarecrows that will not stay on their poles.
import * as THREE from 'three';
import { createInk } from '../engine/ink.js';
import { createActor } from '../engine/actor.js';
import { DETAIL } from '../engine/figure.js';
import { createPace } from '../engine/pace.js';
import { setEnv, SUN } from './props.js';
import { createFarm } from './farm.js';
import { createHero, ACTS } from './hero.js';
import { createFoe } from './foe.js';
import { createStroke, createBits, createPuffs, createPetals } from './fx.js';
import { createSound } from './sound.js';
import { createLida } from './lida.js';
const V3 = THREE.Vector3, $ = i => document.getElementById(i), clamp = (x, a, b) => Math.min(b, Math.max(a, x)), wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const MANUAL = location.hash.startsWith('#quadro'); // a test drives the clock by hand
const canvas = $('tela'), coarse = matchMedia('(pointer: coarse)').matches; if (coarse) document.body.classList.add('toque');

async function boot() {
  const load = (u, t) => { $('barra').style.transform = `scaleX(${u})`; if (t) $('carga').textContent = t; };
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: MANUAL, powerPreference: 'high-performance' }); renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.setClearColor(0, 0);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(24, 1, .5, 60), ink = createInk(renderer); ink.mat.uniforms.day.value = 1; ink.mat.uniforms.vign.value = .9;
  const shared = { time: { value: 0 }, flash: { value: 0 }, camPos: { value: camera.position }, power: { value: 1 }, ghost: { value: 0 }, day: { value: 1 }, beamP: { value: new THREE.Vector4() }, beamD: { value: new V3(0, 0, 1) }, dot: { value: .001 }, wind: { value: new THREE.Vector4(.5, 0, .25, .5) } };
  const env = { time: shared.time, camPos: shared.camPos, feet: { value: Array.from({ length: 5 }, () => new THREE.Vector4(0, 0, .05, 0)) }, gale: { value: new THREE.Vector4() }, scar: { value: Array.from({ length: 6 }, () => new THREE.Vector4()) } }; setEnv(env);
  const sun = new THREE.DirectionalLight(0xffffff, 1); sun.castShadow = true; sun.shadow.mapSize.setScalar(2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .022; sun.shadow.radius = 2.4; Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 34 }); scene.add(sun, sun.target);

  load(.12, 'Arando a terra…'); await nap(); const farm = createFarm(env, scene);
  load(.35, 'Íris está vestindo o casaco…'); await nap(); const actor = await createActor('iris', shared, { hair: 'wavy' }); scene.add(actor.root); actor.place(0, 0, .6, .75); actor.lit = SUN.clone(); actor.light([{ kind: 'moon', d: SUN.clone().negate().toArray(), power: 1.6 }], 0);
  const lamp = [{ kind: 'moon', d: SUN.clone().negate().toArray(), power: 1.6 }], hero = createHero(actor, scene); hero.heading = .75; hero.ground = (x, z) => farm.ground(x, z);
  load(.75, 'Acordando os espantalhos…'); await nap(); const foes = [0, 1, 2].map(i => createFoe(env, scene, i)), stroke = createStroke(scene), bits = createBits(scene), puffs = createPuffs(scene), snd = createSound(); createPetals(scene, env);

  // ---------- picture ----------
  let w = 1, h = 1, rung = null; const resize = () => { w = innerWidth; h = innerHeight; const k = Math.min(devicePixelRatio || 1, 2, Math.sqrt((rung?.px || 1.25) * 1e6 / (w * h))), iw = Math.ceil(w * k), ih = Math.ceil(h * k); renderer.setPixelRatio(1); renderer.setSize(iw, ih, false); ink.resize(iw, ih, Math.max(1, Math.round(k * .8))); };
  const pace = createPace(renderer, coarse, q => { rung = q; actor.locks.share(q.hair); farm.lush(clamp(q.lush * 1.1, .25, 1)); DETAIL.near = q.near ? 99 : 0; DETAIL.far = 99; /* never her coarsest mesh: it crumples where she bends */ if (sun.shadow.mapSize.x !== Math.max(1024, q.sm)) { sun.shadow.mapSize.setScalar(Math.max(1024, q.sm)); sun.shadow.map?.dispose(); sun.shadow.map = null; } resize(); });
  pace.start(MANUAL ? 'alta' : 'auto'); addEventListener('resize', resize); resize();
  const cam = { yaw: Math.PI / 4, pitch: .56, dist: MANUAL ? 14.2 : 27, want: 14.2, at: new V3(0, .8, 0), shake: 0, kick: new V3(), close: false };
  const aim = dt => { const asp = w / h, tall = asp < 1 ? 1.35 : 1; cam.dist += ((cam.close ? L?.on ? 5.8 : 6.6 : cam.want) * tall - cam.dist) * (1 - Math.exp(-dt * (G.wave > 1 || cam.dist < 15.5 || cam.close ? 4 : .95))); const p = hero.root.position, f = nearest(); v1.set(p.x, cam.close ? .82 : .62, p.z); if (L?.on) { if (L.lookOn) v1.lerp(v2.copy(L.look).setY(v1.y), .38); if (!cam.close) v1.y = .72; } if (f && f.d < 5) v1.lerp(v2.set(f.f.x, v1.y, f.f.z), cam.close ? .16 : .28); cam.at.lerp(v1, 1 - Math.exp(-dt * 4.5)); cam.shake = Math.max(0, cam.shake - dt * 3.4); cam.kick.multiplyScalar(Math.exp(-dt * 13)); const k = cam.shake * cam.shake * .10, t = shared.time.value * 60, pt = cam.pitch - (cam.close ? .22 : 0);
    camera.fov = 24; camera.aspect = asp; camera.position.set(Math.sin(cam.yaw) * Math.cos(pt), Math.sin(pt), Math.cos(cam.yaw) * Math.cos(pt)).multiplyScalar(cam.dist).add(cam.at); camera.lookAt(cam.at); camera.position.x += Math.sin(t * .9) * k + cam.kick.x; camera.position.y += Math.sin(t * 1.3 + 2) * k; camera.position.z += Math.cos(t * 1.1) * k + cam.kick.z; camera.updateProjectionMatrix(); camera.updateMatrixWorld(); shared.dot.value = 2 * Math.tan(camera.fov * Math.PI / 360) / renderer.domElement.height;
    sun.target.position.set(Math.round(cam.at.x * 2) / 2, 0, Math.round(cam.at.z * 2) / 2); sun.position.copy(sun.target.position).addScaledVector(SUN, 16); sun.target.updateMatrixWorld(); };
  const v1 = new V3(), v2 = new V3(), v3 = new V3();

  // ---------- rules ----------
  const G = { auto: true, slow: false, score: 0, wave: 0, stop: 0, slowmo: 0, over: 0, calm: 0, want: null, wantT: 0, hold: 0, walk: 0 }; const inp = { x: 0, y: 0 }, keys = new Set(); let speed = 0, idle = 0, comboT = 0, chain = 'corte1';
  const nearest = (p = hero.root.position) => { let b = null; for (const f of foes) if (f.solid()) { const d = Math.hypot(f.x - p.x, f.z - p.z); if (!b || d < b.d) b = { f, d }; } return b; };
  const hearts = () => { $('vida').innerHTML = Array.from({ length: 5 }, (_, i) => `<i class="${i < hero.life ? '' : 'foi'}"></i>`).join(''); $('vida').setAttribute('aria-label', `Vida: ${hero.life} de 5`); };
  const wave = () => { G.wave++; const base = Math.random() * 6.28; foes.forEach((f, i) => { const a = base + i * 2.1 + Math.random() * .4, r = 3.1 + Math.random() * .6, p = hero.root.position, g = farm.ground(clamp(p.x * .3, -1, 1) + Math.cos(a) * r, clamp(p.z * .3, -1, 1) + Math.sin(a) * r); f.wake(g.x, g.z, Math.atan2(p.x - g.x, p.z - g.z), .25 + i * .35); }); };
  /** Which way to strike: at the closest one in reach, else where the stick points. */
  function facing(reach = 2.7) { const n = nearest(); if (n && n.d < reach) return Math.atan2(n.f.x - hero.root.position.x, n.f.z - hero.root.position.z); return speed > .3 || inp.x || inp.y ? stickYaw() ?? hero.heading : hero.heading; }
  const stickYaw = () => { const l = Math.hypot(inp.x, inp.y); return l < .15 ? null : Math.atan2(inp.x, inp.y) + cam.yaw; };
  const ask = (what) => { G.want = what; G.wantT = .32; };
  function act() {
    if (!G.want || !hero.free() || G.over) return; const what = G.want; G.want = null; speed = 0;
    if (what === 'esquiva') { hero.play('esquiva', stickYaw() ?? hero.heading + Math.PI * 0); snd.play('pano', .9, 1.15); puffs.dust(hero.root.position.x, hero.root.position.z, 4, .8); return; }
    if (what === 'golpe') { const name = comboT > 0 ? chain : 'corte1'; hero.play(name, facing()); chain = name === 'corte1' ? 'corte2' : name === 'corte2' ? 'giro' : 'corte1'; comboT = name === 'giro' ? 0 : 1.0; } else { hero.play('salto', facing(3.4)); comboT = 0; chain = 'corte1'; snd.play('pano', .7, .9); }
    actor.mo.express('angry'); hero.swung = false;
  }
  function land(f, power, dirx, dirz) {
    const dead = f.hit(dirx, dirz, power, hero.swing); v1.set(f.x, .98, f.z); v2.subVectors(camera.position, v1).setLength(.25); v1.add(v2); puffs.flash(v1, .24 + .10 * power); bits.burst(v3.set(f.x, .95, f.z), v2.set(dirx, .25, dirz), 13 + 9 * power + (dead ? 34 : 0), 'straw', .85 + .2 * power); G.stop = Math.max(G.stop, .055 + .022 * power + (dead ? .03 : 0)); cam.shake = Math.min(1, cam.shake + .28 + .16 * power); cam.kick.set(dirx, 0, dirz).multiplyScalar(.05 + .02 * power); snd.hit(power); $('golpes').textContent = ''; G.combo = (G.comboT > 0 ? G.combo : 0) + 1; G.comboT = 1.6; if (G.combo > 1) { $('golpes').textContent = `${G.combo} golpes`; $('golpes').classList.remove('bate'); void $('golpes').offsetWidth; $('golpes').classList.add('bate'); }
    if (dead) { G.score++; $('placar').textContent = G.score; puffs.dust(f.x, f.z, 7, 1.2); if (!foes.some(o => o.solid() || o.state === 'rise')) { G.slowmo = .55; G.calm = 3.6; snd.play('fim', .7); } }
  }
  hero.onStep = (x, z, h) => { if (h > .045) { puffs.dust(x, z, h > .1 ? 3 : 1, .5); snd.play('passo', .28 + h, 1); } };
  hero.onSlam = () => { const y = hero.root.rotation.y, x = hero.root.position.x + Math.sin(y) * .95, z = hero.root.position.z + Math.cos(y) * .95; puffs.dust(x, z, 14, 2.2); puffs.ring(x, z, 1.55); bits.burst(v1.set(x, .05, z), v2.set(0, .8, 0), 26, 'clod', 1); cam.shake = 1; snd.slam(); const S = env.scar.value, s = S.reduce((a, b) => b.w < a.w ? b : a); s.set(x, z, .85, 1); env.gale.value.set(x, z, 0, 1); G.stop = Math.max(G.stop, .05); };
  for (const f of foes) { f.onLand = (o, k) => { puffs.dust(o.x, o.z, k > 1 ? 9 : 2, .5 + k * .5); if (k > 1) bits.burst(v1.set(o.x, .05, o.z), v2.set(0, .7, 0), 14, 'clod', .8); snd.play('passo', k > 1 ? .6 : .16, k > 1 ? .7 : 1.2); };
    f.onStrike = (o, ok) => { snd.swish(.4); if (!ok || G.over) return; if (hero.safe > 0) { if (hero.name === 'esquiva') { G.slowmo = .35; say('Por um triz!'); } return; } if (hero.name === 'giro' || hero.name === 'salto') return; hero.life--; hearts(); hero.play('dor', Math.atan2(o.x - hero.root.position.x, o.z - hero.root.position.z)); actor.mo.express('surprised'); snd.hit(.6); cam.shake = .8; puffs.flash(v1.copy(hero.root.position).setY(1), .22); $('tela').animate?.([{ filter: 'saturate(.3) brightness(1.25)' }, { filter: 'none' }], 260); if (hero.life <= 0) { G.over = 2.4; say('Íris recuou. De novo!'); } }; }
  let sayT = 0; const say = t => { $('fala').textContent = t; $('fala').classList.add('on'); sayT = 1.4; };
  const reset = () => { hero.life = 5; hearts(); G.over = 0; for (const f of foes) { f.state = 'away'; f.root.visible = false; } hero.leave(); hero.root.position.set(0, 0, .6); G.calm = .5; };

  /** Nobody at the controls: she shows by herself what she can do. */
  let bt = 0, plan = '', wait = 0; function pilot(dt) {
    inp.x = inp.y = 0; bt -= dt; const n = nearest(), p = hero.root.position; if (!n) return; const go = a => { a -= cam.yaw; inp.x = Math.sin(a); inp.y = Math.cos(a); }, to = f => Math.atan2(f.x - p.x, f.z - p.z);
    const danger = foes.find(f => (f.state === 'aim' && f.t > .42 || f.state === 'strike') && Math.hypot(f.x - p.x, f.z - p.z) < 1.6); if (danger && hero.free() && hero.safe <= 0) { const a = to(danger) + Math.PI, s = Math.sin(a + 1.25) * p.x + Math.cos(a + 1.25) * p.z < Math.sin(a - 1.25) * p.x + Math.cos(a - 1.25) * p.z ? 1.25 : -1.25; go(a + s); ask('esquiva'); plan = Math.random() < .5 ? 'salto' : 'corte'; bt = .30; return; }
    if (!plan) { const u = Math.random(); plan = u < .26 ? 'salto' : u < .58 ? 'espera' : 'corte'; wait = 2.2; }
    if (plan === 'espera') { wait -= dt; if (n.d > 1.45) { if (!hero.busy()) go(to(n.f)); } if (wait <= 0) plan = 'corte'; return; } // lets it come, to slip away at the last moment
    const reach = plan === 'salto' ? 2.1 : 1.35; if (n.d > reach) { if (!hero.busy()) go(to(n.f)); } else if (hero.free() && bt <= 0) { ask(plan === 'salto' ? 'forte' : 'golpe'); bt = plan === 'salto' ? 1.0 : .05; if (plan === 'salto' || hero.name === 'corte2') { plan = ''; bt = .5; } } }

  /** The working day: no blows, no guard. Whoever is in charge only says where to go; js/lida.js does the rest. */
  function day(real) {
    let dt = Math.min(real, .05); if (G.slow) dt *= .28; const whole = dt; if (G.stop > 0) { G.stop -= real; dt *= .04; } shared.time.value += dt; inp.x = inp.y = 0; if (!G.auto) { read(); if (Math.hypot(inp.x, inp.y) > .2) L.cancel(); if (G.want) { if (!hero.act || L.job?.phase < 3) L.ask('faz'); G.want = null; } } if ((sayT -= real) <= 0) $('fala').classList.remove('on'); L.plan(dt);
    const p = hero.root.position, l = Math.min(1, Math.hypot(inp.x, inp.y)), yaw = stickYaw(), run = l > .15 && !hero.act, top = L.box.held ? 2.1 : 3.15; if (run) { const d = wrap(yaw - hero.heading); hero.heading += d * (1 - Math.exp(-dt * 10)); actor.turn += (clamp(d * 1.4, -1, 1) - actor.turn) * (1 - Math.exp(-dt * 8)); speed += (l * top * Math.max(.2, Math.cos(d)) - speed) * (1 - Math.exp(-dt * 9)); } else { speed *= Math.exp(-dt * 16); actor.turn *= Math.exp(-dt * 8); }
    if (!hero.act && speed > .02) { let x = p.x + Math.sin(hero.heading) * speed * dt, z = p.z + Math.cos(hero.heading) * speed * dt; const b = L.box.g.position, q = Math.hypot(x - b.x, z - b.z); if (!L.box.held && q < .5) { x = b.x + (x - b.x) / q * .5; z = b.z + (z - b.z) / q * .5; } const g = farm.ground(x, z); p.x = g.x; p.z = g.z; }
    if (run) { G.walk += speed * dt; if (G.walk > .80) { G.walk = 0; snd.play('passo', .20); puffs.dust(p.x, p.z, 1, .35); } } hero.look = L.lookOn ? L.look : null; hero.update(dt, hero.act ? 0 : speed); L.update(dt); stroke.update(whole); bits.update(dt); puffs.update(whole); for (const s of env.scar.value) if (s.w > 0) s.w = Math.max(0, s.w - dt * .16); env.gale.value.w = 0;
    const E = env.feet.value; E[0].set(p.x, p.z, .07, 1); for (let i = 1; i < 5; i++) E[i].w = 0; actor.light(lamp, dt); ink.mat.uniforms.time.value = shared.time.value; aim(real);
    for (const b of tasks) b.setAttribute('aria-pressed', String(L.wanted() === b.dataset.faz));
  }
  G.tick = real => {
    if (L.on) return day(real); let dt = Math.min(real, .05); if (G.slow) dt *= .28; if (G.slowmo > 0) { G.slowmo -= dt; dt *= .30; } const whole = dt; if (G.stop > 0) { G.stop -= real; dt *= .04; }
    shared.time.value += dt; if (G.auto) pilot(dt); else read(); G.wantT -= dt; if (G.wantT <= 0) G.want = null; comboT -= dt; G.comboT = (G.comboT || 0) - dt; if (G.comboT <= 0 && $('golpes').textContent) $('golpes').textContent = ''; if ((sayT -= real) <= 0) $('fala').classList.remove('on');
    if (G.over > 0) { G.over -= dt; inp.x = inp.y = 0; if (G.over <= 0) reset(); }
    act(); const l = Math.min(1, Math.hypot(inp.x, inp.y)), yaw = stickYaw(), run = l > .15 && (!hero.busy() || hero.t > (hero.act.next ?? 9) && hero.name !== 'vitoria' || hero.name === 'vitoria');
    if (run) { if (hero.act) hero.leave(); const d = wrap(yaw - hero.heading); hero.heading += d * (1 - Math.exp(-dt * 11)); actor.turn += (clamp(d * 1.4, -1, 1) - actor.turn) * (1 - Math.exp(-dt * 8)); speed += (l * 3.15 * Math.max(.35, Math.cos(d)) - speed) * (1 - Math.exp(-dt * 10)); } else { speed *= Math.exp(-dt * 14); actor.turn *= Math.exp(-dt * 8); }
    const p = hero.root.position; if (!hero.act && speed > .02) { let x = p.x + Math.sin(hero.heading) * speed * dt, z = p.z + Math.cos(hero.heading) * speed * dt; for (const f of foes) if (f.solid()) { const q = Math.hypot(x - f.x, z - f.z); if (q < .62) { x = f.x + (x - f.x) / q * .62; z = f.z + (z - f.z) / q * .62; } } const g = farm.ground(x, z); p.x = g.x; p.z = g.z; }
    const n = nearest(); if (!hero.act && !run && speed < .4 && G.calm <= 0) hero.play('guard', n ? Math.atan2(n.f.x - p.x, n.f.z - p.z) : hero.heading); else if (hero.name === 'guard' && n && n.d < 6) { const to = Math.atan2(n.f.x - p.x, n.f.z - p.z); if (Math.abs(wrap(to - hero.heading)) > .55 && hero.t > .3) hero.play('guard', to); }
    if (!run) { idle += dt; } else { idle = 0; G.walk += speed * dt; if (G.walk > .92) { G.walk = 0; snd.play('passo', .22); puffs.dust(p.x, p.z, 1, .4); } }
    // a lull after the last one falls: machete on the shoulder, then the next ones come up
    if (G.calm > 0) { const was = G.calm; G.calm -= dt; if (G.wave && was > 2.7 && G.calm <= 2.7 && !hero.busy()) { hero.play('vitoria', G.auto ? cam.yaw - .25 : hero.heading); actor.mo.express('happy'); } if (G.calm <= 0) { if (hero.name === 'vitoria') hero.play('guard'); actor.mo.express('angry'); wave(); } }
    hero.look = G.calm > 0 && G.wave ? camera.position : n ? v3.set(n.f.x, 1.25, n.f.z) : null;
    // the blade moves far between two pictures: the blow is worked out in smaller steps
    const parts = hero.trailing() || hero.act?.trail && hero.t + dt > hero.act.trail[0] && hero.t < hero.act.trail[1] ? clamp(Math.ceil(dt / .009), 1, 3) : 1; for (let i = 0; i < parts; i++) {
      const before = hero.trailing(); hero.update(dt / parts, speed); if (hero.trailing()) { if (!before || !hero.swung) { hero.swung = true; stroke.begin(hero.act.power > 1 ? 1 : 0); snd.swish(hero.act.power); } stroke.add(hero.base, hero.tip); }
      if (hero.hitting()) for (const f of foes) if (f.solid() && f.hitBy !== hero.swing) { const dx = f.x - p.x, dz = f.z - p.z, d = Math.hypot(dx, dz), a = Math.abs(wrap(Math.atan2(dx, dz) - hero.heading)); let ok = d < hero.act.reach + .12 && (a < hero.act.arc || d < .5); if (hero.name === 'giro' && ok) { const to = Math.atan2(hero.tip.x - p.x, hero.tip.z - p.z); ok = Math.abs(wrap(to - Math.atan2(dx, dz))) < .75; } if (ok) { const ty = Math.atan2(hero.tip.x - hero.was.tip.x, hero.tip.z - hero.was.tip.z), mx = Math.sin(ty) * .55 + dx / (d || 1) * .8, mz = Math.cos(ty) * .55 + dz / (d || 1) * .8; land(f, hero.act.power, mx, mz); } }
    }
    const fake = { x: p.x, z: p.z, fair: !G.over && hero.name !== 'dor' && foes.filter(f => ['aim', 'strike'].includes(f.state)).length < 1 }; for (const f of foes) f.update(dt, fake, foes, farm.ground);
    stroke.update(whole * (G.stop > 0 ? .25 : 1)); bits.update(dt); puffs.update(whole); for (const s of env.scar.value) if (s.w > 0) s.w = Math.max(0, s.w - dt * .16); const gl = env.gale.value; if (gl.w > 0) { gl.z += dt * 7; gl.w = Math.max(0, gl.w - dt * 1.3); }
    const E = env.feet.value; E[0].set(p.x, p.z, .07, 1); foes.forEach((f, i) => E[i + 1].set(f.x, f.z, .03, f.solid() ? 1 : 0)); actor.light(lamp, dt); ink.mat.uniforms.time.value = shared.time.value; aim(real);
  };
  G.draw = () => ink.render(scene, camera);

  // ---------- the two halves of the demonstration ----------
  const tasks = [...document.querySelectorAll('#lida button')], L = createLida({ scene, env, hero, bits, puffs, snd, cam, G, inp, say, onScore: n => { $('colhidos').textContent = n; } }); hero.after = dt => { if (L.on) L.after(dt); };
  const setMode = m => { const work = m === 'lida'; document.body.classList.toggle('lida', work); $('m-lida').setAttribute('aria-pressed', String(work)); $('m-luta').setAttribute('aria-pressed', String(!work)); speed = 0; G.want = null; G.stop = G.slowmo = 0; $('golpes').textContent = ''; if (work) { G.over = 0; for (const f of foes) { f.state = 'away'; f.root.visible = false; } L.enter(); cam.want = 9.8; } else { if (L.on) L.exit(); G.wave = Math.min(G.wave, 1); reset(); cam.want = 14.2; } };

  // ---------- controls ----------
  const stick = $('manche'), nub = $('pino'); let sid = null, sx = 0, sy = 0, pushX = 0, pushY = 0, downAt = 0;
  const mine = () => { if (G.auto) { G.auto = false; $('auto').setAttribute('aria-pressed', 'false'); $('dica').classList.add('off'); } snd.start(); };
  function read() { let x = pushX, y = pushY; if (keys.has('KeyA') || keys.has('ArrowLeft')) x -= 1; if (keys.has('KeyD') || keys.has('ArrowRight')) x += 1; if (keys.has('KeyW') || keys.has('ArrowUp')) y -= 1; if (keys.has('KeyS') || keys.has('ArrowDown')) y += 1; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } inp.x = x; inp.y = y; if (downAt && performance.now() - downAt > 260) { downAt = 0; ask('forte'); G.wantT = .7; } }
  const press = () => { downAt = performance.now(); }, let_ = () => { if (downAt) { downAt = 0; ask('golpe'); } };
  addEventListener('keydown', e => { if (e.repeat || e.metaKey || e.ctrlKey) return; const c = e.code; if (/^(Key[WASDJKL]|Arrow|Space)/.test(c) || L.on && /^Digit[1-5]$/.test(c)) { e.preventDefault(); mine(); keys.add(c); } if (L.on && /^Digit[1-5]$/.test(c)) return L.ask(tasks[c.slice(5) - 1].dataset.faz); if (c === 'KeyJ') press(); if (c === 'KeyK') { ask('forte'); } if (c === 'KeyL' || c === 'Space') ask('esquiva'); });
  addEventListener('keyup', e => { keys.delete(e.code); if (e.code === 'KeyJ') let_(); }); addEventListener('blur', () => { keys.clear(); pushX = pushY = 0; downAt = 0; });
  canvas.addEventListener('contextmenu', e => { e.preventDefault(); }); canvas.addEventListener('pointerdown', e => { mine(); if (e.pointerType === 'mouse') { if (e.button === 2) ask('esquiva'); else press(); return; } if (sid === null) { sid = e.pointerId; sx = e.clientX; sy = e.clientY; stick.style.left = sx + 'px'; stick.style.top = sy + 'px'; stick.classList.add('on'); canvas.setPointerCapture(e.pointerId); } });
  canvas.addEventListener('pointermove', e => { if (e.pointerId !== sid) return; let x = (e.clientX - sx) / 52, y = (e.clientY - sy) / 52; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } pushX = x; pushY = y; nub.style.transform = `translate(${x * 34}px,${y * 34}px)`; }); const endStick = e => { if (e.pointerType === 'mouse') { let_(); return; } if (e.pointerId !== sid) return; sid = null; pushX = pushY = 0; nub.style.transform = ''; stick.classList.remove('on'); }; canvas.addEventListener('pointerup', endStick); canvas.addEventListener('pointercancel', endStick);
  const btn = (id, down, up) => { const b = $(id); b.addEventListener('pointerdown', e => { e.preventDefault(); mine(); b.setPointerCapture?.(e.pointerId); down(); }); if (up) for (const n of ['pointerup', 'pointercancel']) b.addEventListener(n, up); }; btn('b-golpe', press, let_); btn('b-forte', () => ask('forte')); btn('b-esquiva', () => ask('esquiva')); for (const b of tasks) b.addEventListener('click', () => { mine(); b.blur(); L.ask(b.dataset.faz); }); for (const m of ['lida', 'luta']) $('m-' + m).addEventListener('click', e => { e.currentTarget.blur(); snd.start(); if (L.on !== (m === 'lida')) setMode(m); });
  const flip = (id, f) => $(id).addEventListener('click', e => { const v = e.currentTarget.getAttribute('aria-pressed') !== 'true'; e.currentTarget.setAttribute('aria-pressed', v); e.currentTarget.blur(); f(v); }); flip('auto', v => { G.auto = v; keys.clear(); pushX = pushY = 0; $('dica').classList.toggle('off', !v); }); flip('perto', v => { cam.close = v; }); flip('lenta', v => { G.slow = v; }); flip('som', v => { snd.set(v); snd.start(); });
  canvas.addEventListener('wheel', e => { e.preventDefault(); cam.want = clamp(cam.want * (1 + Math.sign(e.deltaY) * .08), 7, 17); }, { passive: false });

  // ---------- go ----------
  hearts(); setMode(MANUAL ? location.hash.includes('lida') ? 'lida' : 'luta' : location.hash === '#combate' ? 'luta' : 'lida'); setTimeout(() => $('dica').classList.add('off'), 16000); G.calm = MANUAL ? .6 : 1.5; load(.88, 'Afiando o facão…'); await nap(); for (const f of foes) f.root.visible = true; for (const t of Object.values(L.tools)) t.mesh.visible = true; for (const q of L.plots) q.g.visible = true; aim(1); for (let i = 0; i < 20; i++) hero.update(1 / 30, 0); await Promise.race([renderer.compileAsync(scene, camera).catch(() => 0), new Promise(r => setTimeout(r, 12000))]); for (const f of foes) f.root.visible = false; for (const t of Object.values(L.tools)) t.mesh.visible = false; for (const q of L.plots) q.g.visible = L.on; load(1); G.draw();
  Object.assign(window, { __jogo: { L, setMode, bits, G, hero, foes, cam, actor, ask, inp, ACTS, scene, camera, renderer, pace, env, wave, aim, puffs, stroke, resize, shared } }); $('abertura').classList.add('fim'); setTimeout(() => $('abertura').remove(), 700); if (MANUAL) return;
  pace.onLevel = () => 0; let last = performance.now(); const frame = t => { requestAnimationFrame(frame); if (!pace.turn(t)) return; const ms = t - last; last = t; G.tick(clamp(ms / 1000, 0, .05)); pace.begin(); G.draw(); pace.end(); pace.note(ms); }; requestAnimationFrame(frame); document.addEventListener('visibilitychange', () => { last = performance.now(); pace.rest(); snd.hush(document.hidden); });
}
const nap = () => new Promise(r => setTimeout(r, 30));
boot().catch(e => { console.error(e); $('carga').textContent = 'Este aparelho não conseguiu abrir a cena em 3D (WebGL 2). Tente em outro navegador ou no computador.'; $('barra').parentElement.style.display = 'none'; });
