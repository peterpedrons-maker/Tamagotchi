// The watch in the coat. In a case with a clock, time passes with what Íris does, never while the screen stands still:
// a question, a close look or a change of room costs minutes. Night and day change the light, the doors and who is where.
import { $, el, icon, btn } from './ui/kit.js';
const DAYS = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'], cap = s => s[0].toUpperCase() + s.slice(1);
export const COST = { ask: 4, show: 3, meet: 2, clue: 5, look: 3, door: 2 };
const ease = (a, b, x) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };

export function createClock(X) {
  const { C, S } = X, B = $('watch'), T = $('watchSheet'); let open = false, from = null, shown = 0, spin = null, struck = 0, down = 0;
  const clock = {
    /** true while a case with a clock is being played */ get on() { return !!C.clock && !X.hub; },
    get now() { return X.G.clock ??= C.clock ? C.clock.start : 21 * 60; }, set now(v) { X.G.clock = v; },
    part(m = clock.now) { if (C.stops) return 'p' + (X.G.stop || 0); const h = m / 60 % 24; return h >= 5.5 && h < 18 ? 'dia' : 'noite'; },
    /** 0 night .. 1 day, with a dawn and a dusk in between */ sun(m = clock.now) { if (C.stops) return 0; const h = m / 60 % 24; return ease(5.1, 6.7, h) * (1 - ease(17.2, 18.6, h)); },
    time(m = clock.now) { return `${Math.floor(m / 60) % 24}h${String(m % 60).padStart(2, '0')}`; },
    date(m = clock.now) { const d = Math.floor(m / 1440); return `${cap(DAYS[(C.clock.first + d) % 7])}, ${C.clock.day + d} de ${C.clock.month}`; },
    /** something took a few minutes */
    spend(n) {
      if (!clock.on || !n) return; const a = clock.now, b = C.stops ? Math.max(a, Math.min(a + Math.max(1, Math.round(n * (C.clock.pace || 1))), X.stops.limit)) : a + n; clock.now = b; X.W.daylight(clock.sun()); S.day = clock.sun(); const h = Math.floor(b / 60);
      if (!C.stops && h > Math.floor(a / 60) && h !== struck) { struck = h; S.bell((h + 11) % 12 + 1); } // the chapel strikes the hour
    },
    /** the light as it should be in the room she has just entered */
    light(room) { const v = room === 'fachada' ? 0 : X.hub ? X.office.data.sun || 0 : clock.on ? clock.sun() : 0; X.W.daylight(v, true); S.day = v; },
    /** why a door does not open now, or nothing */
    shut(to) { const s = C.shut?.[to]; if (!s) return ''; if (typeof s === 'function') return s(X.G, X.W.room?.name); (X.G.tried ||= []).includes(to) || X.G.tried.push(to); if (typeof s === 'string') return s; const h = clock.now / 60 % 24; return h < s[0] || h >= s[1] ? s[2] : s[3] || ''; },
    show, hide, esc: () => { if (!spin) hide(); }, get spinning() { return !!spin; },

    // ---------- rest ----------
    bed: id => clock.on && C.clock.beds[id],
    /** what one can do on a bed right now: [label, minute to wake up at] */
    options() { if (C.stops) { const m = clock.now, e = X.stops.limit, s = X.G.stop < C.stops.length || !X.G.stop; return e - m < 5 ? [] : [...(s ? [[C.clock.nap, e, 'moon']] : []), ...(e - m > 32 ? [[C.clock.short, m + 30, 'clock']] : [])]; } const m = clock.now, d = Math.floor(m / 1440) * 1440, h = (m - d) / 60, L = []; if (clock.part() === 'noite') L.push(['Dormir até de manhã', d + (h < 5.5 ? 0 : 1440) + 7 * 60, 'moon']); else L.push(['Descansar até a noite', d + 19 * 60, 'moon']); L.push(['Cochilar uma hora', m + 60, 'clock']); return L; },
    async rest(to, room, at) {
      const a = clock.now; await X.cut('watch', async () => { X.W.player.root.visible = false; B.hidden = false; B.classList.add('still'); label(a); await stage(true); }); S.fx('pano', { v: .6 });
      if (!X.still && !X.quietly) await new Promise(done => { spin = { a, b: to, t: 0, d: 2.9, done, tick: 0 }; }); spin = null; clock.now = to; shown = to; label(to); X.W.studio.hands(to); await new Promise(r => setTimeout(r, X.still ? 0 : 650));
      await X.cut('walk', async () => { unstage(); B.classList.remove('still'); X.G.part = clock.part(); if (to - a > 120) X.G.slept = 1; await X.home(room, at); clock.light(room); S.room(room); X.save(); }); X.banner(`${clock.date()}, ${clock.time()}`);
    },
    drag(dx, dy) { if (!spin) X.W.studio.drag(dx, dy); }, zoom(f) { X.W.studio.zoom(f); }, press() { down = performance.now(); },
    tap() { if (spin) { spin.t = Math.max(spin.t, spin.d - .25); return; } const s = X.W.studio, o = s.s.to ? 0 : 1; s.open(o); near(o); S.fx('trinco', { v: .8, rate: o ? 1.25 : 1 }); },
    tick(dt) {
      if (!open) return; if (spin) { spin.t += dt; const u = Math.min(1, spin.t / spin.d), e = u * u * (3 - 2 * u); shown = spin.a + (spin.b - spin.a) * e; label(Math.round(shown)); if ((spin.tick -= dt) < 0) { spin.tick = .11; S.fx('toque', { v: .28, rate: 1.7 }); } if (u >= 1) { const d = spin.done; spin.done = () => 0; d(); } }
      else shown = clock.now; X.W.studio.hands(shown); X.W.studio.tick(dt, X.quietly);
    }, layout,
  };
  const near = on => { const s = X.W.studio.s; s.tz = on ? 1.02 : 1.25; s.tpan.set(on ? .30 : -.04, 0, 0); };
  const label = m => { T.replaceChildren(el('strong', 'hh', clock.time(m)), el('p', 'dd', clock.date(m))); };
  function layout() { if (!open) return; const w = innerWidth, h = innerHeight, r = T.parentElement.getBoundingClientRect(), wide = r.left > w * .4; X.W.studio.s.rect = B.classList.contains('still') ? [w * .15, h * .04, w * .7, h * .62] : wide ? [w * .02, h * .06, r.left - w * .03, h * .88] : [w * .04, h * .09, w * .92, r.top - h * .11]; }
  async function stage(on) { const st = X.W.studio; await st.show({ model: 'relogio_bolso', view: [.10, .10], open: on }); shown = clock.now; st.hands(shown); X.W.table = true; open = true; near(on); layout(); }
  function unstage() { open = false; X.W.table = false; B.hidden = true; }
  /** takes the watch out; back = the coat it came from */
  async function show(back) {
    if (!clock.on || open) return; from = back || null; S.fx('bolso', { v: .7 }); X.overlay('watch', B, true); B.classList.remove('still'); const L = (X.G.tried || []).map(k => [k, C.shut[k]]).filter(([, s]) => Array.isArray(s)), H = C.hours[clock.part()];
    T.replaceChildren(el('strong', 'hh', clock.time()), el('p', 'dd', clock.date()), el('p', '', H[Math.floor(clock.now / 60) % H.length]), ...(L.length ? [el('ul', '', ...L.map(([k, s]) => el('li', '', el('b', '', C.rooms[k]), ` abre às ${s[0]}h e fecha às ${s[1]}h`)))] : []));
    try { await stage(false); } catch (e) { console.error(e); return hide(); } setTimeout(() => { if (open && !spin) { X.W.studio.open(1); near(1); S.fx('trinco', { v: .8, rate: 1.25 }); } }, X.still ? 0 : 420); B.querySelector('.close').focus({ preventScroll: true });
  }
  function hide() { if (!open) return; S.fx('bolso', { v: .5, rate: .9 }); unstage(); if (from) { const f = from; from = null; f(); } else X.overlay(null, B, false); }
  B.querySelector('.close').addEventListener('click', () => { S.click(); clock.esc(); });
  return clock;
}
