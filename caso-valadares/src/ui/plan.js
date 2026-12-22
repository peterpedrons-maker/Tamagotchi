// The house map: rooms photographed from above, joined at their doors. Pan, pinch, tap a room, tap a find, tap the floor to walk there.
// A room she has not been to is only a builder's drawing; it is painted the first time she sees it. Her steps are a red thread.
import { $, el, icon, btn, tool, pic } from './kit.js';
import { outline } from '../engine/nav.js';

const U = 40, D2R = Math.PI / 180; // css px per metre inside the sheet
// centre of each room in the house, and whether it is turned a quarter so its door meets the hall's
const AT = { hall: [0, 0], jardim: [-8.15, -4.2], biblioteca: [-7.75, 3.7, 1], cozinha: [7.75, -3.7], salao: [10.6, 3.8], quarto: [-17.4, -.9] }, BOUNDS = [-21.1, -8, 16, 8.2], SHORT = { hall: 'Hall', salao: 'Salão', quarto: 'Quarto' }, NEAR = 26;
const svg = (t, a = {}, ...k) => { const e = document.createElementNS('http://www.w3.org/2000/svg', t); for (const n in a) e.setAttribute(n, a[n]); e.append(...k); return e; };
const house = (id, x, z) => { const [cx, cz, q] = AT[id]; return q ? [cx + z, cz - x] : [cx + x, cz + z]; }, local = (id, X, Z) => { const [cx, cz, q] = AT[id]; return q ? [cz - Z, X - cx] : [X - cx, Z - cz]; };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export function createPlan(X) {
  const { C, S } = X, box = $('map'), view = $('plan'), card = $('planCard'); let P = null, sheet, pins, size = {}, sel = null, aim = null, open = false; const v = { x: 0, y: 0, k: 20 }, inked = new Set();
  const seen = id => X.G.rooms.includes(id), clues = id => Object.entries(C.clues).filter(([, c]) => c.room === id && !c.hidden).map(([k]) => k), got = id => clues(id).filter(k => X.G.clues.includes(k)), room = id => C.rooms[id], person = id => C.people[id]?.name || 'Dr. Augusto';
  const here = () => AT[X.W.room.name] ? X.W.room.name : null;

  // ---------- moving the sheet ----------
  const place = (ease = false) => { if (!sheet) return; sheet.classList.toggle('ease', ease && !X.calm); sheet.style.transform = `translate(${v.x}px,${v.y}px) scale(${v.k / U})`; sheet.style.setProperty('--s', U / v.k); box.classList.toggle('near', v.k > NEAR); };
  /** the part of the screen not covered by the title or the card */
  function clear() { const w = view.clientWidth, h = view.clientHeight, top = box.querySelector('.bar').offsetHeight + 4; if (card.hidden) return [14, top, w - 14, h - 14]; const c = card.getBoundingClientRect(), b = view.getBoundingClientRect(); return c.width < w * .7 ? [14, top, c.left - b.left - 12, h - 14] : [14, top, w - 14, c.top - b.top - 12]; }
  function fit([x0, z0, x1, z1], ease = true, most = 90) { const [l, t, r, b] = clear(); v.k = Math.min((r - l) / (x1 - x0), (b - t) / (z1 - z0), most); v.x = (l + r) / 2 - (x0 + x1) / 2 * v.k; v.y = (t + b) / 2 - (z0 + z1) / 2 * v.k; place(ease); }
  const frame = id => { const [cx, cz] = AT[id], [w, d] = size[id]; return [cx - w / 2 - .5, cz - d / 2 - .5, cx + w / 2 + .5, cz + d / 2 + .5]; };
  const least = () => { const [l, t, r, b] = clear(); return Math.min((r - l) / (BOUNDS[2] - BOUNDS[0]), (b - t) / (BOUNDS[3] - BOUNDS[1])) * .9; };
  function hold() { const w = view.clientWidth, h = view.clientHeight; v.x = clamp(v.x, w * .5 - BOUNDS[2] * v.k, w * .5 - BOUNDS[0] * v.k); v.y = clamp(v.y, h * .5 - BOUNDS[3] * v.k, h * .5 - BOUNDS[1] * v.k); }
  function zoom(f, px, py) { const k = clamp(v.k * f, least(), 110); v.x = px - (px - v.x) * k / v.k; v.y = py - (py - v.y) * k / v.k; v.k = k; hold(); place(); }

  // ---------- drawing ----------
  async function load() { if (P) return; P = (await import('../gen/plans.js')).PLANS; for (const id in AT) { const [w, d] = P[id].size; size[id] = AT[id][2] ? [d, w] : [w, d]; } }
  async function drawing(id) { // the builder's drawing: just the edges of what stands there
    const { M, D } = await outline(id), c = el('canvas', 'ink'), k = 2, g = c.getContext('2d'); c.width = M.w * k; c.height = M.h * k; const im = g.createImageData(c.width, c.height), at = (x, y) => { const i = clamp(Math.floor(x), 0, M.w - 2), j = clamp(Math.floor(y), 0, M.h - 2), a = clamp(x - i, 0, 1), b = clamp(y - j, 0, 1), q = j * M.w + i; return (D[q] * (1 - a) + D[q + 1] * a) * (1 - b) + (D[q + M.w] * (1 - a) + D[q + M.w + 1] * a) * b; };
    for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) { const d = at(x / k - .25, y / k - .25), o = (y * c.width + x) * 4, line = clamp(1.6 - Math.abs(d) / 2.6, 0, 1), fill = d < 0 && (x + y) % 14 < 2 ? .26 : d < 0 ? .10 : 0; im.data.set([23, 18, 15, Math.max(line * .8, fill) * 255], o); }
    g.putImageData(im, 0, 0); c.style.cssText = `width:${M.w * M.cell * U}px;height:${M.h * M.cell * U}px;left:${(M.x + P[id].size[0] / 2) * U}px;top:${(M.z + P[id].size[1] / 2) * U}px`; return c;
  }
  function floor(id) {
    const [cx, cz, q] = AT[id], [w, d] = P[id].size, b = el('div', 'plot' + (seen(id) ? ' seen' : '')); b.style.cssText = `width:${w * U}px;height:${d * U}px;left:${(cx - w / 2) * U}px;top:${(cz - d / 2) * U}px;${q ? 'transform:rotate(-90deg)' : ''}`; b.dataset.id = id;
    drawing(id).then(c => b.prepend(c)).catch(() => 0); if (seen(id)) { const i = el('img'), p = P[id].pad; i.src = P[id].img; i.alt = ''; i.draggable = false; i.style.cssText = `left:${-p * U}px;top:${-p * U}px;width:${(w + 2 * p) * U}px;height:${(d + 2 * p) * U}px`; if (!inked.has(id)) { if (inked.size) i.className = 'fresh'; inked.add(id); } b.append(i); } return b;
  }
  function lines() { // walls behind the rooms, doorways and thread over them
    const under = svg('svg', { class: 'under' }), over = svg('svg', { class: 'over' }), G = [], door = []; for (const s of [under, over]) { s.setAttribute('viewBox', '-22 -10 40 20'); s.style.cssText = `left:${-22 * U}px;top:${-10 * U}px;width:${40 * U}px;height:${20 * U}px`; }
    const path = 'M3.8 .95H5.9V4.65H5.4V5.75H4.8V2.05H3.8z'; under.append(svg('path', { d: path, class: 'wall' })); for (const id in AT) { const [cx, cz] = AT[id], [w, d] = size[id]; G.push(svg('rect', { x: cx - w / 2, y: cz - d / 2, width: w, height: d, class: 'wall' })); } under.append(...G);
    under.append(svg('path', { d: path, class: 'pass' })); for (const [x, z] of [[-4.05, -2.6], [-4.05, 1.6], [4.05, -2.55]]) door.push([x, z, .72, .96]); for (const [x, z, w, h] of door) over.append(svg('rect', { x: x - w / 2, y: z - h / 2, width: w, height: h, class: 'pass' }), svg('path', { d: `M${x - w / 2} ${z - h / 2}h${w}M${x - w / 2} ${z + h / 2}h${w}`, class: 'jamb' }));
    over.append(svg('path', { d: 'M3.7 1h.32v1h-.32zM5.2 4.7h.32v1H5.2z', class: 'pass' }), svg('path', { d: 'M-.75 4.5h1.5v.5h-1.5zM-.95 5h1.9v.4h-1.9zM-1.15 5.4h2.3v.4h-2.3z', class: 'step' })); const [qx, qz] = house('quarto', -1.9, 3); over.append(svg('path', { d: `M${qx - .5} ${qz - .1}h1v.45h-1zM${qx - .5} ${qz + .35}h1v.35h-1zM${qx - .5} ${qz + .7}h1v.35h-1zM${qx - .5} ${qz + 1.05}h1v.35h-1z`, class: 'step' }));
    under.append(svg('path', { d: 'M-17.4 3.7l.34 1.5 1.5.34-1.5.34-.34 1.5-.34-1.5-1.5-.34 1.5-.34z', class: 'rose', transform: 'translate(0 .9)' }), svg('path', { d: 'M-17.4 3.7l.34 1.5-.34.34zM-15.56 5.54l-1.5.34-.34-.34zM-17.4 7.38l-.34-1.5.34-.34zM-19.24 5.54l1.5-.34.34.34z', class: 'rose dark', transform: 'translate(0 .9)' }), Object.assign(svg('text', { x: -17.4, y: 4.4, class: 'letter' }), { textContent: 'N' }));
    let last = null, d = ''; for (const [r, x, z] of X.G.trail) { const id = X.G.rooms[r]; if (!AT[id]) { last = null; continue; } const p = house(id, x / 100, z / 100); d += last && (last.id === id || last.id !== 'quarto' && id !== 'quarto' && Math.hypot(p[0] - last.p[0], p[1] - last.p[1]) < 6) ? `L${p[0].toFixed(2)} ${p[1].toFixed(2)}` : `M${p[0].toFixed(2)} ${p[1].toFixed(2)}`; last = { id, p }; }
    const h = here(), m = X.W.player.root.position; if (last && h === last.id) d += `L${house(h, m.x, m.z).map(n => n.toFixed(2)).join(' ')}`; if (d) over.append(svg('path', { d, class: 'shade' }), svg('path', { d, class: 'thread' })); return [under, over];
  }
  const pin = (id, x, z, node) => { const [a, b] = house(id, x, z); node.style.left = a * U + 'px'; node.style.top = b * U + 'px'; return node; };
  const knob = (cls, label, fn, ...k) => { const b = el('button', cls, ...k); b.type = 'button'; b.setAttribute('aria-label', label); b.addEventListener('click', e => { e.stopPropagation(); S.click(); fn(); }); return b; };
  function marks() {
    const L = [], at = here(); for (const id in AT) {
      const n = got(id).length, t = clues(id).length, [w, d] = size[id], known = seen(id);
      L.push(pin(id, ...local(id, AT[id][0], AT[id][1] + (AT[id][1] < -3 ? -d / 2 - .12 : d / 2 + .12)), knob('plate2' + (n === t ? ' full' : known ? '' : ' unk'), `${room(id)}, ${known ? `${n} de ${t} provas` : 'ainda não visitado'}`, () => choose(id), el('b', '', SHORT[id] || room(id)), known ? el('small', '', `${n}/${t}`) : null, known && n === t ? icon('check') : null)));
      if (known) for (const k of got(id)) { const s = P[id].spots[k]; if (s) L.push(pin(id, ...s.map((q, i) => clamp(q, -P[id].size[i] / 2 + .6, P[id].size[i] / 2 - .6)), knob('find', X.name(k), () => item(id, k), X.bag.thumb(k), el('span', '', X.name(k))))); }
      for (const [who, x, z] of P[id].people) if (known) { const met = X.G.met.includes(who) || who === 'augusto'; L.push(pin(id, x, z, knob('face', met ? person(who) : 'Pessoa desconhecida', () => choose(id, who), pic('people', who, met ? '' : 'dim'), el('span', '', met ? person(who) : 'Quem é?')))); }
    }
    L.push(pin('hall', 0, -1.7, knob('way', 'Escada para o andar de cima', () => choose('quarto'), icon('steps'), el('span', '', 'Sobe'))));
    const up = el('h3', '', 'Andar de cima'); L.push(pin('quarto', 0, -size.quarto[1] / 2 - .75, up)); if (aim) L.push(pin(aim.id, aim.x, aim.z, el('i', 'aim', icon('pin'))));
    if (at) { const m = X.W.player, p = m.root.position, y = m.heading, turn = AT[at][2] ? [Math.cos(y), -Math.sin(y)] : [Math.sin(y), Math.cos(y)], me = el('i', 'me', el('i', 'beak'), pic('people', 'iris')); me.firstChild.style.transform = `rotate(${Math.atan2(turn[0], -turn[1])}rad)`; me.setAttribute('role', 'img'); me.setAttribute('aria-label', `Você está aqui: ${room(at)}`); L.push(pin(at, p.x, p.z, me)); }
    pins.replaceChildren(...L); for (const b of sheet.querySelectorAll('.plot')) b.classList.toggle('on', b.dataset.id === sel);
  }

  // ---------- the card ----------
  const go = f => { S.click(); close(); f(); };
  function show(...k) { const x = tool('close', 'Fechar os detalhes', () => overview(), 'close'); card.replaceChildren(x, ...k.filter(Boolean)); card.hidden = false; card.scrollTop = 0; }
  function choose(id, who) {
    sel = id; aim = null; const at = here() === id, G = got(id), t = clues(id).length, known = seen(id), folk = known ? P[id].people.map(p => p[0]) : []; const met = w => X.G.met.includes(w) || w === 'augusto';
    show(el('h3', '', room(id)), el('p', 'sum', known ? G.length === t ? 'Você já encontrou tudo daqui.' : `Provas encontradas: ${G.length} de ${t}.` : 'Você ainda não entrou aqui.'),
      G.length ? el('div', 'finds', ...G.map(k => knob('mini', X.name(k), () => item(id, k), X.bag.thumb(k)))) : null,
      ...folk.map(w => el('div', 'folk', pic('people', w, met(w) ? '' : 'dim'), el('b', '', met(w) ? person(w) : 'Quem é?'), w !== 'augusto' ? btn('Conversar', () => go(() => X.walkTo(id, null, w)), who === w ? 'go' : '') : null)),
      at ? el('p', 'sum', 'Você está aqui. Toque no chão do desenho para ir até um ponto.') : btn(`Ir para ${/^(Bib|Coz)/.test(room(id)) ? 'a' : 'o'} ${(SHORT[id] || room(id)).toLowerCase()}`, () => go(() => X.travel(id)), who ? '' : 'go', 'steps')); marks(); fit(frame(id));
  }
  function item(id, k) { sel = id; aim = null; show(el('div', 'one', X.bag.thumb(k), el('h3', '', X.name(k))), el('p', 'sum', `Encontrado em: ${room(id)}.`), btn('Examinar', () => { S.click(); close(); X.bag.exam(k, X.G.clues, null); }, 'go', 'lens'), btn('Ir até o lugar', () => go(() => X.walkTo(id, P[id].spots[k])), '', 'steps'), btn('Voltar ao cômodo', () => choose(id), '', 'prev')); marks(); if (v.k <= NEAR) fit(frame(id)); }
  function point(id, x, z) { aim = { id, x, z }; const near = Object.entries(P[id].spots).length; S.tap(); show(el('h3', '', room(id)), el('p', 'sum', near ? 'Ir até o ponto marcado?' : ''), btn('Ir até aqui', () => go(() => X.walkTo(id, [x, z])), 'go', 'steps'), btn('Voltar ao cômodo', () => choose(id), '', 'prev')); marks(); }
  function overview(ease = true) { sel = aim = null; card.hidden = true; marks(); fit(BOUNDS, ease); }

  // ---------- fingers ----------
  const F = new Map(); let gone = 0, gap = 0; const xy = e => { const b = view.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  view.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); // the drag is ours: otherwise the browser takes it for a fling and swallows the next tap
  view.addEventListener('pointerdown', e => { if (!F.size) gone = 0; F.set(e.pointerId, xy(e)); gap = 0; });
  addEventListener('pointermove', e => { const a = F.get(e.pointerId); if (!a || !open) return; const b = xy(e), dx = b[0] - a[0], dy = b[1] - a[1]; F.set(e.pointerId, b); gone += Math.hypot(dx, dy); if (F.size === 2) { const [p, q] = [...F.values()], g = Math.hypot(p[0] - q[0], p[1] - q[1]); v.x += dx / 2; v.y += dy / 2; if (gap) zoom(g / gap, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2); gap = g; gone += 9; } else if (gone > 7) { v.x += dx; v.y += dy; hold(); place(); } });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { F.delete(e.pointerId); gap = 0; });
  view.addEventListener('click', e => { // a drag that ends on a pin is not a tap on it
    if (gone > 7) { e.stopPropagation(); e.preventDefault(); return; } if (e.target.closest('button')) return; const [px, py] = xy(e), Xm = (px - v.x) / v.k, Zm = (py - v.y) / v.k, id = Object.keys(AT).find(r => Math.abs(Xm - AT[r][0]) < size[r][0] / 2 && Math.abs(Zm - AT[r][1]) < size[r][1] / 2);
    if (!id) return sel ? overview() : 0; if (sel === id && seen(id)) return point(id, ...local(id, Xm, Zm)); S.click(); choose(id);
  }, true);
  view.addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(-e.deltaY * .0016), ...xy(e)); }, { passive: false });
  addEventListener('resize', () => { if (open) sel ? fit(frame(sel), false) : fit(BOUNDS, false); });
  view.addEventListener('keydown', e => { const m = { ArrowLeft: [60, 0], ArrowRight: [-60, 0], ArrowUp: [0, 60], ArrowDown: [0, -60] }[e.code]; if (m) { v.x += m[0]; v.y += m[1]; hold(); place(true); e.preventDefault(); } else if (/^(Equal|NumpadAdd)$/.test(e.code)) zoom(1.25, view.clientWidth / 2, view.clientHeight / 2); else if (/^(Minus|NumpadSubtract)$/.test(e.code)) zoom(.8, view.clientWidth / 2, view.clientHeight / 2); });

  const close = () => { open = false; F.clear(); X.overlay(null, box, false); };
  box.querySelector('.bar .close').addEventListener('click', () => { S.click(); close(); });
  box.querySelector('.bar').insertBefore(el('div', 'tools', tool('pin', 'Onde estou', () => { const h = here(); if (h) choose(h); }), tool('house', 'Ver a casa toda', () => overview())), box.querySelector('.bar .close'));
  return {
    async show() {
      X.overlay('map', box, true); S.fx('mapa', { v: .9 }); open = true; card.hidden = true; sel = aim = null; try { await load(); } catch { close(); X.toast('Não consegui abrir o mapa. Tente de novo.'); return; } if (!open) return;
      sheet = el('div', 'house'); const [under, over] = lines(); pins = el('div', 'pins'); sheet.append(under, ...Object.keys(AT).map(floor), over, pins); view.replaceChildren(sheet); marks(); const h = here(); if (h && !X.calm) { fit(frame(h), false); view.getBoundingClientRect(); setTimeout(() => open && !sel && fit(BOUNDS), 260); } else fit(BOUNDS, false); view.focus({ preventScroll: true });
    },
    close, esc() { sel ? overview() : close(); },
  };
}
