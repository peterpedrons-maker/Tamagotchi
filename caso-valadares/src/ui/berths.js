// The board of berths in the corridor. Every passenger has a card that fills up with what Íris knows;
// one card or two can be taken down and thought about, and what they mean is for the player to say.
import { $, el, btn, icon, pic } from './kit.js';

export function createBerths(X) {
  const { C, S } = X, B = $('lamp'), T = $('lampTray'), M = $('lampSay'), J = $('lampAsk'), Q = () => C.berths, grid = el('div', 'berths'); let on = [], open = false, back = null, won = false;
  const say = t => { M.textContent = t; }, by = id => Q().list.find(b => b.id === id), known = b => { const seen = new Set(); return b.facts.filter(([k, t]) => (!k || X.has(k)) && !seen.has(t) && seen.add(t)); }, weight = (...L) => new Set(L.flatMap(b => known(b).filter(([k]) => k).map(([k]) => k))).size;
  function draw() {
    grid.replaceChildren(...Q().list.map(b => { const K = known(b), c = el('button', 'berth' + (b.icon ? ' none' : ''), el('i', 'num', b.n), b.pic ? pic('people', b.pic) : el('span', 'ph', icon(b.icon)), el('strong', '', b.name), el('ul', '', ...(K.length ? K.map(([, t]) => el('li', '', t)) : [el('li', 'q', 'Ainda não sei nada.')]))); c.type = 'button'; c.setAttribute('aria-pressed', on.includes(b.id)); c.addEventListener('click', () => pick(b.id)); return c; }));
    T.replaceChildren(...on.map(id => el('div', 'chip', el('b', '', by(id).n), el('span', '', by(id).name))));
    J.replaceChildren(...(won ? [btn('Pendurar os cartões', hide, 'go', 'check')] : on.length > 1 ? [btn('É a mesma pessoa', () => judge(true), 'half'), btn('São duas pessoas', () => judge(false), 'half')] : on.length ? [btn('Isto não é uma pessoa', () => doll(true), 'half'), btn('É gente, sim', () => doll(false), 'half')] : []));
  }
  function pick(id) { const i = on.indexOf(id); if (i >= 0) on.splice(i, 1); else { if (on.length > 1) on.shift(); on.push(id); } won = false; S.fx('papel', { v: .7 }); say(!on.length ? Q().lead : on.length < 2 ? `Leito ${by(on[0]).n}. ${known(by(on[0])).length > 1 ? 'Isto é o que eu sei.' : Q().say.few}` : 'Dois cartões lado a lado. São dois passageiros?'); draw(); }
  const find = id => { won = true; if (!X.G.clues.includes(id)) { X.gain('clues', id, true); S.found(true); } S.fx('carimbo'); draw(); };
  function judge(same) {
    const [a, b] = on.map(by), D = Q().say, hit = Q().same.includes(a.id) && Q().same.includes(b.id);
    if (!hit) { if (same) { S.wrong(); return say(D.not); } S.detail(); return say(D.twoOk); }
    if (!same) { S.tap(); return say(D.two); } if (weight(a, b) < Q().sameNeed) { S.tap(); return say(D.sameFew); } say(D.same); find(Q().sameClue);
  }
  function doll(yes) { const b = by(on[0]), D = Q().say; if (b.id !== Q().doll) { yes ? S.wrong() : S.detail(); return say(D.person); } if (!yes) { S.tap(); return say(D.dollFew); } if (weight(b) < Q().dollNeed) { S.tap(); return say(D.dollFew); } say(D.doll); find(Q().dollClue); }
  function show(done) { back = done; on = []; won = false; open = true; B.classList.add('board'); B.querySelector('h2 span, h2').lastChild.textContent = 'Quadro de leitos'; const pane = B.querySelector('.pane'); if (!grid.parentElement) pane.append(grid); X.overlay('lamp', B, true); draw(); say(Q().lead); grid.scrollTop = 0; B.querySelector('.close').focus({ preventScroll: true }); }
  function hide() { if (!open) return; open = false; on = []; X.overlay(null, B, false); B.classList.remove('board'); grid.remove(); const f = back; back = null; f?.(); }
  B.querySelector('.close').addEventListener('click', () => { if (!open) return; S.click(); hide(); });
  return { ask: 'Pensar nos leitos', icon: 'user', show, hide, layout() {}, key: () => false, pick, judge, doll, get open() { return open; }, get can() { return true; } };
}
