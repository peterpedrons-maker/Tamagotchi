// Small helpers shared by every screen.
import { icon, emblem } from './icons.js';
export { icon, emblem };
import { THUMBS } from '../gen/thumbs.js';
export const $ = id => document.getElementById(id);
export const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids.filter(k => k !== undefined && k !== null && k !== false)); return e; };
let click = () => {}; export const onClick = f => { click = f; };
/** A framed button. ic = icon name, sub = small second line. */
export const btn = (text, fn, cls = '', ic = '', sub = '') => { const b = el('button', 'btn ' + cls, ic && icon(ic), el('span', '', text, sub && el('small', '', sub))); b.type = 'button'; b.addEventListener('click', () => { click(); fn(b); }); return b; };
/** An icon-only button with an accessible name. */
export const tool = (ic, label, fn, cls = '') => { const b = el('button', 'tool ' + cls, icon(ic)); b.type = 'button'; b.title = label; b.setAttribute('aria-label', label); b.addEventListener('click', () => { click(); fn(b); }); return b; };
export const pic = (kind, id, cls = '', alt = '') => { const i = el('img', cls); i.src = THUMBS[kind][id]; i.alt = alt; i.draggable = false; return i; };
export const stars = (n, of = 3) => { const s = el('span', 'stars'); for (let i = 0; i < of; i++) { const k = icon('star'); if (i < n) k.classList.add('on'); s.append(k); } s.setAttribute('role', 'img'); s.setAttribute('aria-label', `${n} de ${of} estrelas`); return s; };
/** Tab row with arrow keys. */
export function tabs(box, list, cur, go) { box.setAttribute('role', 'tablist'); const B = list.map(([k, text, ic, badge]) => { const b = el('button', '', icon(ic), el('span', '', text), badge ? el('b', 'num', String(badge)) : null); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', k === cur); b.tabIndex = k === cur ? 0 : -1; b.dataset.k = k; b.addEventListener('click', () => { click(); go(k); }); return b; }); box.replaceChildren(...B); box.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); const i = list.findIndex(([k]) => k === cur), k = list[(i + d + list.length) % list.length][0]; go(k); box.querySelector(`[data-k="${k}"]`).focus(); }; }
