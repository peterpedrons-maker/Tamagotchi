// What one case leaves to the next: a good or a bad name, tools, favours, and people in jail who did nothing.
// The words are in data/honor.js. All of it follows from the office file: cases solved, cases closed wrong, favours spent.
import { HONOR as H } from './data/honor.js';
import { OFFICE as O } from './data/office.js';
import { CASES } from './data/cases.js';
import { caseFile } from './save.js';

export function createHonor(X) {
  const { C } = X, D = () => X.office.data, nth = id => O.cases.findIndex(c => c.id === id), before = id => O.cases[nth(id) - 1]?.id;
  const solved = id => !!D().cases[id], fell = id => !solved(id) && D().fell?.[id] || null, closed = id => solved(id) || !!fell(id);
  /** 'good', 'bad' or '' when a case is taken up; playing a solved case again changes nothing */
  const name = (id = C.id) => { const p = before(id); return !p || solved(id) ? '' : fell(p) ? 'bad' : solved(p) ? 'good' : ''; };
  /** who is in jail for something they did not do: [case, who] */
  const jailed = () => Object.entries(D().fell || {}).filter(([k, w]) => fell(k) && w !== CASES[k].accuse.culprit), inside = w => jailed().some(j => j[1] === w);
  const going = () => { const c = O.cases.find(c => { const g = !closed(c.id) && CASES[c.id] && caseFile.get(c.id); return g && g.began && !g.solved && !g.fallen; }); return c && c.id; };
  const api = {
    H, name, solved, fell, closed, jailed, inside, going,
    need: (id = C.id) => CASES[id].fallen.need + (name(id) === 'bad' ? H.more : 0),
    /** how many names the police chief takes */
    chances: (id = C.id, g = X.G) => (name(id) === 'bad' ? 1 : 2) + (g.extra ? 1 : 0),
    get few() { return name() === 'bad' ? H.few : C.fallen.few; },
    get stake() { return [...(name() === 'bad' && H.stake[C.id] || C.fallen.stake), ...(X.G.extra ? [H.extra] : [])]; },
    /** an answer somebody would rather not give */
    shut: (who, i) => name() === 'bad' && H.shut[C.id]?.[who]?.[i] || null,
    /** something somebody tells only a detective with a good name */
    open: who => name() === 'good' && H.open[C.id]?.[who] || null,
    has: tool => Object.entries(H.tools).some(([k, t]) => t.id === tool && solved(k)), tools: () => Object.entries(H.tools).filter(([k]) => solved(k)).map(([, t]) => t),
    favors: () => Object.entries(H.favors).filter(([k]) => solved(k) && !D().spent?.[k]).map(([k, f]) => ({ id: k, ...f })),
    /** the last scene without those who are in jail */
    stage: L => L.filter(p => !inside(p.id)), line: (i, l) => { for (const [w, m] of Object.entries(H.absent[C.id] || {})) if (inside(w) && m[i]) return m[i]; return l; },
    byline: t => /Lia Valadares/.test(t) && inside('lia') ? H.byline.lia : t,
    /** calls a favour in, for the case under way; says how it went: [mood, text, note] */
    spend(id, who) {
      const f = H.favors[id], k = going(); if (!f || !k || D().spent?.[id]) return null; const g = caseFile.get(k), Q = CASES[k]; let out;
      if (f.kind === 'chance') { g.extra = 1; out = [...f.done, 'Mais uma acusação neste caso']; }
      if (f.kind === 'alibi') { const ok = who !== Q.accuse.culprit && who !== f.murky[k]; g.alibi = { who, ok }; out = [...(ok ? f.yes : f.no), ok ? 'Álibi confirmado' : 'Sem álibi']; }
      if (f.kind === 'proof') { const left = Object.entries(Q.clues).filter(([c, v]) => !v.hidden && !v.dark && v.room !== 'plataforma' && !(Q.later?.[c] && !Q.later[c](g)) && !g.clues.includes(c) && !Q.lock?.[c]).map(([c]) => c); if (!left.length) return ['neutral', 'Você já achou tudo o que dava para achar. Guarde este favor.', '', true]; const c = left.find(c => Q.accuse.proofs.includes(c)) || left[0]; g.clues.push(c); out = [...f.done, `Nova prova: ${Q.clues[c].title}`]; }
      caseFile.put(k, g); (D().spent ||= {})[id] = k; X.office.save(); return out;
    },
  };
  return api;
}
