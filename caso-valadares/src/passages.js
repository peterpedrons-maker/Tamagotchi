// The scenes between chapters. Each closed case leaves one behind: how it ended (one way when the right person was named, another when
// not) and, whatever happened, a little of what comes next. Nobody explains anything. In every one of them somebody does a small kindness.
import * as THREE from 'three';
import { POSES } from './engine/poses.js';
import { passProps } from './engine/pass-props.js';
import { riders } from './data/riders.js';
import { alive, laugh, walk, turn, body, relax, follow, near, HANG, ss, mix, clamp } from './engine/acts.js';
const V3 = THREE.Vector3, D = d => d * Math.PI / 180, IN = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);

const PRAY = { at: [.050, .800, .250], hand: [-.62, -.30, .72], palm: [-.25, -.93, -.25], curl: [.45, .5, .55, .6], thumb: .3, pole: [.62, -.70, -.3], lift: 1.5 };
Object.assign(POSES, {
  p_banco: { seat: { lap: true, y: .555, z: -.06, lean: .16, feet: [.11, .30], curl: .10, head: [.34, 0, 0] }, L: { ...PRAY }, R: { ...PRAY, at: [.045, .830, .270] } },
  p_manta: { busy: 'LR', L: { at: [.150, 1.035, .300], hand: [-.55, -.02, .83], palm: [.05, .99, .05], curl: .22, thumb: .1, pole: [.70, -.70, -.2] }, R: { at: [.150, 1.035, .300], hand: [-.55, -.02, .83], palm: [.05, .99, .05], curl: .22, thumb: .1, pole: [.70, -.70, -.2] } },
});
// attitudes of a hand: [direction of the fingers, where the palm looks, curl, thumb]
const REACH = { hand: [-.05, -.12, .99], palm: [-.45, -.88, .05], curl: [.30, .34, .42, .5], thumb: .3, pole: [.62, -.70, -.3] }, PINCH = { hand: [-.25, .02, .97], palm: [-.80, -.58, 0], curl: [.62, .72, .95, 1.05], thumb: .72, pole: [.62, -.74, -.2] }, GIVE = { hand: [-.10, .06, .99], palm: [-.70, .70, .05], curl: [.45, .50, .55, .6], thumb: .5, pole: [.55, -.80, -.2] }, FLAT = { hand: [-.12, -.10, .98], palm: [-.05, -.99, -.10], curl: .10, thumb: .15, pole: [.72, -.62, -.2] };
const TELL = { barros: 1 };

