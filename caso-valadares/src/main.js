import { DEFS, libraryScene } from './art/library.js';
import { CLOSEUPS } from './art/closeups.js';
import { portrait, LOOKS } from './art/portraits.js';
import { CASE } from './data/case1.js';

const $ = id => document.getElementById(id);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const W = 400, H = 520, TOP = -130, BOTTOM = 662;   // the room extends above and below the 400×520 frame
let ASPECT = H / W;
const state = { found: new Set(), revealed: new Set(), room: 'biblioteca' };

// ---------- scene ----------
const svg = $('scene');
svg.innerHTML = DEFS + libraryScene() + '<g id="hotspots"></g>';
const hotG = svg.querySelector('#hotspots');
CASE.clues.filter(c => c.room === state.room).forEach(c => {
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.setAttribute('class', 'hot'); g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', 'Examinar: ' + c.title); g.dataset.id = c.id;
  const [x, y] = c.at;
  g.innerHTML = `<circle class="hit" cx="${x}" cy="${y}" r="20"/><circle class="ring" cx="${x}" cy="${y}" r="11"/><circle class="dot" cx="${x}" cy="${y}" r="6.5"/><path class="lens" d="M${x - 2.4} ${y - 2.4} m-2.2 0 a2.2 2.2 0 1 0 4.4 0 a2.2 2.2 0 1 0 -4.4 0 M${x - 0.8} ${y - 0.8} l3 3" />`;
  g.addEventListener('click', () => { if (!dragMoved) inspect(c); });
  g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inspect(c); } });
  hotG.appendChild(g);
});
function markFound() { hotG.querySelectorAll('.hot').forEach(g => g.classList.toggle('found', state.found.has(g.dataset.id))); $('count').textContent = `${state.found.size}/${CASE.clues.length}`; }

// ---------- camera ----------
let cam = { x: 0, y: 0, w: W }, anim = null;
const camH = w => w * ASPECT;
function clampCam(c) { const w = Math.min(W, Math.max(70, c.w)); return { w, x: Math.min(W - w, Math.max(0, c.x)), y: Math.min(BOTTOM - camH(w), Math.max(TOP, c.y)) }; }
// parallax: far layers drift with the camera, near layers against it
const DEPTH = { 'layer-wall': 0.05, window: 0.05, curtains: 0.045, bookshelf: 0.04, paintingWrap: 0.05, clock: 0.04, fern: 0.02, armchair: -0.03, augusto: -0.03, 'armchair-front': -0.04, desk: -0.035 };
const CLUE_DEPTH = { quadro: 0.05, relogio: 0.04, augusto: -0.03, xicara: -0.035, carta: -0.035, brinco: 0 };
const layers = Object.entries(DEPTH).map(([id, k]) => [svg.querySelector('#' + CSS.escape(id)), k]).filter(([el]) => el);
function applyCam() {
  svg.setAttribute('viewBox', `${cam.x.toFixed(2)} ${cam.y.toFixed(2)} ${cam.w.toFixed(2)} ${camH(cam.w).toFixed(2)}`); svg.classList.toggle('zoomed', cam.w < W - 1);
  const dx = cam.x + cam.w / 2 - W / 2, dy = cam.y + camH(cam.w) / 2 - H / 2, z = 1 - cam.w / W;
  const off = k => `translate(${(dx * k * (0.6 + z)).toFixed(2)} ${(dy * k * (0.6 + z)).toFixed(2)})`;
  layers.forEach(([el, k]) => el.setAttribute('transform', off(k)));
  hotG.querySelectorAll('.hot').forEach(g => g.setAttribute('transform', off(CLUE_DEPTH[g.dataset.id] || 0)));
}
function moveCam(target, ms = 700) {
  const from = { ...cam }, to = clampCam(target); cancelAnimationFrame(anim);
  if (reduce) { cam = to; applyCam(); return Promise.resolve(); }
  return new Promise(res => {
    const t0 = performance.now();
    const step = now => { const k = Math.min(1, (now - t0) / ms), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      cam = { x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e, w: from.w + (to.w - from.w) * e }; applyCam();
      if (k < 1) anim = requestAnimationFrame(step); else res(); };
    anim = requestAnimationFrame(step);
  });
}
// frame the object in the upper part of the screen, above the close-up panel
const zoomOn = c => { const w = c.zoom[2]; return { w, x: c.at[0] - w / 2, y: c.at[1] - camH(w) * 0.22 }; };
const homeCam = () => ({ x: 0, y: H / 2 + 10 - camH(W) / 2, w: W });
const home = () => moveCam(homeCam());
function fitStage() { const st = svg.parentElement; ASPECT = Math.min((BOTTOM - TOP) / W, Math.max(0.9, st.clientHeight / st.clientWidth)); cam = clampCam(cam.w >= W - 1 ? homeCam() : cam); applyCam(); }
new ResizeObserver(fitStage).observe(svg.parentElement);

