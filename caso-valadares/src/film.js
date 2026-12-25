// The opening scene, "Parabéns para uma cadeira": the party seen from the rain, one photograph, a hand in the dark, a song that runs out
// of voices. Everything in it happened as the case tells it; whoever solves the case and comes back will see it was all there.
import * as THREE from 'three';
import { POSES } from './engine/poses.js';
import { OUT, PAINT, GLASS } from './engine/ink.js';
import { palmOf } from './engine/grip.js';
import { filmProps } from './engine/film-props.js';
import { el } from './ui/kit.js';
import { createPassages } from './passages.js';
import { alive, groove, laugh, mouthLaugh, dance, walk, turn, feet, body, relax, own, hand, follow, near, HANG } from './engine/acts.js';
const V3 = THREE.Vector3, D2R = Math.PI / 180, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, t) => a + (b - a) * t;

// ---------- hands that only this scene needs ----------
const up = { hand: [-.10, .92, .38], palm: [-.92, 0, -.38], curl: .22, thumb: .3 };
Object.assign(POSES, {
  f_par: { busy: 'LR', L: { at: [.40, 1.26, .20], hand: [.10, .55, .83], palm: [-.6, .1, -.8], curl: .55, thumb: .5, pole: [.7, -.7, 0] }, R: { at: [.055, 1.12, .335], hand: [-.70, .20, .68], palm: [-.50, .05, -.86], curl: .25, pole: [.86, -.5, 0] } },
  f_dama: { busy: 'LR', R: { at: [.40, 1.30, .22], hand: [.10, .55, .83], palm: [-.6, -.1, -.8], curl: .55, thumb: .5, pole: [.7, -.7, 0] }, L: { at: [.140, 1.36, .325], hand: [-.25, .25, .93], palm: [-.10, -.97, .1], curl: .30, pole: [.8, -.6, 0] } },
  f_laco: { busy: 'LR', L: { at: [.062, 1.345, .330], hand: [-.42, .40, .81], palm: [-.80, -.35, -.45], curl: [.62, .70, .8, .9], thumb: .75, pole: [.78, -.62, 0] }, R: { at: [.062, 1.345, .330], hand: [-.42, .40, .81], palm: [-.80, -.35, -.45], curl: [.62, .70, .8, .9], thumb: .75, pole: [.78, -.62, 0] } },
  f_mede: { busy: 'LR', L: { at: [.215, 1.20, .335], hand: [-.05, .30, .95], palm: [-1, 0, 0], curl: .10, thumb: .15, pole: [.66, -.72, -.2] }, R: { at: [.215, 1.20, .335], hand: [-.05, .30, .95], palm: [-1, 0, 0], curl: .10, thumb: .15, pole: [.66, -.72, -.2] } },
  f_bandeja: { busy: 'R', R: { at: [.250, 1.120, .300], hand: [-.05, .10, .99], palm: [0, 1, -.05], curl: .07, thumb: .0, pole: [.62, -.78, -.1] }, L: { at: [.055, 1.00, .245], hand: [-.92, -.10, .30], palm: [0, .1, -.99], curl: .45, lift: 1 } },
  f_tripe: { busy: 'LR', L: { at: [.10, 1.16, .33], hand: [-.35, -.15, .92], palm: [-.80, -.45, -.30], curl: .75, thumb: .8 }, R: { at: [.10, .98, .33], hand: [-.35, -.10, .93], palm: [-.80, -.45, -.30], curl: .8, thumb: .8 } },
  f_piano: { seat: { y: .645, z: -.06, lean: .06, feet: [.13, .30], curl: .10 }, L: { at: [.13, .86, .44], hand: [-.05, -.12, .99], palm: [0, -.99, -.12], curl: .42, thumb: .2, pole: [.70, -.60, -.3] }, R: { at: [.13, .86, .44], hand: [-.05, -.12, .99], palm: [0, -.99, -.12], curl: .42, thumb: .2, pole: [.70, -.60, -.3] } },
  f_foto: { busy: 'LR', R: { at: [.290, 1.62, .150], hand: [.05, 1, .10], palm: [0, .1, 1], curl: .06, thumb: .15, pole: [.9, -.4, 0] }, L: { at: [.075, 1.27, .33], hand: [-.35, -.05, .92], palm: [-.80, -.45, -.30], curl: .75, thumb: .8 } },
  f_cofre: { busy: 'R', R: { at: [.17, 1.42, .40], hand: [-.10, .20, .97], palm: [-.35, -.90, 0], curl: [.75, .80, .85, .9], thumb: .85, pole: [.5, -.84, 0] }, L: POSES.hang },
  // the hands of this party: a story told wide, a sweet that nobody will miss, a finger of warning to the photograph
  f_largo: { at: [.46, 1.28, .20], hand: [.55, .62, .56], palm: [-.10, .52, .85], curl: .14, thumb: .1, pole: [.40, -.80, -.4] }, f_peito: { at: [.075, 1.125, .275], hand: [-.90, .34, -.26], palm: [-.28, 0, -.96], curl: .22, thumb: .2, pole: [.74, -.60, -.10] },
  f_boca: { at: [.075, 1.335, .285], hand: [-.34, .80, -.48], palm: [-.30, -.55, -.78], curl: [.62, .75, .95, 1.05], thumb: .7, pole: [.72, -.68, .10] },
  f_vem: { at: [.27, 1.50, .27], hand: [.02, .94, .30], palm: [-.10, -.2, .97], curl: .10, thumb: .15, pole: [.86, -.5, 0] }, f_cabelo: { at: [.13, 1.47, .02], hand: [-.40, .85, -.30], palm: [-.88, -.30, -.30], curl: .35, thumb: .3, pole: [.85, -.35, .2] },
  f_palmas: { busy: 'LR', L: { at: [.085, 1.18, .300], ...up }, R: { at: [.085, 1.18, .300], ...up } },
});