/** K: the tools of the film (film.js). Returns, for a closed case, the scenes to be shown, their sets and their people. */
export function createPassages(K) {
  const { W, S, set, look, rail, at, paint, say, hide, show, keep, gaze, eyes, A_, P, clip, placed, feet_ } = K; let N = null, st = {}; const p_ = () => N, v = new V3(), u = new V3();
  /** a hand sent to a point of the world with one of the attitudes above */ const to = (a, s, x, y, z, H = REACH) => ({ ...H, at: near(a, s, x, y, z) });
  const line = (id, text, on = true) => { const d = S.speak(id, text); if (on) A_(id).mo.talk(d ? d + .15 : 1.6, d ? S.mouth : null); say(text); st.quiet = (d || 1.8) + .7; };
  const mood = (id, m) => A_(id).mo.express(m), props = () => { N ||= passProps(W); N.clear(); st = {}; return N; };
  const fadeIn = (s, d = .7) => paint('#0c0907', 1 - ss(0, d, s)), fade = (s, dur, d = .7) => paint('#0c0907', Math.max(1 - ss(0, .6, s), ss(dur - d, dur - .05, s)));
  const dark = on => { W.dark = on; W.beam = on ? { p: [0, -5, 0], d: [0, -1, 0], w: 0 } : null; if (on) W.shared.power.value = 0; }, sun = x => { W.daylight(x, true); };
  const hats = () => { const h = N.hat('chapeu', .42, 12); N.each(() => { if (P.alguem) { h.visible = P.alguem.actor.root.visible; N.wear(h, P.alguem.actor, .148, .012, -.02); } }); return h; };
  /** the man nobody looks at: calm, hands that finish what they begin */ const calm_ = (s, n = 3) => alive(A_('alguem'), s, n, .8);
  /** what goes from one hand to another: carried by `a`, then by `b` from the instant `t0` */
  const handed = (o, a, sa, b, sb, clock, t0, place) => N.each(() => { const s = clock(), k = ss(t0 - .10, t0 + .22, s); N.pinch(a, sa, v); N.pinch(b, sb, u); o.position.copy(v).lerp(u, k); place?.(o, k); });
  const clear = () => { N?.clear(); for (const p of Object.values(P)) { relax(p.actor); p.actor.speed = p.actor.turn = 0; } dark(false); sun(0); say(''); };
  const hush = s => { if (st.quiet && (st.quiet -= st.dt || 0) <= 0) { st.quiet = 0; say(''); } };
  /** wraps a scene: everything that has to happen in all of them */
  const scene = o => ({ ...o, leave: () => { o.leave?.(); clear(); }, tick(s, dt) { st.dt = dt; st.s = s; o.tick(s, dt); hush(s); placed(); } });

  // ================= 1. the corner piece =================
  const fatia = scene({
    dur: 11.2, async enter() {
      await set('jantar', { barros: [.80, -1.10, 6, 'mesa', 'happy'], celeste: [0, -1.02, 0, 'mesa', 'happy'], otavio: [1.60, -1.09, 0, 'mesa', 'happy'], lia: [-.80, -1.24, -10, 'mesa', 'happy'], severino: [3.5, -2.10, -90, 'f_bandeja', 'neutral'] });
      props(); hide('lugar'); S.room('jantar'); S.music('casa', .5); st.plate = N.plate(); st.fork = N.fork(); st.plate.rotation.y = -.5; st.tray = null;
      eyes('barros', 'celeste'); eyes('otavio', 'barros'); eyes('lia', 'barros'); gaze('celeste', .15, .80, -.50);
      at(.9, () => eyes('celeste', 'barros')); at(1.15, () => line('celeste', 'Esta é a da ponta.')); at(1.7, () => S.fx('arrasta', { v: .25, rate: 1.5 })); at(2.5, () => gaze('barros', .80, .82, -.50)); at(2.7, () => mood('barros', 'surprised')); at(3.6, () => mood('barros', 'happy'));
      at(4.75, () => line('celeste', 'Com garfo, inspetor.')); at(4.95, () => { eyes('barros', 'celeste'); mood('barros', 'nervous'); }); at(6.2, () => gaze('barros', .60, .80, -.55)); at(6.9, () => S.fx('louca', { v: .35 })); at(7.9, () => { S.fx('louca', { v: .25, rate: 1.2 }); gaze('barros', .8, .9, .6); }); at(8.95, () => { mood('barros', 'happy'); });
      for (const id of ['otavio', 'lia']) { at(5.7, () => A_(id).mo.talk(1.7, () => [.42 + .30 * Math.sin(st.s * 25), .1, 0, 0, 0, 0])); } at(9.4, () => { eyes('celeste', 'otavio'); eyes('otavio', 'celeste'); });
      N.each(() => { const s = st.s || 0, c = ss(1.55, 2.75, s), e = st.plate; e.position.set(mix(.17, .80, c), .7835, mix(-.50, -.53, c)); const b = A_('barros'), f = st.fork, T = v; if (s < 6.85) { f.position.set(.655, .788, -.560); f.rotation.set(0, .12, 0); } else { N.pinch(b, 'R', u); const m = b.head(new V3()); m.y -= .068; const mouth = ss(8.0, 8.75, s) * (1 - ss(9.35, 10.1, s)); T.set(.80, .855, -.53).lerp(m, mouth); f.position.copy(u); f.lookAt(T); const l = ss(6.85, 7.1, s); if (l < 1) f.position.lerp(new V3(.655, .788, -.560), 1 - l); } const bit = f.getObjectByName('bit'); bit.visible = s > 7.95 && s < 9.0; });
    },
    ride: rail([[0, [2.05, 1.62, 1.55], [.35, .98, -.75], 42], [3.0, [1.50, 1.38, .72], [.42, .98, -.86], 41], [3.05, [.60, 1.30, .42], [.70, .97, -.86], 40], [6.4, [.62, 1.26, .30], [.72, .99, -.88], 38], [8.6, [.46, 1.26, .34], [.76, 1.06, -.95], 34], [11.2, [-.55, 1.46, 1.02], [.62, 1.0, -.95], 41]]),
    tick(s, dt) {
      if (s < 3) this.ride(s); else this.ride(Math.max(3.05, s)); fade(s, this.dur);
      { const c = A_('celeste'), A = alive(c, s, 2, .5), k = ss(1.0, 1.55, s) * (1 - ss(2.8, 3.5, s)), x = N ? st.plate.position.x : 0; A.twist += .22 * ss(1.55, 2.75, s) * k; A.bend += .10 * k + .05 * ss(1.55, 2.75, s) * k; A.hr += .05; const H = { hand: [.42, -.10, .90], palm: [-.10, -.98, -.10], curl: .22, thumb: .2, pole: [.75, -.60, -.2] }, G = to(c, 'L', x - .115, .826, -.665, H); follow(c, 'L', [[0, POSES.mesa.L], [.9, POSES.mesa.L], [1.5, G], [2.75, G], [3.5, POSES.mesa.L], [4.6, POSES.mesa.L], [5.0, { ...POSES.say.point, at: [.20, 1.02, .36] }], [6.0, { ...POSES.say.point, at: [.20, 1.02, .36] }], [6.7, POSES.mesa.L]], s); }
      { const b = A_('barros'), A = alive(b, s, 3, .6), R0 = POSES.mesa.R, over = to(b, 'R', .775, 1.02, -.70, { ...REACH, hand: [-.05, -.62, .78] }), nearly = to(b, 'R', .785, .955, -.675, { ...REACH, hand: [-.05, -.66, .75] }), F = to(b, 'R', .675, .865, -.700, { ...PINCH, hand: [.02, -.48, .87] }), C = to(b, 'R', .735, .965, -.720, { ...PINCH, hand: [-.10, -.35, .93] }), M_ = { at: [.105, 1.10, .300], hand: [-.52, .52, .67], palm: [-.45, -.50, -.74], curl: [.62, .72, .95, 1.05], thumb: .72, pole: [.78, -.60, .1] };
        A.bend += .13 * ss(2.6, 4.2, s) * (1 - ss(8.0, 8.7, s)) + .06; A.sh += .5 * ss(4.95, 5.1, s) * (1 - ss(5.5, 6.2, s)); A.y += 0; follow(b, 'R', [[0, R0], [3.0, R0], [4.1, over], [4.7, nearly], [5.05, nearly], [5.55, over], [6.2, over], [6.8, F], [7.05, F], [7.6, C], [7.95, { ...C, at: [C.at[0], C.at[1] - .035, C.at[2] + .02] }], [8.7, M_], [9.3, M_], [10.2, C]], s); if (s > 9.0 && !st.chew) { st.chew = 1; b.mo.talk(3, () => [.05 + .06 * Math.abs(Math.sin(st.s * 9)), -.35, 0, 0, 0, 0]); } A.hp += .10 * ss(9.1, 9.6, s) * Math.sin(s * 5) * .4 - .06 * ss(9.1, 9.5, s); }
      { const o = A_('otavio'); alive(o, s, 8, .6); laugh(o, s, .6 * ss(5.6, 6.0, s) * (1 - ss(7.2, 7.9, s))); const l = A_('lia'); alive(l, s, 5, .6); laugh(l, s + .4, .45 * ss(5.7, 6.1, s) * (1 - ss(7.2, 7.9, s))); }
      { const m = P.severino, a = m.actor; walk(a, [[3.5, -2.10], [1.6, -2.18], [-1.4, -2.18], [-3.2, -2.0]], .75, dt, m.road); if (a.speed > .1) body(a); else alive(a, s, 7); }
    },
  });
  const cela = who => scene({
    dur: 9.4, async enter() {
      await set('cela', { [who]: [-.28, -2.37, 2, 'p_banco', 'sad'] }); props(); S.room('cela'); S.music(null, .6); const c = st.plate = N.plate(); c.position.set(.42, .4725, -2.44); c.rotation.y = .4; st.fork = N.fork(); st.fork.position.set(.545, .478, -2.42); st.fork.rotation.y = .1;
      gaze(who, -.1, .1, -1.2); at(.15, () => S.fx('tranca', { v: .9, rate: .8 })); at(.75, () => S.fx('trinco', { v: .5, rate: .7 })); at(3.2, () => gaze(who, .42, .50, -2.40)); at(6.6, () => gaze(who, .62, 2.1, -2.0)); at(8.0, () => gaze(who, -.1, .1, -1.2));
    },
    ride: rail([[0, [.315, 1.48, 2.05], [.02, .92, -2.4], 40], [4.6, [.315, 1.22, .35], [.05, .78, -2.4], 37], [9.4, [.315, 1.08, -.12], [.13, .74, -2.4], 34]]),
    tick(s) { this.ride(s); fade(s, this.dur, 1.1); const a = A_(who), A = alive(a, s * .7, 4, .45), g = ss(4.2, 5.0, s) * (1 - ss(5.5, 6.3, s)); A.bend += .05 + .10 * g; A.sh += .10; A.twist += .20 * g; A.hp += .10 * (1 - ss(3.1, 3.7, s)); follow(a, 'L', [[0, POSES.p_banco.L], [4.1, POSES.p_banco.L], [5.0, { at: [.33, .66, .16], hand: [.55, -.25, .80], palm: [-.2, -.95, 0], curl: .35, thumb: .3, pole: [.8, -.6, -.3] }], [5.5, { at: [.33, .66, .16], hand: [.55, -.25, .80], palm: [-.2, -.95, 0], curl: .45, thumb: .3, pole: [.8, -.6, -.3] }], [6.4, POSES.p_banco.L]], s); },
  });
  const carteiro = scene({
    dur: 8.6, async enter() {
      await set('praca', { carteiro: [-4.4, -1.8, 60, 'stand', 'neutral'], alguem: [2.05, 3.25, -142, 'stand'] }); props(); hats(); S.room('praca'); S.music('misterio', .8); S.far(9000); clip('sino', { v: .55 }); at(3.6, () => clip('sino', { v: .4 })); const c = st.cap = N.hat('bone', .50, 7); W.wild = 1;
      gaze('carteiro', 2.0, 1.4, 3.2); eyes('alguem', 'carteiro'); at(1.9, () => { mood('carteiro', 'surprised'); S.fx('pano', { v: .7, rate: .7 }); }); at(3.15, () => S.fx('pano', { v: .5, rate: 1.3 })); at(3.4, () => mood('carteiro', 'happy')); at(6.2, () => S.fx('pano', { v: .4 }));
      N.each(() => { const s = st.s || 0, a = A_('carteiro'), b = A_('alguem'); if (s < 1.9) { N.wear(c, a, .134, .010, -.03); st.from = c.position.clone(); st.q = c.quaternion.clone(); return; } const k = clamp((s - 1.9) / 1.25), give = ss(5.05, 5.35, s), on = ss(5.45, 6.15, s); N.pinch(b, 'R', v); if (k < 1) { c.position.copy(st.from).lerp(v, k * k * (3 - 2 * k) * .35 + k * .65); c.position.y += Math.sin(k * Math.PI) * .75 + .10 * Math.sin(k * 14) * (1 - k); c.rotation.set(k * 5.6 * (1 - k * .02), .6 + k * 7, .6 * Math.sin(k * 9)); return; }
        N.pinch(a, 'R', u); c.position.copy(v).lerp(u, give); c.position.y -= .02; const lean = b.heading + .5; c.rotation.set(-.35, mix(lean, a.heading, give), .12); if (on > 0) { const p = c.position.clone(), q = c.quaternion.clone(); N.wear(c, a, .134, .010, -.03); c.position.lerpVectors(p, c.position.clone(), on); c.quaternion.slerpQuaternions(q, c.quaternion.clone(), on); } });
    },
    ride: rail([[0, [3.4, 1.72, 6.6], [-1.2, 1.7, -3.0], 46], [3.1, [2.95, 1.62, 5.15], [.55, 1.42, .4], 42], [5.4, [2.86, 1.56, 4.55], [1.45, 1.36, 2.1], 40], [8.6, [3.05, 1.60, 4.75], [1.35, 1.38, 2.0], 40]]),
    tick(s, dt) {
      this.ride(s); fade(s, this.dur, .6); const a = A_('carteiro'), m = P.carteiro, b = A_('alguem'), go = walk(a, [[-4.4, -1.8], [-1.3, .45], [1.36, 2.36]], s < 1.95 ? 1.35 : s < 2.9 ? .55 : 1.9, dt, m.road), A = go || a.speed > .3 ? body(a) : alive(a, s, 5); if (!go) { turn(a, IN(1.36, 2.36, 2.05, 3.25), dt, 5); feet_(a, .3); } A.hp -= .10 * ss(1.9, 2.2, s) * (1 - ss(3.2, 3.6, s)); A.hp += .16 * ss(6.5, 6.8, s) * (1 - ss(7.1, 7.5, s)); A.bend += .10 * ss(6.5, 6.8, s) * (1 - ss(7.1, 7.5, s));
      const up_ = { at: [.150, 1.60, .10], hand: [-.35, .90, .25], palm: [-.80, -.45, -.35], curl: .4, thumb: .5, pole: [.85, -.45, .1] }, take = to(a, 'R', 1.60, 1.12, 2.62, GIVE); follow(a, 'R', [[0, HANG], [1.9, HANG], [2.25, up_], [2.9, up_], [3.6, HANG], [4.3, HANG], [5.0, take], [5.35, take], [6.0, { ...PINCH, at: [.135, 1.58, .235], hand: [-.30, .86, -.10], palm: [-.7, -.2, -.6] }], [6.3, { ...PINCH, at: [.135, 1.58, .235], hand: [-.30, .86, -.10], palm: [-.7, -.2, -.6] }], [7.0, HANG]], s);
      const B = calm_(s); B.sh += .15 * ss(2.4, 3.0, s) * (1 - ss(3.4, 4, s)); const cat = { ...GIVE, at: [.27, 1.50, .30], hand: [.02, .80, .58], palm: [-.35, -.10, .93] }, hold = { ...GIVE, at: [.16, 1.06, .30] }, give = to(b, 'R', 1.70, 1.10, 2.80, GIVE); follow(b, 'R', [[0, HANG], [2.2, HANG], [2.95, cat], [3.2, cat], [4.0, hold], [4.5, hold], [5.0, give], [5.3, give], [6.1, HANG]], s); follow(b, 'L', [[0, HANG], [3.7, HANG], [4.1, { ...FLAT, at: [.06, 1.12, .34], hand: [-.75, .10, .65] }], [4.3, { ...FLAT, at: [.02, 1.10, .36], hand: [-.75, .10, .65] }], [4.8, HANG]], s); B.hp += .06 * ss(6.7, 6.9, s) * (1 - ss(7.1, 7.4, s)); W.wild = s;
    }, leave() { W.wild = null; S.far(15000); },
  });
  const telegrama = scene({
    dur: 4.6, async enter() { await set('escritorio', {}); props(); S.room('escritorio'); S.music('misterio', .3); const g = st.g = N.paper('telegrama', .210, .150); g.sheet.rotation.x = -Math.PI / 2; const h = st.h = N.glow(1.0, .16, 'vec3(.98, .72, .36)'); h.rotation.x = -Math.PI / 2; h.position.set(.6, .004, 2.62); at(.55, () => S.fx('papel', { v: .9 })); at(.6, () => S.fx('arrasta', { v: .3, rate: 1.8 })); at(1.5, () => { S.step(); }); at(2.0, () => S.step()); at(2.5, () => S.step()); },
    tick(s) { fade(s, this.dur, .9); const k = 1 - Math.pow(1 - clamp((s - .5) / 1.3), 3); st.g.visible = s > .5; st.g.position.set(.60 - .05 * k, .012, 2.86 - .98 * k); st.g.rotation.y = Math.PI + .10 + .30 * k; st.g.lit.value = .92; st.h.k.value = .34 * (1 - ss(1.35, 1.6, s) * .8 + ss(1.7, 2.0, s) * .7 * (1 - ss(2.2, 2.4, s))); const c = ss(1.3, 3.2, s); look([mix(.18, .50, c), mix(.42, .40, c), mix(1.30, 1.66, c)], [mix(.58, .555, c), .02, mix(2.35, 1.885, c)], mix(42, 34, c)); },
  });

  // ================= 2. a window =================
  /** the two leaves of the window of room seven, and the room behind */
  function window7(open) {
    hide('janela7', 'cortina_7', 'silhueta'); const m = N.propMat(.93, 6), leaf = s => { const g = new THREE.Group(), w = .545, h = 1.98; for (const [a, b, c, d] of [[.045, h, 0, h / 2], [.045, h, w - .045, h / 2], [w, .05, w / 2 - .02, .03], [w, .05, w / 2 - .02, h - .03], [w, .035, w / 2 - .02, h * .34], [w, .035, w / 2 - .02, h * .67], [.022, h, w / 2, h / 2]]) g.add(N.box(a, b, .030, m, s * (c + .02), d, 0)); const v_ = N.glow(w - .06, h - .08, 'vec3(.16, .24, .40)'); v_.position.set(s * w / 2, h / 2, 0); v_.k.value = .5; g.add(v_); const o = N.group(g); o.position.set(2.9 - s * .55, 4.36, -9.235); return o; };
    const L = leaf(1), R = leaf(-1), wall = N.propMat(open ? 1.0 : .10, 2), back = N.group(N.box(3.2, 2.9, .04, wall, 2.9, 5.45, -11.0), N.box(.04, 2.9, 1.7, wall, 1.75, 5.45, -10.2), N.box(.04, 2.9, 1.7, wall, 4.05, 5.45, -10.2), N.box(2.4, .04, 1.8, N.propMat(open ? .6 : .08, 12), 2.9, 4.16, -10.2)); if (open) { const pic = N.box(.5, .38, .03, N.propMat(.5, 4), 3.3, 5.9, -10.97), l = N.glow(1.7, 1.7, 'vec3(.99, .84, .52)', 1); l.position.set(2.45, 5.9, -10.9); l.k.value = .7; back.add(pic, l); }
    return (a, b = a) => { L.rotation.y = -a; R.rotation.y = b; };
  }
  const janela = scene({
    dur: 11.4, async enter() {
      await set('praca', { leta: [2.9, -9.52, 0, 'stand', 'neutral'], tonico: [1.35, -3.1, 160, 'stand', 'neutral'], jussara: [2.75, -2.6, 195, 'hip', 'neutral'], moca2: [4.1, -3.2, -160, 'clasp', 'happy'], roceiro2: [-.2, -2.7, 150, 'stand', 'neutral'], menino: [.55, -3.6, 160, 'stand', 'happy'] });
      props(); sun(.62); S.room('praca'); S.music('jardim', 1.2); const l = A_('leta'); l.fig.floor = () => 4.18; l.root.position.y = 4.18; st.win = window7(true); clip('sino', { v: .28 }); for (const id of ['tonico', 'jussara', 'moca2', 'roceiro2', 'menino']) gaze(id, 2.9, 5.7, -9.2); gaze('leta', 2.9, 5.5, -4);
      at(1.55, () => S.fx('trinco', { v: .9 })); at(1.8, () => S.fx('range', { v: .8 })); at(2.5, () => mood('leta', 'happy')); at(3.5, () => { gaze('leta', 1.6, 1.5, -3); line('leta', 'Bom dia, Sereno.'); }); at(5.7, () => { mood('tonico', 'surprised'); }); at(6.0, () => line('tonico', 'Bom dia, Seu V.! …Dona V.!')); at(7.1, () => mood('tonico', 'happy')); at(6.9, () => { eyes('jussara', 'tonico'); mood('jussara', 'happy'); }); at(7.6, () => clip('palmas', { v: .35 })); at(9.0, () => A_('leta').mo.talk(1.5, () => [.42 + .28 * Math.sin(st.s * 24), .1, 0, 0, 0, 0]));
    },
    tick(s, dt) {
      const one = s < 5.45, two = s >= 5.45 && s < 8.5; fade(s, this.dur, 1); if (one) look([mix(4.7, 3.7, ss(0, 4.4, s)), mix(2.4, 4.35, ss(0, 4.4, s)), mix(-2.2, -5.1, ss(0, 4.4, s))], [2.9, mix(4.9, 5.42, ss(0, 4, s)), -9.2], mix(44, 31, ss(0, 4.4, s))); else if (two) look([mix(2.6, 2.45, (s - 5.45) / 3), 1.62, -6.0], [1.55, 1.34, -3.0], 42); else look([mix(3.6, 4.2, ss(8.5, 11.4, s)), mix(4.4, 2.9, ss(8.5, 11.4, s)), mix(-5.1, -1.6, ss(8.5, 11.4, s))], [2.7, mix(5.35, 4.2, ss(8.5, 11.4, s)), -9.2], mix(32, 48, ss(8.5, 11.4, s)));
      const o = ss(1.65, 2.75, s), ang = 1.72 * o; st.win(ang); const l = A_('leta'), A = alive(l, s, 2, .7), g = ss(1.2, 1.6, s) * (1 - ss(2.35, 2.9, s)); l.root.position.z = mix(-9.72, -9.42, ss(1.6, 2.6, s)); l.root.position.y = 4.18; feet_(l, .34); A.bend += .10 * g + .05 * ss(3, 3.6, s); laugh(l, s, .5 * ss(8.9, 9.4, s));
      const hx = Math.min(ang, 1.15), H = { hand: [.05, .30, .95], palm: [-.10, -.10, .99], curl: .18, thumb: .2, pole: [.80, -.6, -.1] }, edge = (k, sg) => to(l, k, 2.9 + sg * (.55 - .40 * Math.cos(hx)), 5.30, -9.235 + .40 * Math.sin(hx) - .12, H), rest = sg => to(l, sg > 0 ? 'L' : 'R', 2.9 + sg * .50, 5.18, -9.22, { ...H, hand: [.10, .80, .58] }); follow(l, 'L', [[0, HANG], [.9, HANG], [1.5, edge('L', 1)], [2.3, edge('L', 1)], [2.9, rest(1)], [8.8, rest(1)], [9.4, POSES.f_peito]], s); follow(l, 'R', [[0, HANG], [.9, HANG], [1.5, edge('R', -1)], [2.3, edge('R', -1)], [2.9, rest(-1)], [3.5, rest(-1)], [4.1, POSES.f_vem], [4.8, { ...POSES.f_vem, at: [.31, 1.52, .25] }], [5.4, POSES.f_vem], [8.6, rest(-1)]], s);
      const t = A_('tonico'); alive(t, s, 1); t.mo.state.act.hp -= .06; follow(t, 'R', [[0, HANG], [5.9, HANG], [6.4, POSES.f_vem], [6.8, { ...POSES.f_vem, at: [.33, 1.52, .25] }], [7.15, POSES.f_vem], [7.5, POSES.f_peito], [9, POSES.f_peito]], s); t.mo.state.act.bend += .30 * ss(7.35, 7.75, s) * (1 - ss(8.1, 8.5, s)); alive(A_('jussara'), s, 6); alive(A_('roceiro2'), s, 9); alive(A_('moca2'), s, 4); alive(A_('menino'), s, 3, 1.3);
      for (const [id, f] of [['moca2', 7.4], ['roceiro2', 7.9], ['menino', 7.2]]) { const a = A_(id), c = .045 + .08 * Math.abs(Math.sin(s * 7 + f)); for (const k of ['L', 'R']) { follow(a, k, [[0, HANG], [f, HANG], [f + .4, { ...POSES.f_palmas.L }], [12, { ...POSES.f_palmas.L }]], s); a.own[k].at[0] += (c - .085) * ss(f + .3, f + .6, s); } }
    },
  });
  const fechada = scene({
    dur: 10.2, async enter() {
      await set('praca', { barros: [.95, .30, 172, 'stand', 'neutral'], senhora2: [-.35, -1.25, 25, 'clasp', 'neutral'], roceiro2: [1.05, -1.75, 2, 'stand', 'neutral'], moca3: [2.35, -1.15, -28, 'clasp', 'neutral'] }); props(); sun(.55); S.room('praca'); S.music(null, .8); st.win = window7(false); st.win(0); W.wild = 1;
      for (const id of ['senhora2', 'roceiro2', 'moca3']) eyes(id, 'barros'); gaze('barros', 2.9, 5.6, -9.2); at(2.6, () => eyes('barros', 'roceiro2')); at(3.0, () => line('barros', 'Bom dia.')); at(3.9, () => { gaze('senhora2', -1.5, 1.4, -6); }); at(4.35, () => gaze('moca3', 4, 1.4, -6)); at(5.1, () => gaze('roceiro2', 1.0, 1.3, -8)); at(5.6, () => mood('barros', 'sad')); at(4.7, () => eyes('barros', 'moca3')); at(5.5, () => eyes('barros', 'roceiro2')); at(6.9, () => line('barros', '…Boa tarde, então.')); at(8.3, () => gaze('barros', .9, .3, -1.2)); at(1.0, () => S.fx('pano', { v: .3, rate: .6 }));
    },
    tick(s, dt) {
      fade(s, this.dur, 1.1); W.wild = s; if (s < 2.5) look([mix(3.5, 3.2, s / 2.5), mix(3.6, 3.2, s / 2.5), mix(-3.9, -3.4, s / 2.5)], [2.9, mix(5.35, 5.2, s / 2.5), -9.2], 34); else { const k = ss(2.5, 10, s); look([mix(1.75, 1.55, k), mix(1.62, 1.78, k), mix(2.75, 3.5, k)], [mix(.95, 1.0, k), 1.30, -.9], 44); }
      const b = A_('barros'), A = alive(b, s, 3, .8); A.hp += .16 * ss(3.0, 3.25, s) * (1 - ss(3.5, 3.9, s)) + .16 * ss(8.2, 8.9, s); A.sh -= .1; A.bend += .07 * ss(7.8, 8.8, s); const tip = { at: [.105, 1.56, .22], hand: [-.32, .90, .18], palm: [-.72, -.30, -.62], curl: [.4, .55, .8, .9], thumb: .6, pole: [.86, -.5, 0] }; follow(b, 'R', [[0, HANG], [2.6, HANG], [3.15, tip], [3.6, tip], [4.3, HANG], [5.9, HANG], [6.7, POSES.hip], [9.5, POSES.hip]], s);
      for (const [id, t0, yaw, n] of [['senhora2', 3.9, -168, 6], ['moca3', 4.4, 170, 4], ['roceiro2', 5.15, 180, 9]]) { const a = A_(id); alive(a, s, n, .8); if (s > t0) turn(a, D(yaw), dt, 2.8); feet_(a, .32); a.mo.state.act.sh += .3 * ss(t0, t0 + .3, s) * (1 - ss(t0 + .5, t0 + .9, s)); }
      { const r = P.roceiro2; if (s > 7.4) { walk(r.actor, [[1.05, -1.75], [.9, -3.2], [.4, -6]], .7, dt, r.road); r.actor.mo.state.tread = null; body(r.actor); } const q = P.moca3; if (s > 6.6) { walk(q.actor, [[2.35, -1.15], [3.2, -2.6], [5, -5]], .8, dt, q.road); q.actor.mo.state.tread = null; body(q.actor); } }
    }, leave() { W.wild = null; },
  });
  const longe = scene({
    dur: 4.8, async enter() { await set('varanda', {}); props(); dark(true); S.room('varanda'); S.music('misterio', .8); st.a = N.glow(1.0, 1.4); st.a.position.set(-3.25, 5.25, -4.462); st.b = N.glow(5.2, 5.2, 'vec3(.98, .70, .34)', 1); st.b.position.set(-3.25, 5.2, -4.05); N.group(st.a, st.b); at(2.2, () => S.fx('botao', { v: .8, rate: .7 })); },
    tick(s) { W.shared.power.value = 0; fade(s, this.dur, .5); const f = s < 2.2 ? 0 : s < 2.32 ? .7 : s < 2.42 ? .1 : 1; st.a.k.value = .86 * f; st.b.k.value = .46 * f; const k = s / 4.8; look([mix(4.6, 4.0, k), mix(1.5, 1.7, k), mix(12.4, 11.0, k)], [mix(-.6, -1.2, k), 3.5, -4.4], mix(50, 47, k)); },
  });
  const porta = scene({
    dur: 6.4, async enter() {
      await set('varanda', { norma: [.25, -6.6, 0, 'p_manta', 'neutral'], alguem: [-1.42, -3.42, 140, 'stand'] }); props(); hats(); S.room('varanda'); S.music('misterio', .3); show('alem_enfermaria'); st.w = N.blanket(); eyes('alguem', 'norma'); eyes('norma', 'alguem'); at(.5, () => S.fx('porta', { v: .8 })); at(3.2, () => mood('norma', 'happy')); at(4.2, () => gaze('norma', 3.4, 1.2, -2.4)); at(5.2, () => S.fx('porta', { v: .5, rate: .8 }));
      for (const n of ['porta_enfermaria_a', 'porta_enfermaria_b']) keep(W.room.nodes[n], 'rotation');
      N.each(() => { const a = A_('norma'); N.palm(a, 'L', v, .012, .10); N.palm(a, 'R', u, .012, .10); const w = st.w; w.position.copy(v).add(u).multiplyScalar(.5); w.position.y = Math.max(v.y, u.y) + .004; w.rotation.y = a.heading; });
    },
    ride: rail([[0, [-3.75, 1.60, -1.75], [-.2, 1.30, -4.1], 42], [3.4, [-3.45, 1.56, -1.80], [-.35, 1.28, -3.9], 41], [6.4, [-3.55, 1.58, -1.55], [-.1, 1.26, -3.6], 43]]),
    tick(s, dt) {
      this.ride(s); fade(s, this.dur, .9); const o = ss(.45, 1.3, s) * (1 - ss(4.7, 5.9, s)), q = W.room.nodes, L = -1.42 * o; q.porta_enfermaria_a.rotation.y = L; const n = P.norma, a = n.actor; walk(a, [[.25, -6.6], [.22, -4.3], [.35, -3.0], [2.6, -2.35], [5.4, -2.2]], 1.02, s > .5 ? dt : 0, n.road); const A = body(a); A.hp += .16 * ss(3.0, 3.25, s) * (1 - ss(3.5, 3.8, s)); a.root.visible = s > .75;
      const b = A_('alguem'), B = calm_(s), ex = -.82 + .74 * Math.cos(L), ez = -4.5 - .74 * Math.sin(L); B.twist += .08; follow(b, 'L', [[0, to(b, 'L', ex - .02, 1.12, ez + .10, { ...FLAT, hand: [.10, .35, .93], palm: [-.55, -.15, .82] })], [9, to(b, 'L', ex - .02, 1.12, ez + .10, { ...FLAT, hand: [.10, .35, .93], palm: [-.55, -.15, .82] })]], s); B.hp += .10 * ss(3.2, 3.45, s) * (1 - ss(3.8, 4.1, s));
    },
  });

  // ================= 3. the last ampoule =================
  const ralo = scene({
    dur: 10.4, async enter() {
      await set('farmacia', { custodia: [-2.50, 1.70, 4, 'stand', 'neutral'] }); props(); S.room('farmacia'); S.music('jardim', 1.2); st.am = N.ampoule(); st.am.scale.setScalar(1.5); const m = N.propMat(1.1, 7, .5); st.drops = Array.from({ length: 5 }, () => { const d = new THREE.Mesh(new THREE.SphereGeometry(.006, 8, 6), m); N.group(d); return d; }); gaze('custodia', -2.55, 1.02, 2.4);
      const black = N.propMat(.10, 13); st.ants = Array.from({ length: 22 }, (_, i) => { const g = new THREE.Group(); for (const [z, r] of [[0, .0026], [.0052, .0021], [-.0062, .0034]]) { const e = new THREE.Mesh(new THREE.SphereGeometry(r, 7, 5), black); e.position.z = z; e.scale.y = .8; g.add(e); } for (const x of [-1, 1]) for (const z of [-.003, .001, .005]) { const l = N.box(.0052, .0006, .0006, black, x * .0042, -.0008, z); l.rotation.y = x * z * 60; g.add(l); } return N.group(g); });
      at(1.9, () => S.fx('agulha', { v: .5 })); for (const t of [2.1, 2.6, 3.1, 3.6]) at(t, () => S.fx('toque', { v: .7, rate: 1.7 })); at(4.5, () => S.fx('vidro', { v: .5 })); at(5.0, () => { line('custodia', 'Duzentas e doze. Acabou.'); gaze('custodia', -1.6, 1.35, 1.2); }); at(6.6, () => mood('custodia', 'happy'));
      N.each(() => { const s = st.s || 0, a = A_('custodia'), put_ = ss(4.35, 4.6, s), tilt = ss(1.5, 2.1, s) * (1 - ss(3.7, 4.2, s)); N.pinch(a, 'R', v); const g = st.am; g.position.copy(v); g.rotation.set(-.25 + 2.35 * tilt, 0, .2); if (put_ > 0) { g.position.lerp(u.set(-2.86, .945, 2.40), put_); } });
    },
    ride: rail([[0, [-1.30, 1.62, 1.35], [-2.50, 1.16, 2.05], 42], [4.6, [-1.52, 1.44, 1.55], [-2.52, 1.12, 2.15], 36], [6.95, [-1.40, 1.46, 1.42], [-2.44, 1.30, 2.0], 36]]),
    tick(s) {
      const last = s >= 7.0; fade(s, this.dur, 1); if (!last) this.ride(s); else { const k = (s - 7) / 3.4; look([mix(-2.12, -2.20, k), mix(1.16, 1.10, k), mix(1.90, 1.98, k)], [mix(-2.38, -2.32, k), .905, 2.215], 26); }
      const a = A_('custodia'), A = alive(a, s, 6, .6); a.root.visible = !last || true; A.bend += .10 * ss(.3, 1.2, s) * (1 - ss(4.6, 5.2, s)); const pour = to(a, 'R', -2.60, 1.17, 2.20, { ...PINCH, hand: [-.20, .05, .97], palm: [-.92, -.35, 0] }), tip = { ...pour, hand: [-.10, -.15, .98], palm: [-.45, -.88, .1] }, put = to(a, 'R', -2.80, 1.04, 2.22, PINCH), sink = to(a, 'L', -2.27, .985, 2.10, { ...FLAT, hand: [.05, -.05, .99], curl: .45 }); follow(a, 'R', [[0, { ...PINCH, at: [.10, 1.20, .30] }], [.5, { ...PINCH, at: [.10, 1.20, .30] }], [1.4, pour], [2.1, tip], [3.7, tip], [4.3, put], [4.6, put], [5.4, last ? HANG : POSES.f_peito], [7, POSES.f_peito]], s); follow(a, 'L', [[0, HANG], [.8, sink], [4.6, sink], [5.3, HANG]], s); A.hp += .10 * ss(6.2, 6.5, s);
      st.drops.forEach((d, i) => { const q = s - 2.0 - i * .42; d.visible = q > 0 && q < .24; if (d.visible) { d.position.copy(st.am.position); d.position.y += -.05 - 4.9 * q * q; d.position.z += .06; } });
      st.ants.forEach((g, i) => { const go = s * .035, x0 = -2.02 - i * .024 - go + .02 * Math.sin(i * 7), back = ss(8.3 + (i % 7) * .10, 8.8 + (i % 7) * .10, s), x1 = -2.02 - i * .024 - 8.5 * .035 + (s - 8.5) * .06; g.visible = s > 6.9; g.position.set(mix(x0, x1, back), .9075, 2.224 + .006 * Math.sin(i * 3.1 + s * 2.2)); g.rotation.y = -Math.PI / 2 + Math.PI * back + .25 * Math.sin(s * 9 + i); });
    },
  });
  const leito = who => scene({
    dur: 9.8, async enter() {
      await set('enfermaria', { [who]: [3.14, 2.40, -90, 'stand', 'sad'] }); props(); S.room('enfermaria'); S.music(null, 1); st.w = N.blanket(); gaze(who, 2.45, .65, 2.6); at(.8, () => S.fx('pano', { v: .6, rate: .9 })); at(2.2, () => S.fx('pano', { v: .5 })); at(3.5, () => S.fx('pano', { v: .45, rate: 1.1 })); at(5.4, () => { gaze(who, 2.4, 1.05, 3.8); }); at(7.0, () => { gaze(who, 4.4, 1.2, .8); S.step(); });
      st.w.position.set(2.42, .585, 2.02); st.w.rotation.y = Math.PI / 2 + .02; N.each(() => { st.w.scale.set(1, mix(1.12, 1, ss(.6, 3.6, st.s || 0)), 1); });
    },
    ride: rail([[0, [.95, 1.66, .55], [2.75, .92, 2.75], 42], [6.6, [1.25, 1.46, .95], [2.72, .84, 2.85], 40], [9.8, [1.35, 1.40, 1.05], [2.55, .72, 2.95], 39]]),
    tick(s, dt) {
      this.ride(s); fade(s, this.dur, 1.2); const p = P[who], a = p.actor; if (s > 7.0) { walk(a, [[3.14, 2.40], [3.05, 1.6], [4.0, .5], [6.5, .1]], .85, dt, p.road); body(a).hp += .12; follow(a, 'L', [[7, HANG], [9, HANG]], s); follow(a, 'R', [[7, HANG], [9, HANG]], s); return; }
      const A = alive(a, s * .8, 5, .5), w = Math.sin(s * 2.1) * .5 + .5, k = ss(.2, .9, s) * (1 - ss(5.1, 5.8, s)); A.bend += .34 * k; A.pitch += .06 * k; A.hp += .08 * k; const q = (sd, dz) => to(a, sd, 2.80 - .06 * w, .690, dz, FLAT), z1 = 2.10 + .22 * w, z2 = 2.62 + .16 * w; const pil = to(a, 'R', 2.82, .80, 3.02, { ...FLAT, hand: [-.30, -.20, .93] }); follow(a, 'L', [[0, HANG], [.7, q('L', z1)], [4.6, q('L', z1)], [5.4, HANG]], s); follow(a, 'R', [[0, HANG], [.7, q('R', z2)], [3.9, q('R', z2)], [4.6, pil], [5.6, pil], [6.6, HANG]], s); A.sh += .1;
    },
  });
  const voa = scene({
    dur: 4.0, town: 0, async enter() { await set('plataforma', {}, 0); props(); S.room('plataforma'); S.music('misterio', .8); S.fx('pano', { v: .3, rate: .7 }); clip('apito', { v: .42, hz: 2600 }); const g = st.g = N.paper('passagem_ninguem', .235, .108); at(3.0, () => S.fx('papel', { v: .5 })); },
    tick(s) { fade(s, this.dur, .45); const k = clamp(s / 3.05), e = 1 - k, g = st.g, sw = Math.sin(s * 3.1) * e; g.position.set(1.55 - .75 * k + .20 * sw, .014 + 1.62 * e * (1 - .12 * Math.sin(k * 9)), .55 + .10 * Math.cos(s * 2.4) * e); const f = ss(2.55, 3.05, s); g.sheet.rotation.set(mix(-.55 + .5 * Math.sin(s * 3.4), -Math.PI / 2, f), mix(.45 * Math.sin(s * 2.2), 0, f), mix(.35 * sw, .12, f)); g.rotation.y = Math.PI; g.bend.value = .02 * e; look([g.position.x * .75 + .20, Math.max(.44, g.position.y + .20), -.62], [g.position.x, g.position.y + .02, g.position.z], 40); },
  });
  const bilhete = scene({
    dur: 6.0, async enter() {
      await set('plataforma', { moca3: [2.9, -.6, -60, 'stand', 'nervous'], alguem: [.55, .05, 70, 'stand'], roceiro2: [-2.6, .6, 110, 'stand'], senhora2: [5.0, .6, -120, 'clasp'] }, 0); props(); hats(); S.room('plataforma'); S.music('misterio', .3); st.g = N.paper('passagem_ninguem', .175, .080); eyes('alguem', 'moca3'); gaze('moca3', 1.6, .1, .2); at(1.0, () => eyes('moca3', 'alguem')); at(2.4, () => { gaze('moca3', 1.1, 1.05, 0); mood('moca3', 'surprised'); }); at(3.2, () => { eyes('moca3', 'alguem'); mood('moca3', 'happy'); }); at(2.75, () => S.fx('papel', { v: .5 })); at(4.6, () => clip('apito', { v: .5, hz: 5000 }));
      const a = A_('alguem'), b = A_('moca3'); handed(st.g, a, 'R', b, 'R', () => st.s || 0, 2.75, (o, k) => { const h = mix(a.heading, b.heading + Math.PI, 0); o.position.x += Math.sin(a.heading) * .05 * (1 - 2 * k); o.position.z += Math.cos(a.heading) * .05 * (1 - 2 * k); o.position.y += .022; o.rotation.set(0, h + Math.PI / 2 + .5, 0); o.sheet.rotation.set(-1.0, 0, 0); });
    },
    ride: rail([[0, [-1.15, 1.62, -1.15], [1.35, 1.28, .15], 42], [3.0, [-.75, 1.56, -.88], [1.2, 1.26, .02], 39], [6.0, [-1.0, 1.60, -1.05], [1.3, 1.30, .10], 41]]),
    tick(s, dt) {
      this.ride(s); fade(s, this.dur, .9); const m = P.moca3, b = m.actor, a = A_('alguem'), go = walk(b, [[2.9, -.6], [2.1, -.1], [1.48, .26]], 1.25, dt, m.road), B = go ? body(b) : alive(b, s, 4, .8); if (!go) { turn(b, IN(1.48, .26, .55, .05), dt, 5); feet_(b, .3); } B.hp += .20 * ss(3.8, 4.1, s) * (1 - ss(4.4, 4.8, s)); B.bend += .09 * ss(3.8, 4.1, s) * (1 - ss(4.4, 4.8, s)); const T = to(b, 'R', 1.20, 1.10, .20, GIVE); follow(b, 'R', [[0, HANG], [1.7, HANG], [2.6, T], [3.0, T], [3.7, POSES.f_peito], [6, POSES.f_peito]], s); follow(b, 'L', [[0, HANG], [3.1, HANG], [3.8, { ...POSES.f_peito, at: [.045, 1.09, .285] }]], s);
      turn(a, IN(.55, .05, 1.48, .26), dt, 2); const A = calm_(s); const G = to(a, 'R', .90, 1.09, .13, GIVE), H = { ...GIVE, at: [.15, 1.10, .27] }; follow(a, 'R', [[0, H], [1.4, H], [2.2, G], [2.95, G], [3.8, HANG]], s); A.hp += .07 * ss(4.2, 4.5, s) * (1 - ss(4.8, 5.1, s)); alive(A_('roceiro2'), s, 9); alive(A_('senhora2'), s, 6);
    },
  });

  // ================= 4. four minutes =================
  const palmas = scene({
    dur: 10.6, async enter() {
      const C_ = { moca2: [-2.35, -.35], roceiro2: [-1.75, -.90], quirino: [-1.55, .55], jovino: [1.55, .60], pericles: [1.95, -.05], recruta2: [1.75, -.95], senhora2: [2.75, -.60], moca3: [-2.75, .55] }; await set('plataforma', { abilio: [0, .75, 180, 'stand', 'neutral'], filo: [-.80, .62, 150, 'stand', 'happy'], menino: [-1.02, -.02, 60, 'stand', 'happy'], ...Object.fromEntries(Object.entries(C_).map(([k, [x, z]]) => [k, [x, z, IN(x, z, 0, .7) * 180 / Math.PI, 'stand', 'happy']])) }, 3); props(); st.crowd = Object.keys(C_);
      S.room('plataforma'); S.music('jardim', 1); clip('palmas', { v: .75 }); clip('apito', { v: .3, hz: 5000 }); for (const k of [...st.crowd, 'menino', 'filo']) eyes(k, 'abilio'); gaze('abilio', -.10, 1.1, .3); at(1.7, () => gaze('abilio', -1.95, 2.4, -1.75)); at(2.9, () => eyes('abilio', 'jovino')); at(3.3, () => line('abilio', 'Quatro minutos de atraso. …Valeu.')); at(5.7, () => mood('abilio', 'happy')); at(5.9, () => { eyes('abilio', 'menino'); clip('palmas', { v: .9 }); });
    },
    ride: rail([[0, [-2.2, 1.75, -2.15], [.05, 1.32, .6], 46], [2.9, [-.75, 1.55, -1.35], [.02, 1.40, .7], 38], [5.6, [-.55, 1.52, -1.05], [0, 1.42, .72], 34], [10.6, [1.6, 2.45, -2.3], [-.25, 1.15, .5], 50]]),
    tick(s) {
      this.ride(s); fade(s, this.dur, 1.2); const a = A_('abilio'), A = alive(a, s, 3, .8); const watch = { at: [.115, 1.12, .29], hand: [-.55, .20, .80], palm: [-.20, .90, -.38], curl: [.55, .65, .8, .9], thumb: .5, pole: [.72, -.68, -.1] }; follow(a, 'R', [[0, watch], [1.6, watch], [2.4, HANG], [3.4, HANG], [3.9, POSES.say.shrug], [4.7, POSES.say.shrug], [5.6, POSES.f_peito], [7.4, POSES.f_peito], [8.0, HANG]], s); A.hp += .12 * (1 - ss(1.3, 1.7, s)); A.bend += .12 * ss(6.1, 6.6, s) * (1 - ss(7.3, 7.9, s)); feet_(a, .4);
      let i = 0; for (const id of [...st.crowd, 'menino']) { const c = A_(id), k = ++i, C = alive(c, s, k * 1.7, 1), r = 6.2 + (k % 3) * .7, x = .045 + .085 * Math.abs(Math.sin(s * r + k)); C.sh += .10 * Math.sin(s * r * 2); for (const h of ['L', 'R']) { follow(c, h, [[0, POSES.f_palmas.L], [99, POSES.f_palmas.L]], s); c.own[h].at[0] = x; } if (k % 3 === 0) laugh(c, s + k, .35); }
      const f = A_('filo'); alive(f, s, 2, .8); follow(f, 'R', [[0, POSES.f_peito], [5.8, POSES.f_peito], [6.5, to(f, 'R', -.98, 1.18, .10, FLAT)], [12, to(f, 'R', -.98, 1.18, .10, FLAT)]], s); follow(f, 'L', [[0, { ...POSES.f_peito, at: [.045, 1.08, .285] }], [5.6, { ...POSES.f_peito, at: [.045, 1.08, .285] }], [6.4, HANG]], s);
    },
  });
  const sobra = who => { const chief = who === 'abilio' ? 'jovino' : 'abilio'; return scene({
    dur: 10.8, async enter() {
      const R = riders('restaurante', 0).filter(r => !['senhora2'].includes(r.id)); await set('restaurante', { ...Object.fromEntries(R.map(r => [r.id, [r.at[0], r.at[2], r.yaw, r.pose, r.expr]])), [who]: [.34, -1.29, 90, 'mesa', 'sad'], barros: [1.86, -1.29, -90, 'mesa', 'sad'], [chief]: [5.3, .34, -90, 'stand', 'neutral'] }); props(); S.room('restaurante'); S.music(null, 1); clip('apito', { v: .4, hz: 1800 });
      gaze(who, .9, 1.35, -3.4); gaze('barros', 1.1, .80, -1.29); gaze(chief, 3.1, 1.0, -1.2); at(1.6, () => gaze(chief, 3.15, 1.0, 1.4)); at(3.0, () => gaze(chief, 1.1, 1.05, -1.25)); at(5.1, () => line(chief, 'Trinta passagens. Trinta e um passageiros.')); at(5.0, () => mood(chief, 'sad')); at(7.6, () => { eyes('barros', chief); }); at(8.3, () => gaze('barros', 1.1, .8, -1.29)); at(8.6, () => gaze(who, .95, .8, -1.2));
    },
    tick(s, dt) {
      fade(s, this.dur, 1.2); const p = P[chief], c = p.actor, go = walk(c, [[5.3, .34], [2.95, .34], [1.72, .30]], .95, dt, p.road), C = go ? body(c) : alive(c, s, 3, .7); if (!go) { turn(c, IN(1.72, .30, .95, -1.2), dt, 2.6); feet_(c, .34); } const pt = Math.sin(s * 4.2) * .02; follow(c, 'R', [[0, HANG], [.5, { ...POSES.say.point, at: [.24, 1.12 + pt, .42] }], [2.9, { ...POSES.say.point, at: [.26, 1.12 + pt, .40] }], [3.8, HANG], [7.2, HANG], [8.2, POSES.f_peito]], s); C.hp += .10 * ss(7.0, 7.8, s) * (go ? 0 : 1);
      if (s < 3.7) look([mix(.2, .55, s / 3.7), 1.58, .38], [4.2, 1.18, mix(-.05, .05, s / 3.7)], 44); else { const k = ss(3.7, 10.8, s); look([mix(1.02, 1.08, k), mix(1.36, 1.30, k), mix(.72, .16, k)], [mix(1.12, .98, k), mix(1.12, 1.06, k), -1.6], mix(52, 50, k)); }
      const w = A_(who), A = alive(w, s * .7, 5, .4); A.bend += .03; A.hp += .10 * ss(8.6, 9.2, s); const b = A_('barros'), B = alive(b, s * .8, 3, .5); B.bend += .06; let i = 0; for (const q of W.people) if (q.extra && ![who, chief, 'barros'].includes(q.id)) alive(q.actor, s, ++i, q.pose === 'cochilo' ? .25 : .45);
    },
  }); };
  const patio = scene({
    dur: 10.2, async enter() {
      await set('patio', { menino: [1.0, -1.75, -40, 'stand', 'happy'], alguem: [-1.75, 1.35, 137, 'stand'] }); props(); hats(); sun(.16); S.room('patio'); S.music('misterio', 1); S.far(9000); st.ball = N.ball(); keep(W.room.nodes.caixa, 'rotation'); keep(W.room.nodes.balanco, 'rotation'); eyes('menino', 'alguem'); eyes('alguem', 'menino');
      for (const t of [.35, .95]) at(t, () => S.fx('bate', { v: .35, rate: 1.6 })); at(1.35, () => S.fx('pano', { v: .5 })); for (const t of [2.95, 3.35, 3.65]) at(t, () => S.fx('bate', { v: .30, rate: 1.6 })); at(4.0, () => S.fx('bate', { v: .7, rate: .75 })); at(2.6, () => gaze('menino', 2.1, .3, -3.4)); at(4.2, () => mood('menino', 'neutral')); for (const t of [5.55, 5.85, 6.15]) at(t, () => S.fx('bate', { v: .8, rate: 1.05, jitter: 0 })); at(6.5, () => S.music(null, .3)); for (const t of [7.65, 7.95, 8.25]) at(t, () => S.fx('bate', { v: 1.1, rate: .62, jitter: 0 })); at(7.75, () => { mood('menino', 'surprised'); });
      N.each(() => { const s = st.s || 0, b = st.ball, a = A_('alguem'); N.palm(a, 'L', v, .10, .07); N.palm(a, 'R', u, .10, .07); const h = v.clone().add(u).multiplyScalar(.5), hop = (p, q, k, H) => { b.position.copy(p).lerp(q, k); b.position.y += H * 4 * k * (1 - k); }; const c0 = new V3(1.0, .75, -1.5), g1 = new V3(-.2, .105, -.25), c1 = new V3(1.0, .105, -1.9), c2 = new V3(1.62, .105, -2.75), c3 = new V3(2.12, .105, -3.36), c4 = new V3(1.62, .105, -3.10); if (s < .62) hop(c0, g1, s / .62, .35); else if (s < 1.35) hop(g1, h, (s - .62) / .73, .28); else if (s < 2.25) b.position.copy(h); else if (s < 2.95) hop(st.hold || h, c1, (s - 2.25) / .7, .55); else if (s < 3.4) hop(c1, c2, (s - 2.95) / .45, .16); else if (s < 3.98) hop(c2, c3, (s - 3.4) / .58, .05); else b.position.copy(c3).lerp(c4, 1 - Math.pow(1 - clamp((s - 3.98) / 1.4), 2)); if (s < 2.25) st.hold = h; if (s < 1.35 || s > 2.25) b.rotation.set(s * 9 * (s > 4 ? 0 : 1), .6, .3); });
    },
    ride: rail([[0, [-3.55, 1.58, 3.05], [.35, 1.12, -1.9], 46], [2.3, [-3.0, 1.52, 2.75], [.55, 1.02, -2.1], 45], [4.1, [-.3, 1.25, -.6], [1.95, .78, -3.4], 43]]),
    tick(s, dt) {
      if (s < 4.1) this.ride(s); else { const k = ss(4.1, 9, s); look([mix(-.3, .55, k), mix(1.25, 1.02, k), mix(-.6, -1.75, k)], [mix(1.95, 2.02, k), mix(.78, .66, k), -3.4], mix(43, 40, k)); } paint('#0c0907', Math.max(1 - ss(0, .6, s), s > 9.35 ? 1 : 0)); W.room.nodes.balanco.rotation.x = .10 * Math.sin(s * 1.5);
      const a = A_('alguem'), A = calm_(s), two = (y, z, x = .115) => ({ at: [x, y, z], hand: [-.10, .10, .98], palm: [-.98, 0, .1], curl: .30, thumb: .3, pole: [.80, -.60, -.1] }); for (const h of ['L', 'R']) follow(a, h, [[0, HANG], [.4, HANG], [1.25, two(1.06, .34)], [1.7, two(1.02, .30)], [2.05, two(.95, .24)], [2.3, two(1.18, .42)], [2.6, two(1.16, .40, .19)], [3.4, HANG]], s); A.bend += .08 * ss(1.9, 2.1, s) * (1 - ss(2.2, 2.6, s));
      const m = P.menino, c = m.actor; let C; if (s < 2.75) { C = alive(c, s, 3, 1.4); feet_(c, .26); } else if (s < 4.9) { c.mo.state.tread = null; const go = walk(c, [[1.0, -1.75], [1.55, -2.55], [1.92, -3.02]], 2.1, dt, m.road); C = go ? body(c) : alive(c, s, 3, .7); if (!go) { turn(c, IN(1.92, -3.02, 2.14, -3.62), dt, 5); } } else { C = alive(c, s, 3, .5); turn(c, IN(1.92, -3.02, 2.14, -3.62), dt, 5); feet_(c, .24); }
      const J = ss(7.72, 7.95, s); if (s > 7.7) { c.root.position.x = 1.92 - .22 * J; c.root.position.z = -3.02 + .40 * J; C.bend -= .12 * J * (1 - ss(8.3, 8.8, s)); C.sh += .7 * J * (1 - .5 * ss(8.4, 9, s)); } const lean_ = ss(4.7, 5.3, s) * (1 - J); C.bend += .30 * lean_; C.hy += .35 * ss(6.4, 6.8, s) * (1 - J); C.hr += .25 * ss(6.4, 6.8, s) * (1 - J); const kn = t => Math.exp(-(((s - t) / .055) ** 2)), hit = kn(5.55) + kn(5.85) + kn(6.15), KN = to(c, 'R', 2.06, .60, -3.40 - .045 * hit, { hand: [-.10, -.10, .98], palm: [-.35, -.93, 0], curl: 1.15, thumb: .8, pole: [.7, -.6, -.2] }), HOME = { at: [.21, .85, .10], hand: [0, -.9, .3], palm: [-.95, 0, -.2], curl: .4, thumb: .2 }; follow(c, 'R', [[0, HANG], [4.6, HANG], [5.3, KN], [6.25, KN], [6.8, { ...HANG, at: [.20, .98, .22] }], [7.7, { ...HANG, at: [.20, .98, .22] }], [7.95, two(1.18, .22, .14)]], s); follow(c, 'L', [[0, HANG], [6.2, HANG], [6.8, { ...HANG, at: [.20, .98, .22] }], [7.7, { ...HANG, at: [.20, .98, .22] }], [7.95, two(1.18, .22, .14)]], s);
      const an = kn(7.68) - .7 * kn(7.76) + kn(7.98) - .7 * kn(8.06) + kn(8.28) - .7 * kn(8.36); W.room.nodes.caixa.rotation.z = .022 * an; W.room.nodes.caixa.rotation.x = .016 * an;
    }, leave() { S.far(15000); },
  });

  const ALL = {
    cap1: { good: [fatia], bad: w => [cela(w)], next: [carteiro, telegrama], sets: ['praca', 'escritorio'], cast: ['carteiro', 'alguem'], goodSets: ['jantar'], badSets: ['cela'], goodCast: ['barros', 'celeste', 'otavio', 'lia', 'severino'], badCast: w => [w] },
    cap2: { good: [janela], bad: () => [fechada], next: [longe, porta], sets: ['praca', 'varanda'], cast: ['norma', 'alguem'], goodSets: [], badSets: [], goodCast: ['leta', 'tonico', 'jussara', 'moca2', 'roceiro2', 'menino'], badCast: () => ['barros', 'senhora2', 'roceiro2', 'moca3'] },
    cap3: { good: [ralo], bad: w => [leito(w === 'custodia' ? 'norma' : 'custodia')], next: [voa, bilhete], sets: ['plataforma'], cast: ['alguem', 'moca3', 'roceiro2', 'senhora2'], goodSets: ['farmacia'], badSets: ['enfermaria'], goodCast: ['custodia'], badCast: w => [w === 'custodia' ? 'norma' : 'custodia'] },
    cap4: { good: [palmas], bad: w => [sobra(w)], next: [patio], sets: ['patio'], cast: ['alguem', 'menino'], goodSets: ['plataforma'], badSets: ['restaurante'], goodCast: ['abilio', 'filo', 'quirino', 'jovino', 'pericles', 'moca2', 'roceiro2', 'recruta2', 'senhora2', 'moca3'], badCast: w => [...new Set([w, 'barros', w === 'abilio' ? 'jovino' : 'abilio', ...riders('restaurante', 0).map(r => r.id)])] },
  };
  return { has: id => !!ALL[id], follow: () => N?.follow(), clear,
    /** `fallen`: who was arrested by mistake, if anybody */
    of(id, fallen) { const Q = ALL[id]; return { scenes: [...(fallen ? Q.bad(fallen) : Q.good), ...Q.next], sets: [...new Set([...(fallen ? Q.badSets : Q.goodSets), ...Q.sets])], cast: [...new Set([...(fallen ? Q.badCast(fallen) : Q.goodCast), ...Q.cast])] }; } };
}
