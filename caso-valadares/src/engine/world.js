// The stage: renderer, rooms, people, player movement, moving parts, storm and camera.
import { OUTDOORS, ABOARD, open, stormy } from './places.js';
const EXTRA = { tex_pl_pamonha: 0, tex_faixa_gloria: 1, tex_lousa_atraso: 2 };
const CLEAR = new Set(['praca', 'recepcao', 'velorio', 'quarto7', 'cozinhah', 'cartorio', 'quartoleta', 'capela', 'portaria', 'enfermaria', 'raiosx', 'farmacia', 'diretoria', 'capelas', 'varanda', 'rouparia', 'restaurante', 'carro', 'cabine9', 'cabine4', 'cabine5', 'copa', 'bagagem', 'varandat', 'plataforma', 'cela', 'patio', 'sala', 'musica', 'corredore', 'dormitorioe']), THUNDER = n => !CLEAR.has(n); // the storm belongs to the first case
import * as THREE from 'three';
import { createInk } from './ink.js';
import { loadRoom } from './room.js';
import { createActor } from './actor.js';
import { createCamera } from './camera.js';
import { createStudio } from './studio.js';
import { createDoors } from './doorway.js';
import { createReflect, REFLECT } from './reflect.js';
import { createPace, LADDER } from './pace.js';
import { DETAIL } from './figure.js';
import { route, nearestFree, BODY, PERSON } from './nav.js';
const V3 = THREE.Vector3, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), D2R = Math.PI / 180, wrap = a => Math.atan2(Math.sin(a), Math.cos(a));

