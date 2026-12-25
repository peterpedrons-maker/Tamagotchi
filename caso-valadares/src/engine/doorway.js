// Going through a door: she walks up to it, takes the handle, the leaf swings away and the next room is really there. It is the same
// room she is about to enter, moved so that its door meets this one; both sets stand on the far side of a wall, so they never overlap.
import * as THREE from 'three';
import { open } from './places.js';
const V3 = THREE.Vector3, D2R = Math.PI / 180, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }, wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
// where a door leads to the middle of a room instead of to one of its doors: the top of the stairs, looking down into the hall
const ELSEWHERE = { 'corredor>hall': { sill: [-3.8, 3.15, -3.80], yaw: 90, leaves: [], gap: .26, near: .44 } };
const THICK = .24, KNOB = .083, tmp = new V3(), Y = new V3(0, 1, 0);

/** What an actor needs to know about a door of the room: where the wall is, which way is in, where the handles are. */
function measure(D, nodes) {
  const y = D.yaw * D2R, S = new V3(...D.sill), n = new V3(Math.sin(y), 0, Math.cos(y)), e = new V3(Math.cos(y), 0, -Math.sin(y)), one = D.leaves.length === 1, len = one ? D.w - .056 : (D.w - .056) / 2;
  return { D, S, n, e, len, one, back: Math.atan2(-n.x, -n.z), leaves: D.leaves.map(([name, deg]) => { const o = nodes[name], q = tmp.copy(o.position).sub(S).dot(e), dir = q < 0 ? 1 : -1; return { o, deg, dir, hinge: o.position.clone(), knob: q + dir * (len - .055) }; }) };
}

