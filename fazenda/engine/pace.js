// Keeps the game from asking a computer for more than it can give. It measures what every picture really costs the graphics card, never sends a new
// one while the last is still being drawn (that queue is what freezes a whole desktop), leaves the machine room to breathe, and moves up and down a
// ladder of picture qualities. What it learns about a computer is remembered for the next visit.
const KEY = 'fazenda-video-2', WINDOWS = /Windows/.test(navigator.userAgent), read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }, write = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* private window */ } };

/** px: millions of drawn points; hair and lush: how much of them; sm: shadow map; floor: polished floors reflect; glass: largest looking-glass;
    every: glasses and shadows are renewed once in so many pictures; near, far: up to where people are drawn in full, and then at half (metres) */
export const LADDER = [ // the sharpness of the picture is the last thing to go: first hair, grass, shadows and mirrors
  { px: .50, hair: .14, lush: .12, sm: 512, floor: false, glass: 0, every: 4, near: 0, far: 1.1 },
  { px: .95, hair: .28, lush: .25, sm: 512, floor: false, glass: 256, every: 3, near: 0, far: 1.7 },
  { px: 1.45, hair: .45, lush: .45, sm: 1024, floor: false, glass: 432, every: 2, near: 0, far: 3.2 },
  { px: 2.1, hair: .75, lush: .7, sm: 1024, floor: true, glass: 640, every: 2, near: 1.2, far: 6 },
  { px: 2.4, hair: 1, lush: 1, sm: 2048, floor: true, glass: 960, every: 1, near: 1.8, far: 9 },
  { px: 3.7, hair: 1, lush: 1, sm: 2048, floor: true, glass: 1200, every: 1, near: 3, far: 14 },
];
const TOP = LADDER.length - 1, now = () => performance.now();

export function createPace(renderer, coarse, set) {
  const gl = renderer.getContext(), info = gl.getExtension('WEBGL_debug_renderer_info'), card = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || ''), clock = WINDOWS ? null : gl.getExtension('EXT_disjoint_timer_query_webgl2'); // on Windows only the plainest requests: a graphics driver there can take the whole computer down with it
  const soft = /swiftshader|llvmpipe|softpipe|software|basic render|\bwarp\b/i.test(card), strong = /\bRTX\b|GTX (9[5-9]|1[0-9])\d|\bRX [5-9]\d{2,}|Radeon Pro|Arc.* [AB]\d{3}|Apple M\d/i.test(card);
  const P = { card, soft, level: 0, fixed: false, cost: 0, onSoft: null, onLevel: null }; let cap = TOP, good = 0, bad = 0, awful = 0, best = 1000, hz = [], last = 0, turn = 0, free = 0, sent = [], asked = [], open = null, gpu = 0, gap = 0, fresh = 0, slowSince = 0;
  const keep = alive => write({ card, level: P.level, cap, alive: alive ? 1 : 0 });
  const go = l => { l = Math.max(0, Math.min(l, cap, TOP)); good = bad = awful = 0; gpu = gap = 0; fresh = 12; if (l === P.level) return; P.level = l; set(LADDER[l], l); keep(true); P.onLevel?.(l); };
  /** choice: auto, alta or leve. A visit that never said goodbye most likely ended in a frozen computer: start low this time. */
  P.start = choice => { const old = read(), same = old.card === card, died = same && old.alive; cap = coarse || WINDOWS ? 3 : TOP; let l = soft ? 0 : coarse ? 3 : WINDOWS ? 1 : strong ? 4 : 2; if (same) { if (!soft && old.level >= 0) l = old.level; if (old.cap >= 0 && old.cap < cap && died) cap = old.cap; if (died) { l = Math.min(l, Math.max(0, old.level - 1), 1); cap = Math.min(cap, l + 1); } } P.died = !!died || WINDOWS && !same; /* the first visit on Windows never starts at the top */ P.level = l; P.choose(P.died || soft ? 'auto' : choice); keep(true); };
  P.choose = q => { P.fixed = q !== 'auto'; if (q === 'alta') { cap = TOP; P.level = TOP; } else if (q === 'leve') P.level = Math.min(1, P.level); else if (P.level === TOP && !strong) P.level = coarse ? 3 : 4; good = bad = awful = 0; fresh = 12; set(LADDER[P.level], P.level); };

  /** May a picture be drawn at this tick of the screen? */
  P.turn = t => { const d = t - last; last = t; if (d > 0 && d < 60) { hz.push(d); if (hz.length > 40) hz.shift(); if (hz.length > 12) best = [...hz].sort((a, b) => a - b)[Math.floor(hz.length * .25)]; }
    sent = sent.filter(s => { const done = gl.getSyncParameter(s.f, gl.SYNC_STATUS) === gl.SIGNALED || now() - s.t > 6000; if (done) { gl.deleteSync(s.f); const c = now() - s.t; if (!clock) weigh(Math.max(0, c - best)); if (c > 60) free = now() + Math.min(500, c * .4); } return !done; });
    if (sent.length > (P.cost > 20 || soft ? 0 : 1) || now() < free) return false; const skip = Math.max(1, Math.floor(1000 / best / 57)); return ++turn % skip === 0; }; // fast screens get every second or third tick
  P.begin = () => { while (asked.length) { const q = asked[0]; if (!gl.getQueryParameter(q, gl.QUERY_RESULT_AVAILABLE)) break; if (!gl.getParameter(clock.GPU_DISJOINT_EXT)) weigh(gl.getQueryParameter(q, gl.QUERY_RESULT) / 1e6); gl.deleteQuery(q); asked.shift(); } if (clock && asked.length < 4) { open = gl.createQuery(); gl.beginQuery(clock.TIME_ELAPSED_EXT, open); } };
  P.end = () => { if (open) { gl.endQuery(clock.TIME_ELAPSED_EXT); asked.push(open); open = null; } const f = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); if (f) sent.push({ f, t: now() }); gl.flush(); };
  const weigh = ms => { gpu += (ms - gpu) * (gpu ? .12 : 1); P.cost = gpu; };

  /** After every picture: how long since the one before, in ms. */
  P.note = ms => { if (fresh > 0) { fresh--; if (ms < 250) return; } const worst = Math.max(ms, gpu); gap += (Math.min(ms, 400) - gap) * (gap ? .1 : 1);
    if (worst > 110) { if (++awful >= 2) { const l = P.level - (worst > 260 ? 3 : 2); cap = Math.max(0, Math.min(cap, P.level - 1)); if (P.fixed && P.level > 1) P.fixed = false; go(l); awful = 0; } } else awful = Math.max(0, awful - .2);
    if (soft && gap > 70 && !slowSince) slowSince = now(); if (P.fixed) return;
    if (gap > 26 || gpu > 15) { bad += ms; good = 0; if (bad > 900 && P.level) { cap = Math.max(0, P.level - 1); go(P.level - 1); } } else { bad = Math.max(0, bad - ms * .5); if (gap < 20 && (clock ? gpu < 6.5 : true)) good += ms; else good = 0; if (good > (clock ? 3500 : 7000) && P.level < cap && !soft) go(P.level + 1); } };
  P.rest = () => { fresh = 4; awful = 0; }; // a room was just built, or the window came back: that one pause says nothing
  addEventListener('pagehide', () => keep(false)); addEventListener('visibilitychange', () => { P.rest(); keep(!document.hidden); });
  P.lost = () => { P.level = Math.max(0, P.level - 2); cap = Math.min(cap, P.level + 1); keep(true); };
  return P;
}