export function createWorld(canvas, calm) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: /Windows/.test(navigator.userAgent) ? 'default' : 'high-performance' }); renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.setClearColor(0, 0);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(50, 1, .04, 90), coarse = matchMedia('(pointer: coarse)').matches;
  const shared = { time: { value: 0 }, flash: { value: 0 }, camPos: { value: camera.position }, cut: { value: new THREE.Vector4() }, torch: { value: new THREE.Vector4() }, power: { value: 1 }, ghost: { value: 0 }, /* 0 night, 1 day */ day: { value: 0 }, /* metres the night train has run */ rail: { value: 0 }, beamP: { value: new THREE.Vector4() }, beamD: { value: new THREE.Vector3(0, 0, 1) }, dot: { value: .001 }, /* one drawn dot, at one metre */ wind: { value: new THREE.Vector4() }, /* x, z: draught; w: restless air */ brush: { value: new THREE.Vector4() }, reflect: REFLECT() };
  const sun = new THREE.DirectionalLight(0xffffff, 1); sun.castShadow = true; sun.shadow.mapSize.setScalar(coarse ? 1024 : 2048); sun.shadow.bias = -.0008; sun.shadow.normalBias = .010; sun.shadow.radius = 3; Object.assign(sun.shadow.camera, { left: -2.3, right: 2.3, top: 2.3, bottom: -2.3, near: .3, far: 11 }); scene.add(sun, sun.target);
  const ink = createInk(renderer), cam = createCamera(camera), rooms = {}, actors = {}, W = { renderer, scene, camera, shared, ink, cam, actors, rooms, room: null, people: [], player: null, mode: 'walk', path: [], input: { x: 0, y: 0, run: false }, onStep: null, onThunder: null, onDoor: null, coarse }; W.reflect = createReflect(W);

  // ---------- picture size and quality: drawn pixels per screen point; slow phones get fewer ----------
  let rung = LADDER[4], hairs = 1, vw = 1, vh = 1, iw = 1, ih = 1; const cast = [];
  W.resize = () => { vw = innerWidth; vh = innerHeight; const k = Math.min(Math.min(devicePixelRatio || 1, 3), rung.px > 3 ? 2.4 : coarse ? 1.7 : 2, Math.sqrt(rung.px * 1e6 / (vw * vh))); iw = Math.ceil(vw * k); ih = Math.ceil(vh * k); renderer.setPixelRatio(1); renderer.setSize(iw, ih, false); ink.resize(iw, ih, Math.max(1, Math.round(k * .8))); };
  W.pace = createPace(renderer, coarse, q => { rung = q; hairs = q.hair; for (const a of cast) a.locks.share(hairs * (a.crowd ? .38 : 1)); W.lush = q.lush; W.room?.yard?.set(q.lush); W.reflect.glass = q.glass; W.reflect.floor = q.floor; W.reflect.every = q.every; DETAIL.near = q.near; DETAIL.far = q.far; if (sun.shadow.mapSize.x !== q.sm) { sun.shadow.mapSize.setScalar(q.sm); sun.shadow.map?.dispose(); sun.shadow.map = null; } W.resize(); });
  W.quality = q => W.pace.choose(q);
  /** The drawing programs of new scenery are prepared in the background, instead of all at once in the first picture. */
  const ready = new WeakMap(); let queue = Promise.resolve(); const make = async L => { await Promise.race([Promise.all(L.map(o => renderer.compileAsync(o, camera, scene))).catch(() => 0), nap(15000)]); await warm(L); };
  const prepare = L => { const fresh = L.filter(o => !ready.has(o)); if (fresh.length) { queue = queue.catch(() => 0).then(() => make(fresh)); for (const o of fresh) ready.set(o, queue); } return Promise.all(L.map(o => ready.get(o))); };
  /** Rooms and people made ready while something else is on the screen, for a film that may not stop to load. */
  W.stock = async (names, who) => { const L = []; let n = 0; const all = names.length + who.length, got = o => { W.onLoad?.(++n / all); L.push(o); }; for (const k of names) got((await W.getRoom(k)).group); for (const k of who) got((await W.getActor(k)).root); await prepare(L); };
  /** The slow half of it, done quietly ahead of time for the rooms next door. */ W.foresee = async R => { if (!R.seen) { R.seen = true; await renderer.compileAsync(R.group, camera, scene).catch(() => 0); } };
  // Windows finishes a program only when it is first used. So each one draws a single triangle nobody sees, and the next waits for it: the card
  // is never handed the lot in one go, which is what used to hold up the whole computer.
  const nap = ms => new Promise(r => setTimeout(r, ms)), used = new Set(), done = async () => { const gl = renderer.getContext(), f = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); if (!f) return; for (let i = 0; i < 400 && gl.getSyncParameter(f, gl.SYNC_STATUS) !== gl.SIGNALED; i++) await nap(i < 5 ? 1 : 12); gl.deleteSync(f); };
  async function warm(L) {
    const jobs = [], eye = camera.clone(); eye.layers.set(7); sun.layers.enable(7);
    for (const root of L) root.traverse(o => { if (o.isMesh) [].concat(o.material).forEach((m, i) => { const k = [m.vertexShader, m.fragmentShader, m.transparent, !!o.isSkinnedMesh].join('|'); if (m.fragmentShader && !used.has(k)) { used.add(k); jobs.push([o, i]); } }); });
    for (const [o, i] of jobs) {
      const g = o.geometry, was = { groups: g.groups, range: { ...g.drawRange }, n: g.instanceCount, cull: o.frustumCulled, before: o.onBeforeRender, up: [] }, at = Array.isArray(o.material) ? g.groups[i].start : 0; for (let p = o; p; p = p.parent) if (!p.visible) { was.up.push(p); p.visible = true; }
      o.layers.enable(7); o.frustumCulled = false; o.onBeforeRender = () => {}; g.setDrawRange(at, 3); if (Array.isArray(o.material)) g.groups = [{ start: at, count: 3, materialIndex: i }]; if (g.isInstancedBufferGeometry) g.instanceCount = 1;
      const auto = renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate = false; try { renderer.setRenderTarget(ink.target); renderer.render(scene, eye); } finally { renderer.setRenderTarget(null); renderer.shadowMap.autoUpdate = auto; o.layers.disable(7); o.frustumCulled = was.cull; o.onBeforeRender = was.before; g.groups = was.groups; g.setDrawRange(was.range.start, was.range.count); if (g.isInstancedBufferGeometry) g.instanceCount = was.n; was.up.forEach(p => { p.visible = false; }); }
      await done();
    }
  }

  // ---------- loading ----------
  W.getRoom = n => rooms[n] || (rooms[n] = loadRoom(n, shared).then(r => { r.group.visible = false; scene.add(r.group); return r; }).catch(e => { delete rooms[n]; throw e; }));
  /** Who wears something else in this case: { barros: 'pijama' }. */ W.costume = {};
  W.getActor = (who, n = who !== 'iris' && W.costume[who] ? `${who}_${W.costume[who]}` : who) => actors[n] || (actors[n] = createActor(who, shared, who === 'iris' ? W.wear : { set: W.costume[who] }).then(a => { a.root.visible = false; cast.push(a); a.locks.share(hairs * (a.crowd ? .38 : 1)); scene.add(a.root); return a; }).catch(e => { delete actors[n]; throw e; }));

  /** Iris changes: another outfit is another figure, which takes the place of the one on stage once it is ready. */
  W.wear = { set: '', hair: 'wavy' }; let changing = Promise.resolve();
  W.change = (set, hair) => changing = changing.catch(() => 0).then(async () => {
    const now = W.wear, me = W.player; if (set === now.set && hair === now.hair) return me; W.wear = { set, hair }; if (!me) return null;
    try { if (set === now.set) { await me.comb(hair); me.locks.share(hairs); return me; }
      const a = await createActor('iris', shared, W.wear), p = me.root.position; a.locks.share(hairs); a.fig.floor = me.fig.floor; a.setPose(me.pose); a.place(p.x, p.y, p.z, me.heading); a.light(W.room ? W.room.META.lights : [], 0); a.root.visible = me.root.visible; for (let i = 0; i < 12; i++) a.update(1 / 30, null); scene.add(a.root); cast.splice(cast.indexOf(me), 1, a); actors.iris = Promise.resolve(a); W.player = a; me.locks.dispose(); me.fig.dispose(); return a;
    } catch (e) { W.wear = now; throw e; }
  });

  // ---------- movable parts ----------
  // [node, position|rotation, axis, how far, delay, seconds]. What has no delay follows the hand; the rest plays once it is done.
  const LEVER = 2.33, PARTS = {
    chave: [['chave_geral', 'rotation', 'z', -LEVER, 0, .3]],
    quadro: [['quadro', 'rotation', 'y', -2.0, 0, 1.5], ['cofre_porta', 'rotation', 'y', -1.35, .9, 1.4]], relogio: [['relogio_porta', 'rotation', 'y', -1.75, 0, 1.4]],
    vaso: [['terra', 'position', 'y', -.055, 0, 1.0], ['joia', 'position', 'y', .115, .6, 1.6], ['joia', 'rotation', 'y', 5.2, .6, 2.4]], joias: [['caixa_tampa', 'rotation', 'z', -1.75, 0, 1.2]],
    gaveta: [['gaveta', 'position', 'z', -.30, 0, 1.2]], sonifero: [['tampa', 'position', 'y', .075, 0, .8], ['tampa', 'position', 'x', -.085, .5, .8], ['tampa', 'rotation', 'z', .55, .5, .8]],
    retrato_familia: [['familia', 'rotation', 'y', -1.35, 0, 1.4]], casamento: [['casamento', 'rotation', 'y', -1.35, 0, 1.4]], cama: [['travesseiro', 'position', 'y', .30, 0, 1.0], ['travesseiro', 'rotation', 'x', -.5, 0, 1.0]], globo: [['globo', 'rotation', 'y', 0, 0, 1]], gramofone: [['disco', 'rotation', 'y', 0, 0, 1]], cortina7: [['cortina7', 'scale', 'x', -.80, 0, 1.3]], gaveta7: [['gaveta7', 'position', 'x', .24, 0, 1.1]], fornalha: [['portinhola', 'rotation', 'y', -1.9, 0, 1.2]], oratorio: [['oratorio_a', 'rotation', 'y', -1.95, 0, 1.2], ['oratorio_b', 'rotation', 'y', 1.95, 0, 1.2]], confessionario: [['cortina_conf', 'scale', 'z', -.78, 0, 1.2]], armario7: [['porta7a', 'rotation', 'y', -1.95, 0, 1.3], ['porta7b', 'rotation', 'y', 1.95, 0, 1.3]], mala: [['mala_tampa', 'rotation', 'x', -1.7, 0, 1.2]],
    caixao: [['tampa', 'position', 'x', .50, 0, 1.6], ['tampa', 'rotation', 'z', -.42, .3, 1.3]], cabide: [['aba47', 'rotation', 'y', -2.1, 0, 1.2], ['tex_folha47', 'position', 'y', .11, .8, .9]], papagaio: [['alpiste', 'scale', 'y', -.82, 0, 1.0], ['estrela', 'position', 'y', .066, .5, 1.3], ['estrela', 'rotation', 'y', 4.2, .5, 2.2]],
    leito9: [['travesseiro9', 'position', 'y', .10, 0, 1.0], ['travesseiro9', 'rotation', 'x', 1.2, 0, 1.0]], placa6: [['placa6', 'rotation', 'z', Math.PI - .12, 0, 1.1]], cortina8: [['cortina8', 'scale', 'z', -.78, 0, 1.2]], arquivo: [['gaveta_rx', 'position', 'x', -.36, 0, 1.2]], pilha: [['pilha_h', 'position', 'x', -.30, 0, 1.0], ['pilha_h', 'rotation', 'y', .35, 0, 1.0]], arcaz: [['gaveta_arc', 'position', 'z', .34, 0, 1.2]], escaninho9: [['chapeu9', 'position', 'z', .17, 0, 1.0], ['chapeu9', 'position', 'y', .11, 0, 1.0], ['chapeu9', 'rotation', 'x', .95, 0, 1.0]],
  }; const HAND = { sonifero: 3 }; // how many of the moves above the hand itself makes
  const tweens = [], byHand = id => PARTS[id].filter((q, i) => i < (HAND[id] || 1) || !q[4]);
  const base = (o, k, x) => (o.userData.base ||= { position: o.position.clone(), rotation: o.rotation.clone(), scale: o.scale.clone() })[k][x], piece = id => PARTS[id] && W.room.nodes[PARTS[id][0][0]];
  W.act = (id, now) => { const R = W.room; for (const [n, k, x, v, d, t] of PARTS[id] || []) { const o = R.nodes[n]; if (!o) continue; const b = base(o, k, x); if (now) o[k][x] = b + v; else tweens.push({ o, k, x, a: o[k][x], b: b + v, t: -d, d: t }); } if (id === 'vaso') R.nodes.joia && (R.nodes.joia.visible = true); };
  /** Moves a part by hand: 0 = as found, 1 = all the way. */
  /** The knife switch in the cellar: thrown up while the lights are out. */
  W.fuse = (off, done) => { const o = W.room?.nodes.chave_geral; if (!o) return; base(o, 'rotation', 'z'); const b = o.userData.base.rotation; b.z = off || done ? LEVER : 0; o.rotation.z = off ? LEVER : 0; };
  /** A remembered scene: one brown picture, and the people in it only shadows. */
  W.memory = on => { shared.ghost.value = on ? 1 : 0; ink.mat.uniforms.sepia.value = on ? 1 : 0; for (const p of W.people) { p.actor.gone = undefined; p.actor.fig.own.dim.value = on ? .10 : 1; } }; W.vanish = a => { a.gone = 0; };
  /** How light it is outside. now = at once */
  W.daylight = (v, now) => { W.sun = v; if (now) shared.day.value = v; };
  W.setPart = (id, u) => { for (const [n, k, x, v, d] of byHand(id)) { const o = W.room.nodes[n]; if (o) o[k][x] = base(o, k, x) + v * clamp((u - d * .6) / (1 - d * .6), 0, 1); } };
  /** Lets go: the part falls back to where it was. */
  W.dropPart = (id, u) => { for (const [n, k, x] of byHand(id)) { const o = W.room.nodes[n]; if (o) tweens.push({ o, k, x, a: o[k][x], b: base(o, k, x), t: 0, d: .18 + .4 * u }); } };
  W.grabPart = id => { const o = piece(id); if (o) for (let i = tweens.length - 1; i >= 0; i--) if (tweens[i].o === o) tweens.splice(i, 1); return o; };
  W.spinPart = (id, a) => { const o = piece(id); if (o) { base(o, 'rotation', 'y'); o.rotation.y += a; } };
  const box3 = new THREE.Box3(), cor = new V3(); /** Where a part is on the screen: its middle and its rectangle. */
  W.partBox = id => { const o = piece(id); if (!o) return null; o.updateWorldMatrix(true, true); box3.setFromObject(o); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (let i = 0; i < 8; i++) { cor.set(i & 1 ? box3.max.x : box3.min.x, i & 2 ? box3.max.y : box3.min.y, i & 4 ? box3.max.z : box3.min.z); const q = W.project([cor.x, cor.y, cor.z]); x0 = Math.min(x0, q.x); x1 = Math.max(x1, q.x); y0 = Math.min(y0, q.y); y1 = Math.max(y1, q.y); } return { x0, y0, x1, y1, x: (x0 + x1) / 2, y: (y0 + y1) / 2 }; };
  /** Which way on the screen the hand has to go to move a part. */
  W.partWay = id => { const a = W.partBox(id); if (!a) return [0, -1]; W.setPart(id, .55); const b = W.partBox(id); W.setPart(id, 0); const x = b.x - a.x, y = b.y - a.y, l = Math.hypot(x, y); return l < 4 ? [0, 1] : [x / l, y / l]; };
  W.resetParts = () => { tweens.length = 0; for (const r of Object.values(W.loaded)) for (const o of Object.values(r.nodes)) { const b = o.userData.base; if (b) { o.position.copy(b.position); o.rotation.copy(b.rotation); o.scale.copy(b.scale); } } }; W.loaded = {};
  /** Lets go of rooms nobody will visit for now: the scenery of the case that was put away. */
  W.forget = names => { for (const n of names) if (rooms[n] && W.room?.name !== n) { const p = rooms[n]; delete rooms[n]; delete W.loaded[n]; p.then(r => { if (W.room === r) return; scene.remove(r.group); r.group.traverse(o => o.geometry?.dispose()); }).catch(() => 0); } };
  // evidence already in the bag is gone from the room
  const TAKE = { xicara: ['item_xicara'], carta: ['tex_carta'], brinco: ['item_brinco'], foto: ['tex_foto'], vale: ['tex_vale'], bloco: ['item_bloco', 'tex_bloco'], nota: ['tex_nota'], luvas: ['item_luvas'], joias: ['item_joias', 'caixa_tampa'], sonifero: ['item_sonifero', 'tampa'], vaso: ['joia'], gaveta: ['tex_recibo@gaveta'], mata: ['item_mata'], gravata: ['item_gravata'], pratinho: ['item_pratinho'], santo: ['item_santo'], bilhetes: ['tex_bilhetes'], recorte: ['tex_recorte'],
    escrivaninha: [], contas: ['tex_acougue'], escrituras: [], mataborrao: ['tex_mataborrao'], mastro: ['tex_testamento'], gaveta7: ['item_lenco@gaveta7', 'item_lenco'], fornalha: ['tex_rascunhos'], cabide: ['tex_folha47'], papagaio: ['estrela'],
    olhos: ['tex_cola'], ficha9: ['tex_ficha9'], plantao: [], receituario: [], rol: [], donativos: [], conta: ['tex_conta_linha'], carta_frei: ['tex_carta_frei'], proposta: ['tex_proposta'], arcaz: [], escaninho9: ['tex_carta_dir'], pilha: ['tex_chapa_alta'], chapa9: ['tex_chapa_chave'], chinelos: ['item_chinelos'], formigas: ['item_ampola3'],
    passagem9: ['tex_passagem_ninguem'], envelope9: ['tex_envelope_ninguem@envelope9'], roteiro: ['tex_roteiro112', 'tex_roteiro113'], retrato5: [], etiqueta: [], livro_carga: [], telegrama4: [] };
  W.takeable = id => !!TAKE[id]; W.taken = ids => { for (const [id, L] of Object.entries(TAKE)) for (const n of L) { const o = W.room?.nodes[n]; if (o) o.visible = !ids.includes(id); } };

  // ---------- entering a room ----------
  let doorArmed = false; const tmp = new V3(), tmp2 = new V3();
  /** a sleeping berth is so small that the camera may only step a little outside its walls */
  const room_ = name => { cam.s.out = /^cabine/.test(name) ? .35 : 1.5; };
  W.enter = async (name, { from = null, at = null, stage = null, done = {}, cast: who = null } = {}) => {
    const R = await W.getRoom(name), cast = [...(stage || who || R.META.people.filter(p => p.id !== 'iris')), ...(W.riders?.(name, W.town) || [])]; let n = 1; const all = cast.length + 2, got = a => { W.onLoad?.(++n / all); return a; }; W.onLoad?.(1 / all); const people = await Promise.all(cast.map(async p => ({ ...p, at: [...p.at], actor: got(await W.getActor(p.id)) }))), me = got(await W.getActor('iris')); for (const k of ['guarda_chuva', 'festa_velas', 'festa_cadeira']) if (R.nodes[k]) R.nodes[k].visible = false; await prepare([R.group, me.root, ...people.map(p => p.actor.root)]);
    W.doors.end(); if (W.room) W.room.group.visible = false; for (const p of W.people) p.actor.root.visible = false; W.room = R; W.loaded[name] = R; if (name === 'plataforma') W.station(W.town || 0); R.group.visible = true; R.yard?.set(W.lush ?? 1); W.people = people; W.player = me; W.path = []; doorArmed = false; if (R.nodes.joia) R.nodes.joia.visible = !!done.vaso;
    for (const id of Object.keys(PARTS)) if (done[id]) W.act(id, true); for (const q of [me, ...people.map(p => p.actor)]) q.fig.floor = R.ground;
    for (const p of people) { p.actor.gone = undefined; p.actor.setPose(p.pose); p.actor.place(p.at[0], 0, p.at[2], p.yaw * D2R); p.actor.speed = 0; p.actor.root.visible = true; p.actor.light(R.META.lights, 0); p.actor.mo.express(p.expr || (p.pose === 'sleep' ? 'sleep' : 'neutral')); }
    const d = R.META.doors.find(d => d.to === from); let x = 0, z = 0, yaw = Math.PI; if (at) [x, z, yaw] = at; else if (d) { yaw = d.yaw * D2R; x = d.at[0] + Math.sin(yaw) * 1.55; z = d.at[2] + Math.cos(yaw) * 1.55; } if (R.nav) { R.nav.bodies = people.map(p => { const y = p.yaw * D2R, o = p.pose === 'sleep' ? .50 : 0; return [p.at[0] + Math.sin(y) * o, p.at[2] + Math.cos(y) * o, PERSON]; }); if (R.nav.room(x, z) < BODY) { const f = nearestFree(R.nav, x, z); if (f) [x, z] = R.nav.xz(...f); } } shared.brush.value.set(x, z, 0, 0); touch = null; stuck = 0;
    me.setPose('stand'); me.speed = 0; me.place(x, 0, z, yaw); me.light(R.META.lights, 0); me.root.visible = true; cam.s.yaw = yaw + Math.PI + .28; cam.s.pitch = .20; cam.s.want = cam.s.dist = vw < vh ? 3.0 : 2.8; const sky = OUTDOORS[name]; ink.mat.uniforms.rainy.value = sky?.rain || 0; ink.mat.uniforms.fog.value = sky?.fog || 0; if (me.fig.own.shut) me.fig.own.shut.value = sky?.coat || 0; shared.wind.value.set(...(sky ? sky.wind : name === 'jardim' ? [.55, 0, .3, .32] : [.22, 0, .12, .16])); W.mode = 'walk'; cam.walk();
    for (let i = 0; i < 3; i++) for (const a of [me, ...people.map(p => p.actor)]) a.update(1 / 60, null); room_(name); cam.update(1, me.root.position, R.META.size, vw, vh, !open(name), R.META.solids); cam.snap();
  };

  /** The four stations share one platform: n says which name hangs there and what the town has put out. */
  W.station = n => { const R = W.loaded.plataforma; if (R) for (const [k, o] of Object.entries(R.nodes)) { const m = /^(?:est|tex_placa_est)(\d)$/.exec(k); if (m) o.visible = +m[1] === n; else if (EXTRA[k] !== undefined) o.visible = EXTRA[k] === n; } };

  // ---------- movement ----------
  W.doors = createDoors(W, prepare);
  W.goTo = (x, z, then) => { stuck = 0; W.path = route(W.room.nav, [W.player.root.position.x, W.player.root.position.z], [x, z]); W.arrive = then || null; if (!W.path.length && then) { W.arrive = null; then(); } return W.path.length > 0; };
  W.stop = () => { W.path = []; W.arrive = null; };
  /** The floor under a tap; a tap on furniture means the floor in front of it. */
  W.ground = (cx, cy) => { const r = new THREE.Raycaster(); r.setFromCamera(new THREE.Vector2(cx / vw * 2 - 1, 1 - cy / vh * 2), camera); const { origin: o, direction: d } = r.ray; const [hx, hz] = W.room.META.size.map(q => q / 2), cut = shared.cut.value, solid = []; W.room.group.traverseVisible(m => m.isMesh && !m.renderOrder && solid.push(m));
    const px = (cx / vw - .5) * vw / vh, py = .5 - cy / vh, k0 = cut.w ? cut.z / ih : 0, ex = (cut.x / iw - .5) * vw / vh, ey = cut.y / ih - .5, holed = Math.hypot(px - ex, (py - ey) * .62) < k0 * .8;
    const hit = r.intersectObjects(solid, false).find(({ point: q }) => { if (Math.abs(q.x) > hx - .02 || Math.abs(q.z) > hz - .02 || q.y > 2.2) return false; return !(holed && -tmp.copy(q).applyMatrix4(camera.matrixWorldInverse).z < cut.w - .45); }); if (hit && hit.point.y > .10) { const f = nearestFree(W.room.nav, hit.point.x - d.x * .15, hit.point.z - d.z * .15); if (f) return W.room.nav.xz(...f); } if (d.y > -.02) return null; const t = -o.y / d.y; const S = W.room.META.size; const x = o.x + d.x * t, z = o.z + d.z * t; return t < 14 && Math.abs(x) < S[0] / 2 && Math.abs(z) < S[1] / 2 ? [x, z] : null; };
  W.project = p => { tmp.set(...p).project(camera); return { x: (tmp.x + 1) / 2 * vw, y: (1 - tmp.y) / 2 * vh, ok: tmp.z < 1 && tmp.z > -1 }; };
  let stepPhase = 0, touch = null, stuck = 0, rustle = 0;
  function move(dt) {
    if (W.doors.step(dt)) return; const a = W.player, p = a.root.position, nav = W.room.nav, I = W.input; let ix = I.x, iy = I.y, l = Math.hypot(ix, iy), dirX = 0, dirZ = 0, top = 0;
    if (W.mode === 'walk' && l > .08) { W.stop(); const s = Math.sin(cam.s.yaw), c = Math.cos(cam.s.yaw); dirX = (ix * c - iy * s) / l; dirZ = (-ix * s - iy * c) / l; top = (I.run || l > 1.35) ? 2.9 : 1.35 * clamp(l, .5, 1); }
    else if (W.mode === 'walk' && W.path.length) { const [tx, tz] = W.path[0]; let dx = tx - p.x, dz = tz - p.z, d = Math.hypot(dx, dz); if (d < (W.path.length > 1 ? .16 : .07)) { W.path.shift(); if (!W.path.length) { const f = W.arrive; W.arrive = null; f?.(); } } else { dirX = dx / d; dirZ = dz / d; let rest = d; for (let i = 1; i < W.path.length; i++) rest += Math.hypot(W.path[i][0] - W.path[i - 1][0], W.path[i][1] - W.path[i - 1][1]); top = Math.min(rest > 3 ? 2.4 : 1.5, .35 + rest * 2.2); } }
    if (top && touch && !W.path.length) { // against something: walk along it, or stop when it is straight ahead
      const into = dirX * touch[0] + dirZ * touch[1]; if (into < 0) { const tx = dirX - touch[0] * into, tz = dirZ - touch[1] * into, l = Math.hypot(tx, tz); if (l > .30) { dirX = tx / l; dirZ = tz / l; top *= .35 + .65 * l; } else top = 0; } }
    let d = 0; if (top || touch && l > .08 && W.mode === 'walk') { d = wrap(Math.atan2(dirX, dirZ) - a.heading); a.heading += d * (1 - Math.exp(-dt * (W.path.length ? 11 : 9))); } a.turn += (clamp(d, -1, 1) - a.turn) * (1 - Math.exp(-dt * 6));
    a.speed += (top - a.speed) * (1 - Math.exp(-dt * (top > a.speed ? 5 : 9))); if (a.speed < .02) a.speed = 0; const v = a.speed * Math.max(.2, Math.cos(d)) * dt, h = a.heading; let nx = p.x + (W.path.length ? dirX : Math.sin(h)) * v, nz = p.z + (W.path.length ? dirZ : Math.cos(h)) * v;
    if (v > 0) { // short steps, each one pushed out of whatever it touches
      const x0 = p.x, z0 = p.z, n = Math.ceil(v / .05); let hx = 0, hz = 0, who = -1; for (let k = 0; k < n; k++) { const q = nav.settle(p.x + (nx - x0) / n, p.z + (nz - z0) / n); p.x = q[0]; p.z = q[1]; if (q[2] || q[3]) { hx = q[2]; hz = q[3]; who = q[4]; } }
      const real = Math.hypot(p.x - x0, p.z - z0) / dt; if (hx || hz) { const into = -(Math.sin(h) * hx + Math.cos(h) * hz); if (!touch && into > .55 && a.speed > .7) { const hard = Math.min(1, into * a.speed / 2.6); a.mo.jolt(hard); W.onBump?.(who < 0 ? nav.feel(p.x, p.z, hx, hz) : 0, hard, who < 0 ? null : W.people[who]); } touch = [hx, hz]; }
      a.speed = Math.min(a.speed, Math.max(real * 1.1, a.speed * Math.exp(-dt * 14))); // legs never run on the spot
      if (W.path.length) { stuck = real < .12 ? stuck + dt : 0; if (stuck > .6) { const e = W.path[W.path.length - 1], f = W.arrive; W.stop(); stuck = 0; if (Math.hypot(e[0] - p.x, e[1] - p.z) < .6) f?.(); } }
    }
    if (touch && nav.room(p.x, p.z) > BODY + .05) touch = null;
    { const b = shared.brush.value, k = 1 - Math.exp(-dt * 7); b.x += (p.x - b.x) * k; b.y += (p.z - b.y) * k; b.w += (1 - b.w) * k; const L = nav?.leafy(p.x, p.z); if (L && a.speed > .5 && (rustle -= dt * a.speed) < 0) { rustle = .55; W.onRustle?.(); } else if (!L) rustle = Math.min(rustle, .1); }
    const ph = Math.floor(a.mo.state.phase * 2); if (ph !== stepPhase && a.speed > .4) W.onStep?.(); stepPhase = ph;
    // camera drifts behind the player when nobody is steering it
    if (top && !W.mouse && !W.dragging && Date.now() - (W.dragAt || 0) > 900) cam.s.yaw += wrap(a.heading + Math.PI - cam.s.yaw) * (1 - Math.exp(-dt * (W.path.length ? 1.5 : .7))) * (Math.abs(wrap(a.heading + Math.PI - cam.s.yaw)) > 2.4 ? .15 : 1);
    if (W.mode === 'walk') { let near = null; for (const D of W.room.META.doors) { const y = D.yaw * D2R; if (D.leaves.length && D.sill && D.sill[1] < .1) { const dx = p.x - D.sill[0], dz = p.z - D.sill[2], out = dx * Math.sin(y) + dz * Math.cos(y); if (out < .64 && Math.abs(dx * Math.cos(y) - dz * Math.sin(y)) < D.w / 2 && (!doorArmed || Math.cos(a.heading - y) < -.5)) near = D; continue; } const q = Math.hypot(p.x - D.at[0] + Math.sin(y) * .30, p.z - D.at[2] + Math.cos(y) * .30); if (q < .50) near = D; } if (!near) doorArmed = true; else if (doorArmed && a.speed > .2 && !W.path.length) { doorArmed = false; W.onDoor?.(near.to); } }
  }

  // ---------- the family on the move ----------
  /** Someone walks to a point of the room and settles there. */
  W.stroll = (p, x, z, yaw, pose, then) => { const i = W.people.indexOf(p), nav = W.room.nav, b = nav.bodies[i]; if (!b) return false; const r = b[2]; b[2] = -9; const L = route(nav, [p.at[0], p.at[2]], [x, z]); b[2] = r; if (!L.length) return false; p.walk = { L, yaw, pose, then }; p.actor.setPose('stand'); return true; };
  W.halt = p => { if (!p.walk) return; const w = p.walk; p.walk = null; p.actor.speed = 0; p.actor.setPose(w.pose); p.pose = w.pose; p.yaw = p.actor.heading / D2R; };
  function folk(dt) {
    W.people.forEach((p, i) => {
      const a = p.actor, w = p.walk; if (p.face != null) { a.heading += wrap(p.face - a.heading) * (1 - Math.exp(-dt * 5)); if (Math.abs(wrap(p.face - a.heading)) < .02) { p.yaw = p.face / D2R; p.face = null; } } if (!w) return; const q = a.root.position, [tx, tz] = w.L[0], dx = tx - q.x, dz = tz - q.z, d = Math.hypot(dx, dz), me = W.player.root.position; let top = Math.min(1.15, .30 + (w.L.length > 1 ? 9 : d) * 1.9);
      if (W.mode !== 'walk') top = 0; for (const o of [me, ...W.people.filter(o => o !== p).map(o => o.actor.root.position)]) { const ex = o.x - q.x, ez = o.z - q.z, l = Math.hypot(ex, ez); if (l < .85 && (ex * dx + ez * dz) / (l * d + 1e-4) > .3) top = 0; }
      if (d < (w.L.length > 1 ? .15 : .06)) { w.L.shift(); if (!w.L.length) { p.walk = null; a.speed = 0; p.pose = w.pose; p.expr = null; a.setPose(w.pose); p.face = w.yaw * D2R; w.then?.(); return; } } w.wait = top ? 0 : (w.wait || 0) + dt; if (w.wait > 5 && W.mode === 'walk') { W.halt(p); return; }
      const turn = wrap(Math.atan2(dx, dz) - a.heading); a.heading += turn * (1 - Math.exp(-dt * 7)); a.speed += (top - a.speed) * (1 - Math.exp(-dt * 6)); if (a.speed < .02) a.speed = 0; const v = Math.min(d, a.speed * Math.max(0, Math.cos(turn)) * dt); q.x += dx / (d || 1) * v; q.z += dz / (d || 1) * v; p.at[0] = q.x; p.at[2] = q.z; const b = W.room.nav?.bodies[i]; if (b) { b[0] = q.x; b[1] = q.z; }
    });
  }

  // ---------- storm ----------
  let bolt = 9, fl = 0; function storm(dt) { if (!THUNDER(W.room.name)) { shared.flash.value = ink.mat.uniforms.flash.value = 0; ink.mat.uniforms.time.value = calm ? 1 : shared.time.value; return; } bolt -= dt; if (bolt < 0) { bolt = 14 + Math.random() * 18; fl = 1; setTimeout(() => W.onThunder?.(), 500 + Math.random() * 900); } fl = Math.max(0, fl - dt * 1.5); shared.flash.value = calm ? 0 : fl * fl * .8; ink.mat.uniforms.time.value = calm ? 1 : shared.time.value; ink.mat.uniforms.flash.value = shared.flash.value; }
  W.time = () => shared.time.value;
  W.flash = v => { fl = v; bolt = 60; };

  // ---------- one tick ----------
  const camD = new V3(), mirrorEye = new V3();
  W.tick = dt => {
    if (!W.room) return; const t = shared.time.value += dt; { const on = ABOARD.has(W.room.name); W.pace_ = (W.pace_ ?? 1) + ((W.halted ? 0 : 1) - (W.pace_ ?? 1)) * (1 - Math.exp(-dt * .5)); if (on) shared.rail.value = (shared.rail.value - dt * W.pace_ * (calm ? 3 : 15) + 38000) % 38000; cam.s.sway = on && !calm ? W.pace_ : 0; cam.s.t = t; } storm(dt); const a = W.player, L = W.room.META.lights, inside = !open(W.room.name), wet = stormy(W.room.name);
    if (inside || W.mode === 'walk') move(dt);
    if (a.fig.own.shut) { const s = a.fig.own.shut, v = wet && W.mode !== 'coat' && a.fig.own.flap.value < .02 ? 1 : 0; s.value += (v - s.value) * (1 - Math.exp(-dt * (v ? 5 : 11))); if (Math.abs(v - s.value) < .004) s.value = v; } // out in the storm her coat is buttoned
    for (let i = tweens.length - 1; i >= 0; i--) { const w = tweens[i]; w.t += dt; const u = clamp(w.t / w.d, 0, 1); w.o[w.k][w.x] = w.a + (w.b - w.a) * u * u * (3 - 2 * u); if (u >= 1) tweens.splice(i, 1); }
    folk(dt); { const D = shared.day; if (W.sun !== undefined) D.value += (W.sun - D.value) * (1 - Math.exp(-dt * .9)); ink.mat.uniforms.day.value = W.room.name === 'fachada' ? 0 : D.value; } const pw = shared.power; pw.value += ((W.dark ? 0 : 1) - pw.value) * (1 - Math.exp(-dt * (W.dark ? 14 : 3))); // the lamp she carries when the lights are out
    const B = shared.beamP.value, lit = !W.beam && W.dark && inside; B.w += ((lit ? W.mode === 'coat' ? .7 : 1 : 0) - B.w) * (1 - Math.exp(-dt * 8)); if (lit) { const D = shared.beamD.value; if (W.mode === 'walk') { const y = a.heading + Math.sin(t * 1.7) * .02; D.set(Math.sin(y), -.17 + Math.sin(t * 2.3) * .012, Math.cos(y)).normalize(); B.set(a.root.position.x + Math.sin(y) * .34 - Math.cos(y) * .15, 1.12, a.root.position.z + Math.cos(y) * .34 + Math.sin(y) * .15, B.w); } else { camera.getWorldDirection(D); B.set(camera.position.x, camera.position.y, camera.position.z, B.w); } }
    if (W.beam) { B.set(...W.beam.p, W.beam.w); shared.beamD.value.set(...W.beam.d).normalize(); }
    const tv = shared.torch.value; if (W.candles) tv.set(...W.candles); else tv.w += ((W.mode === 'close' && W.torch ? .42 : 0) - tv.w) * (1 - Math.exp(-dt * 5)); if (W.torch) tv.set(W.torch[0], W.torch[1], W.torch[2], tv.w);
    const tail = W.room.nodes.rabo; if (tail) tail.rotation.y = Math.sin(t * 1.3) * .16 + Math.sin(t * .4) * .1;
    if (a.root.visible || W.mode === 'walk') { a.light(L, dt); a.update(dt, W.glance || (W.mode === 'talk' && W.film?.on ? W.partner.head(tmp2.set(0, 0, 0)).clone() : null) || (W.mode === 'walk' && a.speed < .1 ? W.reflect.facing(a.root.position, a.heading, a.head(tmp2.set(0, 0, 0)), mirrorEye) : null)); } // she cannot pass a mirror without a look
    const pair = W.mode === 'talk' && W.film?.on; W.film?.update(dt); const eye = W.mode === 'talk' && !pair ? camera.position : a.head(tmp2.set(0, 0, 0)); for (const p of W.people) { if (p.actor.crowd && !p.walk && !W.staged) { p.late = (p.late || 0) + dt; p.beat = (p.beat ?? Math.floor(Math.random() * 3)) + 1; if (p.away || p.beat % (rung.px > 1 ? 2 : 3)) continue; } if (W.staged && p.extra && p.away) { p.late = (p.late || 0) + dt; p.beat = (p.beat || 0) + 1; if (p.beat % 5) continue; } const near = Math.hypot(p.at[0] - a.root.position.x, p.at[2] - a.root.position.z) < 3.2; p.actor.update(p.late || dt, p.gaze ? p.gaze.head(new V3()) : W.staged || p.pose === 'sleep' || p.walk ? null : W.mode === 'talk' && p.actor === W.partner ? eye.clone() : near && !(p.extra && ['jornal', 'trico'].includes(p.pose)) ? eye.clone() : null); p.late = 0; }
    W.hold?.(dt); cam.update(dt, a.root.position, W.room.META.size, vw, vh, inside, W.room.META.solids); W.room.yard?.tick(); if (W.mode === 'walk') a.root.visible = camera.position.distanceTo(tmp.set(a.root.position.x, 1.45, a.root.position.z)) > .62 || !inside;
    // shadows follow whoever matters now
    const F = W.lead || (W.mode === 'talk' && W.partner ? W.partner : a); sun.target.position.set(F.root.position.x, .8, F.root.position.z); if (pair) sun.target.position.lerp(tmp.set(a.root.position.x, .8, a.root.position.z), .5); sun.position.copy(sun.target.position).addScaledVector(F.fig.own.keyDir.value, 5);
    if (W.mode === 'walk' && inside) { const p = a.root.position; camD.set(p.x, .95, p.z); const depth = -tmp.copy(camD).applyMatrix4(camera.matrixWorldInverse).z; const s = W.project([p.x, .95, p.z]); shared.cut.value.set(s.x / vw * iw, (1 - s.y / vh) * ih, ih * .62 / Math.max(.6, depth) / Math.tan(camera.fov * D2R / 2) / 2 * 1.15, depth); } else shared.cut.value.set(0, 0, 0, W.mode === 'walk' ? -1.2 : 0); // out of doors, whatever brushes the lens is simply not drawn
  };
  W.size = () => [vw, vh]; W.studio = createStudio(W); W.table = false; let drawn = -1; const seen = new THREE.Frustum(), pv = new THREE.Matrix4(), ball = new THREE.Sphere(new V3(), 1.15);
  /** The other passengers cost nothing while nobody looks at them, and only those nearby throw a shadow. */
  const thin = () => { let any = false; camera.updateMatrixWorld(); seen.setFromProjectionMatrix(pv.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)); for (const p of W.people) if (p.extra) { any = true; ball.center.set(p.at[0], .85, p.at[2]); p.away = !seen.intersectsSphere(ball); const cast_ = !p.away && Math.hypot(p.at[0] - sun.target.position.x, p.at[2] - sun.target.position.z) < 3; for (const m of Object.values(p.actor.fig.meshes)) m.castShadow = cast_; if (p.actor.locks.mesh) p.actor.locks.mesh.castShadow = false; const thick = hairs * (Math.hypot(p.at[0] - camera.position.x, p.at[2] - camera.position.z) < 2.6 ? .45 : .2); if (p.thick !== thick) p.actor.locks.share(p.thick = thick); } return any; };
  W.render = () => { if (W.table) return W.studio.render(); W.mask?.(); const crowd = thin(); shared.dot.value = Math.tan(camera.fov * D2R / 2) / ih; const shade = !(++drawn % rung.every); if (W.reflect.render(iw, ih, shade) || !shade) renderer.shadowMap.autoUpdate = false; if (crowd) for (const p of W.people) if (p.away) p.actor.root.visible = false; ink.render(scene, camera); if (crowd) for (const p of W.people) if (p.away) p.actor.root.visible = true; renderer.shadowMap.autoUpdate = true; }; return W;
}