// free exploration: drag to pan, pinch / wheel to zoom
const ptrs = new Map(); let dragMoved = false, pinch0 = null, drag0 = null;
const toWorld = (cx, cy) => { const r = svg.getBoundingClientRect(); const s = Math.min(r.width / cam.w, r.height / camH(cam.w)); const ox = (r.width - cam.w * s) / 2, oy = (r.height - camH(cam.w) * s) / 2; return { x: cam.x + (cx - r.left - ox) / s, y: cam.y + (cy - r.top - oy) / s, s }; };
svg.addEventListener('pointerdown', e => { ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); dragMoved = false; drag0 = { x: e.clientX, y: e.clientY, cam: { ...cam } }; if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = { d: Math.hypot(a.x - b.x, a.y - b.y), cam: { ...cam }, mid: toWorld((a.x + b.x) / 2, (a.y + b.y) / 2) }; } });
svg.addEventListener('pointermove', e => {
  if (!ptrs.has(e.pointerId)) return; ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (ptrs.size === 2 && pinch0) { const [a, b] = [...ptrs.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); const w = pinch0.cam.w * pinch0.d / d; const k = w / pinch0.cam.w; cam = clampCam({ w, x: pinch0.mid.x - (pinch0.mid.x - pinch0.cam.x) * k, y: pinch0.mid.y - (pinch0.mid.y - pinch0.cam.y) * k }); applyCam(); dragMoved = true; return; }
  const dx = e.clientX - drag0.x, dy = e.clientY - drag0.y; if (Math.hypot(dx, dy) > 6) dragMoved = true;
  if (dragMoved && drag0.cam.w < W - 1) { const s = toWorld(0, 0).s; cam = clampCam({ w: drag0.cam.w, x: drag0.cam.x - dx / s, y: drag0.cam.y - dy / s }); applyCam(); }
});
const endPtr = e => { ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch0 = null; if (ptrs.size === 1) { const [p] = ptrs.values(); drag0 = { x: p.x, y: p.y, cam: { ...cam } }; } };
svg.addEventListener('pointerup', endPtr); svg.addEventListener('pointercancel', endPtr);
svg.addEventListener('wheel', e => { e.preventDefault(); const m = toWorld(e.clientX, e.clientY); const w = cam.w * (e.deltaY > 0 ? 1.12 : 0.89); const k = clampCam({ w, x: 0, y: 0 }).w / cam.w; cam = clampCam({ w: cam.w * k, x: m.x - (m.x - cam.x) * k, y: m.y - (m.y - cam.y) * k }); applyCam(); }, { passive: false });
svg.addEventListener('dblclick', () => home());

// ---------- inspect (zoom + close-up) ----------
let current = null;
async function inspect(c) {
  current = c; closeSheets();
  await moveCam(zoomOn(c), 650);
  const first = !state.found.has(c.id); state.found.add(c.id); markFound();
  renderCloseup(first);
  $('closeup').classList.add('open');
}
function renderCloseup(first) {
  const c = current, open = state.revealed.has(c.id);
  $('cuArt').innerHTML = CLOSEUPS[c.id](open);
  $('cuTitle').textContent = c.title;
  $('cuText').textContent = open && c.after ? `${c.text} ${c.after}` : c.text;
  $('cuAdded').hidden = !first;
  $('cuAction').hidden = !c.action || open; $('cuAction').textContent = c.action || '';
}
$('cuAction').addEventListener('click', () => { state.revealed.add(current.id); renderCloseup(false); $('cuAdded').hidden = false; $('cuAdded').textContent = 'Nova informação no caderno'; });
$('cuBack').addEventListener('click', () => { $('closeup').classList.remove('open'); $('cuAdded').textContent = 'Adicionada ao caderno'; current = null; home(); });

