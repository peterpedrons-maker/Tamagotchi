// Íris's umbrella as a thing she handles: it goes up over her shoulder, comes down, is folded, shaken dry and carried at her side.
import * as THREE from 'three';
import { PALM, links, seat, solidIn, palmOf } from './grip.js';
import { POSES } from './poses.js';
const V3 = THREE.Vector3, ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
// where the right fist is and where the umbrella points. x counts outward from her right side
const KEY = { up: { at: [.248, 1.215, .215], u: [.03, .985, -.17], h: [-.30, .30, .90], pole: [.24, -.94, -.24] }, front: { at: [.075, 1.06, .335], u: [-.06, .50, .86], h: [-.62, .10, .5], pole: [.8, -.55, -.2] }, side: { at: [.292, .795, .045], u: [.13, -.70, .70], h: [.02, -.93, .22], pole: [.35, -.2, -.9] } };
const CLOSE = 2.0, OPEN = 1.45, a = new V3(), b = new V3(), c = new V3(), q = new THREE.Quaternion(), yaw = new THREE.Quaternion(), Y = new V3(0, 1, 0);
export function createBrolly(node, actor, yard, fx, calm) {
  const live = POSES.umbrella = { R: { at: [0, 0, 0], hand: [0, 0, 1], palm: [-1, 0, 0], curl: .84, thumb: .95 }, L: { at: [0, 0, 0], hand: [0, 0, 1], palm: [-1, 0, 0], curl: .85, thumb: .8, w: 0 } }, fold = []; node.traverse(o => o.userData.paint && fold.push(o.userData.paint.fold));
  // the wooden handle lies in the palm like anything else she holds
  const HANDLE = links([[0, .40, 0, .0075], [0, .062, 0, .0075], [0, .058, 0, .0135], [0, -.10, 0, .0135], [.013, -.152, 0, .0135], [.045, -.165, 0, .0135], [.077, -.152, 0, .0135], [.090, -.12, 0, .0135]]), place = seat([0, 0, 1], [0, 1, 0], [.079, PALM + .0138, 0]), M = new THREE.Matrix4(); live.R.grip = solidIn(actor.fig.B, 'R', actor.fig.kh, place, HANDLE);
  let open = true, t = 9, said = 0, on = false; const cur = { u: new V3(), f: 1, spin: 0, d: .3 };
  const grip = (o, h, u, out) => { const H = new V3(...h), p = new V3(); H.addScaledVector(u, -H.dot(u)).normalize(); p.crossVectors(H, u); o.hand = H.toArray(); o.palm = p.toArray(); return out; };
  function pose(time) {
    let A, B, k, w = 0, f, d = .30, spin = 0; const T = open ? OPEN : CLOSE;
    if (t >= T) { A = B = open ? KEY.up : KEY.side; k = 0; f = open ? 1 : 0; }
    else if (!open) { const k1 = ss(0, .55, t), k2 = ss(1.38, 2.0, t); [A, B, k] = k2 > 0 ? [KEY.front, KEY.side, k2] : [KEY.up, KEY.front, k1]; f = 1 - ss(.55, 1.05, t); d = mix(.34, .10, 1 - f); w = ss(.12, .5, t) * (1 - ss(1.12, 1.42, t)); const s = ss(1.02, 1.08, t) * (1 - ss(1.30, 1.42, t)); spin = Math.sin((t - 1.05) * 38) * .55 * s; }
    else { const k1 = ss(0, .5, t), k2 = ss(.92, 1.45, t); [A, B, k] = k2 > 0 ? [KEY.front, KEY.up, k2] : [KEY.side, KEY.front, k1]; const x = Math.min(1, Math.max(0, (t - .56) / .26)); f = x * x * (3 - 2 * x) + (t > .74 ? .07 * Math.sin((t - .74) * 26) * Math.exp(-(t - .74) * 9) : 0); d = mix(.10, .34, Math.min(1, f)); w = ss(.2, .5, t) * (1 - ss(.86, 1.16, t)); }
    const m = actor.mo.state.move || 0, ph = Math.sin((actor.mo.state.phase || 0) * 6.283), low = open ? 0 : t >= T ? 1 : ss(1.5, 2, t), R = live.R, L = live.L; for (let i = 0; i < 3; i++) R.at[i] = mix(A.at[i], B.at[i], k); R.at[1] += .009 * Math.sin(time * 1.55); R.at[2] += .045 * ph * m * low; R.pole = A.pole.map((v, i) => mix(v, B.pole[i], k));
    const u = cur.u.set(...A.u).lerp(b.set(...B.u), k); u.z += .06 * ph * m * low; u.x += .015 * Math.sin(time * .9); u.normalize(); grip(R, A.h.map((v, i) => mix(v, B.h[i], k)), u); cur.f = f; cur.spin = spin; L.w = w;
    if (w > 0) { const x = -(R.at[0] + u.x * d) + .02, ul = b.set(-u.x, u.y, u.z).clone(); L.at = [x, R.at[1] + u.y * d - .05, R.at[2] + u.z * d - .02]; grip(L, [-.55, .35, .5], ul); }
  }
  return {
    /** out of doors at all: in her hand, up or folded */ show(v, dry) { on = v; node.visible = v; if (v) { open = !dry; t = 9; pose(0); actor.setPose('umbrella'); } else yard.umbrella.w = 0; }, get on() { return on; }, get open() { return open; }, get busy() { return on && t < (open ? OPEN : CLOSE); },
    tick(dt, time, dry) {
      if (!on) return; t += dt; if (t > (open ? OPEN : CLOSE) && open === dry) { open = !dry; t = calm ? 9 : 0; said = 0; }
      const cue = open ? [[.02, 'pano'], [.60, 'abre']] : [[.05, 'pano'], [.62, 'fecha'], [1.04, 'gotas']]; while (t < 5 && said < cue.length && t >= cue[said][0]) { const c = cue[said++][1]; fx?.(c); if (c === 'gotas') yard.burst(a.copy(node.position).addScaledVector(cur.w, .55)); }
      pose(time); for (const f of fold) f.value = cur.f;
    },
    /** puts it in her fist once her arm has moved */ hold() {
      if (!on) return; const B = actor.fig.B; actor.root.updateMatrixWorld(true); node.position.setFromMatrixPosition(palmOf(B, 'R', actor.fig.kh, M).multiply(place)); yaw.setFromAxisAngle(Y, actor.heading); const w = cur.w ||= new V3(); w.set(-cur.u.x, cur.u.y, cur.u.z).applyQuaternion(yaw); node.quaternion.copy(q.setFromUnitVectors(Y, w)).multiply(yaw); node.rotateY(cur.spin);
      yard.umbrella.set(node.position.x + w.x * .80, node.position.y + w.y * .80, node.position.z + w.z * .80, .60 * Math.max(0, cur.f));
    },
  };
}
