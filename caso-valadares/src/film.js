// The opening scene, "Parabéns para uma cadeira": the party seen from the rain, one photograph, a hand in the dark, a song that runs out
// of voices. Everything in it happened as the case tells it; whoever solves the case and comes back will see it was all there.
import * as THREE from 'three';
import { POSES } from './engine/poses.js';
import { OUT, PAINT, GLASS } from './engine/ink.js';
import { palmOf } from './engine/grip.js';
import { filmProps } from './engine/film-props.js';
import { el } from './ui/kit.js';
const V3 = THREE.Vector3, D2R = Math.PI / 180, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, t) => a + (b - a) * t;

// ---------- hands that only this scene needs ----------
const up = { hand: [-.10, .92, .38], palm: [-.92, 0, -.38], curl: .22, thumb: .3 };
Object.assign(POSES, {
  f_par: { busy: 'LR', L: { at: [.40, 1.26, .20], hand: [.10, .55, .83], palm: [-.6, .1, -.8], curl: .55, thumb: .5, pole: [.7, -.7, 0] }, R: { at: [.055, 1.12, .335], hand: [-.70, .20, .68], palm: [-.50, .05, -.86], curl: .25, pole: [.86, -.5, 0] } },
  f_dama: { busy: 'LR', R: { at: [.40, 1.30, .22], hand: [.10, .55, .83], palm: [-.6, -.1, -.8], curl: .55, thumb: .5, pole: [.7, -.7, 0] }, L: { at: [.140, 1.36, .325], hand: [-.25, .25, .93], palm: [-.10, -.97, .1], curl: .30, pole: [.8, -.6, 0] } },
  f_laco: { busy: 'LR', L: { at: [.062, 1.345, .330], hand: [-.42, .40, .81], palm: [-.80, -.35, -.45], curl: [.62, .70, .8, .9], thumb: .75, pole: [.78, -.62, 0] }, R: { at: [.062, 1.345, .330], hand: [-.42, .40, .81], palm: [-.80, -.35, -.45], curl: [.62, .70, .8, .9], thumb: .75, pole: [.78, -.62, 0] } },
  f_mede: { busy: 'LR', L: { at: [.215, 1.20, .335], hand: [-.05, .30, .95], palm: [-1, 0, 0], curl: .10, thumb: .15, pole: [.66, -.72, -.2] }, R: { at: [.215, 1.20, .335], hand: [-.05, .30, .95], palm: [-1, 0, 0], curl: .10, thumb: .15, pole: [.66, -.72, -.2] } },
  f_bandeja: { busy: 'R', R: { at: [.250, 1.120, .300], hand: [-.05, .10, .99], palm: [0, 1, -.05], curl: .16, thumb: .2, pole: [.62, -.78, -.1] }, L: { at: [.055, 1.00, .245], hand: [-.92, -.10, .30], palm: [0, .1, -.99], curl: .45, lift: 1 } },
  f_tripe: { busy: 'LR', L: { at: [.10, 1.16, .33], hand: [-.35, -.15, .92], palm: [-.80, -.45, -.30], curl: .75, thumb: .8 }, R: { at: [.10, .98, .33], hand: [-.35, -.10, .93], palm: [-.80, -.45, -.30], curl: .8, thumb: .8 } },
  f_foto: { busy: 'LR', R: { at: [.290, 1.62, .150], hand: [.05, 1, .10], palm: [0, .1, 1], curl: .06, thumb: .15, pole: [.9, -.4, 0] }, L: { at: [.075, 1.27, .33], hand: [-.35, -.05, .92], palm: [-.80, -.45, -.30], curl: .75, thumb: .8 } },
  f_cofre: { busy: 'R', R: { at: [.17, 1.42, .40], hand: [-.10, .20, .97], palm: [-.35, -.90, 0], curl: [.75, .80, .85, .9], thumb: .85, pole: [.5, -.84, 0] }, L: POSES.hang },
  f_palmas: { busy: 'LR', L: { at: [.085, 1.18, .300], ...up }, R: { at: [.085, 1.18, .300], ...up } },
});
/** a pose of one's own, so its hands can be moved */
const own = (a, name) => { a.setPose(name); const P = POSES[name], c = { ...P }; for (const s of ['L', 'R']) if (P[s]) c[s] = { ...P[s], at: [...P[s].at] }; a.own = c; a.mo.setPose(c); return c; };

