// Title, pause, options, how to play, chapters, credits, floor plan and the newspaper at the end.
import { $, el, icon, btn, tool, pic, stars } from './kit.js';
import { options, saveOptions, best, caseFile } from '../save.js';

export function createMenus(X) {
  const { C, S } = X, M = $('modal'); let stack = null;
  /** A framed window over a dimmed scene. */
  function win(title, kids, onClose, cls = '') { const x = tool('close', 'Fechar', () => { hide(); onClose?.(); }, 'close'), box = el('div', 'window ' + cls, el('header', '', el('h2', '', title), x), el('div', 'body', ...kids)); M.replaceChildren(box); M.setAttribute('aria-label', title); M.hidden = false; stack = () => { hide(); onClose?.(); }; x.focus({ preventScroll: true }); return box; }
  const hide = () => { M.hidden = true; M.replaceChildren(); stack = null; };

  const apply = () => { S.volume(options.music / 10 * 1.1, options.fx / 10); S.on = options.sound; X.W?.quality(options.quality); document.documentElement.classList.toggle('big', options.big); saveOptions(); };
  function seg(label, key, list) { const box = el('div', 'seg'); box.setAttribute('role', 'group'); box.setAttribute('aria-label', label); const paint = () => [...box.children].forEach((b, i) => b.setAttribute('aria-pressed', options[key] === list[i][0])); for (const [v, t] of list) { const b = el('button', '', t); b.type = 'button'; b.addEventListener('click', () => { options[key] = v; apply(); S.click(); paint(); }); box.append(b); } paint(); return el('div', 'opt', el('span', '', label), box); }
  function range(label, key) { const i = el('input'), o = el('output', '', String(options[key])); i.type = 'range'; i.min = 0; i.max = 10; i.value = options[key]; i.id = 'op-' + key; i.style.setProperty('--v', options[key] * 10 + '%'); i.addEventListener('input', () => { options[key] = +i.value; o.textContent = i.value; i.style.setProperty('--v', i.value * 10 + '%'); apply(); }); i.addEventListener('change', () => S.click()); const l = el('label', '', label); l.htmlFor = i.id; return el('div', 'opt', l, el('div', 'rng', i, o)); }
  function settings(done) {
    const root = document.documentElement, full = root.requestFullscreen && document.fullscreenEnabled ? btn(document.fullscreenElement ? 'Sair da tela cheia' : 'Tela cheia', async b => { try { document.fullscreenElement ? await document.exitFullscreen() : await root.requestFullscreen(); b.lastChild.textContent = document.fullscreenElement ? 'Sair da tela cheia' : 'Tela cheia'; } catch { b.disabled = true; b.lastChild.textContent = 'Tela cheia indisponível aqui'; } }, 'wide') : null;
    win('Opções', [seg('Som', 'sound', [[true, 'Ligado'], [false, 'Desligado']]), range('Música', 'music'), range('Efeitos', 'fx'), range('Giro da câmera', 'cam'), seg('Velocidade do texto', 'speed', [['calma', 'Calma'], ['normal', 'Normal'], ['ja', 'Na hora']]), seg('Tamanho do texto', 'big', [[false, 'Normal'], [true, 'Grande']]), seg('Qualidade da imagem', 'quality', [['auto', 'Automática'], ['alta', 'Alta'], ['leve', 'Leve']]), full], done);
  }
  function help(done) {
    const t = X.W.coarse, row = (i, h, p) => el('div', 'how', el('span', 'medal', icon(i)), el('div', '', el('h3', '', h), el('p', '', p)));
    win('Como jogar', [row('hand', 'Andar e olhar', t ? 'Use o direcional ou toque no chão. Arraste para olhar em volta e faça pinça para aproximar.' : 'WASD, setas ou clique no chão. Shift corre. Arraste para olhar em volta e use a roda para aproximar.'), row('lens', 'Investigar', t ? 'Chegue perto de um símbolo e toque nele, ou no botão grande. O que servir de prova vai para a maleta.' : 'Chegue perto de um símbolo e clique nele, ou aperte E. O que servir de prova vai para a maleta.'), row('bag', 'Analisar', 'Na maleta, abra um item para girar e ampliar. Procure os detalhes, veja o verso dos papéis e use o pó de digitais.'), row('talk', 'Interrogar', 'Faça perguntas e mostre as provas. Cada pessoa reage de um jeito, e nem toda mentira é culpa.'), row('link', 'Cruzar', `Junte duas anotações que se explicam para chegar a uma conclusão. Com ${C.needDeductions}, fale com o Inspetor Barros e faça sua acusação.`), ...(t ? [] : [el('p', 'keys', 'Teclas: E examina, M abre a maleta, N abre a planta, Esc pausa.')])], done);
  }
  const clock = s => { const m = Math.floor(s / 60), h = Math.floor(m / 60); return h ? `${h} h ${m % 60} min` : `${m} min`; };
  function pause() {
    X.overlay('pause', null, true); const G = X.G; win('Pausa', [el('p', 'lead', `${C.chapter}: ${C.title}. ${C.rooms[X.W.room.name]}, ${clock(G.time)} de investigação.`), el('div', 'col', btn('Continuar', () => { hide(); X.overlay(null, null, false); }, 'go', 'play'), btn('Opções', () => settings(pause), '', 'gear'), btn('Como jogar', () => help(pause), '', 'help'), btn('Sair para o título', () => { hide(); X.overlay(null, null, false); X.title(); }, '', 'out')), el('p', 'fine', 'O jogo salva sozinho a cada descoberta.')], () => X.overlay(null, null, false), 'slim');
  }

  // ---------- title ----------
  function title() {
    const old = caseFile.get(), going = old?.began && !old.solved, T = $('titleMenu'), B = [];
    if (going) B.push(btn('Continuar', () => X.begin(false), 'go', 'play', `${C.rooms[old.room] || C.rooms.hall}, ${old.clues.length} de ${Object.keys(C.clues).length} provas`));
    B.push(btn('Novo caso', () => { if (!going) return X.begin(true); win('Começar de novo?', [el('p', 'lead', 'O caso em andamento será apagado: provas, conversas e conclusões.'), el('div', 'opts', btn('Apagar e começar', () => { hide(); X.begin(true); }, 'go'), btn('Manter o caso', hide, 'half'))], null, 'slim'); }, going ? '' : 'go', going ? 'book' : 'play'));
    B.push(btn('Capítulos', chapters, '', 'star'), btn('Opções', () => settings(), '', 'gear'), btn('Como jogar', () => help(), '', 'help'), btn('Créditos', credits, '', 'quote')); T.replaceChildren(...B);
  }
  function chapters() { const n = best.get().stars; win('Capítulos', C.chapters.map(c => { const k = el('article', 'chap' + (c.soon ? ' soon' : ''), c.room ? pic('rooms', c.room) : el('span', 'blank', icon('lock')), el('div', '', el('small', '', `Capítulo ${c.n}`), el('h3', '', c.title), el('p', '', c.text), c.soon ? el('p', 'plus', 'Em breve') : stars(n))); return k; })); }
  function credits() { win('Créditos', [el('p', 'lead', 'Caso Valadares é uma história de mistério leve, passada em um casarão do interior de Minas em 1957. Pessoas, jornal e joalheiro são inventados.'), el('p', '', 'História, cenários, roupas, animação e som foram feitos para este jogo. Os corpos partem dos modelos livres do MakeHuman (CC0), e a cena 3D usa a biblioteca Three.js (MIT).'), el('p', '', 'Letras: Limelight, Jost, Courier Prime e Homemade Apple, do Google Fonts.')]); }

  // ---------- floor plan ----------
  function map() {
    X.overlay('map', $('map'), true); S.paper(); const G = X.G, here = X.W.room.name; const room = id => { const t = Object.entries(C.clues).filter(([, c]) => c.room === id && !c.hidden), n = t.filter(([k]) => G.clues.includes(k)).length, who = Object.keys(C.at).filter(p => C.at[p] === id), b = el('button', 'room r-' + id + (id === here ? ' here' : ''), pic('rooms', id), el('span', 'tag', el('b', '', C.rooms[id].replace(' de Dona Celeste', '').replace(' de entrada', '').replace(' de festas', '')), el('small', '', n === t.length ? 'Tudo encontrado' : `${n} de ${t.length} provas`)), el('span', 'who', ...who.map(p => pic('people', p, G.met.includes(p) || p === 'augusto' ? '' : 'dim', (C.people[p] || { name: 'Dr. Augusto' }).name))), id === here ? el('span', 'you', icon('pin'), 'Você') : null); b.type = 'button'; b.setAttribute('aria-label', `${C.rooms[id]}, ${n} de ${t.length} provas${id === here ? ', você está aqui' : ''}`); b.addEventListener('click', () => { S.click(); leaveMap(); if (id !== here) X.travel(id); }); return b; };
    $('plan').replaceChildren(el('div', 'floor up', el('h3', '', 'Andar de cima'), room('quarto')), el('div', 'floor down', el('h3', '', 'Térreo'), ...['jardim', 'hall', 'cozinha', 'biblioteca', 'salao'].map(room))); $('map').querySelector('.close').focus({ preventScroll: true });
  }
  const leaveMap = () => X.overlay(null, $('map'), false); $('map').querySelector('.close').addEventListener('click', () => { S.click(); leaveMap(); });

  // ---------- the morning paper ----------
  function news(n, done) {
    const G = X.G, N = C.news, all = X.bag.total, f = G.found.length, rank = n === 3 && f >= all * .8 ? 'Lenda de Minas' : n === 3 ? 'Olhar de lince' : n === 2 ? 'Faro de respeito' : 'Boa estrela', P = $('news'), row = (a, b) => el('div', '', el('dt', '', a), el('dd', '', b));
    P.replaceChildren(el('div', 'sheetp', el('h1', '', N.paper), el('p', 'date', N.date), el('h2', '', N.head), el('p', 'sub', N.sub), el('div', 'colsn', el('figure', '', pic('people', 'celeste', '', 'Dona Celeste'), pic('people', 'augusto', '', 'Dr. Augusto')), el('div', '', el('p', 'by', N.by), el('p', '', N.text))), el('div', 'score', el('div', 'seal', stars(n), el('b', '', rank)), el('dl', '', row('Provas', `${G.clues.length} de ${Object.keys(C.clues).length}`), row('Detalhes', `${f} de ${all}`), row('Conclusões', `${G.ded.length} de ${Object.keys(C.deductions).length}`), row('Acusações erradas', String(G.miss)), row('Tempo', clock(G.time)))), el('p', 'date', C.next + '.'), el('div', 'opts', btn('Voltar ao título', () => { P.hidden = true; done(); }, 'go')))); P.hidden = false; P.scrollTop = 0;
  }
  return { apply, pause, title, map, news, settings, help, leaveMap, get isOpen() { return !M.hidden; }, esc() { stack?.(); } };
}