// ---------- the song: syllables, in beats of .268 s, as tools/sing.py made it ----------
const BEAT = .268, LINES = [[.30, 1, [1, 1, 1, 3, 1, 1, 1, 3]], [3.516, 1, [1, 1, 1, 2, 1, 1, 1, 1, 3]], [6.732, 1, [1, 1, 1, 2, 1, 1, 1, 1, 3]], [9.948, 1.22, [1, 1, 1, 2, 1, 1, 1, 1, 1, 3.4]]];
const NOTES = LINES.flatMap(([t, k, L]) => L.map(b => { const n = [t, b * BEAT * k]; t += n[1]; return n; }));
const LAST = { celeste: 8.07, lia: 10.27, otavio: 12.24, severino: 9.95, dama1: 8.61, conviva1: 8.61, dama2: 7.27, conviva2: 9.95, barros: 14.33 };
const WORDS = ['Viva o doutor! Viva o doutor!', 'Setenta velas, haja calor!', 'Apague logo, faça um favor,', 'que o bolo é grande, e a fome é maior!'];
export const SHOUT = 'Todo mundo sorrindo!';

export function createFilm(X) {
  const { W, S } = X, veil = el('div'), sub = el('p'), skip = document.getElementById('filmSkip'); veil.id = 'veil'; sub.id = 'filmSub'; document.getElementById('bars').before(veil); document.getElementById('bars').after(sub);
  const CAST = ['celeste', 'augusto', 'otavio', 'lia', 'severino', 'barros', 'dama1', 'dama2', 'dama3', 'dama4', 'conviva1', 'conviva2', 'conviva3', 'conviva4'], SETS = ['fachada', 'salao', 'biblioteca', 'escritorio'];
  const palm = new THREE.Matrix4(), hold = new V3(); let props = null, t = 0, cue = [], scene = -1, on = false, finish = null, busy = false, over = false, song = null, stocked = null, saved = []; const clips = [], P = {};
  const who = id => P[id], look = (e, l, f) => W.cam.shot(new V3(...e), new V3(...l), f, 0, 2000), at = (s, f) => cue.push([s, f]), paint = (c, a) => { veil.style.background = c; veil.style.opacity = a; veil.hidden = a <= 0; }, say = s => { sub.textContent = s; sub.hidden = !s; };
  /** a smooth path through points given with their times: [t, eye, look, fov] */
  const rail = K => { const T = K.map(k => k[0]), cu = i => new THREE.CatmullRomCurve3(K.map(k => new V3(...k[i])), false, 'centripetal'), A = cu(1), B = cu(2), n = K.length - 1; return s => { let i = 0; while (i < n - 1 && s > T[i + 1]) i++; const h = T[i + 1] - T[i], u = clamp((s - T[i]) / h), m = j => j <= 0 || j >= n ? 0 : 2 / ((T[j] - T[j - 1]) + (T[j + 1] - T[j])), v = (i + u * u * (3 - 2 * u) + (m(i) * h * (u ** 3 - 2 * u * u + u) + m(i + 1) * h * (u ** 3 - u * u))) / n; W.cam.shot(A.getPoint(clamp(v)), B.getPoint(clamp(v)), mix(K[i][3], K[i + 1][3], u * u * (3 - 2 * u)), 0, 2000); }; };
  const keep = (o, k) => { if (o) saved.push([o, k, o[k]?.clone ? o[k].clone() : o[k]]); return o; }, hide = (...L) => { for (const n of L) { const o = W.room.nodes[n]; if (o) { keep(o, 'visible'); o.visible = false; } } }, show = n => { const o = W.room.nodes[n]; if (o) { keep(o, 'visible'); o.visible = true; } };
  const restore = () => { for (const [o, k, v] of saved.reverse()) v?.clone ? o[k].copy(v) : o[k] = v; saved = []; };
  /** people come on: { id: [x, z, yaw, pose, mood] } */
  async function set(room, L, town = null) {
    const crowd = W.riders; W.riders = null; if (town !== null) W.town = town; restore(); await W.enter(room, { at: [0, 0, 0], stage: Object.entries(L).map(([id, [x, z, yaw, pose, expr]]) => ({ id, at: [x, 0, z], yaw, pose: POSES[pose] || pose === 'stand' ? pose : 'stand', expr, extra: /^(conviva|dama|moca|senhora|roceiro|recruta|viajante|carteiro|alguem)/.test(id) })) }); W.riders = crowd;
    for (const k in P) delete P[k]; for (const p of W.people) P[p.id] = p; W.staged = true; W.mode = 'close'; W.player.root.visible = false; W.lead = null; W.glance = null; for (const id in L) { relax(P[id].actor); own(P[id].actor, L[id][3]); P[id].road = {}; } props?.clear();
  }
  const gaze = (id, x, y, z) => { P[id].gaze = { head: v => v.set(x, y, z) }; }, eyes = (id, other) => { P[id].gaze = { head: v => P[other].actor.head(v) }; }, A_ = id => P[id].actor, D = d => d * D2R;
  /** each one's place follows the body, so that what is out of the picture is not drawn */
  const placed = () => { for (const p of W.people) { p.at[0] = p.actor.root.position.x; p.at[2] = p.actor.root.position.z; } };
  const feet_ = (a, p) => { if (!a.mo.state.tread) feet(a, p); };
  const clip = (n, o) => { const c = S.clip(n, o); if (c) clips.push(c); return c; };

  // ---------- 1. the garden in the rain, and somebody dancing behind a window ----------
  const shade = {}; // the dancers, drawn as a stain on the glass
  const SCENES = [{
    dur: 7, async enter() {
      await set('fachada', { celeste: [0, 40, 0, 'stand', 'happy'], augusto: [0, 40.4, 180, 'stand', 'happy'], conviva1: [1.7, 40, 60, 'stand'], dama1: [2.1, 40, -60, 'stand'] });
      X.umbrella(false); S.weather('fora'); S.room('fachada'); S.music('casa', .5); S.far(520); clip('festa', { v: .5, hz: 420, loop: true }); for (const k of ['a', 'b']) W.room.group.add(shade[k]); 
    },
    tick(s, dt) { // eased to a rush at the end, straight into the light
      const k = s / 7, r = k * k * (1.9 - .9 * k), e = [mix(1.5, -2.76, Math.pow(k, .8)), mix(1.15, 2.36, k), mix(8.2, -3.15, r)]; look(e, [mix(-1.2, -2.78, ss(0, .7, k)), mix(2.5, 2.38, k), -4.3], mix(44, 32, k));
      dance(A_('augusto'), A_('celeste'), .10 * Math.sin(s * .8), 40, 1.9 + s * 1.05, dt, { P: .44 }); dance(A_('conviva1'), A_('dama1'), 1.90 + .05 * Math.sin(s), 40, .6 - s * .9, dt, { P: .44, phase: .5 }); shadows(); W.wild = s;
      paint('#f0dba6', ss(5.95, 6.85, s));
    }, leave() { for (const k of ['a', 'b']) shade[k].removeFromParent(); },
  }, {
  // ---------- 2. in through the window: the party ----------
    dur: 13, async enter() {
      await set('salao', { augusto: [-2.7, 1.35, 90, 'stand', 'happy'], celeste: [-2.3, 1.35, -90, 'stand', 'happy'], conviva1: [-4.9, -.3, 0, 'stand', 'happy'], dama1: [-4.9, .2, 180, 'stand', 'happy'], conviva3: [2.35, -1.35, 0, 'stand', 'neutral'], dama3: [2.35, -.9, 180, 'stand', 'happy'],
        conviva2: [4.356, -2.127, 204, 'f_piano', 'happy'], otavio: [1.55, .35, -38, 'glass', 'happy'], conviva4: [.70, .15, 80, 'stand', 'happy'], dama4: [2.20, 1.22, -140, 'glass', 'happy'], severino: [2.9, 2.35, -90, 'f_bandeja', 'neutral'], lia: [-1.2, -.18, 180, 'f_tripe', 'angry'], dama2: [-1.55, -2.0, 0, 'clasp', 'happy'], barros: [-2.78, -4.40, 100, 'hands', 'neutral'] });
      keep(W.room.nodes.tripe, 'rotation'); hide('tex_foto', 'tex_vale'); S.room('salao'); S.music('casa', .1); S.far(15000); clip('festa', { v: .62, loop: true }); props.tray(A_('severino')); S.fx('louca', { v: .3, late: 2.6 }); at(7.35, () => S.fx('range', { v: .6 })); at(7.95, () => S.fx('trinco', { v: .7 })); at(8.0, () => S.fx('range', { v: .5, rate: 1.4 }));
      eyes('augusto', 'celeste'); eyes('celeste', 'augusto'); eyes('conviva1', 'dama1'); eyes('dama1', 'conviva1'); eyes('conviva3', 'dama3'); eyes('conviva4', 'otavio'); eyes('dama4', 'otavio'); eyes('otavio', 'conviva4'); gaze('conviva2', 3.9, .8, -3.2); gaze('lia', -1.2, 1.25, -.75); gaze('dama2', -1.2, 1.4, -.5); gaze('barros', -2.35, .85, -5.05);
      at(3.4, () => eyes('otavio', 'dama4')); at(4.9, () => eyes('otavio', 'conviva4')); at(8.0, () => A_('lia').mo.express('surprised')); at(9.0, () => { A_('lia').mo.express('angry'); }); at(9.35, () => gaze('barros', -1.0, 1.5, -1.6)); at(9.95, () => gaze('barros', -6, 1.4, -4.9)); at(10.4, () => gaze('barros', -2.35, .85, -5.05)); at(11.3, () => { A_('barros').mo.express('happy'); }); at(10.98, () => gaze('barros', -2.0, 1.5, -2.7)); at(12.35, () => A_('barros').mo.express('surprised'));
      at(.4, () => A_('otavio').mo.talk(3.9)); at(4.45, () => { for (const id of ['otavio', 'conviva4', 'dama4']) A_(id).mo.talk(3.2, mouthLaugh(() => s_ + id.length)); }); at(8.1, () => A_('lia').mo.talk(1.2));
    },
    ride: rail([[0, [-3.4, 2.15, 5.6], [-2.7, 1.40, 1.4], 48], [1.9, [-2.75, 1.66, 3.55], [-2.5, 1.36, 1.2], 42], [3.4, [-1.5, 1.56, 3.15], [-1.0, 1.40, 1.0], 42], [4.9, [-.15, 1.52, 2.45], [1.55, 1.36, .30], 40], [6.1, [-.32, 1.50, 1.05], [1.05, 1.36, -.40], 42], [6.65, [-.28, 1.48, .20], [.30, 1.32, -1.5], 43], [7.15, [.02, 1.45, -.75], [-1.15, 1.22, -2.0], 44], [7.75, [.40, 1.42, -1.25], [-1.2, 1.18, -.42], 42], [8.9, [.05, 1.42, -1.72], [-1.25, 1.16, -.45], 40], [10.2, [-1.92, 1.56, -2.28], [-2.62, 1.36, -4.45], 42], [13, [-2.02, 1.50, -2.78], [-2.68, 1.38, -4.50], 38]]),
    tick(s, dt) {
      this.ride(s); paint('#f0dba6', 1 - ss(.0, .5, s)); s_ = s; const N = W.room.nodes;
      // three couples, each with its own idea of the waltz
      dance(A_('augusto'), A_('celeste'), -2.55 + .30 * Math.sin(s * .55), 1.15 + .22 * Math.sin(s * .8), 2.0 + s * 1.0, dt, { P: .44 }); dance(A_('conviva1'), A_('dama1'), -4.8 + .3 * Math.sin(s * .5), -.4 + .3 * Math.cos(s * .6), .4 - s * .85, dt, { P: .44, phase: .3 }); dance(A_('conviva3'), A_('dama3'), 2.45 + .25 * Math.sin(s * .6), -1.25 + .2 * Math.cos(s * .5), 3.4 + s * .75, dt, { P: .5, phase: .6 });
      { const a = A_('conviva2'), A = body(a), b = s * 2.27; A.side = .05 * Math.sin(b * Math.PI); A.bend = .05 + .03 * Math.sin(b * 1.57); A.hr = .08 * Math.sin(b * 1.57); A.hp = -.05 + .05 * Math.sin(b * Math.PI); for (const [h, o, f] of [['L', 0, .5], ['R', 1.3, 1]]) { a.own[h].at[0] = .13 + .10 * Math.sin(s * 1.1 * f + o); a.own[h].at[1] = .860 + .022 * Math.abs(Math.sin(b * Math.PI * (h === 'R' ? 2 : 1))); } }
      // the joke, told wide; it is the teller who laughs first
      { const o = A_('otavio'), A = alive(o, s, 1), L = ss(4.2, 4.6, s) * ss(7.8, 6.8, s); follow(o, 'L', [[.0, POSES.say.tell], [.9, POSES.f_largo], [1.7, POSES.say.point], [2.5, POSES.f_largo], [3.3, POSES.say.shrug], [4.2, POSES.f_largo], [4.8, POSES.f_peito], [7.4, POSES.f_peito], [8, HANG]], s); A.twist += .16 * Math.sin(s * 1.9) * (1 - L); A.bend += .06 * ss(3.2, 4.1, s) * (1 - L); laugh(o, s, L * 1.1); const R = o.own.R; R.at[1] = 1.10 + .05 * Math.sin(s * 1.6) + .10 * L; feet_(o, .5);
        const c = A_('conviva4'), C = alive(c, s, 4), F = ss(4.55, 5.0, s) * ss(8, 7, s); follow(c, 'R', [[0, HANG], [1.4, HANG], [2.2, POSES.f_peito], [4.3, POSES.f_peito], [5.2, { ...HANG, at: [.17, .66, .20], hand: [-.1, -.6, .8], palm: [-.2, -.7, -.6] }], [9, HANG]], s); follow(c, 'L', [[0, POSES.hip], [4.4, POSES.hip], [5.0, POSES.f_peito], [9, HANG]], s); C.hp += .07 * Math.max(0, Math.sin(s * 3.2)) * (1 - F); laugh(c, s + .3, F, .9);
        const d = A_('dama4'); alive(d, s, 2); laugh(d, s + .7, ss(4.7, 5.1, s) * ss(8, 7, s), .15); follow(d, 'L', [[0, POSES.hip], [4.3, POSES.hip], [4.9, { ...POSES.f_boca, curl: .25 }], [9, POSES.hip]], s); }
      // Severino crosses the room as if the floor belonged to the glasses
      { const v = P.severino, a = v.actor; walk(a, [[2.9, 2.35], [1.0, 2.18], [-1.6, 2.12], [-3.6, 2.6], [-5.2, 2.2], [-7.2, 2.1]], 1.35, dt, v.road); const A = a.speed > .2 ? body(a) : alive(a, s, 7); A.bend = -.05; A.hp = -.04; A.twist = -.08; a.own.R.at[1] = 1.155 + .006 * Math.sin(s * 9); if (s > 1.7 && s < 3.0) gaze('severino', -2.6, 1.35, 1.1); else v.gaze = null; }
      // Lia against the tripod: it gives, she catches it
      { const l = A_('lia'), A = alive(l, s, 5, 1.1), f = ss(7.35, 7.95, s) * (1 - ss(8.0, 8.7, s)), j = (Math.sin(s * 11) * .5 + Math.sin(s * 17) * .5) * ss(5.6, 6.2, s) * (1 - ss(7.2, 7.4, s)) + .5 * Math.sin(s * 19) * ss(8.7, 8.9, s) * ss(9.8, 9.3, s), T = N.tripe.rotation; T.z = .020 * j + .30 * f; T.x = -.10 * f; const X_ = -1.2 - 1.31 * Math.sin(T.z), Y_ = 1.27 * Math.cos(T.z), Z_ = -.665 + 1.27 * Math.sin(T.x);
        l.root.position.x = -1.2 - .30 * f; l.root.position.z = -.14 + .02 * j; feet_(l, .26); A.bend += .10 + .14 * f + .03 * j; A.side -= .16 * f; A.y -= .012 + .05 * f; A.roll += .04 * j; A.sh = .5 * f + .12; A.hr += .10 * Math.sin(s * 2.1);
        const h = (k, x, y) => { const o = l.own[k]; o.at = near(l, k, X_ + x, Y_ + y, Z_ + .10); }; h('L', -.105, -.03); h('R', .105, -.06); }
      // the lady who has been ready since eight o'clock
      { const d = A_('dama2'); alive(d, s, 6, 1.2); d.mo.state.act.twist += .25 * Math.sin(s * .9); follow(d, 'R', [[0, POSES.clasp.R], [5.8, POSES.clasp.R], [6.6, POSES.f_cabelo], [7.7, POSES.f_cabelo], [8.4, POSES.hip]], s); follow(d, 'L', [[0, POSES.clasp.L], [8.6, POSES.clasp.L], [9.3, POSES.hip]], s); }
      // the inspector and the plate of brigadeiros
      { const b = A_('barros'), A = alive(b, s, 3, 1.1), g = ss(10.35, 10.95, s) * (1 - ss(11.0, 11.45, s)), t0 = near(b, 'R', -2.47, 1.00, -4.93), to = { at: t0, hand: [-.10, -.42, .90], palm: [-.15, -.90, -.42], curl: [.50, .60, .9, 1], thumb: .6, pole: [.60, -.60, -.5] };
        turn(b, s < 11.2 ? D(128) : D(24), dt, 2.4); feet_(b, .34); A.pitch += .17 * g; A.bend += .22 * g; A.twist += .22 * g; A.sh += .35 * ss(9.2, 9.5, s) * (1 - ss(10.9, 11.4, s)); follow(b, 'R', [[0, POSES.hands.R], [9.6, POSES.hands.R], [10.35, { ...HANG, at: [.20, .98, .20], hand: [0, -.3, .95], palm: [-.4, -.9, 0] }], [10.95, to], [11.55, POSES.f_boca], [11.85, POSES.f_boca], [12.45, POSES.hands.R]], s); follow(b, 'L', [[0, POSES.hands.L], [9.2, POSES.hands.L], [10.2, HANG], [11.4, HANG], [12.2, POSES.hands.L]], s);
        props.sweet(b, s > 10.92 && s < 11.62); if (s > 11.62 && !P.barros.ate) { P.barros.ate = 1; b.mo.talk(3, () => [.10 + .12 * Math.abs(Math.sin(s_ * 9)), -.3, 0, 0, 0, 0]); } if (s > 12.3) { A.pitch -= .03; A.sh += .5 * ss(12.3, 12.5, s); } }
      placed();
    }, leave() { P.barros && (P.barros.ate = 0); for (const p of Object.values(P)) { relax(p.actor); p.actor.speed = p.actor.turn = 0; } },
  }, {
  // ---------- 3. the photograph ----------
    dur: 5, async enter() {
      await set('salao', { lia: [-1.12, -.16, 180, 'stand', 'happy'], celeste: [-2.45, -2.18, 4, 'clasp', 'happy'], otavio: [-.40, -2.22, -4, 'glass', 'happy'], barros: [1.75, -2.0, -95, 'stand', 'surprised'], conviva1: [-4.4, -.8, 0, 'stand', 'happy'], dama1: [-4.4, -.4, 180, 'stand', 'happy'], conviva4: [-2.75, .62, 150, 'stand', 'happy'], dama4: [-3.25, .35, 130, 'glass', 'happy'], dama2: [-2.35, 1.15, 160, 'clasp', 'happy'] });
      hide('tex_foto', 'tex_vale'); gaze('lia', -1.2, 1.4, -2.2); for (const id of ['celeste', 'otavio', 'barros']) gaze(id, -1.2, 1.40, -.70); for (const id of ['conviva4', 'dama4', 'dama2']) gaze(id, -1.2, 1.4, -2.2); eyes('conviva1', 'dama1'); eyes('dama1', 'conviva1');
      at(.9, () => eyes('celeste', 'otavio')); at(1.7, () => gaze('celeste', -1.2, 1.40, -.70)); at(2.75, () => { const d = S.speak('lia', SHOUT); A_('lia').mo.talk(d ? d + .2 : 1.4, d ? S.mouth : null); say(SHOUT); }); at(3.1, () => eyes('otavio', 'barros')); at(3.75, () => gaze('otavio', -1.2, 1.40, -.70)); at(3.2, () => A_('barros').mo.express('happy')); at(3.0, () => S.fx('louca', { v: .25 }));
      at(4.42, () => { S.fx('trinco', { v: .9 }); S.fx('vidro', { v: .8, rate: 1.5, late: .02 }); S.music(null, .12); S.near(false); hushAll(.12); say(''); });
    },
    tick(s, dt) {
      const wide = s < 2.3; if (wide) look([mix(1.35, 1.10, s / 2.4), 1.52, mix(-.72, -.92, s / 2.4)], [-1.45, 1.12, -1.22], 46); else look([-1.20, 1.44, mix(-.72, -.80, ss(2.4, 4.4, s))], [-1.20, 1.37, -2.25], 50); paint('#fffdf6', ss(4.38, 4.45, s)); s_ = s;
      dance(A_('conviva1'), A_('dama1'), -4.5, -.6 + .2 * Math.sin(s), 1 - s * .9, dt, { P: .44 });
      // closer, closer!
      { const l = A_('lia'), A = alive(l, s, 5, .7), w = ss(.0, .25, s) * ss(1.75, 1.45, s), q = Math.sin(s * 13) * w, V = POSES.f_vem, W_ = { ...V, at: [V.at[0] - .10 * q, V.at[1] + .02 * q, V.at[2]] }, N_ = { at: near(l, 'R', -1.08, 1.24, -.555), hand: [-.10, .10, .98], palm: [-.95, 0, -.1], curl: .5, thumb: .4, pole: [.7, -.6, -.2] }, M_ = { ...N_, at: near(l, 'L', -1.32, 1.24, -.555) }; feet_(l, .36); follow(l, 'L', [[-.4, HANG], [.15, W_], [1.5, W_], [2.1, M_]], s); follow(l, 'R', [[-.9, W_], [1.5, W_], [2.1, N_]], s); A.twist += .10 * q; A.bend += .05 * w + .16 * ss(1.6, 2.1, s); l.root.visible = wide; }
      // they shuffle together, sideways, without letting go of the smile
      { const c = A_('celeste'), o = A_('otavio'), k = ss(.3, 2.1, s); c.root.position.x = mix(-2.45, -1.78, k); o.root.position.x = mix(-.40, -1.22, k); const C = alive(c, s, 2, 1); C.hr += .07 * ss(2.4, 2.9, s); C.sh += .3 * ss(3.0, 3.2, s) * ss(3.7, 3.4, s); feet_(c, .30); feet_(o, .28); const A = alive(o, s, 8, 1); A.side += .06 * ss(2.4, 2.8, s); follow(o, 'L', [[0, HANG], [.7, POSES.f_largo], [2.0, POSES.f_largo], [2.7, HANG]], s); o.own.R.at[1] = 1.10 + .14 * ss(3.3, 3.8, s); laugh(o, s, .35 * ss(3.2, 3.5, s)); }
      // and the one who was busy with something arrives in time
      { const v = P.barros, b = v.actor, go_ = walk(b, [[1.75, -2.0], [.3, -2.08], [-.60, -2.22]], 1.9, s > 1.75 ? dt : 0, v.road), A = body(b); if (!go_) { turn(b, D(-6), dt, 6); feet_(b, .20); v.in ??= s; const u = s - v.in; A.y = -.035 * Math.exp(-u * 5); A.bend = -.10 * ss(.35, .7, u) + .12 * Math.exp(-u * 4); A.sh = .4 * Math.exp(-u * 3); A.hp = -.05 * ss(.4, .8, u); follow(b, 'L', [[0, HANG], [.55, POSES.f_peito]], u); follow(b, 'R', [[0, HANG], [.6, POSES.hip]], u); b.own.L.w = b.own.R.w = ss(0, .45, u); } if (s > 3.4 && !v.chew) { v.chew = 1; b.mo.talk(2, () => [.05 + .06 * Math.abs(Math.sin(s_ * 10)), -.35, 0, 0, 0, 0]); } }
      { const c = A_('conviva4'); alive(c, s, 4); laugh(c, s, .5); alive(A_('dama4'), s, 1); const d = A_('dama2'); alive(d, s, 6); const k = Math.abs(Math.sin(s * 7)); follow(d, 'R', [[0, POSES.f_palmas.R], [9, POSES.f_palmas.R]], s); follow(d, 'L', [[0, POSES.f_palmas.L], [9, POSES.f_palmas.L]], s); d.own.L.at[0] = d.own.R.at[0] = .045 + .08 * k; }
      placed();
    }, leave() { if (P.barros) P.barros.in = P.barros.chew = undefined; for (const p of Object.values(P)) { relax(p.actor); p.actor.speed = p.actor.turn = 0; } },
  }, {
  // ---------- 4. the library, while nobody is looking ----------
    dur: 11.2, async enter() {
      W.dark = true; S.still = true; await set('biblioteca', { augusto: [3.40, -.42, 90, 'f_cofre', 'neutral'] }); W.shared.power.value = 0; W.beam = { p: [0, 0, 0], d: [0, 0, 1], w: 0 }; hide('item_brinco', 'item_pratinho', 'tex_carta', 'item_xicara', 'tex_jornal'); S.room('biblioteca'); S.music(null, .1); clip('festa', { v: .9, hz: 380, loop: true }); /* the party goes on behind the wall */ W.room.group.add(shade.w); props.safe(W.room.nodes.cofre_porta);
      for (const n of ['quadro', 'cofre_porta']) keep(W.room.nodes[n], 'rotation'); W.flash(1.15); at(.5, () => W.flash(1)); at(.45, () => { S.thunder(1); S.fx('trovao', { v: .7, air: 0, late: .3 }); }); at(1.55, () => W.flash(.85)); at(2.7, () => S.fx('range', { v: 1.2, rate: .8 }));
      for (const [s, r] of [[4.9, 1], [5.2, 1.1], [5.75, .95], [6.15, 1.05]]) at(s, () => S.fx('trinco', { v: 1.1, rate: 1.5 * r })); at(6.75, () => S.fx('tranca', { v: 1.4 })); at(7.0, () => S.fx('range', { v: .9, rate: 1.1 })); at(9.35, () => S.fx('perola', { v: 1.1, rate: .8 }));
    },
    tick(s, dt) {
      const N = W.room.nodes, a = who('augusto').actor, wide = s < 2.75, first = s < 1.5; a.root.visible = true; paint('#fffdf6', 1 - ss(0, .7, s)); shade.w.visible = wide; const U = shade.w.material.uniforms; U.k.value = W.shared.flash.value > .02 ? clamp(W.shared.flash.value * 2.4) : 0;
      if (wide) { body(a); if (first) { a.root.position.set(-.95 + s * .95, 0, 30); a.heading = 1.15; a.speed = .95; hand(a, 'R', HANG, { ...HANG, at: [.20, 1.02, .30], hand: [0, .1, 1] }, ss(.2, 1.2, s)); } else { a.root.position.set(-.05 + .10 * ss(1.5, 2.6, s), 0, 30); a.heading = 1.0; a.speed *= Math.exp(-dt * 5); a.mo.state.act.pitch = .10 * ss(1.5, 2.4, s); hand(a, 'R', { ...HANG, at: [.20, 1.02, .30], hand: [0, .1, 1] }, { at: [.20, 1.50, .42], hand: [-.2, .6, .78], palm: [-.6, -.6, .4], curl: [.2, .35, .5, .6], thumb: .1, pole: [.6, -.6, -.4] }, ss(1.5, 2.3, s)); } tall(first ? 0 : 1); W.beam = { p: first ? [-2.4, 2.9, -1.9] : [-1.4, 2.9, -2.4], d: first ? [6.5, -1.0, 1.9] : [5.6, -1.0, 2.3], w: -11 * W.shared.flash.value }; look([-.6 + s * .10, 1.25, 1.75 - s * .05], [4.17, 1.95, -.25], 46); W.candles = null; }
      else {
        W.beam.w = 0; if (s - dt < 2.75) { relax(a); a.speed = 0; own(a, 'f_cofre'); a.root.position.set(3.30, 0, .0); a.own.R.at = [.16, 1.45, .46]; } a.heading = Math.PI / 2; const q = ss(6.6, 8.6, s); look([mix(mix(3.42, 3.48, ss(2.7, 6.6, s)), 3.86, q), mix(1.84, 1.80, q), mix(mix(.50, .40, ss(2.7, 6.6, s)), .16, q)], [mix(4.17, 4.30, q), mix(1.66, 1.555, q), -.20], mix(mix(46, 38, ss(3.6, 5.4, s)), 47, q)); a.own.R.at[2] = mix(.46, .55, q);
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
    dur: 16.4, async enter() {
      const R = (g, r) => [-1.2 + Math.sin(g * D2R) * r, -3.35 + Math.cos(g * D2R) * r, g + 180], L = { otavio: [...R(78, 1.24), 'f_palmas', 'happy'], conviva1: [...R(41, 1.42), 'f_palmas', 'happy'], dama2: [...R(8, 1.50), 'f_palmas', 'happy'], conviva2: [...R(-24, 1.42), 'f_palmas', 'happy'], lia: [...R(-58, 1.30), 'f_palmas', 'happy'], dama1: [...R(-90, 1.36), 'f_palmas', 'happy'], celeste: [...R(-124, 1.22), 'f_palmas', 'happy'], barros: [...R(126, 1.20), 'f_palmas', 'happy'], severino: [2.1, -2.6, -110, 'hands', 'neutral'] };
      W.dark = true; await set('salao', L); W.shared.power.value = 0; W.beam = { p: [0, 0, 0], d: [0, 0, 1], w: 0 }; S.room('salao'); S.still = true; S.music(null, .1); hide('tex_foto', 'tex_vale'); show('festa_velas'); show('festa_cadeira'); W.candles = [-1.2, 1.22, -3.35, 5.2]; song = clip('parabens', { v: 1.15 });
      for (const id in L) gaze(id, -1.2, 1.12, -3.35); LINES.forEach(([s], i) => at(s, () => say('♪ ' + WORDS[i]))); at(14.4, () => say('')); at(7.4, () => { gaze('celeste', -9, 1.5, -4.2); who('celeste').actor.mo.express('nervous'); }); at(9.6, () => { gaze('lia', -1.2, 1.2, -4.5); who('lia').actor.mo.express('surprised'); }); at(8.9, () => gaze('dama1', -1.2, 1.2, -4.5)); at(12.2, () => { gaze('otavio', -1.2, 1.2, -4.5); who('otavio').actor.mo.express('surprised'); }); at(14.6, () => { gaze('barros', -1.2, 1.2, -4.5); who('barros').actor.mo.express('surprised'); });
    },
    ride: rail([[0, [.55, 1.95, -.55], [-1.2, 1.18, -3.35], 44], [3.4, [.10, 1.75, -1.25], [-1.2, 1.18, -3.35], 42]]),
    tick(s, dt) {
      const flick = .97 + .03 * Math.sin(s * 9.3) * Math.sin(s * 5.1); W.shared.power.value = 0; W.candles[3] = 5.2 * flick;
      if (s < 3.45) this.ride(s); else if (s < 9.9) { const g = mix(84, -128, ss(3.3, 10.2, s)) * D2R, d = 1.3; look([-1.2 - Math.sin(g) * .16, 1.56, -3.35 - Math.cos(g) * .16], [-1.2 + Math.sin(g) * d, 1.50, -3.35 + Math.cos(g) * d], 46); }
      else { const u = ss(9.9, 15.6, s); look([mix(-.88, -.40, u), mix(1.80, 1.90, u), mix(-1.45, -2.05, u)], [mix(-1.12, -1.12, u), mix(1.12, .90, u), -4.4], mix(44, 35, u)); for (const k of ['dama2', 'conviva2', 'conviva1']) who(k).actor.root.visible = false; }
      let note = null; for (const n of NOTES) if (s >= n[0] - .02 && s < n[0] + n[1]) note = n;
      for (const [id, p] of Object.entries(P)) { const a = p.actor, sings = s > .25 && s < LAST[id]; if (sings && !a.sing) { a.sing = 1; a.mo.talk(LAST[id] - s, () => { const f = clamp((t - note_[0]) / note_[1]); return [note_[1] ? (.30 + .55 * Math.sin(Math.PI * Math.pow(f, .55))) * (id === 'barros' ? 1.25 : 1) : 0, note_[2], 0, 0, 0, 0]; }); }
        const n = id.length * 1.7 + id.charCodeAt(1), A = alive(a, s, n, mix(.6, 1.1, ss(LAST[id] - .4, LAST[id] + .6, s))), late = id === 'barros' ? .32 : 0, beat = (s - .30) / (BEAT * 3) - late, up = ss(.1, .6, s) * (1 - ss(LAST[id] - .2, LAST[id] + .5, s)); groove(a, beat, 1.25 * up); feet_(a, BEAT * 3);
        if (a.pose === 'f_palmas') { const stop = LAST[id] + (id === 'barros' ? .55 : .15), down = ss(stop, stop + .9, s), c = Math.abs(Math.sin(Math.PI * beat)) ** .6, clap = q => ({ ...q, at: [.042 + .125 * c, 1.10 + .03 * c, q.at[2]], hand: [-.10, .72, .68], palm: [-.99, 0, -.1], curl: [.06, .05, .07, .10], thumb: .02 }), F_ = POSES.f_palmas, rest = id === 'barros' ? POSES.hands : /dama|celeste|lia/.test(id) ? POSES.clasp : { L: HANG, R: HANG };
          if (id === 'otavio') { const b_ = Math.PI * beat, big = { at: [.27 + .10 * Math.cos(b_), 1.27 + .12 * Math.abs(Math.sin(b_)), .33], hand: [-.05, .55, .83], palm: [-.55, -.80, .2], curl: [.12, .3, .45, .5], thumb: .3, pole: [.75, -.6, -.2] }; hand(a, 'R', big, rest.R, down); hand(a, 'L', { ...big, at: [.25 + .08 * Math.cos(b_), 1.20 + .10 * Math.abs(Math.sin(b_)), .32] }, rest.L, down); A.bend -= .05 * up; A.twist += .14 * Math.sin(b_ * .5) * up; } else { hand(a, 'R', clap(F_.R), rest.R, down); hand(a, 'L', clap(F_.L), rest.L, down); }
          // silence arrives in the body first: it stops, it rises a little, it looks round for an answer
          A.sh += .45 * ss(stop - .1, stop + .25, s) * ss(stop + 1.6, stop + .6, s); A.bend -= .05 * down; A.hy += .30 * Math.sin((s - stop) * 1.5) * ss(stop + .8, stop + 1.4, s) * (id === 'barros' ? 0 : 1); if (id === 'barros') { A.bend += .13 * up; A.hp += .05 * up; A.hr += .10 * Math.sin(beat * Math.PI * .5) * up; } }
        a.light([{ p: [-1.2, 1.25, -3.35], power: 1.12, kind: 'warm' }], dt); a.fig.own.dim.value = clamp(1.02 - .20 * (Math.hypot(p.at[0] + 1.2, p.at[2] + 3.35) - 1.1)) * flick; a.fig.own.warmth.value = .95; }
      note_ = note ? [note[0], note[1], NOTES.indexOf(note) % 3 === 0 ? .7 : .15] : [0, 0, 0]; paint('#0c0907', Math.max(1 - ss(0, .5, s), ss(16.05, 16.36, s)));
    }, leave() { for (const p of Object.values(P)) { p.actor.sing = 0; relax(p.actor); } W.candles = null; },
  }, {
  // ---------- 6. the library again ----------
    dur: 7.4, async enter() {
      W.dark = true; const R = await W.getRoom('biblioteca'), d = R.META.people[0]; await set('biblioteca', { augusto: [d.at[0], d.at[2], d.yaw, 'sleep', 'sleep'], severino: [2.06, 5.15, 180, 'stand', 'neutral'] }); W.shared.power.value = 0; hide('item_brinco', 'alem_hall'); S.room('biblioteca'); S.still = true; S.music(null, .1); W.beam = { p: [2.0, 1.75, 5.2], d: [.36, -.19, -1], w: 0 };
      const N = W.room.nodes; for (const n of ['quadro', 'cofre_porta', 'porta_hall_a']) keep(N[n], 'rotation'); N.quadro.rotation.y = -2.0; N.cofre_porta.rotation.y = -1.35; at(.45, () => S.fx('trinco', { v: .8 })); at(.65, () => S.fx('porta', { v: .8 })); at(2.30, () => { gaze('severino', 4.17, 1.6, -.2); A_('severino').mo.express('surprised'); }); at(3.75, () => { W.flash(.9); S.thunder(.9); }); at(4.85, () => clip('ronco', { v: 1.3 })); props.halo(W.room);
    },
    tick(s, dt) {
      const N = W.room.nodes, o = ss(.6, 2.1, s), v = who('severino').actor, g = who('augusto').actor; { const go_ = walk(v, [[2.06, 5.15], [2.0, 3.72]], 1.0, s > .75 ? dt : 0, P.severino.road), A = body(v), f = ss(2.32, 2.50, s), h = ss(3.3, 2.6, s); if (!go_) { feet_(v, .3); v.root.position.z = 3.76 + .16 * f; } A.pitch = -.07 * f * (.4 + .6 * h); A.bend = -.06 * f; A.sh = .8 * f * (.4 + .6 * h); A.y = -.02 * f * h; follow(v, 'L', [[0, { ...HANG, at: [.17, 1.05, .38], hand: [0, .4, .9], palm: [0, -.5, .8] }], [1.5, { ...HANG, at: [.24, 1.05, .36], hand: [0, .4, .9], palm: [0, -.5, .8] }], [2.3, HANG], [2.75, { ...POSES.f_boca, curl: .22 }]], s); follow(v, 'R', [[0, HANG], [2.35, HANG], [2.65, { ...HANG, at: [.30, .92, .16], hand: [.2, -.5, .8], palm: [-.2, -.9, 0] }]], s);
        const B = body(g), z = (s - 4.85) * 2.2, i_ = Math.sin(z); B.bend = .050 * i_; B.sh = .3 * i_; B.hp = -.16 * i_ - .08; B.hr = .10 + .06 * Math.sin(z * .5); B.side = .02 * Math.sin(z * .5); B.y = .004 * i_; }
      N.porta_hall_a.rotation.y = 98 * D2R * o; W.shared.power.value = 0; W.beam.w = 4.2 * o; W.beam.d = [mix(-.12, .36, o), -.30, -1]; props.glow(o); v.fig.own.dim.value = .05; g.fig.own.dim.value = mix(.30, .55, ss(4.6, 5.1, s));
      if (s < 4.65) { const u = ss(2.45, 4.0, s); look([mix(-1.5, 1.7, u), mix(1.05, 1.50, u), mix(-1.9, -1.0, u)], [mix(2.0, 4.1, u), mix(1.25, 1.55, u), mix(3.2, -.2, u)], mix(44, 34, u)); W.torch = u > .5 ? [3.98, 1.62, -.02] : null; W.shared.torch.value.w = .75 * u; }
      else { W.torch = null; const u = ss(4.65, 7.4, s); look([mix(-.55, -.62, u), 1.22, mix(1.75, 1.68, u)], [-1.95, .98, .62], 40); W.beam.p = [1.9, 1.9, 3.3]; W.beam.d = [-1.3, -.25, -.9]; }
      paint('#0c0907', Math.max(1 - ss(0, .35, s), ss(6.9, 7.35, s)));
    }, leave() { W.torch = null; for (const p of Object.values(P)) { relax(p.actor); p.actor.speed = p.actor.turn = 0; } },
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

  // ---------- the scenes between chapters ----------
  const pass = createPassages({ W, S, set, look, rail, at, paint, say, hide, show, keep, gaze, eyes, A_, P, clip, placed, feet_ });

  // ---------- the projector ----------
  let reel = SCENES, town_ = 0;
  async function go(i) { reel[scene]?.leave?.(); hushAll(); say(''); cue = []; W.mask = null; scene = i; t = 0; if (i >= reel.length) return end(); busy = true; await reel[i].enter(); busy = false; W.sync = true; if (over) restore(); }
  function end() { if (over) return; over = true; reel[scene]?.leave?.(); pass.clear(); W.town = town_; hushAll(.3); S.shut(); say(''); restore(); props?.clear(); W.mask = W.beam = W.candles = W.lead = W.torch = null; W.shared.torch.value.w = 0; W.shared.beamP.value.w = 0; W.staged = false; W.dark = S.still = false; for (const p of W.people) { relax(p.actor); p.gaze = null; p.actor.speed = p.actor.turn = 0; p.actor.mo.talk(0); } S.far(15000); on = false; skip.hidden = true; document.body.classList.remove('film'); finish?.(); }
  async function run(from) { town_ = W.town; on = true; over = false; scene = -1; document.body.classList.add('film'); const done = new Promise(r => { finish = r; }); await go(from); return done; }
  const F = {
    get on() { return on; }, SCENES, get t() { return t; }, get scene() { return scene; },
    /** loads all it needs while the title is on the screen */
    stock: () => stocked ||= (async () => { await W.stock(SETS, CAST); if (!props) { props = filmProps(W); stains(); } S.reel('parabens', 'festa', 'ronco'); S.cast('filme'); })().catch(e => { stocked = null; throw e; }), get ready() { return !!props; },
    /** Plays it. Resolves when it is over or somebody had enough. */
    async play(from = 0) { await F.stock(); reel = SCENES; S.cast('filme'); return run(from); },
    passages: pass, get reel() { return reel; },
    /** the scene a closed case leaves behind; `ready` is told when it is about to begin */
    async pass(id, fallen, ready, from = 0) { const Q = pass.of(id, fallen); await W.stock(Q.sets, Q.cast); reel = Q.scenes; S.cast('passagens'); S.reel('sino', 'palmas', 'apito'); ready?.(); await run(from); },
    go, skip() { if (on && !busy) { end(); } },
    /** the button to leave comes with the first touch */
    ask() { if (!on) return; skip.hidden = false; clearTimeout(F.timer); F.timer = setTimeout(() => { skip.hidden = true; }, 3500); },
    tick(dt) { if (!on || busy) return; if (W.sync) { W.sync = false; } else t += dt; const C = reel[scene]; if (t >= C.dur) { go(scene + 1).catch(e => { console.error(e); busy = false; end(); }); return; } for (let i = 0; i < cue.length; i++) if (t >= cue[i][0]) cue.splice(i--, 1)[0][1](); C.tick(t, dt); },
    /** once everybody stands where they stand: what they hold, and their shadows */
    after() { if (on && !busy) { reel === SCENES ? props.follow() : pass.follow(); } },
  };
  skip.addEventListener('click', e => { e.stopPropagation(); S.click(); F.skip(); });
  return F;
}
