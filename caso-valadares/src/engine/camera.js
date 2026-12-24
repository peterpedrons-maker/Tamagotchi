// Third-person orbit that stays inside the room, plus smooth flights to close-ups and portraits.
import * as THREE from 'three';
const V3 = THREE.Vector3; const mix = (a, b, t) => a + (b - a) * t, clamp = (x, a, b) => Math.min(b, Math.max(a, x));
export function createCamera(cam) {
  const s = { out: 1.5, mode: 'walk', yaw: 0, pitch: .20, dist: 2.7, want: 2.7, shift: 0, wantShift: 0, side: 0, wantSide: 0, fov: 52, wantFov: 52, eye: new V3(0, 1.5, 4), look: new V3(0, 1, 0), tEye: new V3(), tLook: new V3(), k: 6 }; const p = new V3(), l = new V3();
  return {
    s,
    orbit(dx, dy) { s.yaw -= dx * .0052; s.pitch = clamp(s.pitch + dy * .0038, -.32, .85); }, zoom(f) { s.want = clamp(s.want * f, 1.25, 4.6); },
    walk() { s.mode = 'walk'; s.wantShift = 0; s.wantSide = 0; s.k = 5; }, 
    shot(eye, look, fov, shift = 0, k = 4) { s.mode = 'shot'; s.tEye.copy(eye); s.tLook.copy(look); s.wantFov = fov; s.wantShift = shift; s.k = k; },
    snap() { s.eye.copy(s.tEye); s.look.copy(s.tLook); s.fov = s.wantFov; s.shift = s.wantShift; s.side = s.wantSide; s.dist = s.want; },
    update(dt, who, size, w, h, inside, solids = []) {
      const asp = w / h; s.dist += (s.want - s.dist) * (1 - Math.exp(-dt * 8));
      if (s.mode === 'walk') {
        const H = 1.32; l.set(who.x, who.y + H, who.z); const cp = Math.cos(s.pitch), d = s.dist * (asp < .8 ? 1.12 : 1); p.set(Math.sin(s.yaw) * cp, Math.sin(s.pitch), Math.cos(s.yaw) * cp); let t = d;
        if (inside) { const o = s.out < 1 ? clamp((Math.abs(p.x) - Math.abs(p.z)) * 2 + .5, 0, 1) : 1, q = s.out < 1 ? 1 - o : 1, mx = size[0] / 2 + mix(-.12, s.out, o), mz = size[1] / 2 + mix(-.12, s.out, q); if (p.x > 1e-4) t = Math.min(t, (mx - l.x) / p.x); if (p.x < -1e-4) t = Math.min(t, (-mx - l.x) / p.x); if (p.z > 1e-4) t = Math.min(t, (mz - l.z) / p.z); if (p.z < -1e-4) t = Math.min(t, (-mz - l.z) / p.z); if (p.y > 1e-4) t = Math.min(t, (size[2] - .35 - l.y) / p.y); if (p.y < -1e-4) t = Math.min(t, (.25 - l.y) / p.y); } else { if (p.y < -1e-4) t = Math.min(t, (.25 - l.y) / p.y); if (p.z > 1e-4) t = Math.min(t, Math.max(.6, (10.85 - l.z) / p.z)); if (Math.abs(p.x) > 1e-4) t = Math.min(t, Math.max(.6, (11.3 - l.x * Math.sign(p.x)) / Math.abs(p.x))); } // out in the garden, the railings
        // stairs and other big solids: shorten the line of sight instead of looking from inside them
        for (const [x0, x1, y1, z0, z1] of solids) { let a = 0, b = t; for (const [o, d, lo, hi] of [[l.x, p.x, x0 - .22, x1 + .22], [l.y, p.y, -1, y1 + .1], [l.z, p.z, z0 - .22, z1 + .22]]) { if (Math.abs(d) < 1e-5) { if (o < lo || o > hi) b = -1; continue; } const u = (lo - o) / d, v = (hi - o) / d; a = Math.max(a, Math.min(u, v)); b = Math.min(b, Math.max(u, v)); } if (b > a && a > 0) t = Math.min(t, a); }
        t = Math.max(t, .55); s.tEye.copy(l).addScaledVector(p, t); const side = Math.min(1, t / 2) * .22; s.tEye.x += Math.cos(s.yaw) * side; s.tEye.z -= Math.sin(s.yaw) * side; if (inside) { const m = s.out < 1; let ex = s.out, ez = s.out; if (m) { const o = clamp((Math.abs(p.x) - Math.abs(p.z)) * 2 + .5, 0, 1); ex = mix(-.22, s.out, o); ez = mix(s.out, -.22, o); } s.tEye.x = clamp(s.tEye.x, -size[0] / 2 - ex - .1, size[0] / 2 + ex + .1); s.tEye.z = clamp(s.tEye.z, -size[1] / 2 - ez - .1, size[1] / 2 + ez + .1); } s.tLook.copy(l); s.tLook.x += Math.cos(s.yaw) * side; s.tLook.z -= Math.sin(s.yaw) * side; s.wantFov = asp < .8 ? 60 : 50; s.k += ((s.quick ? 30 : 16) - s.k) * (1 - Math.exp(-dt * 1.2));
      }
      const a = 1 - Math.exp(-dt * s.k); s.eye.lerp(s.tEye, a); s.look.lerp(s.tLook, a); s.fov += (s.wantFov - s.fov) * a; s.shift += (s.wantShift - s.shift) * a; s.side += (s.wantSide - s.side) * a;
      let f = s.fov; if (s.mode === 'shot' && asp < 1) f = 2 * Math.atan(Math.tan(f * Math.PI / 360) * mix(1, 1.55, clamp((1 - asp) / .5, 0, 1))) * 180 / Math.PI;
      cam.position.copy(s.eye); cam.lookAt(s.look); cam.fov = f; cam.aspect = asp; cam.near = .04; cam.far = 90; if (s.sway) { const t = s.t, k = s.sway; cam.position.y += .0045 * k * (Math.sin(t * 7.1) * .5 + Math.sin(t * 2.3)); cam.rotateZ(k * (.0042 * Math.sin(t * 1.25) + .0018 * Math.sin(t * 2.9 + 1.))); } cam.setViewOffset(w, h, Math.round(s.side * w), Math.round(s.shift * h), w, h); cam.updateMatrixWorld();
    },
  };
}
