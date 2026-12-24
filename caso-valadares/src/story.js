// The house while nobody is looking: who is where, what they say to each other behind a door, the lie somebody
// is caught in, the lights going out, and the night Íris puts back together in her notebook.
import * as THREE from 'three';
import { $, el, icon, btn, tool } from './ui/kit.js';
const V3 = THREE.Vector3, D2R = Math.PI / 180, ART = r => (/^(biblioteca|cozinha|adega|jantar)$/.test(r) ? 'na' : 'no');
const SCENE = [2.9, 1.45]; // how far the camera of a remembered scene stands, and how high

export function createStory(X) {
  const { C, S } = X, G = () => X.G, W = () => X.W, N = new Proxy({}, { get: (_, k) => C.night[k] });
  const pause = ms => new Promise(r => setTimeout(r, X.still ? 0 : ms));

  // ---------- who is where ----------
  /** The place somebody has taken up by now: [room, x, z, yaw, pose], or null for where the house first put them. */
  const spot = (who, ph = G().phase || 0) => { if (C.when) return X.honor.inside(who) ? [] : C.when[G().part || first()][who]; let s = null; for (let i = 0; i < ph; i++) s = C.life[i][1][who] || s; return s; };
  const first = () => Object.keys(C.when)[0] === 'p0' ? 'p0' : 'noite';
  const place = who => { const s = spot(who); return s ? s[0] : C.at[who]; }; // [] is nowhere to be seen
  const due = () => C.life.filter(([n]) => G().clues.length >= n).length;
  /** Time passes only while Íris is between two rooms, and nobody she has just left is waiting in the next one. */
  function pass(from, to) {
    if (C.when) { const g = G(), now = X.clock.part(), old = g.part || first(), at = (w, p) => { const s = C.when[p][w]; return s ? s[0] : C.at[w]; }; if (now !== old && !Object.keys(C.people).some(w => at(w, old) === from && at(w, now) === to)) g.part = now; return; }
    const g = G(), d = due(); if (d <= (g.phase || 0) || g.dark === 1) return; const next = (g.phase || 0) + 1;
    if (Object.keys(C.people).some(w => { const a = place(w), b = spot(w, next)?.[0] || C.at[w]; return a !== b && a === from && b === to; })) return; g.phase = next;
  }
  /** Everyone in a room, as the stage wants them. */
  function cast(room, META) {
    const L = META.people.filter(p => p.id !== 'iris' && (!C.people[p.id] || place(p.id) === room && !spot(p.id)));
    for (const w of Object.keys(C.people)) { const s = spot(w); if (s?.[0] === room) L.push({ id: w, at: [s[1], 0, s[2]], yaw: s[3], pose: s[4] }); } return L;
  }
  /** For the map: [who, x, z] in a room. */
  const folk = (room, base) => W().room?.name === room && !W().staged ? W().people.map(p => [p.id, p.at[0], p.at[2]]) : [...base.filter(p => !C.people[p[0]] || place(p[0]) === room && !spot(p[0])), ...Object.keys(C.people).filter(w => spot(w)?.[0] === room).map(w => [w, spot(w)[1], spot(w)[2]])];

  // ---------- a few steps now and then ----------
  let idle = 9; const far = (p, d) => { const q = W().player.root.position; return Math.hypot(q.x - p.at[0], q.z - p.at[2]) > d; };
  function stroll(dt) {
    if ((idle -= dt) > 0 || X.muttering || W().going) return; idle = 9 + Math.random() * 9; const L = C.steps[W().room.name]; if (!L || G().dark === 1) return;
    const free = W().people.filter(p => L[p.id] && !p.walk && far(p, 1.9)), p = free[Math.floor(Math.random() * free.length)]; if (!p) return;
    const to = L[p.id].filter(s => Math.hypot(s[0] - p.at[0], s[1] - p.at[2]) > .8 && W().people.every(o => o === p || Math.hypot(s[0] - (o.walk ? o.walk.L.at(-1)[0] : o.at[0]), s[1] - (o.walk ? o.walk.L.at(-1)[1] : o.at[2])) > 1) && far({ at: [s[0], 0, s[1]] }, 1)), s = to[Math.floor(Math.random() * to.length)]; if (s) W().stroll(p, s[0], s[1], s[2], s[3]);
  }

  // ---------- behind the door ----------
  const key = e => C.ears.indexOf(e), here = e => e.lines.every(([w]) => !w || place(w) === e.room);
  /** the talk going on in a room right now, if nobody has heard it yet */
  const talkIn = room => G().dark === 1 ? null : C.ears.find(e => e.room === room && (G().phase || 0) >= e.phase && here(e) && !(G().heard ||= []).includes(key(e)) && !((G().hush ||= {})[key(e)] > G().time));
  /** Íris walked in on them. */
  function interrupt(room) { const e = talkIn(room); if (!e) return null; G().hush[key(e)] = G().time + 40; return e.hush; }
  let tapped = null; const cap = $('cap'), tap = () => tapped?.(); cap.addEventListener('click', tap);
  /** one line at the foot of the picture, for as long as it takes to say it; a tap goes on */
  async function line(who, name, text, actor, mood) {
    const dur = S.speak(who || 'narra', text, who === 'narra' || !who ? 1 : .85); cap.replaceChildren(...(name ? [el('b', '', name)] : []), el('span', '', text)); cap.classList.toggle('tale', !name); cap.hidden = false;
    if (actor) { actor.mo.express(mood); actor.mo.talk(X.calm ? 0 : dur ? dur + .4 : text.length * .05, dur ? S.mouth : null); } if (X.still) return api.hold?.(); await new Promise(r => { const t = setTimeout(r, Math.max(1800 + text.length * 45, dur * 1000 + 550)); tapped = () => { clearTimeout(t); r(); }; }); tapped = null; actor?.mo.talk(0);
  }
  let away = false; const stopBtn = $('capStop');
  async function listen(room) {
    const e = talkIn(room), w = W(); if (!e || X.busy) return; const from = w.room.name, p = w.player, back = [p.root.position.x, p.root.position.z, p.heading]; away = false;
    await X.cut('ear', async () => {
      await w.enter(room, { from, cast: cast(room, (await w.getRoom(room)).META) }); w.staged = true; w.mode = 'close'; p.root.visible = false; const d = w.room.META.doors.find(d => d.to === from), y = d.yaw * D2R, names = [...new Set(e.lines.map(l => l[0]).filter(Boolean))], A = names.map(n => w.people.find(q => q.id === n));
      const eye = new V3(d.at[0] + Math.sin(y) * .22, 1.32, d.at[2] + Math.cos(y) * .22);
      if (A.length > 1) { // they stand together where the keyhole can see them
        const all = []; for (const r of [2.3, 2.7, 3.1, 1.9]) for (const o of [0, .22, -.22, .45, -.45, .7, -.7]) { const x = d.at[0] + Math.sin(y + o) * r, z = d.at[2] + Math.cos(y + o) * r, sx = Math.cos(y + o) * .52, sz = -Math.sin(y + o) * .52, room_ = Math.min(w.room.nav.room2(x + sx, z + sz), w.room.nav.room2(x - sx, z - sz), .3), score = room_ * 4 - Math.abs(o) * .5 - Math.abs(r - 2.3) * .3; all.push([score, x, z, sx, sz]); }
        all.sort((a, b) => b[0] - a[0]); // the best of the free places from which nothing hides either face
        const ray = new THREE.Raycaster(), t = new V3(), sees = c => [1, -1].every(k => { t.set(c[1] + c[3] * k, 1.42, c[2] + c[4] * k).sub(eye); ray.far = t.length() - .15; ray.set(eye, t.normalize()); return !ray.intersectObject(w.room.group, true).length; }); const best = all.slice(0, 9).find(sees) || all[0], [, x, z, sx, sz] = best; A.slice(0, 2).forEach((q, i) => { const s = i ? -1 : 1, px = x + sx * s, pz = z + sz * s; q.at = [px, 0, pz]; q.actor.place(px, 0, pz, Math.atan2(-sx * s, -sz * s) + (i ? -.35 : .35)); }); A[0].gaze = A[1].actor; A[1].gaze = A[0].actor; w.cam.shot(eye, new V3(x, 1.40, z), 40, 0, 99);
      } else { const q = A[0]; w.cam.shot(eye, new V3(q.at[0], 1.38, q.at[2]), 34, 0, 99); }
      w.cam.snap(); w.glance = null;
    }, X.quietly ? 0 : .42);
    stopBtn.hidden = false; for (const [who, mood, text] of e.lines) { if (away) break; await line(who, who && C.people[who].name, text, w.people.find(q => q.id === who)?.actor, mood || 'neutral'); }
    stopBtn.hidden = true; cap.hidden = true; S.shut(); if (!away) (G().heard ||= []).push(key(e)); else G().hush[key(e)] = G().time + 40; await X.cut('walk', async () => { w.staged = false; await X.home(from, back); }, 0); X.save(); if (!away && e.note) X.gain('notes', e.note);
  }
  stopBtn.addEventListener('click', () => { away = true; S.click(); tap(); });

  // ---------- caught in a lie ----------
  const sore = who => ((G().sore ||= {})[who] || 0) > G().time, lied = (who, i) => !!(G().caught ||= {})[who + i];
  function accuse(who, i, menu) {
    const P = C.people[who], q = P.ask[i]; X.tray('Isso é mentira', P.name, 'O que você tem que desmente isso?', [...G().clues, ...G().notes], id => {
      if (q.lie?.proofs.includes(id)) { G().caught[who + i] = 1; X.save(); S.found(true); X.nick(who); return X.converse(who, q.lie.caught, () => menu(who), () => { if (q.lie.note) X.gain('notes', q.lie.note); }); }
      G().sore[who] = G().time + 75; X.save(); S.wrong(); X.converse(who, P.hurt, [btn('Encerrar', X.leave, 'half')]);
    }, btn('Deixar passar', () => X.speak(who, q.a.filter(a => Array.isArray(a) && a[0] !== 'iris').at(-1), menu(who, i)), 'half'));
  }

  // ---------- the lights go out ----------
  let storm = 0; const DARK_AT = 9;
  const lights = () => { const on = G().dark !== 1; W().dark = !on; S.still = !on; W().fuse(G().dark === 1, !!G().done.chave); };
  function out() { const g = G(), w = W(); g.dark = 1; w.flash(1); S.thunder(1); S.fx('lata', { v: .9, rate: .6 }); lights(); w.stop(); w.people.forEach(p => { w.halt(p); if (p.pose !== 'sleep') p.actor.mo.express('surprised'); }); X.arms(); X.save(); X.goal(true); X.marks(); X.sayDark(); }
  function restore() { const g = G(), w = W(); g.dark = 2; lights(); w.flash(.8); X.arms(); X.save(); X.goal(true); w.people.forEach(p => p.actor.mo.express(p.expr || 'neutral')); setTimeout(() => S.home(), 900); }

  // ---------- the night, scene by scene ----------
  const know = r => r.know.some(id => X.has(id)), slot = i => (G().night ||= {})[i] ||= {}, solved = () => N.rows.filter((r, i) => G().night?.[i]?.ok).length;
  /** the page of the notebook: draw again after every choice */
  function page(redraw) {
    const L = [el('p', 'lead', N.lead)]; let ready = 0;
    N.rows.forEach((r, i) => {
      const s = slot(i); if (!know(r) && !s.ok) return void L.push(el('article', 'hora off', el('b', 'h', '?'), el('p', '', 'Alguma coisa aconteceu aqui. Falta descobrir o quê.')));
      const pick = (kind, id, label, now) => { const b = el('button', 'pick' + (id ? '' : ' none') + (open === i + kind ? ' on' : ''), id ? X.pic(kind === 'who' ? 'people' : 'rooms', id) : icon(kind === 'who' ? 'user' : 'house'), el('span', '', label)); b.type = 'button'; b.disabled = !!s.ok; b.setAttribute('aria-expanded', open === i + kind); b.setAttribute('aria-label', `${r.h}, ${kind === 'who' ? 'quem' : 'onde'}: ${now}`); b.addEventListener('click', () => { S.fx('lapis', { v: .6 }); open = open === i + kind ? '' : i + kind; redraw(); }); return b; };
      const name = s.who && (C.people[s.who]?.name || 'Dr. Augusto'); if (s.who && s.room && !s.ok) ready++;
      const A = el('article', 'hora' + (s.ok ? ' ok' : s.bad ? ' bad' : ''), el('b', 'h', r.h), el('div', '', el('p', '', r.what), el('div', 'duo2', pick('who', s.who, name || 'Quem?', name || 'em branco'), pick('room', s.room, s.room ? C.rooms[s.room] : 'Onde?', s.room ? C.rooms[s.room] : 'em branco'), s.ok ? el('i', 'certo', icon('check')) : null)));
      const kind = open === i + 'who' ? 'who' : open === i + 'room' ? 'room' : ''; if (kind) A.lastChild.append(el('div', 'choices', ...N[kind === 'who' ? 'who' : 'rooms'].map(id => { const t = kind === 'who' ? C.people[id]?.name || 'Dr. Augusto' : C.rooms[id], b = el('button', 'pick' + (s[kind] === id ? ' on' : ''), X.pic(kind === 'who' ? 'people' : 'rooms', id), el('span', '', t)); b.type = 'button'; b.addEventListener('click', () => { S.fx('lapis', { v: .7 }); s[kind] = id; s.bad = 0; open = kind === 'who' && !s.room ? i + 'room' : ''; X.save(); redraw(); }); return b; })));
      if (s.bad) A.lastChild.append(el('p', 'erro', 'Esta cena se desfez.')); L.push(A);
    });
    if (solved() === N.rows.length) L.push(el('article', 'quote ded', el('div', '', el('h3', '', N.done[0]), el('p', '', N.done[1]))), el('div', 'opts', btn('Rever a noite inteira', () => play(true), 'half', 'play')));
    else L.push(el('div', 'opts', ready ? btn('Fechar os olhos e ver', () => play(false), 'go', 'play') : el('p', 'lead', 'Diga quem e onde em pelo menos uma hora para ver a cena.')));
    return L;
  }
  let open = '';
  async function play(all) {
    const w = W(), rows = N.rows.map((r, i) => [r, slot(i), i]).filter(([, s]) => all ? s.ok : s.who && s.room && !s.ok); if (!rows.length) return; await X.bag.hide(); if (X.state !== 'walk' || X.busy) return;
    const p = w.player, from = w.room.name, back = [p.root.position.x, p.root.position.z, p.heading]; away = false; let bad = 0; S.near(true);
    for (const [r, s] of rows) {
      if (away) break; const [x, z, yaw] = N.marks[s.room], good = s.who === r.who && s.room === r.room; let a;
      await X.cut('film', async () => {
        w.dark = false; X.stops.ride(s.room); if (r.town !== undefined) w.town = r.town; await w.enter(s.room, { cast: [{ id: s.who, at: [x, 0, z], yaw, pose: good ? r.pose : 'stand', expr: 'neutral' }] }); w.staged = true; w.mode = 'close'; p.root.visible = false; w.memory(1); a = w.people[0].actor; const y = yaw * D2R + .42, [hx, hz] = w.room.META.size.map(q => q / 2 - .25), cl = (v, m) => Math.max(-m, Math.min(m, v));
        const e = side => { const q = y + side, d = SCENE[0]; return new V3(cl(x + Math.sin(q) * d, hx), SCENE[1], cl(z + Math.cos(q) * d, hz)); }; w.cam.shot(e(.14), new V3(x, 1.12, z), 46, .13, 99); w.cam.snap(); w.cam.shot(e(-.10), new V3(x, 1.18, z), 41, .13, .35);
      }, 0);
      stopBtn.hidden = false; X.banner(r.h); S.fx('toque', { v: .7, rate: .7 });
      if (good) { await line('narra', '', r.text); if (!s.ok) { s.ok = 1; s.bad = 0; X.save(); S.found(false); await pause(700); } }
      else { await pause(1100); if (!away) { S.wrong(); w.vanish(a); s.bad = 1; bad++; X.save(); await line('', '', N.wrong); } }
      cap.hidden = true;
    }
    if (!all && !away && solved() === N.rows.length) { stopBtn.hidden = true; S.solved(); await line('narra', '', N.done[1]); cap.hidden = true; }
    stopBtn.hidden = true; S.shut(); w.memory(0); await X.cut('walk', async () => { w.staged = false; lights(); await X.home(from, back); }, 0); X.save(); open = ''; if (!away) X.bag.show('noite');
  }

  // ---------- one tick of the walk ----------
  function tick(dt) {
    const g = G(), w = W(); if (X.state !== 'walk' || X.busy || !w.room) return; if (Object.keys(C.dark).length && !g.dark && g.clues.length >= DARK_AT && !g.solved && !['fachada', 'adega'].includes(w.room.name)) { if ((storm += dt) > 7) { storm = 0; return out(); } } else storm = 0;
    if (w.room.name !== 'fachada') stroll(dt);
  }
  const api = { /** tests stop time here */ hold: null, place, pass, cast, folk, talkIn, interrupt, listen, sore, lied, accuse, lights, restore, out, page, solved, tick, get where() { return who => `${ART(place(who))} ${C.rooms[place(who)].toLowerCase()}`; }, get all() { return N.rows.length; } }; return api;
}
