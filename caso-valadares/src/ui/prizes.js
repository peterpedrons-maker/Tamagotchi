// Conquistas: small medals the game hands out by itself, kept apart from the case so a new investigation never loses them.
import { $, el, icon } from './kit.js';
const KEY = 'valadares-conquistas', read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }, write = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* private window */ } };
export function createPrizes(X) {
  const { C, S } = X, clues = Object.keys(C.clues).length, deds = Object.keys(C.deductions).length, asked = G => Object.entries(G.asked).reduce((n, [k, v]) => n + (k.endsWith('+') ? 0 : v.length), 0);
  // [id, icon, title, what to do, test(G)]
  const LIST = [
    ['chegada', 'door', 'Pé molhado', 'Entre no casarão.', G => G.began], ['prova', 'lens', 'Primeira prova', 'Encontre algo que não devia estar ali.', G => G.clues.length > 0],
    ['bolso', 'bag', 'Casaco pesado', 'Junte 10 provas nos bolsos.', G => G.clues.length >= 10], ['tudo', 'gem', 'Nada escapa', 'Encontre todas as provas do capítulo.', G => G.clues.length >= clues],
    ['visita', 'talk', 'Visita educada', 'Converse com todos os que estão acordados.', G => Object.keys(C.people).every(p => G.met.includes(p))], ['prosa', 'quote', 'Boa de prosa', 'Faça 20 perguntas.', G => asked(G) >= 20],
    ['digital', 'print', 'Mão na massa', 'Ache 8 detalhes examinando os itens na mão.', G => G.found.length >= 8], ['lupa', 'star', 'Olho de lupa', 'Ache todos os detalhes dos itens.', G => X.bag && G.found.length >= X.bag.total],
    ['ponto', 'needle', 'Primeiro ponto', 'Costure uma conclusão no casaco.', G => G.ded.length > 0], ['costura', 'scissors', 'Alta-costura', 'Costure todas as conclusões.', G => G.ded.length >= deds],
    ['gato', 'cat', 'Com todo o respeito', 'Cumprimente o Delegado.', G => G.looked.includes('gato')], ['curiosa', 'house', 'Curiosidade de ofício', 'Olhe tudo o que há para olhar na casa.', G => Object.keys(C.looks).every(k => G.looked.includes(k))],
    ['mentira', 'mask', 'Nariz comprido', 'Pegue alguém na mentira.', G => Object.keys(G.caught || {}).length > 0], ['porta', 'ear', 'Ouvido de ouro', 'Escute uma conversa atrás da porta.', G => (G.heard || []).length > 0], ['luz', 'bulb', 'Haja luz', 'Religue a casa no meio da tempestade.', G => G.dark === 2], ['noite', 'clock', 'A noite inteira', 'Reconstitua a noite do crime, cena por cena.', G => Object.values(G.night || {}).filter(s => s.ok).length >= C.night.rows.length],
    ['caso', 'folder', 'Caso encerrado', 'Resolva o Capítulo 1.', G => G.solved > 0], ['lince', 'medal', 'Sem um erro', 'Resolva o caso com três estrelas.', G => G.solved === 3], ['solta', 'needle', 'Ponta solta', 'Ache uma coisa que não é deste caso.', () => X.office?.data.secrets.length > 0, 1], ['no', 'star', 'Ponto sem nó', 'Descubra o que ninguém pediu para descobrir.', () => !!X.office?.data.choice, 1], ['cafe', 'clock', 'Antes do café', 'Resolva o caso em menos de 40 minutos.', G => G.solved > 0 && G.time < 2400],
  ];
  let has = read(), queue = [], showing = false;
  const free = () => ['walk', 'news'].includes(X.state) && !X.bag?.busy; // never over a talk or an open coat
  function next() { if (showing || !queue.length) return; if (!free()) return void setTimeout(next, 900); showing = true; const [, ic, title] = queue.shift(), A = $('prize'); A.replaceChildren(el('i', 'medalha on', icon(ic)), el('span', '', el('small', '', 'Conquista'), title)); A.hidden = false; S.prize?.(); setTimeout(() => { A.hidden = true; showing = false; setTimeout(next, 350); }, 3400); }
  /** called at every save */
  function check(G) { if (X.C.id !== 'cap1') return; let any = false; for (const a of LIST) if (!has[a[0]] && a[4](G)) { has[a[0]] = 1; any = true; queue.push(a); } if (any) { write(has); setTimeout(next, 700); } }
  const page = () => LIST.map(([id, ic, t, d, , hush]) => el('div', 'prize' + (has[id] ? ' on' : ''), el('i', 'medalha' + (has[id] ? ' on' : ''), icon(has[id] ? ic : 'lock')), el('div', '', el('h3', '', hush && !has[id] ? 'Medalha secreta' : t), el('p', '', hush && !has[id] ? 'Ninguém sabe como se ganha.' : d))));
  return { check, page, has: id => !!has[id], get count() { return LIST.filter(a => has[a[0]]).length; }, total: LIST.length };
}
