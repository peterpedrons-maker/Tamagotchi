// The evidence bag: items to turn in the hand, quotes, the crossing table, conclusions and files on the family.
import { $, el, icon, btn, tool, pic, tabs } from './kit.js';
import { options } from '../save.js';
const TABS = [['itens', 'Itens', 'bag'], ['falas', 'Falas', 'quote'], ['cruzar', 'Cruzar', 'link'], ['conclusoes', 'Conclusões', 'bulb'], ['suspeitos', 'Suspeitos', 'user']];
const DOUBT = ['Sem suspeita', 'De olho', 'Suspeita forte'];

export function createBag(X) {
  const { C, S } = X; let tab = 'itens', sel = [], msg = '', cur = null, list = [], back = null, powder = false, spots = [], note = null, open = false;
  const G = () => X.G, clue = id => C.clues[id], details = id => (C.details[id] || []), total = Object.values(C.details).flat().length, key = (id, d) => `${id}.${d.key}`, found = id => details(id).filter(d => G().found.includes(key(id, d))).length;
  // which object stands for a clue right now
  const form = id => { const done = G().done[id]; return { augusto: ['local', 'f_augusto'], bandeja: ['local', 'f_bandeja'], relogio: ['local', done ? 'f_relogio2' : 'f_relogio'], quadro: ['local', done ? 'f_quadro2' : 'f_quadro'], vaso: done ? ['joia'] : ['local', 'f_vaso'], gaveta: done ? ['recibo'] : ['local', 'f_gaveta'] }[id] || [id]; };
  const VIEW = { xicara: [.45, .5], joias: [.5, .5], sonifero: [.35, .6], joia: [.35, .5], luvas: [0, .05], brinco: [.25, .15], local: [.18, 0] };
  const thumb = id => C.notes[id] ? pic('people', C.notes[id].who) : pic('items', { vaso: G().done.vaso ? 'joia' : 'f_vaso', gaveta: G().done.gaveta ? 'recibo' : 'f_gaveta', joias: G().done.joias ? 'joias2' : 'joias', sonifero: G().done.sonifero ? 'sonifero2' : 'sonifero' }[id] || (form(id)[0] === 'local' ? form(id)[1] : id));
  const text = id => { const c = X.entry(id); return G().done[id] && c.after ? c.after : c.text; };
  const isNew = id => !(G().seen ||= []).includes(id), seen = id => { if (isNew(id)) { G().seen.push(id); X.save(); } };
  const fresh = () => [...G().clues, ...G().notes].filter(isNew).length;

  // ---------- the bag ----------
  const B = $('bag');
  function show(t) { if (t) tab = t; S.latch(); X.overlay('bag', B, true); msg = ''; draw(); B.querySelector('.close').focus({ preventScroll: true }); }
  function hide() { S.latch(); X.overlay(null, B, false); }
  function draw() {
    const P = $('bagPage'), y = P.scrollTop; P.dataset.tab = tab; P.replaceChildren(...{ itens, falas, cruzar, conclusoes, suspeitos }[tab]()); P.scrollTop = y;
    tabs($('bagTabs'), TABS.map(([k, t, i]) => [k, t, i, k === 'itens' ? G().clues.filter(isNew).length : k === 'falas' ? G().notes.filter(isNew).length : 0]), tab, k => { tab = k; msg = ''; if (k !== 'cruzar') sel = []; S.paper(); draw(); $('bagPage').scrollTop = 0; });
  }
  const lead = t => el('p', 'lead', t);
  function itens() {
    const all = Object.keys(C.clues), have = G().clues, g = el('div', 'slots');
    for (const id of have) { const n = details(id).length, f = found(id), b = el('button', 'slot', el('span', 'well', thumb(id)), el('span', 'nm', X.name(id)), el('span', 'dots', ...details(id).map((_, i) => el('i', i < f ? 'on' : '')))); b.type = 'button'; b.setAttribute('aria-label', `${X.name(id)}. Detalhes: ${f} de ${n}.`); if (isNew(id)) b.append(el('b', 'new', 'Novo')); b.addEventListener('click', () => { S.take(); exam(id, have, () => show('itens')); }); g.append(b); }
    for (let i = have.length; i < all.length; i++) g.append(el('div', 'slot empty', el('span', 'well', '?')));
    return [el('div', 'meter', el('span', '', `Provas ${have.length} de ${all.length}`), el('span', '', `Detalhes ${G().found.length} de ${total}`)), lead(have.length ? 'Toque em um item para girar, ampliar e procurar detalhes.' : 'A maleta está vazia. Examine os pontos com a lupa pela casa: o que servir de prova vem para cá.'), g];
  }
  function falas() {
    if (!G().notes.length) return [lead('Nenhuma fala importante ainda. Converse com a família e mostre as provas que encontrar.')];
    return [lead('O que disseram e pode fazer diferença.'), el('div', 'quotes', ...G().notes.map(id => { const n = C.notes[id], f = isNew(id); if (f) seen(id); return el('article', 'quote', pic('people', n.who), el('div', '', el('h3', '', n.title), el('p', '', n.text), el('small', '', C.people[n.who].name + (f ? ' · nova' : '')))); }))];
  }
  function cruzar() {
    const all = [...G().clues, ...G().notes], slot = i => { const id = sel[i], b = el('button', 'pick' + (id ? ' full' : ''), id ? thumb(id) : el('span', 'q', '+'), el('span', 'nm', id ? X.name(id) : 'Escolha abaixo')); b.type = 'button'; b.disabled = !id; if (id) { b.setAttribute('aria-label', `Tirar ${X.name(id)}`); b.addEventListener('click', () => { S.click(); sel.splice(i, 1); msg = ''; draw(); }); } return b; };
    const go = btn('Cruzar', cross, 'go', 'link'); go.disabled = sel.length < 2; const bench = el('div', 'bench', el('div', 'pair', slot(0), el('i', 'string'), slot(1)), el('p', 'say', msg || (sel.length === 2 ? 'Uma explica a outra?' : 'Junte duas anotações que se explicam.')), go); bench.querySelector('.say').setAttribute('role', 'status');
    return [bench, el('div', 'minis', ...all.map(id => { const b = el('button', 'mini', thumb(id), el('span', 'nm', X.name(id))); b.type = 'button'; b.setAttribute('aria-pressed', sel.includes(id)); b.addEventListener('click', () => { S.take(); msg = ''; sel = sel.includes(id) ? sel.filter(x => x !== id) : [...sel.slice(-1), id]; draw(); }); return b; })), ...(all.length < 2 ? [lead('Você precisa de pelo menos duas anotações.')] : [])];
  }
  function cross() {
    const hit = Object.entries(C.deductions).find(([, d]) => d.pairs.some(p => p.every(x => sel.includes(x)))), un = sel.find(id => !X.ready(id));
    if (hit && G().ded.includes(hit[0])) { msg = 'Você já chegou a essa conclusão.'; return draw(); }
    if (hit && un) { S.chime(false); msg = `Quase. Examine melhor primeiro: ${X.name(un)}.`; return draw(); }
    if (!hit) { S.chime(false); msg = 'Essas duas não se explicam. Tente outra combinação.'; draw(); const b = B.querySelector('.pair'); if (!X.calm) b.animate([{ transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], { duration: 180, iterations: 2 }); return; }
    G().ded.push(hit[0]); X.save(); S.chime(true); const [a, b] = sel; sel = []; msg = ''; const R = $('reveal'), n = G().ded.length, ok = btn('Guardar conclusão', () => { R.hidden = true; tab = 'conclusoes'; draw(); $('bagPage').scrollTop = 1e6; B.querySelector('.close').focus({ preventScroll: true }); X.goal(true); }, 'go', 'check');
    R.replaceChildren(el('div', 'card3', el('div', 'pair', thumb(a), el('i', 'string'), thumb(b)), el('h2', '', hit[1].title), el('p', '', hit[1].text), n === C.needDeductions ? el('p', 'plus', 'Com isso, o Inspetor Barros já aceita ouvir sua acusação.') : null, ok)); R.hidden = false; ok.focus({ preventScroll: true });
  }
  function conclusoes() {
    const n = G().ded.length, need = C.needDeductions, all = Object.keys(C.deductions).length;
    return [el('div', 'meter', el('span', '', `Conclusões ${n} de ${all}`)), lead(n >= need ? 'Já dá para fazer a acusação. O Inspetor Barros está no hall.' : n ? `Com ${need} conclusões, o Inspetor Barros aceita ouvir sua acusação.` : `Nenhuma ainda. Junte duas anotações na aba Cruzar. Com ${need} conclusões, o Inspetor Barros aceita ouvir sua acusação.`), el('div', 'quotes', ...G().ded.map(id => { const d = C.deductions[id], p = d.pairs.find(p => p.every(X.has)) || d.pairs[0]; return el('article', 'quote ded', el('div', 'duo', thumb(p[0]), thumb(p[1])), el('div', '', el('h3', '', d.title), el('p', '', d.text))); }))];
  }
  function suspeitos() {
    return [lead('O que você sabe de cada pessoa. A marca de suspeita é só sua: serve para organizar as ideias.'), el('div', 'files', ...Object.entries(C.people).filter(([, p]) => !p.inspector).map(([id, p]) => {
      const met = G().met.includes(id), q = G().notes.filter(k => C.notes[k].who === id), lv = G().sus[id] || 0, seg = el('div', 'seg'); seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', `Suspeita sobre ${p.name}`); DOUBT.forEach((t, i) => { const b = el('button', '', t); b.type = 'button'; b.setAttribute('aria-pressed', lv === i); b.addEventListener('click', () => { S.click(); G().sus[id] = i; X.save(); draw(); }); seg.append(b); });
      return el('article', `file lv${lv}`, el('div', 'mug', pic('people', id, met ? '' : 'dim')), el('div', '', el('h3', '', p.name), el('small', '', `${p.role} · ${C.rooms[C.at[id]]}`), el('p', '', !met ? 'Você ainda não conversou com essa pessoa.' : q.length ? q.map(k => C.notes[k].text).join(' ') : 'Nada de importante anotado até agora.')), seg); }))];
  }

  // ---------- an item in the hand ----------
  const E = $('exam'), D = $('dots');
  async function exam(id, from, onBack) {
    list = from?.length ? [...from] : [id]; back = onBack; B.hidden = true; X.overlay('exam', E, true, true); open = true; await put(id); E.querySelector('.close').focus({ preventScroll: true });
  }
  async function put(id) {
    cur = id; note = null; powder = false; spots = []; D.replaceChildren(); seen(id); const [model, photo] = form(id), plain = photo && !['augusto', 'bandeja', 'relogio', 'quadro'].includes(id); sheet();
    try { const it = await X.W.studio.show({ model, photo, view: VIEW[model] || [.22, .04], open: !!G().done[id], details: plain ? [] : details(id) }); if (cur !== id || !open) return; X.W.table = true; X.W.studio.powder(false); layout();
      spots = it.marks.map(m => { const b = el('button', 'spot', el('i', '', icon('lens'))); b.type = 'button'; b.setAttribute('aria-label', 'Examinar este detalhe'); b.addEventListener('click', () => find(m)); D.append(b); return { m, b }; }); paintSpots();
    } catch (e) { console.error(e); X.toast('Não consegui abrir este item. Tente de novo.'); }
  }
  const paintSpots = () => spots.forEach(({ m, b }) => b.classList.toggle('on', G().found.includes(key(cur, m))));
  function find(m) { const k = key(cur, m); X.W.studio.focus(m); note = m; if (!G().found.includes(k)) { G().found.push(k); X.save(); S.chime(true); } else S.click(); paintSpots(); sheet(); }
  function sheet() {
    const id = cur, c = clue(id), i = list.indexOf(id), n = spots.length || (form(id)[0] === 'local' && !['augusto', 'bandeja', 'relogio', 'quadro'].includes(id) ? 0 : details(id).length), f = found(id), lid = ['joias', 'sonifero'].includes(id), smooth = ['xicara', 'brinco', 'luvas', 'joias', 'sonifero'].includes(id) || form(id)[0] === 'joia', can = c.act && !G().done[id];
    $('examName').replaceChildren(X.name(id), el('small', '', C.rooms[c.room])); const Sx = $('sheet'), acts = el('div', 'opts'), row = el('div', 'tools');
    if (note) Sx.replaceChildren(el('div', 'lupa', icon('lens'), el('div', '', el('h3', '', note.title), el('p', '', note.text))), el('div', 'opts', btn('Continuar examinando', () => { note = null; X.W.studio.reset(); sheet(); }, 'half go', 'turn')));
    else {
      if (lid && can) acts.append(btn(c.act, () => { G().done[id] = 1; X.save(); S.wood(); S.chime(true); X.W.studio.open(true); sheet(); }, 'go', 'open'));
      if (smooth) { const b = btn(powder ? 'Limpar pó' : 'Digitais', () => { powder = !powder; X.W.studio.powder(powder); if (powder) S.brush(); sheet(); }, 'half', 'print'); b.setAttribute('aria-pressed', powder); row.append(b); }
      row.append(btn('Virar', () => { S.paper(); X.W.studio.flip(); }, 'half', 'turn')); row.append(btn('Cruzar', () => { sel = [id]; tab = 'cruzar'; close(); X.bagBack(); show('cruzar'); }, 'half', 'link'));
      const dig = powder && !details(id).some(d => d.po) ? 'Nada aproveitável: só borrões.' : powder && details(id).some(d => d.po && !G().found.includes(key(id, d))) ? 'O pó grudou em alguma coisa. Gire o item para achar.' : '';
      Sx.replaceChildren(el('p', '', text(id)), ...(dig ? [el('p', 'plus', dig)] : []), can && !lid ? el('p', 'plus', `Ainda dá para mexer nisso no lugar: ${C.rooms[c.room]}.`) : '', n ? el('div', 'prog', el('span', 'dots', ...details(id).map((_, k) => el('i', k < f ? 'on' : ''))), el('span', '', f === n ? 'Todos os detalhes encontrados' : `Detalhes ${f} de ${n}. Gire e procure os círculos.`)) : '', ...(acts.children.length ? [acts] : []), row);
      if (f) Sx.append(el('ul', 'done', ...details(id).filter(d => G().found.includes(key(id, d))).map(d => el('li', '', el('b', '', d.title + '. '), d.text))));
    }
    Sx.scrollTop = 0; E.querySelector('.prev').disabled = i <= 0; E.querySelector('.next').disabled = i >= list.length - 1; layout();
  }
  function layout() { if (!open) return; const w = innerWidth, h = innerHeight, r = $('sheet').parentElement.getBoundingClientRect(), wide = r.left > w * .4, top = $('examName').getBoundingClientRect().bottom + 6; X.W.studio.s.rect = wide ? [0, top, r.left, h - top - 40] : [0, top, w, Math.max(120, r.top - top - 6)]; }
  function close() { open = false; X.W.table = false; X.overlay(null, E, false); }
  const leave = () => { const b = back; close(); b?.(); };
  const go = d => { const i = list.indexOf(cur) + d; if (i >= 0 && i < list.length) { S.paper(); put(list[i]); } };
  B.querySelector('.close').addEventListener('click', hide); E.querySelector('.close').addEventListener('click', () => { S.click(); leave(); }); E.querySelector('.prev').addEventListener('click', () => go(-1)); E.querySelector('.next').addEventListener('click', () => go(1));
  return {
    show, hide, exam, thumb, text, fresh, total, layout, key, leave, go,
    esc() { if (!$('reveal').hidden) $('reveal').querySelector('button').click(); else if (X.state === 'exam') { if (note) { note = null; X.W.studio.reset(); sheet(); } else leave(); } else hide(); },
    tick(dt) { const T = X.W.studio; T.tick(dt, X.calm); if (T.item) for (const { m, b } of spots) { const p = T.spot(m), lid = m.open && T.s.to < .5, ok = !note && p.facing > .34 && !lid && (!m.po || powder) && !(powder && !m.po); b.hidden = !ok; if (ok) b.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px)`; } },
  };
}
