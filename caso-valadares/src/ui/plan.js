// The house map: rooms photographed from above, joined at their doors. Pan, pinch, tap a room, tap a find, tap the floor to walk there.
// A room she has not been to is only a builder's drawing; it is painted the first time she sees it. Her steps are a red thread.
import { $, el, icon, btn, tool, pic } from './kit.js';
import { outline } from '../engine/nav.js';

const U = 40, D2R = Math.PI / 180; // css px per metre inside the sheet
// the house has floors, and the map a sheet for each. Rooms: centre on its sheet, turned a quarter or not (so its door meets the hall's), floor, and the part that is drawn
const HOUSE = { title: 'Mapa da casa', AT: { hall: [0, 0, 0, 'terreo'], jardim: [-8.15, -4.2, 0, 'terreo'], biblioteca: [-7.75, 3.7, 1, 'terreo'], cozinha: [7.75, -3.7, 0, 'terreo'], salao: [13.3, 5.7, 0, 'terreo'], jantar: [15.65, -3.6, 0, 'terreo'], lavabo: [2.55, -6.05, 0, 'terreo'],
  corredor: [0, 0, 0, 'cima'], quarto: [0, -4.65, 0, 'cima'], banheiro: [-6, -3.45, 0, 'cima'], adega: [0, 0, 0, 'baixo'], fachada: [0, 0, 0, 'fora', [-12.2, -2.6, 12.2, 11.7]] },
FLOORS: { cima: ['Andar de cima', [-8.8, -8.4, 5.8, 1.9]], terreo: ['Térreo', [-12.4, -8.1, 23, 12.4]], baixo: ['Adega', [-3.8, -3, 3.8, 3]], fora: ['Jardim', [-12.4, -2.8, 12.4, 11.9]] },
// openings between rooms: x, z, width, depth; `1` = one walks through it up or down the sheet
GAPS: { terreo: [[-4.05, -2.6, .72, .96], [-4.05, 1.6, .72, .96], [4.05, -2.55, .72, .96], [4.05, 1.5, .72, 1], [11.3, -1.7, .5, .96], [17.15, -.45, 1.1, .5, 1], [2.85, -4.66, .96, .5, 1]], cima: [[-1.9, -1.5, .96, .5, 1], [-3.65, -2.45, .5, .96]], baixo: [], fora: [] },
// stairs and doors that lead to another sheet
WAYS: [['hall', 0, -1.7, 'cima', 'Sobe', 'Escada para o andar de cima'], ['hall', 0, 5.75, 'fora', 'Sai', 'Porta para o jardim da frente'], ['cozinha', -2.1, 2.1, 'baixo', 'Adega', 'Escada para a adega'], ['corredor', 0, .15, 'terreo', 'Desce', 'Escada para o térreo'], ['adega', -2.2, 1.5, 'terreo', 'Sobe', 'Escada para a cozinha'], ['fachada', 0, -1.1, 'terreo', 'Entra', 'Porta da casa']],
SHORT: { hall: 'Hall', salao: 'Salão', quarto: 'Quarto', corredor: 'Corredor', fachada: 'Jardim' } };
// Sereno: the square with the registry and the chapel on it, the hotel's ground floor, and the room upstairs
const TOWN = { title: 'Mapa de Sereno', AT: { praca: [0, 0, 0, 'cidade', [-11.7, -9.3, 11.7, 11.4]], cartorio: [-14.95, -1.15, 1, 'cidade', null, [0, 1]], capela: [16.75, -3, -1, 'cidade'], recepcao: [0, 0, 0, 'hotel', null, [-2.9]], velorio: [11.7, 0, 0, 'hotel'], cozinhah: [-9.2, .05, 0, 'hotel'], quartoleta: [-7.55, -5.75, 0, 'hotel'], quarto7: [0, 0, 0, 'sete', null, [-1.6]] },
  FLOORS: { sete: ['Andar de cima', [-3.9, -3.5, 3.9, 3.6]], hotel: ['Hotel', [-13.7, -8.8, 18.7, 6]], cidade: ['Cidade', [-18.3, -10.2, 21.9, 12.6]] },
  GAPS: { cidade: [[-11.78, .1, .72, 1.1], [11.78, -3, .72, 1.5]], hotel: [[4.85, 1.65, .72, 1.7], [-4.85, 1.4, .72, 1.06], [-6.15, -3.3, .98, .72, 1]], sete: [] },
  WAYS: [['praca', 0, -8.6, 'hotel', 'Hotel', 'Porta do Grande Hotel Sereno'], ['recepcao', 1.75, 3.4, 'cidade', 'Praça', 'Porta para a praça'], ['recepcao', 1.25, -2.9, 'sete', 'Sobe', 'Escada para o quarto 7'], ['quarto7', 1.75, 2.7, 'hotel', 'Desce', 'Escada para a recepção']],
  SHORT: { praca: 'Praça', recepcao: 'Recepção', velorio: 'Salão', cozinhah: 'Cozinha', quartoleta: 'Gerência' } };