export function createDoors(W, prepare) {
  let J = null, shown = null, shut = [];
  /** Puts the next room behind the door. */
  function reveal(M, R) {
    const D = R.META.doors.find(d => d.to === W.room.name && d.sill) || ELSEWHERE[`${W.room.name}>${R.name}`]; if (!D || !R.group) return; const S = new V3(...D.sill), turn = M.D.yaw * D2R + Math.PI - D.yaw * D2R, g = R.group;
    g.rotation.y = turn; g.position.copy(M.S).addScaledVector(M.n, -(D.gap || 2 * THICK)).sub(S.applyAxisAngle(Y, turn)); g.visible = true; g.updateMatrixWorld(true);
    shut = [...D.leaves.map(l => l[0]), ...Object.keys(R.nodes).filter(k => k.startsWith('alem_'))].map(k => R.nodes[k]).filter(Boolean).map(o => [o, o.visible]); shut.forEach(([o]) => { o.visible = false; });
    const u = R.uniforms.hs.value, c = W.room.uniforms.slit.value; shown = { R, hs: u.clone(), home: W.room }; u.set(1e4, 1e4); if (D.near) { R.uniforms.slit.value.set(M.S.x, M.S.z, M.n.x, M.n.z); R.uniforms.slitW.value.set(-2, D.near); } else if (!open(W.room.name)) { R.uniforms.slit.value.set(W.room.uniforms.hs.value.x, W.room.uniforms.hs.value.y, M.S.y + M.D.h + .02, 0); R.uniforms.slitW.value.set(-1, 0); } c.set(M.S.x, M.S.z, M.n.x, M.n.z); W.room.uniforms.slitW.value.set(M.D.w / 2 + 1.5, M.S.y + M.D.h);
    for (const k of [`alem_${M.D.to}`, 'alem_entrada', 'vidro_entrada']) { const o = W.room.nodes[k]; if (o) { shut.push([o, true]); o.visible = false; } }
  }
  function conceal() { if (!shown) return; const { R, hs, home } = shown; shown = null; R.group.visible = R === W.room; R.group.position.set(0, 0, 0); R.group.rotation.y = 0; R.group.updateMatrixWorld(true); R.uniforms.hs.value.copy(hs); R.uniforms.slitW.value.set(0, 0); home.uniforms.slitW.value.set(0, 0); shut.forEach(([o, v]) => { o.visible = v; }); shut = []; }

  return {
    get busy() { return !!J; },
    /** the door in front of her, if it is one she can open by hand */ find: to => W.room.META.doors.find(d => d.to === to && d.leaves.length && d.sill),
    /** She opens the door and steps through. Resolves when it is time for the picture to go dark. `on` is told when the latch goes. */
    open(D, on, full) { // full: the pose of a right hand that is already carrying something
      const a = W.player, M = measure(D, W.room.nodes), p = a.root.position, far = M.S.distanceTo(tmp.set(p.x, M.S.y, p.z)), k = M.leaves[0].knob, x = M.one ? k - Math.sign(k) * .17 : 0; W.stop(); a.held?.length && a.setPose('stand');
      const pose = { live: true, busy: 'R' }; for (const s of M.one ? [k > 0 ? 'R' : 'L'] : ['R', 'L']) pose[s] = { at: [.2, 1, .3], hand: [0, 0, 1], palm: [-1, 0, 0], curl: M.one ? .80 : .12, thumb: M.one ? .7 : .1, w: 0, pole: [.62, -.76, -.2] };
      if (full) { pose.R = full; pose.busy = 'L'; } a.mo.setPose(pose, true); let next = null; const out = open(D.to); if (!out) W.getRoom(D.to).then(R => prepare([R.group]).then(() => { next = R; })).catch(() => 0); // the street is not drawn behind the door: only its sky
     
      return new Promise(done => { J = { M, a, pose, x, on, done, full, t: 0, phase: 'walk', wait: 0, spin: 0, from: far, next: () => next, out, climb: M.S.y > .1 }; if (J.climb) { const f = a.fig.floor, up = z => { const d = (z - M.S.z) * M.n.z; return clamp(Math.ceil((2.30 - d) / .16), 0, 3) * .17; }, g = (x, z) => up(z), b = (x, z) => .51 * ss(2.42, 1.88, (z - M.S.z) * M.n.z); g.body = b; g.top = .6; J.floor = f; a.fig.floor = g; } });
    },
    /** every tick while she is at it; true when the usual walking has to stand aside */
    step(dt) {
      if (!J) return false; const { M, a, pose } = J, p = a.root.position, cam = W.cam.s; J.t += dt; const depth = tmp.copy(p).sub(M.S).setY(0).dot(M.n), side = tmp.copy(p).sub(M.S).setY(0).dot(M.e);
      const steer = (x, z, top) => { const dx = x - side, dz = z - depth, l = Math.hypot(dx, dz), v = Math.min(top, l * 5); a.speed += (v - a.speed) * (1 - Math.exp(-dt * 9)); if (l > .004) { const s = Math.min(l, a.speed * dt); p.addScaledVector(M.e, dx / l * s).addScaledVector(M.n, dz / l * s); } return l; };
      const face = (h, k) => { a.heading += wrap(h - a.heading) * (1 - Math.exp(-dt * k)); }, STAND = .40;
      cam.yaw += wrap(M.back + Math.PI - (M.one ? Math.sign(M.leaves[0].knob) * .30 : .22) - cam.yaw) * (1 - Math.exp(-dt * 3.2)); cam.pitch += (.14 - cam.pitch) * (1 - Math.exp(-dt * 3)); a.turn *= Math.exp(-dt * 6);
      if (J.phase === 'walk') { const l = Math.hypot(J.x - side, STAND - depth); face(l > .5 ? Math.atan2(M.e.x * (J.x - side) + M.n.x * (STAND - depth), M.e.z * (J.x - side) + M.n.z * (STAND - depth)) : M.back, 10); if (steer(J.x, STAND, J.climb ? 1.7 : 1.45) < .05 || J.t > 4) { J.phase = 'hand'; J.t = 0; } }
      else if (J.phase === 'hand') { face(M.back, 12); steer(J.x, STAND, .4); if (J.t > .42 && (J.out || J.next() || J.t > 2.6)) { J.phase = 'open'; J.t = 0; if (J.next()) reveal(M, J.next()); J.on?.(); } }
      else { face(M.back, 9); if (J.t > .20) steer(depth > .1 ? J.x * .55 : 0, -1.25, 1.35); if (depth < -.06 && J.done) { const f = J.done; J.done = null; f(); } }
      const swing = J.phase === 'open' ? ss(0, .95, J.t) : 0; for (const l of M.leaves) l.o.rotation.y = l.deg * D2R * swing;
      // the hands: on the knob, or flat on both leaves
      const w = J.phase === 'walk' ? ss(.55, .05, Math.hypot(J.x - side, STAND - depth)) * .35 : J.phase === 'hand' ? Math.max(.35, ss(0, .34, J.t)) : 1 - ss(.26, .60, J.t); J.w = (J.w || 0) + (w - (J.w || 0)) * (1 - Math.exp(-dt * 16));
      a.root.updateMatrixWorld(true); for (const s of ['R', 'L']) { const o = pose[s]; if (!o || o === J.full) continue; const l = M.one ? M.leaves[0] : M.leaves.find(l => (l.knob > 0) === (s === 'R')) || M.leaves[0], r = M.one ? M.len - .055 : M.len - .17;
        tmp.copy(M.e).multiplyScalar(l.dir * r).addScaledVector(M.n, M.one ? KNOB : .035).applyAxisAngle(Y, l.o.rotation.y).add(l.hinge); tmp.y = M.S.y + (M.one ? 1.022 : 1.20); a.root.worldToLocal(tmp).multiplyScalar(1 / a.fig.kh); const sg = s === 'R' ? -1 : 1;
        o.hand = M.one ? [-.20, .10, .97] : [-.10, .80, .58]; o.palm = M.one ? [-.35, -.90, .02] : [-.05, -.58, .80]; const reach = M.one ? .092 : .085, H = Math.hypot(...o.hand), P = Math.hypot(...o.palm); [tmp.x * sg, tmp.y - (a.mo.state.rise || 0) / a.fig.kh, tmp.z].forEach((v, i) => { o.at[i] = v - o.hand[i] / H * reach - o.palm[i] / P * .026; }); o.w = J.w; }
      return true;
    },
    /** the next room is on stage, or she stays where she was after all */
    end() { conceal(); if (!J) return; const { a, M, floor } = J; if (floor) a.fig.floor = floor; for (const l of M.leaves) l.o.rotation.y = 0; J.done?.(); J = null; },
  };
}