// ---------- sheets ----------
function closeSheets() { document.querySelectorAll('.sheet').forEach(s => s.classList.remove('open')); }
function openSheet(id) { const s = $(id); const was = s.classList.contains('open'); closeSheets(); if (!was) s.classList.add('open'); }
$('bNotebook').addEventListener('click', () => { renderNotebook(); openSheet('notebook'); });
$('bSuspects').addEventListener('click', () => { renderSuspects(); openSheet('suspects'); });
$('bRooms').addEventListener('click', () => { renderRooms(); openSheet('rooms'); });
document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', closeSheets));

function renderNotebook() {
  const list = CASE.clues.filter(c => state.found.has(c.id));
  $('nbList').innerHTML = list.length ? list.map(c => `<li class="nb-item"><div class="nb-thumb">${CLOSEUPS[c.id](state.revealed.has(c.id))}</div><div><b>${c.title}</b><p>${c.text}${state.revealed.has(c.id) && c.after ? ' ' + c.after : ''}</p></div></li>`).join('')
    : '<li class="empty">Nenhuma pista ainda. Toque nos pontos brilhantes da cena.</li>';
}
function renderRooms() {
  $('roomList').innerHTML = Object.entries(CASE.rooms).map(([id, r]) => `<li class="room ${r.locked ? 'locked' : ''} ${id === state.room ? 'here' : ''}"><b>${r.label}</b><span>${id === state.room ? 'Você está aqui' : r.locked ? 'Em breve' : ''}</span></li>`).join('');
}
function renderSuspects() {
  $('susList').innerHTML = CASE.suspects.map(s => `<button class="sus" data-id="${s.id}" type="button">${portrait(LOOKS[s.id], 'neutral')}<b>${s.name}</b><small>${s.role}</small></button>`).join('');
}
$('susList').addEventListener('click', e => { const b = e.target.closest('.sus'); if (b) interrogate(b.dataset.id); });

// ---------- interrogation ----------
let who = null, typeTimer = null;
function say(expr, text) {
  $('talkFace').innerHTML = portrait(LOOKS[who.id], expr);
  const el = $('talkText'); clearInterval(typeTimer);
  if (reduce) { el.textContent = text; return; }
  let i = 0; el.textContent = ''; typeTimer = setInterval(() => { i += 2; el.textContent = text.slice(0, i); if (i >= text.length) clearInterval(typeTimer); }, 18);
}
function interrogate(id) {
  who = CASE.suspects.find(s => s.id === id); closeSheets();
  $('talkName').textContent = who.name; $('talkRole').textContent = who.role;
  $('talk').hidden = false; $('cluePick').hidden = true; say('neutral', who.hello);
}
$('askWhere').addEventListener('click', () => say('neutral', who.where));
$('askClue').addEventListener('click', () => {
  const list = CASE.clues.filter(c => state.found.has(c.id));
  $('cluePick').innerHTML = list.length ? list.map(c => `<button class="chip" data-id="${c.id}" type="button">${c.title}</button>`).join('') : '<p class="empty">Você ainda não tem pistas para mostrar.</p>';
  $('cluePick').hidden = false;
});
$('cluePick').addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return;
  const r = who.reactions[b.dataset.id] || CASE.defaultReaction[(b.dataset.id.length + who.id.length) % CASE.defaultReaction.length];
  $('cluePick').hidden = true; say(r.expr, r.text);
});
$('talkBye').addEventListener('click', () => { $('talk').hidden = true; clearInterval(typeTimer); });

// ---------- intro ----------
$('introTitle').textContent = CASE.title; $('introChapter').textContent = CASE.chapter;
$('introText').innerHTML = CASE.intro.map(p => `<p>${p}</p>`).join('');
$('introGo').addEventListener('click', () => { $('intro').hidden = true; setTimeout(() => $('tip').classList.add('gone'), 6000); });
$('roomLabel').textContent = CASE.rooms[state.room].label;
markFound(); fitStage();