// the sanatorium: one long floor, and the chapel wing behind it on a sheet of its own
const WARD = { title: 'Mapa do sanatório', AT: { portaria: [0, 0, 0, 'terreo'], enfermaria: [14.1, .5, 0, 'terreo'], raiosx: [-9.2, -3.2, 0, 'terreo'], farmacia: [-9.1, 3.1, 0, 'terreo'], diretoria: [1.1, -8.1, 0, 'terreo'], rouparia: [19.7, -6.9, 0, 'terreo'], varanda: [27.7, .5, 1, 'terreo', [23.2, -8.1, 32.4, 9.1]], capelas: [0, 0, 0, 'capela'] },
  FLOORS: { capela: ['Capela', [-4.9, -4.6, 4.9, 4.6]], terreo: ['Sanatório', [-13.2, -11.8, 32.8, 9.6]] },
  GAPS: { terreo: [[5.25, .5, .72, 1.5], [-5.25, -1.4, .72, .96], [-5.25, 2.1, .72, .96], [3.5, -4.55, .98, .72, 1], [21.6, -3.75, .98, .72, 1], [22.95, .5, .72, 1.5]], capela: [] },
  WAYS: [['portaria', -3.5, -3.7, 'capela', 'Capela', 'Porta para a capela'], ['capelas', -1.5, 4, 'terreo', 'Portaria', 'Porta para a portaria']],
  SHORT: { portaria: 'Portaria', enfermaria: 'Enfermaria', raiosx: 'Raio X', farmacia: 'Farmácia', diretoria: 'Diretoria', capelas: 'Capela', varanda: 'Varanda', rouparia: 'Rouparia' } };
// the night train: the sleeping car, the dining car and the baggage car in a row, and the platform where it stands now and then
const TRAIN = { title: 'Mapa do Noturno', AT: { carro: [0, 0, 0, 'leitos'], cabine4: [-4.45, -2.88, 0, 'leitos', null, [0, 1]], cabine5: [-.72, -2.88, 0, 'leitos', null, [0, 1]], cabine9: [4.72, -2.88, 0, 'leitos', null, [0, 1]], varandat: [8.15, 0, 0, 'leitos', [6.75, -2.1, 10.35, 2.1]], restaurante: [0, 0, 0, 'frente'], copa: [-9.15, 0, 0, 'frente'], bagagem: [-17.3, 0, 0, 'frente'], plataforma: [0, 0, 0, 'estacao'] },
  FLOORS: { leitos: ['Carro-leito', [-6.7, -5.3, 10.8, 2.7]], frente: ['Frente do trem', [-23, -2.6, 6.7, 2.7]], estacao: ['Estação', [-9.8, -3.1, 9.8, 3.1]] },
  GAPS: { leitos: [[-4.15, -1.1, .78, .5, 1], [-1.03, -1.1, .78, .5, 1], [4.37, -1.1, .78, .5, 1], [-2.6, -1.96, .5, .74], [6.52, 0, .6, .86]], frente: [[-6.52, .3, .6, .86], [-11.78, .3, .6, .86]], estacao: [] },
  WAYS: [['carro', -5.6, 0, 'frente', 'Restaurante', 'Porta para o vagão-restaurante'], ['carro', 5.5, .35, 'estacao', 'Desce', 'Saída para a plataforma'], ['restaurante', 5.0, .3, 'leitos', 'Leitos', 'Porta para o corredor dos leitos'], ['plataforma', 1.15, 1.7, 'leitos', 'Sobe', 'Porta do trem']],
  SHORT: { cabine9: 'Cabine 9', cabine4: 'Cabine 4', cabine5: 'Cabine 5', carro: 'Corredor', restaurante: 'Restaurante', copa: 'Copa', bagagem: 'Bagagem', varandat: 'Varanda', plataforma: 'Plataforma' } };
