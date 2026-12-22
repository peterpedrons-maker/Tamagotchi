// The title screen's own staging: the family's outlines pass behind the lit windows, and Íris holds her umbrella.
import * as THREE from 'three';
import { OUT, PAINT, GLASS } from './ink.js';
import { SHADES } from '../gen/shades.js';
const W = 1.483 * 156 / 240, H = 1.483, LIT = [[2.6, 1.35], [0, 5], [-2.6, 1.35], [4.9, 1.35], [2.6, 5]]; // lit windows: centre x, sill y
export function createShades(room, calm) {
  const L = new THREE.TextureLoader(), list = Object.keys(SHADES).map((id, i) => { const t = L.load(SHADES[id]); const m = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.ShaderMaterial({ ...GLASS, uniforms: { ...PAINT, map: { value: t }, on: { value: 0 } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: OUT + 'uniform sampler2D map; uniform float on; varying vec2 vUv; void main(){ emitGlass(vec3(.075, .040, .085), texture2D(map, vUv).a * on * .90); }' })); m.renderOrder = 6; m.position.z = -4.288; room.group.add(m); return { m, t: -i * 2.4, win: i, dir: i % 2 ? 1 : -1 }; });
  let turn = 4; const place = s => { const [x, y] = LIT[s.win]; s.m.position.x = x + s.dir * (-.34 + .055 * Math.max(0, s.t)); s.m.position.y = y + H / 2 - .22; };
  return { tick(dt) { for (const s of list) { s.t += dt; if (s.t > 10) { s.t = -.6; for (let k = 0; k < 5; k++) { const w = (turn++) % LIT.length; if (!list.some(o => o !== s && o.win === w)) { s.win = w; break; } } s.dir *= -1; } place(s); s.m.material.uniforms.on.value = calm ? (s.t > -9 ? 1 : 1) : THREE.MathUtils.smoothstep(s.t, 0, 1.1) * (1 - THREE.MathUtils.smoothstep(s.t, 8.6, 9.8)); } }, show(v) { for (const s of list) s.m.visible = v; } };
}
/** keeps the umbrella in her right fist, leaning back over the shoulder */
export function holdUmbrella(node, actor, time) { const B = actor.fig.B, a = new THREE.Vector3(), b = new THREE.Vector3(); actor.root.updateMatrixWorld(true); B['finger3-1.R'].getWorldPosition(a); B['finger3-3.R'].getWorldPosition(b); node.position.copy(a.add(b).multiplyScalar(.5)); node.rotation.set(-.17 + .012 * Math.sin(time * 1.3), actor.heading, .13 + .015 * Math.sin(time * .9), 'YXZ'); }