// ---------- the song: syllables, in beats of .268 s, as tools/sing.py made it ----------
const BEAT = .268, LINES = [[.30, 1, [1, 1, 1, 3, 1, 1, 1, 3]], [3.516, 1, [1, 1, 1, 2, 1, 1, 1, 1, 3]], [6.732, 1, [1, 1, 1, 2, 1, 1, 1, 1, 3]], [9.948, 1.22, [1, 1, 1, 2, 1, 1, 1, 1, 1, 3.4]]];
const NOTES = LINES.flatMap(([t, k, L]) => L.map(b => { const n = [t, b * BEAT * k]; t += n[1]; return n; }));
const LAST = { celeste: 8.07, lia: 10.27, otavio: 12.24, severino: 9.95, dama1: 8.61, conviva1: 8.61, dama2: 7.27, conviva2: 9.95, barros: 14.33 };
const WORDS = ['Viva o doutor! Viva o doutor!', 'Setenta velas, haja calor!', 'Apague logo, faça um favor,', 'que o bolo é grande, e a fome é maior!'];
export const SHOUT = 'Todo mundo sorrindo!';

export function createFilm(X) {
  const { W, S } = X, veil = el('div'), sub = el('p'), skip = document.getElementById('filmSkip'); veil.id = 'veil'; sub.id = 'filmSub'; document.getElementById('bars').before(veil); document.getElementById('bars').after(sub);
  const CAST = ['celeste', 'augusto', 'otavio', 'lia', 'severino', 'barros', 'dama1', 'dama2', 'conviva1', 'conviva2'], SETS = ['fachada', 'salao', 'biblioteca', 'escritorio'];
  const palm = new THREE.Matrix4(), hold = new V3(); let props = null, t = 0, cue = [], scene = -1, on = false, finish = null, busy = false, over = false, song = null, stocked = null, saved = []; const clips = [], P = {};
  const who = id => P[id], look = (e, l, f) => W.cam.shot(new V3(...e), new V3(...l), f, 0, 2000), at = (s, f) => cue.push([s, f]), paint = (c, a) => { veil.style.background = c; veil.style.opacity = a; veil.hidden = a <= 0; }, say = s => { sub.textContent = s; sub.hidden = !s; };
  /** a smooth path through points given with their times: [t, eye, look, fov] */
  const rail = K => { const T = K.map(k => k[0]), cu = i => new THREE.CatmullRomCurve3(K.map(k => new V3(...k[i])), false, 'centripetal'), A = cu(1), B = cu(2), n = K.length - 1; return s => { let i = 0; while (i < n - 1 && s > T[i + 1]) i++; const h = T[i + 1] - T[i], u = clamp((s - T[i]) / h), m = j => j <= 0 || j >= n ? 0 : 2 / ((T[j] - T[j - 1]) + (T[j + 1] - T[j])), v = (i + u * u * (3 - 2 * u) + (m(i) * h * (u ** 3 - 2 * u * u + u) + m(i + 1) * h * (u ** 3 - u * u))) / n; W.cam.shot(A.getPoint(clamp(v)), B.getPoint(clamp(v)), mix(K[i][3], K[i + 1][3], u * u * (3 - 2 * u)), 0, 2000); }; };
  const keep = (o, k) => { if (o) saved.push([o, k, o[k]?.clone ? o[k].clone() : o[k]]); return o; }, hide = (...L) => { for (const n of L) { const o = W.room.nodes[n]; if (o) { keep(o, 'visible'); o.visible = false; } } }, show = n => { const o = W.room.nodes[n]; if (o) { keep(o, 'visible'); o.visible = true; } };
  const restore = () => { for (const [o, k, v] of saved.reverse()) v?.clone ? o[k].copy(v) : o[k] = v; saved = []; };
  /** people come on: { id: [x, z, yaw, pose, mood] } */
  async function set(room, L) {
    restore(); await W.enter(room, { at: [0, 0, 0], stage: Object.entries(L).map(([id, [x, z, yaw, pose, expr]]) => ({ id, at: [x, 0, z], yaw, pose: POSES[pose] || pose === 'stand' ? pose : 'stand', expr })) });
    for (const k in P) delete P[k]; for (const p of W.people) P[p.id] = p; W.staged = true; W.mode = 'close'; W.player.root.visible = false; W.lead = null; W.glance = null; for (const [id, L_] of Object.entries(L)) if (L_[3].startsWith('f_')) own(P[id].actor, L_[3]); props.clear();
  }
  const gaze = (id, x, y, z) => { P[id].gaze = { head: v => v.set(x, y, z) }; }, walk = (p, x, z, v) => { const q = p.actor.root.position, dx = x - q.x, dz = z - q.z, d = Math.hypot(dx, dz); p.actor.speed = d > .05 ? Math.min(v, d * 3) : 0; return d; };
  const clip = (n, o) => { const c = S.clip(n, o); if (c) clips.push(c); return c; };

  // ---------- 1. the garden in the rain, and somebody dancing behind a window ----------
  const shade = {}; // the dancers, drawn as a stain on the glass
  const SCENES = [{
    dur: 7, async enter() {
      await set('fachada', { celeste: [0, 40, 0, 'f_dama'], augusto: [0, 40.4, 180, 'f_par'], conviva1: [1.62, 40, 60, 'glass'], dama1: [2.20, 40, -60, 'toast'] });
      X.umbrella(false); S.weather('fora'); S.room('fachada'); S.music('casa', .5); S.far(520); clip('festa', { v: .5, hz: 420, loop: true }); for (const k of ['a', 'b']) W.room.group.add(shade[k]); 
    },
    tick(s, dt) { // eased to a rush at the end, straight into the light
      const k = s / 7, r = k * k * (1.9 - .9 * k), e = [mix(1.5, -2.76, Math.pow(k, .8)), mix(1.15, 2.36, k), mix(8.2, -3.15, r)]; look(e, [mix(-1.2, -2.78, ss(0, .7, k)), mix(2.5, 2.38, k), -4.3], mix(44, 32, k));
      const a = s * 1.25, c = who('celeste').actor, m = who('augusto').actor, ox = .10 * Math.sin(s * .8), oz = 40, bob = .012 * Math.abs(Math.sin(s * 3.6)); for (const [p, q] of [[m, 0], [c, Math.PI]]) { p.root.position.set(ox + Math.sin(a + q) * .225, bob, oz + Math.cos(a + q) * .225); p.heading = a + q + Math.PI; p.speed = .28; } shadows(); W.wild = s;
      paint('#f0dba6', ss(5.95, 6.85, s));
    }, leave() { for (const k of ['a', 'b']) shade[k].removeFromParent(); },
  }, {
  // ---------- 2. in through the window: the party ----------
    dur: 9, async enter() {
      await set('salao', { celeste: [-3.00, 1.38, 90, 'f_laco', 'happy'], augusto: [-2.40, 1.38, -90, 'stand', 'neutral'], otavio: [1.55, 1.62, -60, 'glass', 'happy'], dama1: [1.62, 2.50, 182, 'toast', 'happy'], conviva1: [.95, .98, 45, 'hands', 'neutral'], severino: [1.0, -2.3, 26, 'f_bandeja', 'neutral'], lia: [-1.2, -.18, 180, 'f_tripe', 'angry'], barros: [-2.25, -2.85, 115, 'f_mede', 'happy'], dama2: [-5.2, .9, 100, 'clasp', 'happy'], conviva2: [-5.0, 1.75, 150, 'glass', 'happy'] });
      hide('tex_foto', 'tex_vale'); S.room('salao'); S.music('casa', .1); S.far(15000); clip('festa', { v: .62, loop: true }); props.tray(who('severino').actor); S.fx('louca', { v: .3, late: 2.6 }); S.fx('range', { v: .5, late: 5.5 }); S.fx('trinco', { v: .5, late: 6.2 });
      gaze('barros', -1.2, 1.1, -3.35); gaze('lia', -1.2, 1.0, -.65); gaze('celeste', -2.43, 1.42, 1.38); gaze('augusto', 1.2, 1.55, 1.2); gaze('severino', 2.9, 1.5, 2.6); gaze('dama1', 1.55, 1.6, 1.62); gaze('conviva1', 1.55, 1.5, 1.62);
    },
    ride: rail([[0, [-3.9, 2.2, 5.6], [-2.7, 1.45, 1.2], 46], [2.0, [-2.95, 1.62, 2.95], [-2.66, 1.42, 1.3], 36], [3.9, [-1.35, 1.58, 3.1], [1.1, 1.42, 1.6], 42], [5.4, [.15, 1.55, 1.05], [1.55, 1.40, -.75], 44], [6.9, [.55, 1.50, -1.15], [-1.25, 1.28, -.42], 42], [9, [-.55, 1.46, -2.02], [-2.15, 1.42, -2.95], 40]]),
    tick(s, dt) {
      this.ride(s); paint('#f0dba6', 1 - ss(.05, .85, s)); const c = who('celeste').actor, o = who('otavio').actor, v = who('severino'), l = who('lia').actor, b = who('barros').actor;
      const j = Math.sin(s * 5.2) * ss(2.6, 1.8, s); c.own.L.at[0] = .060 + .008 * j; c.own.R.at[0] = .060 - .008 * j; c.own.L.at[1] = 1.345 + .010 * Math.sin(s * 3.1); if (s > 2.7 && !c.hid) { c.hid = 1; c.setPose('clasp'); }
      const ha = ss(3.0, 3.3, s) * ss(5.6, 5.0, s); if (s > 3 && !this.ha) { this.ha = 1; o.mo.talk(2.6, () => [.55 + .45 * Math.sin(s_ * 21), 0, 0, 0, 0, 0]); } s_ = s; o.own && (o.root.position.y = .008 * ha * Math.max(0, Math.sin(s * 21)));
      const d = s > 4 ? walk(v, 3.4, 2.4, 1.05) : 0; if (d > .05) v.actor.heading = Math.atan2(3.4 - v.actor.root.position.x, 2.4 - v.actor.root.position.z); if (d > .05) { v.actor.root.position.x += Math.sin(v.actor.heading) * v.actor.speed * dt; v.actor.root.position.z += Math.cos(v.actor.heading) * v.actor.speed * dt; v.at[0] = v.actor.root.position.x; v.at[2] = v.actor.root.position.z; }
      const q = ss(5.6, 6, s); l.own.L.at[1] = 1.16 + .03 * q * Math.sin(s * 13); l.own.R.at[0] = .10 + .02 * q * Math.sin(s * 13 + 1); l.root.position.x = -1.2 + .008 * q * Math.sin(s * 26);
      const w = .215 + .075 * Math.sin((s - 6.6) * 2.4) * ss(6.4, 6.9, s); b.own.L.at[0] = b.own.R.at[0] = w; if (s > 8.2 && !b.hid) { b.hid = 1; b.mo.express('happy'); }
    }, leave() { this.ha = 0; for (const p of Object.values(P)) { p.actor.hid = 0; p.actor.speed = 0; } },
  }, {
  // ---------- 3. the photograph ----------
    dur: 3.1, async enter() {
      await set('salao', { lia: [-1.02, -.02, 180, 'f_foto', 'happy'], celeste: [-1.92, -1.50, 14, 'stand', 'happy'], otavio: [-.42, -1.50, -14, 'glass', 'happy'], dama1: [-3.1, .8, 150, 'clasp', 'happy'], conviva1: [.75, .95, -150, 'glass', 'happy'] });
      hide('tex_foto', 'tex_vale'); gaze('lia', -1.2, 1.5, -2.0); gaze('celeste', -1.2, 1.35, -.6); gaze('otavio', -1.2, 1.35, -.6); gaze('dama1', -1.2, 1.4, -1.6); gaze('conviva1', -1.2, 1.4, -1.6);
      at(.25, () => { const d = S.speak('lia', SHOUT); who('lia').actor.mo.talk(d ? d + .2 : 1.4, d ? S.mouth : null); say(SHOUT); }); at(2.05, () => { S.fx('trinco', { v: .9 }); S.fx('vidro', { v: .8, rate: 1.5, late: .02 }); S.music(null, .12); S.near(false); hushAll(.12); say(''); });
    },
    tick(s) { look([mix(-1.14, -1.18, s / 3), 1.50, mix(-2.62, -2.35, s / 3)], [-1.12, 1.42, -.2], 44); paint('#fffdf6', ss(2.02, 2.09, s)); },
  }, {
  // ---------- 4. the library, while nobody is looking ----------
    dur: 11.2, async enter() {
      W.dark = true; S.still = true; await set('biblioteca', { augusto: [3.40, -.42, 90, 'f_cofre', 'neutral'] }); W.shared.power.value = 0; W.beam = { p: [0, 0, 0], d: [0, 0, 1], w: 0 }; hide('item_brinco', 'item_pratinho', 'tex_carta', 'item_xicara', 'tex_jornal'); S.room('biblioteca'); S.music(null, .1); clip('festa', { v: .9, hz: 380, loop: true }); /* the party goes on behind the wall */ W.room.group.add(shade.w); props.safe(W.room.nodes.cofre_porta);
      for (const n of ['quadro', 'cofre_porta']) keep(W.room.nodes[n], 'rotation'); W.flash(1.15); at(.5, () => W.flash(1)); at(.45, () => { S.thunder(1); S.fx('trovao', { v: .7, air: 0, late: .3 }); }); at(1.55, () => W.flash(.85)); at(2.7, () => S.fx('range', { v: 1.2, rate: .8 }));
      for (const [s, r] of [[4.9, 1], [5.2, 1.1], [5.75, .95], [6.15, 1.05]]) at(s, () => S.fx('trinco', { v: 1.1, rate: 1.5 * r })); at(6.75, () => S.fx('tranca', { v: 1.4 })); at(7.0, () => S.fx('range', { v: .9, rate: 1.1 })); at(9.35, () => S.fx('perola', { v: 1.1, rate: .8 }));
    },
    tick(s, dt) {
      const N = W.room.nodes, a = who('augusto').actor, wide = s < 2.75, first = s < 1.5; a.root.visible = true; paint('#fffdf6', 1 - ss(0, .7, s)); shade.w.visible = wide; const U = shade.w.material.uniforms; U.k.value = W.shared.flash.value > .02 ? clamp(W.shared.flash.value * 2.4) : 0;
      if (wide) { a.root.position.set(0, 0, 30); a.heading = .9 + s * .35; a.own.R.at[1] = 1.42; a.own.R.at[2] = .40; tall(first ? 0 : 1); W.beam = { p: first ? [-2.4, 2.9, -1.9] : [-1.4, 2.9, -2.4], d: first ? [6.5, -1.0, 1.9] : [5.6, -1.0, 2.3], w: -11 * W.shared.flash.value }; look([-.6 + s * .10, 1.25, 1.75 - s * .05], [4.17, 1.95, -.25], 46); W.candles = null; }
      else {
        W.beam.w = 0; if (s - dt < 2.75) { a.root.position.set(3.30, 0, .0); a.own.R.at = [.16, 1.45, .46]; } a.heading = Math.PI / 2; const q = ss(6.6, 8.6, s); look([mix(mix(3.42, 3.48, ss(2.7, 6.6, s)), 3.86, q), mix(1.84, 1.80, q), mix(mix(.50, .40, ss(2.7, 6.6, s)), .16, q)], [mix(4.17, 4.30, q), mix(1.66, 1.555, q), -.20], mix(mix(46, 38, ss(3.6, 5.4, s)), 47, q)); a.own.R.at[2] = mix(.46, .55, q);
        const op = ss(2.8, 4.4, s), dr = ss(6.95, 7.9, s); N.quadro.rotation.y = -2.0 * op; N.cofre_porta.rotation.y = -1.35 * dr; const dial = 1.6 * ss(4.8, 5.15, s) - 2.3 * ss(5.5, 5.95, s) + 1.1 * ss(6.2, 6.6, s); props.dial(dial);
        // first the frame, then the dial, then the cushion: it never stops to think
        const H = a.own.R, th = 2.0 * op, L = [[2.7, 3.86, 1.50, .30], [2.9, 4.155 - .80 * Math.sin(th) - .05, 1.62, -.61 + .80 * Math.cos(th)], [3.75, 4.155 - .80 * Math.sin(th) - .05, 1.62, -.61 + .80 * Math.cos(th)], [4.65, 4.085, 1.672, -.20], [6.75, 4.085, 1.672, -.20], [7.0, 4.09, 1.60, -.10], [7.6, 3.80, 1.52, -.42], [8.4, 3.85, 1.50, -.38], [9.0, 4.285, 1.560, -.20], [9.45, 4.285, 1.555, -.20], [9.9, 4.12, 1.60, -.20], [10.8, 3.45, 1.30, -.42]]; let i = 0; while (i < L.length - 2 && s > L[i + 1][0]) i++; const u = ss(L[i][0], L[i + 1][0], s); hold.set(...[1, 2, 3].map(k => mix(L[i][k], L[i + 1][k], u)));
        palmOf(a.fig.B, 'R', a.fig.kh, palm); const e = hold.sub(new V3().setFromMatrixPosition(palm)), kk = s - dt < 2.75 ? 0 : 1; a.root.position.x += e.x * kk; a.root.position.z += e.z * kk; H.at[1] = clamp(H.at[1] + e.y * kk * .7, 1.1, 1.8);
        const roll = dial * .55 * ss(4.6, 4.8, s) * ss(6.9, 6.7, s); H.palm = [-.35 - .5 * Math.sin(roll), -.90, .2 * Math.sin(roll)]; const g = ss(9.0, 9.35, s); H.curl = s < 8.2 ? [.75, .80, .85, .9] : [mix(.35, 1.0, g), mix(.35, 1.05, g), mix(.35, 1.1, g), mix(.35, 1.1, g)]; props.gem(s > 7.0, g, s, a);
        const G = props.at, glow = ss(7.05, 7.9, s) * (1 - ss(9.2, 9.6, s)); W.candles = null; W.torch = glow > .02 ? G : [3.95, 1.70, -.10]; W.shared.torch.value.w = Math.max(.32, .9 * glow);
      }
      a.fig.own.dim.value = s > 2.6 ? .02 : .03; W.shared.power.value = 0; paint(s > 1 ? '#0c0907' : '#fffdf6', s > 1 ? ss(10.55, 11.15, s) : 1 - ss(0, .7, s));
    }, leave() { shade.w.removeFromParent(); W.torch = null; },
  }, {
  // ---------- 5. happy birthday to a chair ----------
    dur: 16, async enter() {
      const R = (g, r) => [-1.2 + Math.sin(g * D2R) * r, -3.35 + Math.cos(g * D2R) * r, g + 180], L = { otavio: [...R(78, 1.24), 'f_palmas', 'happy'], conviva1: [...R(41, 1.42), 'f_palmas', 'happy'], dama2: [...R(8, 1.50), 'f_palmas', 'happy'], conviva2: [...R(-24, 1.42), 'f_palmas', 'happy'], lia: [...R(-58, 1.30), 'f_palmas', 'happy'], dama1: [...R(-90, 1.36), 'f_palmas', 'happy'], celeste: [...R(-124, 1.22), 'f_palmas', 'happy'], barros: [...R(126, 1.20), 'f_palmas', 'happy'], severino: [2.1, -2.6, -110, 'hands', 'neutral'] };
      W.dark = true; await set('salao', L); W.shared.power.value = 0; W.beam = { p: [0, 0, 0], d: [0, 0, 1], w: 0 }; S.room('salao'); S.still = true; S.music(null, .1); hide('tex_foto', 'tex_vale'); show('festa_velas'); show('festa_cadeira'); W.candles = [-1.2, 1.22, -3.35, 5.2]; song = clip('parabens', { v: 1.15 });
      for (const id in L) gaze(id, -1.2, 1.12, -3.35); LINES.forEach(([s], i) => at(s, () => say('♪ ' + WORDS[i]))); at(14.4, () => say('')); at(7.4, () => { gaze('celeste', -9, 1.5, -4.2); who('celeste').actor.mo.express('nervous'); }); at(9.6, () => { gaze('lia', -1.2, 1.2, -4.5); who('lia').actor.mo.express('surprised'); }); at(8.9, () => gaze('dama1', -1.2, 1.2, -4.5)); at(12.2, () => { gaze('otavio', -1.2, 1.2, -4.5); who('otavio').actor.mo.express('surprised'); }); at(14.6, () => { gaze('barros', -1.2, 1.2, -4.5); who('barros').actor.mo.express('surprised'); own(who('barros').actor, 'f_palmas').still = 1; });
    },
    ride: rail([[0, [.55, 1.95, -.55], [-1.2, 1.18, -3.35], 44], [3.4, [.10, 1.75, -1.25], [-1.2, 1.18, -3.35], 42]]),
    tick(s, dt) {
      const flick = .97 + .03 * Math.sin(s * 9.3) * Math.sin(s * 5.1); W.shared.power.value = 0; W.candles[3] = 5.2 * flick;
      if (s < 3.45) this.ride(s); else if (s < 9.9) { const g = mix(84, -128, ss(3.3, 10.2, s)) * D2R, d = 1.3; look([-1.2 - Math.sin(g) * .16, 1.56, -3.35 - Math.cos(g) * .16], [-1.2 + Math.sin(g) * d, 1.50, -3.35 + Math.cos(g) * d], 46); }
      else { const u = ss(9.9, 15.6, s); look([mix(-.88, -.40, u), mix(1.80, 1.90, u), mix(-1.45, -2.05, u)], [mix(-1.12, -1.12, u), mix(1.12, .90, u), -4.4], mix(44, 35, u)); for (const k of ['dama2', 'conviva2', 'conviva1']) who(k).actor.root.visible = false; }
      let note = null; for (const n of NOTES) if (s >= n[0] - .02 && s < n[0] + n[1]) note = n;
      for (const [id, p] of Object.entries(P)) { const a = p.actor, sings = s > .25 && s < LAST[id]; if (sings && !a.sing) { a.sing = 1; a.mo.talk(LAST[id] - s, () => { const f = clamp((t - note_[0]) / note_[1]); return [note_[1] ? (.30 + .55 * Math.sin(Math.PI * Math.pow(f, .55))) * (id === 'barros' ? 1.25 : 1) : 0, note_[2], 0, 0, 0, 0]; }); }
        const O = a.own; if (O && !O.still && a.pose === 'f_palmas') { const b = ((s - .30) / (BEAT * 3)) % 1, c = s > .2 && s < LAST[id] - 1 && s < 10 ? Math.abs(Math.sin(Math.PI * b)) ** .7 : .12; O.L.at[0] = O.R.at[0] = .042 + .085 * c; O.L.at[1] = O.R.at[1] = 1.18; }
        a.light([{ p: [-1.2, 1.25, -3.35], power: 1.12, kind: 'warm' }], dt); a.fig.own.dim.value = clamp(1.02 - .20 * (Math.hypot(p.at[0] + 1.2, p.at[2] + 3.35) - 1.1)) * flick; a.fig.own.warmth.value = .95; }
      note_ = note ? [note[0], note[1], NOTES.indexOf(note) % 3 === 0 ? .7 : .15] : [0, 0, 0]; paint('#0c0907', Math.max(1 - ss(0, .5, s), ss(15.75, 15.98, s)));
    }, leave() { for (const p of Object.values(P)) p.actor.sing = 0; W.candles = null; },
  }, {
  // ---------- 6. the library again ----------
    dur: 6.6, async enter() {
      W.dark = true; const R = await W.getRoom('biblioteca'), d = R.META.people[0]; await set('biblioteca', { augusto: [d.at[0], d.at[2], d.yaw, 'sleep', 'sleep'], severino: [2.02, 3.62, 180, 'hands', 'neutral'] }); W.shared.power.value = 0; hide('item_brinco', 'alem_hall'); S.room('biblioteca'); S.still = true; S.music(null, .1); W.beam = { p: [2.0, 1.75, 5.2], d: [.36, -.19, -1], w: 0 };
      const N = W.room.nodes; for (const n of ['quadro', 'cofre_porta', 'porta_hall_a']) keep(N[n], 'rotation'); N.quadro.rotation.y = -2.0; N.cofre_porta.rotation.y = -1.35; at(.45, () => S.fx('trinco', { v: .8 })); at(.65, () => S.fx('porta', { v: .8 })); at(3.35, () => { W.flash(.9); S.thunder(.9); }); at(4.35, () => clip('ronco', { v: 1.3 }));
      gaze('severino', 4.17, 1.6, -.2); props.halo(W.room);
    },
    tick(s, dt) {
      const N = W.room.nodes, o = ss(.6, 2.1, s), v = who('severino').actor, g = who('augusto').actor; N.porta_hall_a.rotation.y = 98 * D2R * o; W.shared.power.value = 0; W.beam.w = 4.2 * o; W.beam.d = [mix(-.12, .36, o), -.30, -1]; props.glow(o); v.fig.own.dim.value = .05; g.fig.own.dim.value = mix(.30, .55, ss(4.1, 4.6, s));
      if (s < 4.15) { const u = ss(1.4, 3.5, s); look([mix(-1.5, 1.7, u), mix(1.05, 1.50, u), mix(-1.9, -1.0, u)], [mix(2.0, 4.1, u), mix(1.25, 1.55, u), mix(3.2, -.2, u)], mix(44, 34, u)); W.torch = u > .5 ? [3.98, 1.62, -.02] : null; W.shared.torch.value.w = .75 * u; }
      else { W.torch = null; const u = ss(4.15, 6.6, s); look([mix(-.55, -.62, u), 1.22, mix(1.75, 1.68, u)], [-1.95, .98, .62], 40); W.beam.p = [1.9, 1.9, 3.3]; W.beam.d = [-1.3, -.25, -.9]; }
      paint('#0c0907', Math.max(1 - ss(0, .35, s), ss(6.1, 6.55, s)));
    }, leave() { W.torch = null; },
  }];
  let s_ = 0, note_ = [0, 0, 0]; const hushAll = (f = .25) => { for (const c of clips.splice(0)) c.stop(f); };

  // ---------- shadows of the people themselves ----------
  let rt = null; const ortho = new THREE.OrthographicCamera(-1.9, 1.9, .95, -.95, .1, 20); ortho.layers.set(7);
  const stain = (w, h, k, see, wall) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.ShaderMaterial({ side: THREE.DoubleSide, ...(see ? GLASS : {}), uniforms: { ...PAINT, tM: { value: rt.depthTexture }, k: { value: k }, win: { value: wall } }, vertexShader: 'varying vec2 vU; varying float vZ; varying vec3 vN; void main(){ vU = uv; vec4 v = modelViewMatrix * vec4(position, 1.); vZ = -v.z; vN = normalMatrix * normal; gl_Position = projectionMatrix * v; }',
    fragmentShader: `${OUT} uniform highp sampler2D tM; uniform float k; uniform vec4 win; varying vec2 vU; varying float vZ; varying vec3 vN; void main(){ vec2 u = win.xy + vU * win.zw; ${see ? 'float a = 0.; for (int i = -2; i <= 2; i++) for (int j = -2; j <= 2; j++) a += 1. - step(.9995, texture2D(tM, u + vec2(float(i), float(j)) * .004).r); a = smoothstep(.2, .8, a / 25.); vec2 e = smoothstep(vec2(0.), vec2(.06), vU) * smoothstep(vec2(0.), vec2(.06), 1. - vU); emitGlass(paint(.02, 13., 0.), a * k * e.x * e.y * .92);' : 'if (texture2D(tM, u).r > .9995) discard; emit(.30, 0., 1., .9, 1., normalize(vN), vZ, .37);'} }` }));
  function stains() { rt = new THREE.WebGLRenderTarget(1024, 512, { depthTexture: new THREE.DepthTexture(1024, 512, THREE.UnsignedIntType) }); shade.a = stain(1.08, 1.88, 1, false, new THREE.Vector4(.25 - .108, .06, .216, .75)); shade.a.position.set(-2.6, 2.30, -4.285); shade.b = stain(1.08, 1.88, 1, false, new THREE.Vector4(.75 - .108, .06, .216, .75)); shade.b.position.set(2.6, 2.30, -4.285); shade.w = stain(5.6, 3.5, 0, true, new THREE.Vector4(0, 0, 1, 1)); shade.w.position.set(3.66, 1.80, -.15); shade.w.rotation.y = -Math.PI / 2; shade.w.renderOrder = 6; for (const k in shade) shade[k].frustumCulled = false; }
  function mask() { const r = W.renderer, was = r.getRenderTarget(), auto = r.shadowMap.autoUpdate, L = []; for (const p of W.people) p.actor.root.traverse(o => { if (o.isMesh && !o.layers.isEnabled(7)) { o.layers.enable(7); L.push(o); } }); r.shadowMap.autoUpdate = false; r.setRenderTarget(rt); r.clear(); r.render(W.scene, ortho); r.setRenderTarget(was); r.shadowMap.autoUpdate = auto; for (const o of L) o.layers.disable(7); }
  function shadows() { ortho.left = -1.9; ortho.right = 1.9; ortho.top = .95; ortho.bottom = -.95; ortho.position.set(.95, 1.74, 46); ortho.quaternion.set(0, 0, 0, 1); ortho.updateProjectionMatrix(); ortho.updateMatrixWorld(); W.mask = mask; }
  /** by lightning a man's shadow is as tall as the wall, and as crooked as the curtain it falls through */
  function tall(k) { ortho.left = -1.12; ortho.right = 1.12; ortho.top = .70; ortho.bottom = -.70; ortho.updateProjectionMatrix(); const e = ortho.projectionMatrix.elements; e[4] += (k ? -.42 : .34); ortho.projectionMatrixInverse.copy(ortho.projectionMatrix).invert(); ortho.position.set(k ? .1 : -.15, 1.22, 35); ortho.quaternion.set(0, 0, 0, 1); ortho.updateMatrixWorld(); W.mask = mask; }

  // ---------- the projector ----------
  async function go(i) { SCENES[scene]?.leave?.(); hushAll(); say(''); cue = []; W.mask = null; scene = i; t = 0; if (i >= SCENES.length) return end(); busy = true; await SCENES[i].enter(); busy = false; W.sync = true; if (over) restore(); }
  function end() { if (over) return; over = true; SCENES[scene]?.leave?.(); hushAll(.3); S.shut(); say(''); restore(); props?.clear(); W.mask = W.beam = W.candles = W.lead = W.torch = null; W.shared.torch.value.w = 0; W.shared.beamP.value.w = 0; W.staged = false; W.dark = S.still = false; for (const p of W.people) { p.gaze = null; p.actor.speed = 0; p.actor.mo.talk(0); } S.far(15000); on = false; skip.hidden = true; document.body.classList.remove('film'); finish?.(); }
  const F = {
    get on() { return on; }, SCENES, get t() { return t; }, get scene() { return scene; },
    /** loads all it needs while the title is on the screen */
    stock: () => stocked ||= (async () => { await W.stock(SETS, CAST); if (!props) { props = filmProps(W); stains(); } S.reel('parabens', 'festa', 'ronco'); S.cast('filme'); })().catch(e => { stocked = null; throw e; }), get ready() { return !!props; },
    /** Plays it. Resolves when it is over or somebody had enough. */
    async play(from = 0) { await F.stock(); S.cast('filme'); on = true; over = false; scene = -1; document.body.classList.add('film'); const done = new Promise(r => { finish = r; }); await go(from); return done; },
    go, skip() { if (on && !busy) { end(); } },
    /** the button to leave comes with the first touch */
    ask() { if (!on) return; skip.hidden = false; clearTimeout(F.timer); F.timer = setTimeout(() => { skip.hidden = true; }, 3500); },
    tick(dt) { if (!on || busy) return; if (W.sync) { W.sync = false; } else t += dt; const C = SCENES[scene]; if (t >= C.dur) { go(scene + 1).catch(e => { console.error(e); busy = false; end(); }); return; } for (let i = 0; i < cue.length; i++) if (t >= cue[i][0]) cue.splice(i--, 1)[0][1](); C.tick(t, dt); },
    /** once everybody stands where they stand: what they hold, and their shadows */
    after() { if (on && !busy) { props.follow(); } },
  };
  skip.addEventListener('click', e => { e.stopPropagation(); S.click(); F.skip(); });
  return F;
}
