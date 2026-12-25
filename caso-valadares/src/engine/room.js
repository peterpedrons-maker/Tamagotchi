// Loads one set: baked geometry, its patterned materials, painted papers, movable parts and collision field.
import * as THREE from 'three';
import { PAINT, GLASS } from './ink.js';
import { MATS, VERTEX, familyOf, fragment } from './paints.js';
import { unpack } from './unpack.js';
import { loadNav } from './nav.js';
import { paperTexture } from './papers.js';
import { REFLECT, findMirrors } from './reflect.js';
import { createYard } from './yard.js';
import { readGround } from './ground.js';
import { open, stormy } from './places.js';
const ROOMS = import.meta.glob('../gen/room_*.js');

// how much each floor shines (engine/reflect.js draws what it shows)
const GLOSS = { hall: 1, salao: .85, jardim: 1, biblioteca: .6, cozinha: .55, quarto: .5, jantar: .8, lavabo: .9, corredor: .45, banheiro: .95, adega: .2, escritorio: .55, recepcao: .8, velorio: .8, quarto7: .5, cozinhah: .5, cartorio: .45, quartoleta: .4, capela: .7, portaria: .85, enfermaria: .8, raiosx: .35, farmacia: .75, diretoria: .6, capelas: .7, rouparia: .6, restaurante: .7, carro: .5, cabine9: .5, cabine4: .55, cabine5: .35, copa: .8, bagagem: .25, sala: .5, musica: .7, corredore: .9, dormitorioe: .5 };

export async function loadRoom(name, shared) {
  const [{ META, DATA }, nav] = await Promise.all([ROOMS[`../gen/room_${name}.js`](), loadNav(name)]); const buf = await unpack(DATA); const group = new THREE.Group(), nodes = {}, lo = META.lo, hi = META.hi, mirrors = [];
  const uniforms = { ...THREE.UniformsUtils.clone(THREE.UniformsLib.lights), ...PAINT, time: shared.time, flash: shared.flash, camPosW: shared.camPos, cut: shared.cut, torch: shared.torch, power: shared.power || { value: 1 }, day: shared.day || { value: 0 }, rail: shared.rail || { value: 0 }, beamP: shared.beamP || { value: new THREE.Vector4() }, beamD: shared.beamD || { value: new THREE.Vector3(0, 0, 1) }, hs: { value: new THREE.Vector2(META.size[0] / 2, META.size[1] / 2) }, gain: { value: open(name) ? 1.25 : 1.5 }, tPaper: { value: null }, outside: { value: stormy(name) ? 1 : open(name) ? 2 : 0 }, studio: { value: name === 'itens' ? 1 : 0 }, ...(shared.reflect || REFLECT()), brush: shared.brush || { value: new THREE.Vector4(0, 0, 0, 0) }, powder: shared.powder || { value: 0 }, slit: { value: new THREE.Vector4() }, slitW: { value: new THREE.Vector2() } }; if (name === 'itens') uniforms.hs.value.set(1e4, 1e4);
  Object.assign(uniforms, own()); const place = stormy(name) ? 'storm' : open(name) ? 'open' : '', boxes = [], box = () => { const b = {}; boxes.push(b); return b; }, plain = box(); if (META.mats.some((m, i) => MATS[i] !== m)) throw new Error('materials of ' + name);
  for (const [key, g] of Object.entries(META.groups)) {
    const geo = new THREE.BufferGeometry(), p = new Uint16Array(buf, g.pos, g.n * 3), pos = new Float32Array(g.n * 3); for (let i = 0; i < pos.length; i++) pos[i] = lo[i % 3] + p[i] / 65535 * (hi[i % 3] - lo[i % 3]);
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(buf, g.nor, g.n * 4), 4, true)); geo.setAttribute('att', new THREE.BufferAttribute(new Uint8Array(buf, g.att, g.n * 4), 4)); geo.setAttribute('lit', new THREE.BufferAttribute(new Uint8Array(buf, g.lit, g.n * 4), 4, true)); geo.setAttribute('uv', new THREE.BufferAttribute(new Uint16Array(buf, g.uv, g.n * 2), 2, true)); geo.setIndex(new THREE.BufferAttribute(new (g.big ? Uint32Array : Uint16Array)(buf, g.idx, g.t * 3), 1));
    mirrors.push(...findMirrors(pos, new Uint8Array(buf, g.att, g.n * 4), geo.index.array, META.mats.indexOf('mirror')));
    let u = uniforms, kept = plain; const [base, parent] = key.split('@'); if (base.startsWith('tex_')) { u = { ...uniforms, ...own(), tPaper: { value: paperTexture(base.slice(4)) } }; kept = box(); }
    const att = new Uint8Array(buf, g.att, g.n * 4), loose = key && key !== 'fx'; if (loose) { if (u === uniforms) { u = { ...uniforms, tPaper: { value: null } }; kept = box(); } u.off = { value: new THREE.Vector3(...g.pivot) }; u.fold = { value: 1 }; }
    const mesh = new THREE.Mesh(geo); mesh.receiveShadow = true; const clear = splitGlass(geo, META, att); let pane = null; mesh.material = dress(geo, att, place, u, false, kept); mesh.userData.paint = u;
    if (clear) { pane = new THREE.Mesh(clear, dress(clear, att, place, u, true, kept)); pane.renderOrder = 5; pane.receiveShadow = true; mesh.add(pane); }
    if (loose) { const pv = g.pivot, h = new THREE.Group(); geo.translate(-pv[0], -pv[1], -pv[2]); h.position.set(...pv); h.add(mesh); mesh.userData.off = pv; nodes[key] = { obj: h, parent }; } else group.add(mesh);
  }
  for (const [k, n] of Object.entries(nodes)) { const up = n.parent && Object.keys(nodes).find(q => q.split('@')[0] === n.parent); if (up) { const a = META.groups[k].pivot, b = META.groups[up].pivot; n.obj.position.set(a[0] - b[0], a[1] - b[1], a[2] - b[2]); nodes[up].obj.add(n.obj); } else group.add(n.obj); }
  const yard = META.yard ? createYard({ META, group }, shared) : null;
  return { yard, name, ground: nav && readGround(group, META.mats, nav.box), group, nodes: Object.fromEntries(Object.entries(nodes).map(([k, n]) => [k, n.obj])), META, nav, mirrors, gloss: GLOSS[name] || 0, uniforms, dispose() { group.removeFromParent(); group.traverse(o => o.geometry?.dispose()); boxes.forEach(b => Object.values(b).forEach(m => m.dispose())); } };
}