const MAPS = { cap1: HOUSE, cap2: TOWN, cap3: WARD, cap4: TRAIN }, NEAR = 26; let { title: TITLE, AT, FLOORS, GAPS, WAYS, SHORT } = HOUSE;
const svg = (t, a = {}, ...k) => { const e = document.createElementNS('http://www.w3.org/2000/svg', t); for (const n in a) e.setAttribute(n, a[n]); e.append(...k); return e; };
const house = (id, x, z) => { const [cx, cz, q] = AT[id]; return q > 0 ? [cx + z, cz - x] : q < 0 ? [cx - z, cz + x] : [cx + x, cz + z]; }, local = (id, X, Z) => { const [cx, cz, q] = AT[id]; return q > 0 ? [cz - Z, X - cx] : q < 0 ? [Z - cz, cx - X] : [X - cx, Z - cz]; };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export function createPlan(X) {
  const { C, S } = X, box = $('map'), view = $('plan'), card = $('planCard'), tabs = $('floors'); let P = null, sheet, pins, lv = 'terreo', sel = null, aim = null, open = false, of = 'cap1'; const v = { x: 0, y: 0, k: 20 }, inked = new Set();
  const seen = id => X.G.rooms.includes(id), clues = id => Object.entries(C.clues).filter(([k, c]) => c.room === id && !c.hidden && !X.stops.lost(k) && (!C.later?.[k] || C.later[k](X.G)) && (!c.dark || X.G.dark === 2)).map(([k]) => k), got = id => clues(id).filter(k => X.G.clues.includes(k)), room = id => C.rooms[id], person = id => C.people[id]?.name || 'Dr. Augusto';
  const folk = id => X.story.folk(id, P[id].people);
  const BOUNDS = () => FLOORS[lv][1], rooms = () => Object.keys(AT).filter(id => AT[id][3] === lv), LV = id => AT[id][3];
  /** the part of the sheet a room takes */
  const rect = id => { const [cx, cz, q, , cut] = AT[id], [w, d] = P[id].size, W = q ? d : w, D = q ? w : d; return cut || [cx - W / 2, cz - D / 2, cx + W / 2, cz + D / 2]; };
  const here = () => AT[X.W.room.name] ? X.W.room.name : null;

  // ---------- moving the sheet ----------
  const place = (ease = false) => { if (!sheet) return; sheet.classList.toggle('ease', ease && !X.calm); sheet.style.transform = `translate(${v.x}px,${v.y}px) scale(${v.k / U})`; sheet.style.setProperty('--s', U / v.k); box.classList.toggle('near', v.k > NEAR); };
  /** the part of the screen not covered by the title or the card */
  function clear() { const w = view.clientWidth, h = view.clientHeight, f = tabs.getBoundingClientRect(), o = view.getBoundingClientRect(), side = f.height > f.width, top = side ? box.querySelector('.bar').offsetHeight + 4 : f.bottom - o.top + 6, left = side ? f.right - o.left + 10 : 14; if (card.hidden) return [left, top, w - 14, h - 14]; const c = card.getBoundingClientRect(); return c.width < w * .7 ? [left, top, c.left - o.left - 12, h - 14] : [left, top, w - 14, c.top - o.top - 12]; }
  function fit([x0, z0, x1, z1], ease = true, most = 90) { const [l, t, r, b] = clear(); v.k = Math.min((r - l) / (x1 - x0), (b - t) / (z1 - z0), most); v.x = (l + r) / 2 - (x0 + x1) / 2 * v.k; v.y = (t + b) / 2 - (z0 + z1) / 2 * v.k; place(ease); }
  const frame = id => { const [a, b, c, d] = rect(id); return [a - .5, b - .5, c + .5, d + .5]; };
  const least = () => { const [l, t, r, b] = clear(); return Math.min((r - l) / (BOUNDS()[2] - BOUNDS()[0]), (b - t) / (BOUNDS()[3] - BOUNDS()[1])) * .9; };
  function hold() { const w = view.clientWidth, h = view.clientHeight; v.x = clamp(v.x, w * .5 - BOUNDS()[2] * v.k, w * .5 - BOUNDS()[0] * v.k); v.y = clamp(v.y, h * .5 - BOUNDS()[3] * v.k, h * .5 - BOUNDS()[1] * v.k); }
  function zoom(f, px, py) { const k = clamp(v.k * f, least(), 110); v.x = px - (px - v.x) * k / v.k; v.y = py - (py - v.y) * k / v.k; v.k = k; hold(); place(); }

  // ---------- drawing ----------
  async function load() { if (P) return; P = (await import('../gen/plans.js')).PLANS; for (const id in P) P[id].people = P[id].people.filter(p => p[0] !== 'iris'); }
  async function drawing(id) { // the builder's drawing: just the edges of what stands there
    const { M, D } = await outline(id), c = el('canvas', 'ink'), k = 2, g = c.getContext('2d'); c.width = M.w * k; c.height = M.h * k; const im = g.createImageData(c.width, c.height), at = (x, y) => { const i = clamp(Math.floor(x), 0, M.w - 2), j = clamp(Math.floor(y), 0, M.h - 2), a = clamp(x - i, 0, 1), b = clamp(y - j, 0, 1), q = j * M.w + i; return (D[q] * (1 - a) + D[q + 1] * a) * (1 - b) + (D[q + M.w] * (1 - a) + D[q + M.w + 1] * a) * b; };
    for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) { const d = at(x / k - .25, y / k - .25), o = (y * c.width + x) * 4, line = clamp(1.6 - Math.abs(d) / 2.6, 0, 1), fill = d < 0 && (x + y) % 14 < 2 ? .26 : d < 0 ? .10 : 0; im.data.set([23, 18, 15, Math.max(line * .8, fill) * 255], o); }
    g.putImageData(im, 0, 0); c.style.cssText = `width:${M.w * M.cell * U}px;height:${M.h * M.cell * U}px;left:${(M.x + P[id].size[0] / 2) * U}px;top:${(M.z + P[id].size[1] / 2) * U}px`; return c;
  }
  function floor(id) {
    const [cx, cz, q, , cut] = AT[id], [w, d] = P[id].size, [la, lb] = cut ? [local(id, cut[0], cut[1]), local(id, cut[2], cut[3])] : [], b = el('div', 'plot' + (seen(id) ? ' seen' : '')); b.style.cssText = `width:${w * U}px;height:${d * U}px;left:${(cx - w / 2) * U}px;top:${(cz - d / 2) * U}px;${q ? `transform:rotate(${-90 * q}deg);` : ''}${cut ? `clip-path:inset(${(Math.min(la[1], lb[1]) + d / 2) * U}px ${(w / 2 - Math.max(la[0], lb[0])) * U}px ${(d / 2 - Math.max(la[1], lb[1])) * U}px ${(Math.min(la[0], lb[0]) + w / 2) * U}px)` : ''}`; b.dataset.id = id;
    drawing(id).then(c => b.prepend(c)).catch(() => 0); if (seen(id)) { const i = el('img'), p = P[id].pad; i.src = P[id].img; i.alt = ''; i.draggable = false; i.style.cssText = `left:${-p * U}px;top:${-p * U}px;width:${(w + 2 * p) * U}px;height:${(d + 2 * p) * U}px`; if (!inked.has(id)) { if (inked.size) i.className = 'fresh'; inked.add(id); } b.append(i); } return b;
  }
  function lines() { // walls behind the rooms, doorways and thread over them
    const under = svg('svg', { class: 'under' }), over = svg('svg', { class: 'over' }), [x0, z0, x1, z1] = BOUNDS().map((n, i) => n + (i < 2 ? -2 : 2)); for (const s of [under, over]) { s.setAttribute('viewBox', `${x0} ${z0} ${x1 - x0} ${z1 - z0}`); s.style.cssText = `left:${x0 * U}px;top:${z0 * U}px;width:${(x1 - x0) * U}px;height:${(z1 - z0) * U}px`; }
    for (const id of rooms()) { const [a, b, c, d] = rect(id); under.append(svg('rect', { x: a, y: b, width: c - a, height: d - b, class: 'wall' })); }
    for (const [x, z, w, h, up] of GAPS[lv]) over.append(svg('rect', { x: x - w / 2, y: z - h / 2, width: w, height: h, class: 'pass' }), svg('path', { d: up ? `M${x - w / 2} ${z - h / 2}v${h}M${x + w / 2} ${z - h / 2}v${h}` : `M${x - w / 2} ${z - h / 2}h${w}M${x - w / 2} ${z + h / 2}h${w}`, class: 'jamb' }));
    const stairs = (x, z, n) => over.append(svg('path', { d: Array.from({ length: n }, (_, i) => `M${x - .5 - i * .08} ${z + i * .32}h${1 + i * .16}v.32h-${1 + i * .16}z`).join(''), class: 'step' }));
    if (lv === 'terreo' && AT.hall) { stairs(0, 4.5, 4); stairs(5.65, -.8, 2); under.append(svg('path', { d: 'M0 0l.34 1.5 1.5.34-1.5.34-.34 1.5-.34-1.5-1.5-.34 1.5-.34z', class: 'rose', transform: 'translate(0 8.2)' }), svg('path', { d: 'M0 0l.34 1.5-.34.34zM1.84 1.84l-1.5.34-.34-.34zM0 3.68l-.34-1.5.34-.34zM-1.84 1.84l1.5-.34.34.34z', class: 'rose dark', transform: 'translate(0 8.2)' }), Object.assign(svg('text', { x: 0, y: 8.02, class: 'letter' }), { textContent: 'N' })); }
    if (lv === 'cima') stairs(0, 1.35, 2); if (lv === 'baixo') stairs(-2.2, 2.4, 2);
    let last = null, d = ''; for (const [r, x, z] of X.G.trail) { const id = X.G.rooms[r]; if (!AT[id] || LV(id) !== lv) { last = null; continue; } const p = house(id, x / 100, z / 100); d += last && (last.id === id || Math.hypot(p[0] - last.p[0], p[1] - last.p[1]) < 6) ? `L${p[0].toFixed(2)} ${p[1].toFixed(2)}` : `M${p[0].toFixed(2)} ${p[1].toFixed(2)}`; last = { id, p }; }
    const h = here(), m = X.W.player.root.position; if (last && h === last.id) d += `L${house(h, m.x, m.z).map(n => n.toFixed(2)).join(' ')}`; if (d) over.append(svg('path', { d, class: 'shade' }), svg('path', { d, class: 'thread' })); return [under, over];
  }
  const pin = (id, x, z, node) => { const [a, b] = house(id, x, z); node.style.left = a * U + 'px'; node.style.top = b * U + 'px'; return node; };
  const knob = (cls, label, fn, ...k) => { const b = el('button', cls, ...k); b.type = 'button'; b.setAttribute('aria-label', label); b.addEventListener('click', e => { e.stopPropagation(); S.click(); fn(); }); return b; };
  function marks() {
    const L = [], at = here(); for (const id of rooms()) {
      const n = got(id).length, t = clues(id).length, [x0, z0, x1, z1] = rect(id), known = seen(id), [dx = 0, up] = AT[id][5] || [], low = AT[id][1] >= -3 && id !== 'fachada' && !up;
      L.push(pin(id, ...local(id, (x0 + x1) / 2 + dx, low ? z1 + .12 : z0 - .12), knob('plate2' + (t && n === t ? ' full' : known ? '' : ' unk'), `${room(id)}${known ? t ? `, ${n} de ${t} provas` : '' : ', ainda não visitado'}`, () => choose(id), el('b', '', SHORT[id] || room(id)), known && t ? el('small', '', `${n}/${t}`) : null, known && t && n === t ? icon('check') : null)));
      if (known) for (const k of got(id)) { const s = P[id].spots[k]; if (s) L.push(pin(id, ...s.map((q, i) => clamp(q, -P[id].size[i] / 2 + .6, P[id].size[i] / 2 - .6)), knob('find', X.name(k), () => item(id, k), X.bag.thumb(k), el('span', '', X.name(k))))); }
      for (const [who, x, z] of folk(id)) if (known) { const met = X.G.met.includes(who) || who === 'augusto'; L.push(pin(id, x, z, knob('face', met ? person(who) : 'Pessoa desconhecida', () => choose(id, who), pic('people', who, met ? '' : 'dim'), el('span', '', met ? person(who) : 'Quem é?')))); }
    }
    for (const [id, x, z, to, t, label] of WAYS) if (LV(id) === lv) L.push(pin(id, x, z, knob('way', label, () => floorTo(to), icon(id === 'fachada' || to === 'fora' ? 'door' : 'steps'), el('span', '', t))));
    if (aim) L.push(pin(aim.id, aim.x, aim.z, el('i', 'aim', icon('pin'))));
    if (at && LV(at) === lv) { const m = X.W.player, p = m.root.position, y = m.heading, turn = AT[at][2] ? [Math.cos(y) * AT[at][2], -Math.sin(y) * AT[at][2]] : [Math.sin(y), Math.cos(y)], me = el('i', 'me', el('i', 'beak'), pic('people', 'iris')); me.firstChild.style.transform = `rotate(${Math.atan2(turn[0], -turn[1])}rad)`; me.setAttribute('role', 'img'); me.setAttribute('aria-label', `Você está aqui: ${room(at)}`); L.push(pin(at, p.x, p.z, me)); }
    pins.replaceChildren(...L); for (const b of sheet.querySelectorAll('.plot')) b.classList.toggle('on', b.dataset.id === sel);
    tabs.replaceChildren(...Object.entries(FLOORS).map(([k, [t]]) => { const L = Object.keys(AT).filter(id => LV(id) === k), b = el('button', '', el('span', '', t), at && LV(at) === k ? pic('people', 'iris') : null); b.type = 'button'; b.setAttribute('aria-pressed', k === lv); b.classList.toggle('unk', !L.some(seen)); b.addEventListener('click', () => { S.click(); floorTo(k); }); return b; }));
  }
  /** lays one floor's sheet on the table */
  function lay(k) { lv = k; sheet = el('div', 'house'); const [under, over] = lines(); pins = el('div', 'pins'); sheet.append(under, ...rooms().map(floor), over, pins); view.replaceChildren(sheet); }
  function floorTo(k) { if (k !== lv) S.fx('mapa', { v: .5 }); lay(k); overview(false); if (!X.calm) sheet.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260 }); }

  // ---------- the card ----------
  const go = f => { S.click(); close(); f(); };
  function show(...k) { const x = tool('close', 'Fechar os detalhes', () => overview(), 'close'); card.replaceChildren(x, ...k.filter(Boolean)); card.hidden = false; card.scrollTop = 0; }
  function choose(id, who) {
    if (LV(id) !== lv) lay(LV(id)); sel = id; aim = null; const at = here() === id, G = got(id), t = clues(id).length, known = seen(id), folk_ = known ? folk(id).map(p => p[0]) : []; const met = w => X.G.met.includes(w) || w === 'augusto';
    show(el('h3', '', room(id)), el('p', 'sum', known ? !t ? 'Nenhuma prova por aqui.' : G.length === t ? 'Você já encontrou tudo daqui.' : `Provas encontradas: ${G.length} de ${t}.` : 'Você ainda não entrou aqui.'),
      G.length ? el('div', 'finds', ...G.map(k => knob('mini', X.name(k), () => item(id, k), X.bag.thumb(k)))) : null,
      ...folk_.map(w => el('div', 'folk', pic('people', w, met(w) ? '' : 'dim'), el('b', '', met(w) ? person(w) : 'Quem é?'), w !== 'augusto' ? btn('Conversar', () => go(() => X.walkTo(id, null, w)), who === w ? 'go' : '') : null)),
      at ? el('p', 'sum', 'Você está aqui. Toque no chão do desenho para ir até um ponto.') : btn(`Ir para ${/^(Cab|Copa|Pla|Vagão de bag|Bib|Coz|Sala |Ade|Pra|Rec|Cap|Por|Enf|Far|Dir|Var|Rou)/.test(room(id)) ? 'a' : 'o'} ${(id === 'fachada' ? room(id) : SHORT[id] || room(id)).toLowerCase()}`, () => go(() => X.travel(id)), who ? '' : 'go', 'steps')); marks(); fit(frame(id));
  }
  function item(id, k) { if (LV(id) !== lv) lay(LV(id)); sel = id; aim = null; show(el('div', 'one', X.bag.thumb(k), el('h3', '', X.name(k))), el('p', 'sum', `Encontrado em: ${room(id)}.`), btn('Examinar', () => { S.click(); close(); X.bag.exam(k, X.G.clues, null); }, 'go', 'lens'), btn('Ir até o lugar', () => go(() => X.walkTo(id, P[id].spots[k])), '', 'steps'), btn('Voltar ao cômodo', () => choose(id), '', 'prev')); marks(); if (v.k <= NEAR) fit(frame(id)); }
  function point(id, x, z) { aim = { id, x, z }; const near = Object.entries(P[id].spots).length; S.tap(); show(el('h3', '', room(id)), el('p', 'sum', near ? 'Ir até o ponto marcado?' : ''), btn('Ir até aqui', () => go(() => X.walkTo(id, [x, z])), 'go', 'steps'), btn('Voltar ao cômodo', () => choose(id), '', 'prev')); marks(); }
  function overview(ease = true) { sel = aim = null; card.hidden = true; marks(); fit(BOUNDS(), ease); }

  // ---------- fingers ----------
  const F = new Map(); let gone = 0, gap = 0; const xy = e => { const b = view.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  view.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); // the drag is ours: otherwise the browser takes it for a fling and swallows the next tap
  view.addEventListener('pointerdown', e => { if (!F.size) gone = 0; F.set(e.pointerId, xy(e)); gap = 0; });
  addEventListener('pointermove', e => { const a = F.get(e.pointerId); if (!a || !open) return; const b = xy(e), dx = b[0] - a[0], dy = b[1] - a[1]; F.set(e.pointerId, b); gone += Math.hypot(dx, dy); if (F.size === 2) { const [p, q] = [...F.values()], g = Math.hypot(p[0] - q[0], p[1] - q[1]); v.x += dx / 2; v.y += dy / 2; if (gap) zoom(g / gap, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2); gap = g; gone += 9; } else if (gone > 7) { v.x += dx; v.y += dy; hold(); place(); } });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { F.delete(e.pointerId); gap = 0; });
  view.addEventListener('click', e => { // a drag that ends on a pin is not a tap on it
    if (gone > 7) { e.stopPropagation(); e.preventDefault(); return; } if (e.target.closest('button')) return; const [px, py] = xy(e), Xm = (px - v.x) / v.k, Zm = (py - v.y) / v.k, id = rooms().find(r => { const [a, b, c, d] = rect(r); return Xm > a && Xm < c && Zm > b && Zm < d; });
    if (!id) return sel ? overview() : 0; if (sel === id && seen(id)) return point(id, ...local(id, Xm, Zm)); S.click(); choose(id);
  }, true);
  view.addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(-e.deltaY * .0016), ...xy(e)); }, { passive: false });
  addEventListener('resize', () => { if (open) sel ? fit(frame(sel), false) : fit(BOUNDS(), false); });
  view.addEventListener('keydown', e => { const m = { ArrowLeft: [60, 0], ArrowRight: [-60, 0], ArrowUp: [0, 60], ArrowDown: [0, -60] }[e.code]; if (m) { v.x += m[0]; v.y += m[1]; hold(); place(true); e.preventDefault(); } else if (/^(Equal|NumpadAdd)$/.test(e.code)) zoom(1.25, view.clientWidth / 2, view.clientHeight / 2); else if (/^(Minus|NumpadSubtract)$/.test(e.code)) zoom(.8, view.clientWidth / 2, view.clientHeight / 2); });

  const close = () => { open = false; F.clear(); X.overlay(null, box, false); };
  box.querySelector('.bar .close').addEventListener('click', () => { S.click(); close(); });
  box.querySelector('.bar').insertBefore(el('div', 'tools', tool('pin', 'Onde estou', () => { const h = here(); if (h) choose(h); }), tool('house', 'Ver o andar todo', () => overview())), box.querySelector('.bar .close'));
  return {
    async show() {
      if (of !== C.id) { of = C.id; ({ title: TITLE, AT, FLOORS, GAPS, WAYS, SHORT } = MAPS[of]); inked.clear(); const h2 = box.querySelector('h2'); h2.lastChild.textContent = TITLE; box.setAttribute('aria-label', TITLE); }
      X.overlay('map', box, true); S.fx('mapa', { v: .9 }); open = true; card.hidden = true; sel = aim = null; try { await load(); } catch { close(); X.toast('Não consegui abrir o mapa. Tente de novo.'); return; } if (!open) return;
      const h = here(); lay(h ? LV(h) : Object.keys(FLOORS)[1]); marks(); if (h && !X.calm) { fit(frame(h), false); view.getBoundingClientRect(); setTimeout(() => open && !sel && fit(BOUNDS()), 260); } else fit(BOUNDS(), false); view.focus({ preventScroll: true });
    },
    close, esc() { sel ? overview() : close(); },
  };
}
