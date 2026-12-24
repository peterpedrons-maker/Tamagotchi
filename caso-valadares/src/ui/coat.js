// The coat: Íris opens it and the lining is the inventory. Papers, objects, snapshots and notes sit in pockets,
// and a red thread sews one piece of evidence to another. A small notebook keeps conclusions and suspects.
import { $, el, icon, btn, pic, tabs } from './kit.js';
import { options } from '../save.js';
const DOUBT = ['Sem suspeita', 'De olho', 'Suspeita forte'], NS = 'http://www.w3.org/2000/svg';

export function createCoat(X) {
  const { C, S } = X; let KIT, PLACE, PAPER, THING, LATE; const recase = () => { KIT = C.kit; PLACE = KIT.photos; PAPER = KIT.papers; THING = KIT.things; LATE = KIT.late; }; recase(); let sewing = false, first = null, msg = '', page = 'conclusoes', cur = null, list = [], back = null, brush = false, spots = [], note = null, open = false, say = '', opening = false, glintT = 0;
  const G = () => X.G, loose = id => X.office?.secrets[id], clue = id => C.clues[id] || loose(id), details = id => (C.details[id] || loose(id)?.details || []), log = id => loose(id) ? X.office.data.found : G().found, key = (id, d) => `${id}.${d.key}`, found = id => details(id).filter(d => log(id).includes(key(id, d))).length;
  // which object stands for a clue right now
  const form = id => { const f = KIT.form[id], n = f ? G().done[id] && f[1] || f[0] : id; return n.startsWith('f_') ? ['local', n] : [n]; };
  const VIEW = { estrela: [.35, .5], feijao: [.3, .35], lenco: [.1, .1],  santo: [.45, .12],  xicara: [.45, .5], joias: [.5, .5], sonifero: [.35, .6], pratinho: [.3, .75], joia: [.35, .5], luvas: [0, .05], brinco: [.25, .15], local: [.18, 0] };
  const thumb = id => C.notes[id] ? pic('people', C.notes[id].who) : pic('items', KIT.thumb[id]?.[G().done[id] ? 1 : 0] || form(id).at(-1), 'cut');
  const text = id => { const c = X.entry(id) || loose(id); return G().done[id] && c.after ? c.after : c.text; };
  const isNew = id => !(G().seen ||= []).includes(id), seen = id => { if (!loose(id) && isNew(id)) { G().seen.push(id); X.save(); } };
  const fresh = () => [...G().clues, ...G().notes].filter(isNew).length;

  // ---------- opening and closing ----------
  const B = $('bag'), L = $('lining'), wait = ms => new Promise(r => setTimeout(r, ms));
  let settle; const pose = c => { B.classList.remove('unfold', 'again', 'shut'); if (c) { void B.offsetWidth; B.classList.add(c); } };
  /** The lining on Íris grows until it is the whole screen (or shrinks back): one shape, cut like cloth. */
  function grow(out) {
    const w = innerWidth, h = innerHeight, N = 7, q = X.lining(), full = [[-30, -30], [w + 30, -30], [w + 30, h + 30], [-30, h + 30]];
    const cut = (P, wave, k = 0) => 'polygon(' + P.flatMap((a, i) => { const b = P[(i + 1) % 4], nx = b[1] - a[1], ny = a[0] - b[0], l = Math.hypot(nx, ny) || 1; return Array.from({ length: N }, (_, j) => { const u = j / N, s = Math.sin(u * 6.28 * 1.5 + i * 2 + k) * wave * Math.sin(u * 3.14); return `${(a[0] + (b[0] - a[0]) * u + nx / l * s).toFixed(1)}px ${(a[1] + (b[1] - a[1]) * u + ny / l * s).toFixed(1)}px`; }); }).join(',') + ')';
    const mid = u => q.map((a, i) => a.map((v, k) => v + (full[i][k] - v) * u)), F = [{ clipPath: cut(q, 3), opacity: out ? 0 : 1, offset: 0 }, { clipPath: cut(mid(.05), 7, .6), opacity: 1, offset: .16 }, { clipPath: cut(mid(.45), 22, 1.8), offset: .52 }, { clipPath: cut(mid(.86), 16, 3), offset: .80 }, { clipPath: cut(full, 0, 3.6), opacity: 1, offset: 1 }];
    return B.animate(F, { duration: out ? 620 : 430, easing: out ? 'cubic-bezier(.3,.1,.2,1)' : 'cubic-bezier(.4,0,.5,1)', direction: out ? 'normal' : 'reverse', fill: 'both' });
  }
  async function show(t, home) {
    if (opening) return; msg = ''; first = null; sewing = t === 'costurar'; if (C.deductions[t]) t = 'conclusoes'; const swing = B.hidden && !X.calm && X.state === 'walk' && !X.worn; if (swing) { opening = true; await X.wear(true); } else if (B.hidden && !X.worn) S.fx('abrecasaco', { v: .9 });
    X.overlay('bag', B, true);  S.inside(true); draw(); $('bagPage').scrollTop = 0; clearTimeout(settle);
    if (swing) { X.peek(true); pose('unfold'); const g = grow(true); g.finished.then(() => { g.cancel(); opening = false; X.peek(false); threads(); }, () => 0); settle = setTimeout(() => pose(), 1700); } else if (!X.calm) { pose(home ? '' : 'again'); if (home) { const b = L.querySelector(`[data-id="${home}"]`); if (b) { b.scrollIntoView({ block: 'nearest' }); b.classList.add('home'); } } else settle = setTimeout(() => pose(), 700); }
    if (t === 'conclusoes' || t === 'suspeitos' || t === 'falas' || t === 'noite') book(t); B.querySelector('.close').focus({ preventScroll: true });
  }
  async function hide() {
    if (opening) return; clearTimeout(settle); $('book').hidden = $('slip').hidden = true; S.inside(false); if (X.calm || !X.worn) S.fx('fechacasaco', { v: .9 }); else { opening = true; X.peek(true); pose('shut'); const g = grow(false); await g.finished.catch(() => 0); B.hidden = true; g.cancel(); pose(); }
    await X.wear(false); opening = false; X.overlay(null, B, false);
  }

  // ---------- the lining ----------
  const where = id => PLACE.includes(id) || LATE.includes(id) && !G().done[id] ? 'fotos' : PAPER.includes(id) ? 'papeis' : 'objetos';
  function pocket(id, kind) {
    const isNote = !!C.notes[id], n = isNote ? 0 : details(id).length, f = isNote ? 0 : found(id), b = el('button', `pk ${kind}`, el('span', 'it', thumb(id)), el('span', 'cloth', el('span', 'nm', X.name(id)), n ? el('span', 'dots', ...details(id).map((_, i) => el('i', i < f ? 'on' : ''))) : null)); b.type = 'button'; b.dataset.id = id; if (isNew(id)) b.append(el('b', 'new', 'Novo'));
    b.setAttribute('aria-label', isNote ? `${X.name(id)}, fala` : `${X.name(id)}. Detalhes: ${f} de ${n}.`); if (sewing) b.setAttribute('aria-pressed', first === id); b.addEventListener('click', e => { if (e.detail && b._drag) { b._drag = false; return; } pickUp(id); }); return b;
  }
  /** the watch has a pocket of its own, and a chain sewn to the lining */
  function watch() { const b = el('button', 'pk obj watch', el('i', 'chain'), el('span', 'it', pic('items', 'relogio_bolso', 'cut')), el('span', 'cloth', el('span', 'nm', 'Relógio da vó'))); b.type = 'button'; b.setAttribute('aria-label', 'Relógio de bolso: ver a hora'); b.addEventListener('click', () => { if (opening || sewing) return; B.hidden = true; X.clock.show(() => { $('watch').hidden = true; show(null, 'relogio'); }); }); return b; }
  const empty = kind => el('span', `pk empty ${kind}`, el('span', 'it', '?'), el('span', 'cloth'));
  function draw() {
    const have = G().clues, by = { papeis: [], objetos: [], fotos: [] }; for (const id of have) by[where(id)].push(id); const y = $('bagPage').scrollTop;
    // empty pockets show how much is still out there, without saying what
    const out = L => L.filter(i => LATE.includes(i) ? !G().done[i] : !have.includes(i)).length, left = { papeis: out(PAPER), objetos: out(THING), fotos: PLACE.filter(i => C.clues[i] && !have.includes(i)).length };
    const sec = (kind, tag, cells) => el('section', `sec ${kind}`, el('h3', 'tag', tag), el('div', 'row', ...cells)); const notes = G().notes, slips = Object.keys(C.notes).length - notes.length;
    L.replaceChildren(el('div', 'side1', X.clock.on ? sec('relogio', 'Bolso do relógio', [watch()]) : null, sec('fotos', 'Presas com alfinete', [...by.fotos.map(i => pocket(i, 'foto')), ...Array.from({ length: left.fotos }, () => empty('foto'))]), sec('papeis', 'Bolso de dentro', [...by.papeis.map(i => pocket(i, 'papel')), ...Array.from({ length: left.papeis }, () => empty('papel'))])),
      el('div', 'side2', sec('objetos', 'Bolsinhos', [...by.objetos.map(i => pocket(i, 'obj')), ...Array.from({ length: left.objetos }, () => empty('obj'))]), sec('falas', 'Bilhetes do que disseram', [...notes.map(i => pocket(i, 'slip')), ...Array.from({ length: slips }, () => empty('slip'))])));
    L.querySelectorAll('.pk').forEach((b, i) => b.style.setProperty('--i', Math.min(i, 16))); const svg = document.createElementNS(NS, 'svg'); svg.id = 'threads'; svg.setAttribute('aria-hidden', 'true'); L.append(svg); threads();
    B.classList.toggle('sewing', sewing); $('sew').setAttribute('aria-pressed', sewing); $('sew').querySelector('span').textContent = sewing ? 'Soltar' : 'Costurar'; $('bagSay').textContent = msg || (sewing ? first ? `Agora leve a linha de “${X.name(first)}” até a outra prova.` : 'Agulha na mão. Ligue duas provas, ou uma prova e uma fala: toque numa e depois na outra, ou arraste a linha.' : have.length ? `${have.length} de ${(Object.keys(C.clues).length - (C.spare || 0))} provas nos bolsos. Toque numa para tirar do bolso.` : 'Os bolsos estão vazios. O que servir de prova vem parar aqui.');
    const n = G().ded.length; $('bookN').textContent = n; $('bookN').hidden = !n; $('bagPage').scrollTop = y;
  }
  const mid = id => { const e = L.querySelector(`[data-id="${id}"]`); if (!e) return null; const a = e.getBoundingClientRect(), o = L.getBoundingClientRect(); return [a.left - o.left + a.width / 2, a.top - o.top + a.height * .40]; };
  const stitch = ([x0, y0], [x1, y1], seed = 1) => { const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1, b = Math.min(34, l * .16) * (seed % 2 ? 1 : -1), nx = -dy / l * b, ny = dx / l * b + 10; return `M${x0} ${y0}Q${(x0 + x1) / 2 + nx} ${(y0 + y1) / 2 + ny} ${x1} ${y1}`; };
  const line = (d, cls) => { const g = document.createElementNS(NS, 'g'); g.setAttribute('class', cls); for (const c of ['sh', 'th', 'hi']) { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('class', c); g.append(p); } return g; };
  const pairOf = id => { const d = C.deductions[id]; return G().sewn?.[id] || d.pairs.find(p => p.every(X.has)) || d.pairs[0]; };
  function threads(live, freshId) {
    const T = $('threads'); if (!T) return; T.setAttribute('viewBox', `0 0 ${L.clientWidth} ${L.scrollHeight}`); T.style.height = L.scrollHeight + 'px'; T.replaceChildren(); G().ded.forEach((id, i) => { const [a, b] = pairOf(id).map(mid); if (!a || !b) return; const g = line(stitch(a, b, i), 'sewn' + (id === freshId ? ' fresh' : '')); if (id === freshId) for (const p of g.children) p.style.setProperty('--len', Math.hypot(a[0] - b[0], a[1] - b[1]) * 1.2 + 20); T.append(g); for (const [x, y] of [a, b]) { const c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', 5); T.append(c); } });
    if (live && first) { const a = mid(first); if (a) T.append(line(stitch(a, live), 'live')); }
  }
  function pickUp(id) {
    if (opening) return; if (sewing) { if (!first) { first = id; msg = ''; S.fx('agulha', { v: .8 }); return draw(); } if (first === id) { first = null; msg = ''; S.fx('solta', { v: .7 }); return draw(); } return join(first, id); }
    if (C.notes[id]) return slip(id); S.pocket(); setTimeout(() => S.grab(id), 110); const it = L.querySelector(`[data-id="${id}"] .it`), go = () => { opening = false; exam(id, order(), () => show(undefined, cur)); }; if (X.calm || !it) return go(); opening = true; it.style.zIndex = 3; it.animate([{ transform: 'none' }, { transform: 'translateY(-30px) scale(1.16)', offset: .6 }, { transform: 'translateY(-46px) scale(1.5)', opacity: 0 }], { duration: 210, easing: 'ease-in', fill: 'forwards' }).finished.then(go, go);
  }
  const order = () => ['fotos', 'papeis', 'objetos'].flatMap(k => G().clues.filter(i => where(i) === k));
  function slip(id) { const n = C.notes[id]; S.paper(); seen(id); const ok = btn('Guardar', () => { P.hidden = true; S.pocket(); draw(); L.querySelector(`[data-id="${id}"]`)?.focus({ preventScroll: true }); }, 'go', 'check'), P = $('slip'); P.replaceChildren(el('article', 'note', el('div', 'top', pic('people', n.who), el('div', '', el('small', '', C.people[n.who].name), el('h3', '', n.title))), el('p', '', n.text), el('div', 'opts', btn('Costurar', () => { P.hidden = true; sewing = true; first = id; msg = ''; S.fx('agulha', { v: .8 }); draw(); }, 'half', 'needle'), ok))); P.hidden = false; ok.focus({ preventScroll: true }); }

  // ---------- needle and thread ----------
  function join(a, b) {
    const hit = Object.entries(C.deductions).find(([, d]) => d.pairs.some(p => p.includes(a) && p.includes(b))), un = [a, b].find(id => !X.ready(id)); first = null;
    if (hit && G().ded.includes(hit[0])) { msg = 'Essas duas já contam uma história só. Você já costurou essa conclusão.'; S.fx('solta'); return draw(); }
    if (hit && un) { msg = `A linha quase pega. Falta mexer melhor em: ${X.name(un)}.`; S.wrong(); return draw(); }
    if (hit?.[1].need && [a, b].some(id => hit[1].need[id] && !G().found.includes(`${id}.${hit[1].need[id]}`))) { msg = 'A linha quase pega. Alguma dessas provas ainda não foi bem olhada.'; S.wrong(); return draw(); }
    if (!hit) { msg = 'O ponto soltou. Essas duas não se explicam.'; S.fx('solta'); S.wrong(); draw(); if (!X.calm) for (const id of [a, b]) L.querySelector(`[data-id="${id}"] .it`)?.animate([{ transform: 'rotate(-4deg)' }, { transform: 'rotate(4deg)' }, { transform: 'none' }], { duration: 170, iterations: 2 }); return; }
    G().ded.push(hit[0]); (G().sewn ||= {})[hit[0]] = [a, b]; X.save(); msg = ''; draw(); threads(null, hit[0]); S.fx('costura', { v: 1, jitter: 0 }); const n = G().ded.length; opening = true; setTimeout(() => { opening = false; S.solved(); reveal(hit, a, b, n); }, X.calm ? 0 : 950);
  }
  function reveal([, d], a, b, n) {
    const R = $('reveal'), ok = btn('Anotar na caderneta', () => { R.hidden = true; S.fx('lapis', { v: .9 }); msg = 'Anotado. A linha fica aí para lembrar.'; draw(); X.goal(true); $('sew').focus({ preventScroll: true }); }, 'go', 'check');
    R.replaceChildren(el('div', 'card3', el('div', 'pair', el('span', 'patch', thumb(a)), el('i', 'string'), el('span', 'patch', thumb(b))), el('h2', '', d.title), el('p', '', d.text), ok)); R.hidden = false; ok.focus({ preventScroll: true });
  }
  // dragging the thread from pocket to pocket; the page follows near its edges
  let pull = null; L.addEventListener('pointerdown', e => { const b = e.target.closest('.pk[data-id]'); if (!sewing || !b || opening) return; pull = { id: b.dataset.id, x: e.clientX, y: e.clientY, on: false, p: e.pointerId, b }; });
  addEventListener('pointermove', e => { if (!pull || e.pointerId !== pull.p) return; if (!pull.on && Math.hypot(e.clientX - pull.x, e.clientY - pull.y) > 12) { pull.on = true; first = pull.id; S.fx('agulha', { v: .8 }); L.querySelectorAll('.pk').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === first)); } if (!pull.on) return; const o = L.getBoundingClientRect(); threads([e.clientX - o.left, e.clientY - o.top]); const over = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('.pk[data-id]'); L.querySelectorAll('.over').forEach(b => b !== over && b.classList.remove('over')); if (over && over !== pull.b) over.classList.add('over'); });
  // the thread near the top or bottom edge pulls the page along
  const edge = () => { if (!pull?.on) return; const P = $('bagPage'), r = P.getBoundingClientRect(), y = pull.y1 ?? 0, up = r.top + 34 - y, dn = y - r.bottom + 34, v = up > 0 ? -Math.min(9, up / 4) : dn > 0 ? Math.min(9, dn / 4) : 0; if (v) P.scrollTop += v; requestAnimationFrame(edge); };
  addEventListener('pointermove', e => { if (pull?.on && e.pointerId === pull.p) { pull.y1 = e.clientY; if (!pull.roll) { pull.roll = true; edge(); } } });
  const drop = e => { if (!pull || e.pointerId !== pull.p) return; const q = pull; pull = null; if (!q.on) return; q.b._drag = true; setTimeout(() => { q.b._drag = false; }, 60); const o = e.type === 'pointerup' && document.elementFromPoint(e.clientX, e.clientY)?.closest?.('.pk[data-id]'); if (o && o.dataset.id !== q.id) join(q.id, o.dataset.id); else { first = null; S.fx('solta', { v: .6 }); draw(); } }; addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
  $('sew').addEventListener('click', () => { sewing = !sewing; first = null; msg = ''; S.fx(sewing ? 'agulha' : 'solta', { v: .8 }); draw(); });

  // ---------- the notebook ----------
  const lead = t => el('p', 'lead', t), PAGES = [['conclusoes', 'Conclusões', 'needle'], ['falas', 'Falas', 'quote'], ['noite', 'A noite', 'clock'], ['suspeitos', 'Suspeitos', 'user']];
  function book(t = page) { page = t; const K = $('book'); if (K.hidden) S.fx('livro', { v: .9 }); K.hidden = false; tabs($('bookTabs'), PAGES, page, k => { S.page(); book(k); }); $('bookPage').replaceChildren(...{ conclusoes, falas, suspeitos, noite: () => X.story.page(() => { const y = $('bookPage').scrollTop; book('noite'); $('bookPage').scrollTop = y; }) }[page]()); $('bookPage').scrollTop = 0; }
  const shut = () => { $('book').hidden = true; S.fx('livro', { v: .8, rate: .9 }); draw(); $('openBook').focus({ preventScroll: true }); }; $('openBook').addEventListener('click', () => { book(); $('book').querySelector('.close').focus({ preventScroll: true }); }); $('book').querySelector('.close').addEventListener('click', shut);
  function falas() { if (!G().notes.length) return [lead('Nenhuma fala importante ainda. ' + C.ask)]; return G().notes.map(id => { const n = C.notes[id]; seen(id); return el('article', 'quote', pic('people', n.who), el('div', '', el('h3', '', n.title), el('p', '', n.text))); }); }
  function conclusoes() {
    return [lead('Ligar uma prova na outra com a linha vermelha ajuda a pensar, mas ninguém é obrigado. Para acusar, o que conta são as provas.'), ...G().ded.map(id => { const d = C.deductions[id], p = pairOf(id); return el('article', 'quote ded', el('div', 'duo', el('span', 'patch', thumb(p[0])), el('span', 'patch', thumb(p[1]))), el('div', '', el('h3', '', d.title), el('p', '', d.text))); })];
  }
  function suspeitos() {
    return [lead('A marca de suspeita é só sua: serve para organizar as ideias.'), ...Object.entries(C.people).filter(([, p]) => !p.inspector).map(([id, p]) => {
      const met = G().met.includes(id), q = G().notes.filter(k => C.notes[k].who === id), lv = G().sus[id] || 0, seg = el('div', 'seg'); seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', `Suspeita sobre ${p.name}`); DOUBT.forEach((t, i) => { const b = el('button', '', t); b.type = 'button'; b.setAttribute('aria-pressed', lv === i); b.addEventListener('click', () => { S.fx('lapis', { v: .7 }); G().sus[id] = i; X.save(); const y = $('bookPage').scrollTop; book('suspeitos'); $('bookPage').scrollTop = y; }); seg.append(b); });
      return el('article', `file lv${lv}`, el('div', 'mug', pic('people', id, met ? '' : 'dim')), el('div', '', el('h3', '', p.name), el('small', '', `${p.role} · ${C.rooms[X.story.place(id)] || 'Não está no trem agora'}`), G().alibi?.who === id ? el('p', 'alibi', G().alibi.ok ? 'Jussara confirmou o álibi.' : 'Jussara não achou quem confirme o álibi.') : '', el('p', '', !met ? 'Você ainda não conversou com essa pessoa.' : q.length ? q.map(k => C.notes[k].text).join(' ') : 'Nada de importante anotado até agora.')), seg); })];
  }

  // ---------- an item in the hand ----------
  const E = $('exam'), D = $('dots');
  async function exam(id, from, onBack) { list = from?.length ? [...from] : [id]; back = onBack; B.hidden = true; S.inside(false); X.overlay('exam', E, true, true); open = true; await put(id); E.querySelector('.close').focus({ preventScroll: true }); }
  const plain = id => form(id)[0] === 'local' && !PLACE.includes(id);
  async function put(id) {
    cur = id; note = null; brush = false; say = ''; spots = []; D.replaceChildren(); seen(id); const [model, photo] = form(id); sheet();
    try { const it = await X.W.studio.show({ model, photo, view: VIEW[model] || [.22, .04], open: !!G().done[id], details: plain(id) ? [] : details(id), known: d => log(id).includes(key(id, d)) }); if (cur !== id || !open) return; X.W.table = true; X.W.studio.powder(false); layout();
      // only what has already been found gets a mark
      spots = it.marks.map(m => { const b = el('button', 'spot', icon('check')); b.type = 'button'; b.hidden = true; b.setAttribute('aria-label', m.title); b.addEventListener('click', () => find(m)); D.append(b); return { m, b }; });
    } catch (e) { console.error(e); X.toast('Não consegui abrir este item. Tente de novo.'); }
  }
  function find(m) { const k = key(cur, m), T = X.W.studio, p = T.spot(m), fresh = !log(cur).includes(k); T.focus(m); note = m; say = ''; if (fresh) { log(cur).push(k); loose(cur) ? X.office.save() : X.save(); S.detail(); X.motes.spark(p.x, p.y); } else S.tap(); sheet(); }
  const unlid = () => { if (G().done[cur]) return; G().done[cur] = 1; X.save(); S.found(true); say = ''; sheet(); };
  function sheet() {
    const id = cur, c = clue(id), i = list.indexOf(id), n = plain(id) ? 0 : details(id).length, f = found(id), Sx = $('sheet'); $('examName').replaceChildren(X.name(id), el('small', '', C.rooms[c.room]));
    if (note) Sx.replaceChildren(el('div', 'lupa', icon('lens'), el('div', '', el('h3', '', note.title), el('p', '', note.text))), el('div', 'opts', btn('Continuar examinando', () => { note = null; X.W.studio.reset(); sheet(); }, 'half go', 'turn')));
    else {
      Sx.replaceChildren(el('p', '', say || text(id)), n ? el('div', 'prog', el('span', 'dots', ...details(id).map((_, k) => el('i', k < f ? 'on' : ''))), el('span', '', f === n ? 'Não há mais nada para descobrir aqui.' : f ? 'Ainda tem coisa aqui.' : 'Vire, aproxime e toque no que estranhar.')) : el('div', 'prog', el('span', '', `Uma foto não mostra tudo. O lugar continua lá: ${C.rooms[c.room]}.`)));
      if (f) Sx.append(el('ul', 'done', ...details(id).filter(d => log(id).includes(key(id, d))).map(d => el('li', '', el('b', '', d.title + '. '), d.text))));
    }
    $('sewThis').hidden = !!loose(id); $('lupa').hidden = !n || f === n || !X.honor.has('lupa'); $('brush').setAttribute('aria-pressed', brush); E.classList.toggle('dusting', brush); Sx.scrollTop = 0; E.querySelector('.prev').disabled = i <= 0; E.querySelector('.next').disabled = i >= list.length - 1; layout();
  }
  function layout() { if (!open) { if (!B.hidden) threads(); return; } const w = innerWidth, h = innerHeight, r = $('sheet').parentElement.getBoundingClientRect(), wide = r.left > w * .4, top = $('examName').getBoundingClientRect().bottom + 6, k = $('kitbar').getBoundingClientRect(); X.W.studio.s.rect = wide ? [0, top, r.left, h - top - 90] : [0, top, w, Math.max(120, k.top - top - 4)]; }
  function close() { open = false; X.W.table = false; X.overlay(null, E, false); }
  const leave = () => { const b = back; close(); b?.(); };
  const go = d => { const i = list.indexOf(cur) + d; if (i >= 0 && i < list.length) { S.pocket(); put(list[i]); } };
  $('brush').addEventListener('click', () => { brush = !brush; note = null; X.W.studio.powder(brush); S.fx('pincel', { v: .8 }); say = brush ? 'Pincel com pó: passe o dedo por cima e veja se alguma coisa aparece. Guarde o pincel para voltar a girar.' : ''; sheet(); }); $('lupa').addEventListener('click', () => { const L = spots.filter(({ m }) => !log(cur).includes(key(cur, m))).map(({ m }) => T().seen(m)).filter(p => p.ok); if (brush) $('brush').click(); note = null; S.fx('toque', { v: .7 }); for (let i = 0; i < 4; i++) setTimeout(() => open && L.forEach(p => { X.motes.glint(p.x, p.y); if (i % 2 === 0) X.motes.ring(p.x, p.y, '#ffc36b', 26); }), i * 380); say = L.length ? L.length === 1 ? 'A lupa acusa um detalhe deste lado. Toque onde brilhou.' : `A lupa acusa ${L.length} detalhes deste lado. Toque onde brilhou.` : 'Deste lado, a lupa não vê nada. Vire a peça e tente de novo.'; sheet(); }); $('spin').addEventListener('click', () => { if (brush) $('brush').click(); X.W.studio.flip(); S.fx('pano', { v: .5 }); }); $('sewThis').addEventListener('click', () => { const id = cur; close(); X.bagBack(); show('costurar').then(() => { first = id; draw(); S.fx('agulha', { v: .8 }); }); });
  B.querySelector('.bar .close').addEventListener('click', () => hide()); E.querySelector('.close').addEventListener('click', () => { S.pocket(); leave(); }); E.querySelector('.prev').addEventListener('click', () => go(-1)); E.querySelector('.next').addEventListener('click', () => go(1));

  // ---------- fingers on the item ----------
  let h = null; const T = () => X.W.studio;
  const miss = (x, y, near) => { S.tap(); X.motes.ring(x, y, near < 95 ? '#ffc36b' : '#7f7aa8', near < 95 ? 26 : 18); say = near < 95 ? 'Quase. Tem alguma coisa bem perto daí.' : ''; if (say) sheet(); };
  const hand = {
    down(x, y) { h = { mode: brush ? 'brush' : T().item && T().lid && T().onLid(x, y) ? 'lid?' : 'turn', d: 0, from: T().s.to, sx: 0, sy: 0 }; },
    move(x, y, dx, dy) {
      if (!h) return; h.d += Math.hypot(dx, dy); h.sx += dx; h.sy += dy; if (h.mode === 'lid?') { if (Math.hypot(h.sx, h.sy) < 9) return; h.mode = Math.abs(h.sy) > Math.abs(h.sx) * 1.1 && (h.from < .5 ? h.sy < 0 : h.sy > 0) ? 'lid' : 'turn'; h.n = 0; }
      if (h.mode === 'lid') { const v = Math.max(0, Math.min(1, h.from - h.sy / 130)); T().open(v, true); if (Math.abs(v - h.n) > .3) { h.n = v; S.fx(cur === 'joias' ? 'range' : 'lata', { v: .5, rate: .9 + v * .2 }); } return; }
      if (h.mode === 'brush') { if ((h.n = (h.n || 0) + Math.hypot(dx, dy)) > 42) { h.n = 0; S.fx('pincel', { v: .8 }); } X.motes.powder(x, y, 2); const k = T().brush(x, y); if (k > .55 && k < .62) { S.found(false); X.motes.spark(x, y, 8); say = 'Apareceu uma digital! Toque nela para olhar de perto.'; sheet(); } return; }
      if (T().item) T().drag(dx, dy);
    },
    up(x, y, tap) {
      const q = h; h = null; if (!q || !T().item) return; if (q.mode === 'lid') { const on = T().s.open > .45; T().open(on ? 1 : 0); S.fx(cur === 'joias' ? 'caixa' : 'lata', { v: .8 }); if (on) unlid(); return; }
      if (!tap) { if (q.mode === 'turn' && q.d > 130 && !['joia', 'estrela'].includes(form(cur)[0])) S.fx(PAPER.includes(cur) || PLACE.includes(cur) ? 'papel' : 'toque', { v: .35 }); return; } if (note) { note = null; T().reset(); return sheet(); }
      const { m, near } = T().touch(x, y); if (m) return find(m); if (T().lid && T().s.to < .5 && T().onLid(x, y)) { S.fx('bate', { v: .6 }); T().s.open = .12; return; } miss(x, y, near);
    },
    /** keyboard: Enter looks at the middle, O works the lid, F turns it round, P takes the brush */
    key(code) { const r = T().s.rect, x = r[0] + r[2] / 2, y = r[1] + r[3] / 2; if (code === 'KeyF') T().flip(); else if (code === 'KeyP') $('brush').click(); else if (code === 'KeyO' && T().lid) { const on = T().s.to < .5; T().open(on ? 1 : 0); S.fx(cur === 'joias' ? 'caixa' : 'lata'); if (on) unlid(); } else if (code === 'Enter') { if (brush) for (let i = 0; i < 9; i++) for (let a = 0; a < 6.2; a += .8) T().brush(x + Math.cos(a) * r[2] * .15, y + Math.sin(a) * r[3] * .15); hand.down(x, y); hand.up(x, y, true); } else return false; return true; },
  };
  return { form,
    show, hide, exam, thumb, text, fresh, recase, get total() { return Object.values(C.details).flat().length; }, layout, key, leave, go, hand, join, book, get sewing() { return sewing; }, get busy() { return opening; },
    esc() { if (opening) return; if (!$('reveal').hidden) $('reveal').querySelector('.btn').click(); else if (!$('slip').hidden) $('slip').querySelector('.go').click(); else if (X.state === 'exam') { if (note) { note = null; T().reset(); sheet(); } else leave(); } else if (!$('book').hidden) shut(); else if (sewing) $('sew').click(); else hide(); },
    tick(dt) { const Z = T(); Z.tick(dt, X.calm); if (!Z.item) return; glintT -= dt; const glint = options.glint && glintT < 0 && !note; if (glint) glintT = 3.2; for (const { m, b } of spots) { const p = Z.seen(m), known = G().found.includes(key(cur, m)); b.hidden = note || !p.ok || !known; if (!b.hidden) b.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px)`; if (glint && p.ok && !known) X.motes.glint(p.x, p.y); } },
  };
}
