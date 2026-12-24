// Simple controls: nobody has to steer the camera. A bar at the foot of the screen goes through what there is in the room, one thing at a time;
// the camera turns to it by itself, and a single button walks Íris there and does the rest.
import { $, el, icon } from './kit.js';
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), key = t => t.kind + ':' + t.id;
export function createGuide(X) { // X: W, on(), targets(), nearest(), use(t), face(t) -> [icon, verb, label]
  const B = $('guide'), [prev, go, next] = B.children; let cur = null, chosen = false, room = '', shown = '', aim = false;
  const from = () => X.W.player.root.position, dist = t => Math.hypot(t.at[0] - from().x, t.at[2] - from().z), bearing = t => Math.atan2(t.at[0] - from().x, t.at[2] - from().z);
  // the same things the marks on the scenery show: hidden ones only from close by
  const list = () => X.targets().filter(t => (t.kind !== 'secret' || dist(t) < 1.25) && (t.kind !== 'ear' || dist(t) < 2.8)).map(t => [wrap(X.W.cam.s.yaw + Math.PI - bearing(t)), t]);
  const now = () => cur && X.targets().find(t => key(t) === cur) || null;
  function settle() { const c = now(); if (chosen && c) return c; chosen = false; const n = X.nearest(); if (n) { cur = key(n); return n; } const L = list().sort((a, b) => Math.abs(a[0]) + dist(a[1]) * .12 - Math.abs(b[0]) - dist(b[1]) * .12); cur = L.length ? key(L[0][1]) : null; return L[0]?.[1] || null; }
  /** the next thing to the right (1) or to the left (-1) */
  function step(d) {
    const c = settle(); if (!c) return; const L = X.targets().filter(t => t === c || (t.kind !== 'secret' || dist(t) < 1.25) && (t.kind !== 'ear' || dist(t) < 2.8)).sort((a, b) => bearing(b) - bearing(a) || dist(a) - dist(b)); X.W.stop(); X.W.going = null; cur = key(L[(L.indexOf(c) + d + L.length) % L.length]); chosen = aim = true; paint(); go.animate?.([{ translate: `${d * 14}px 0`, opacity: .4 }, { translate: '0 0', opacity: 1 }], { duration: X.calm ? 1 : 200 });
  }
  function paint() { const t = settle(), s = t ? key(t) + t.b.className + t.b.getAttribute('aria-label') : ''; for (const o of X.targets()) o.b.classList.toggle('chosen', o === t); if (s === shown) return; shown = s; go.disabled = !t; if (!t) return go.replaceChildren(el('span', '', 'Nada por perto')); const [ic, verb, label] = X.face(t), seen = t.b.classList.contains('seen'); go.className = t.kind; go.replaceChildren(el('i', '', icon(ic)), el('span', '', verb, el('small', '', label)), seen ? el('i', 'ok', icon('check')) : ''); go.setAttribute('aria-label', `${verb}: ${label}${seen ? ', já visto' : ''}`); }
  const act = () => { const t = settle(); if (!t) return; chosen = aim = true; cur = key(t); X.use(t); };
  prev.addEventListener('click', () => step(-1)); next.addEventListener('click', () => step(1)); go.addEventListener('click', act);
  return {
    step, act, /** she was sent somewhere else: the bar follows her again */ loose() { chosen = aim = false; }, forget() { shown = ''; },
    tick(dt) {
      if (!X.on()) return; const W = X.W, s = W.cam.s; if (W.room.name !== room) { room = W.room.name; cur = null; chosen = aim = false; shown = ''; } W.mouse = false; s.quick = false; paint();
      const c = chosen && now(), up = c ? Math.atan2(c.at[1] - 1.5, dist(c) + 1.5) : 0; /* things high on a wall: look up at them */ s.pitch += ((up > .08 ? Math.max(-.2, .2 - up * 1.3) : .2) - s.pitch) * (1 - Math.exp(-dt * (X.calm ? 60 : 3))); s.want = 3.1; const t = aim && c; if (!t || dist(t) < .5) return; const d = wrap(bearing(t) + Math.PI + (dist(t) > 1.2 ? .30 : .55) - s.yaw); s.yaw += d * (1 - Math.exp(-dt * (X.calm ? 60 : 3.4))); if (Math.abs(d) < .02 && !W.path.length) aim = false;
    },
  };
}