// glass and lace are drawn after everything else, blended
function splitGlass(geo, META, att) {
  const see = new Set(['glass', 'lace', 'beam'].map(n => META.mats.indexOf(n)).filter(i => i >= 0)), I = geo.index.array, a = [], b = []; for (let i = 0; i < I.length; i += 3) (see.has(att[I[i] * 4 + 1]) ? b : a).push(I[i], I[i + 1], I[i + 2]);
  if (!b.length) return null; const T = I.constructor, g2 = new THREE.BufferGeometry(); for (const k in geo.attributes) g2.setAttribute(k, geo.attributes[k]); g2.setIndex(new THREE.BufferAttribute(new T(b), 1)); geo.setIndex(new THREE.BufferAttribute(new T(a), 1)); return g2;
}

const own = () => ({ off: { value: new THREE.Vector3() }, fold: { value: 1 } });
/** One set of uniforms, painted by as many small programs as the families in it: `box` keeps them, so each is made once. */
function envMaterial(uniforms, family, clear, box) { return box[family + (clear ? '+' : '')] ||= new THREE.ShaderMaterial({ name: family, lights: true, side: THREE.DoubleSide, uniforms, ...(clear ? GLASS : {}), vertexShader: VERTEX, fragmentShader: fragment(family, clear) }); }

/** Sorts the triangles by family, and gives back the materials in the same order. */
function dress(geo, att, place, uniforms, clear, box) {
  const I = geo.index.array, by = new Map(); for (let i = 0; i < I.length; i += 3) { const v = I[i] * 4, f = familyOf(att[v + 1], att[v], place); let L = by.get(f); if (!L) by.set(f, L = []); L.push(I[i], I[i + 1], I[i + 2]); }
  const J = new I.constructor(I.length), mats = []; let o = 0; geo.clearGroups(); for (const [f, L] of [...by].sort((a, b) => a[0] < b[0] ? -1 : 1)) { J.set(L, o); geo.addGroup(o, L.length, mats.length); mats.push(envMaterial(uniforms, f, clear, box)); o += L.length; }
  geo.setIndex(new THREE.BufferAttribute(J, 1)); return mats.length === 1 ? (geo.clearGroups(), mats[0]) : mats;
}
