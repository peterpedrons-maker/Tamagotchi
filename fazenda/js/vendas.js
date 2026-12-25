// Talking and trading in the village: what each person says and sells, presents, friendship, and the notice board on the square.
import { PREDIOS } from './cidade.js';
import { GENTE, SEMANA, semana, porta, fala, coracoes } from './gente.js';
import { NOMES, procura } from './lar.js';
/** What is eaten on the spot, and the breath it gives back. */
export const COMIDA = { pao: { nome: 'Pão quentinho', custo: 12, da: 40, i: 'pao' }, cafe: { nome: 'Café passado na hora', custo: 8, da: 25, i: 'cafe' }, bolo: { nome: 'Bolo de laranja', custo: 30, da: 90, i: 'bolo' }, prato: { nome: 'Prato do dia', custo: 35, da: 130, i: 'panela' } };
const PRATOS = ['Feijão com farofa e couve', 'Peixe do Chico com pirão', 'Galinhada', 'Escondidinho de mandioca', 'Moqueca da lagoa', 'Feijoada', 'Macarrão de domingo'];

export function createVendas({ K, G, L, snd, say, icon, show, coins, row, hud, pop, tune, animals, CROPS, PRICE, TOOLS, custo, vagas }) {
  const S = () => K.S, V = { sala: null }; let again = null, quem = null, frase = '';
  const sum = o => Object.values(o).reduce((a, b) => a + b, 0), vale = k => Math.round(PRICE[k] * (k === procura(S()) ? 1.25 : 1));
  const top = (t, sub = '') => `<header><h2>${t}</h2>${coins(S().moedas)}<button class="x" data-x="fecha" aria-label="Fechar">✕</button></header>${sub}`, volta = () => quem ? `<div class="fim"><button class="papel" data-x="v:falar">Voltar à conversa</button></div>` : '';
  const heart = n => `<span class="amigo" role="img" aria-label="Amizade: ${n} de 5">${Array.from({ length: 5 }, (_, i) => `<i class="${i < n ? '' : 'foi'}"></i>`).join('')}</span>`;
  const list = L2 => `<ul class="lista">${L2.join('')}</ul>`, goods = () => { const b = Object.entries(S().bolso).filter(([, n]) => n > 0); return b.length ? list(b.map(([k, n]) => `<li>${icon(k)}<span><b>${NOMES[k][0]}</b> <em>${n} no bolso</em><small>${k === procura(S()) ? 'Em falta: hoje vale mais!' : `Vale ${vale(k)} cada`}</small></span><button class="papel" data-x="v:vende:${k}">${coins(vale(k) * n)}</button></li>`)) + `<div class="fim"><button class="papel forte" data-x="v:tudo">Vender tudo ${coins(b.reduce((a, [k, n]) => a + vale(k) * n, 0))}</button></div>` : '<p>Seus bolsos estão vazios. Traga a colheita, os ovos ou o leite: aqui o dinheiro sai na hora.</p>'; };
  const seeds = () => Object.entries(CROPS).map(([k, c]) => row(k, `Semente de ${c.um}`, `Pronta em ${c.dias} dias, vende por ${c.vale}`, c.custo, 's:' + k, S().moedas < c.custo, `tem ${S().sementes[k]}`, 6)), feed = () => row('racao', 'Saco de ração', '10 porções para os bichos', custo.racao, 'racao', S().moedas < custo.racao, `tem ${S().racao}`);
  const eat = (k, t) => row(COMIDA[k].i, t || COMIDA[k].nome, `+${COMIDA[k].da} de fôlego`, COMIDA[k].custo, 'v:come:' + k, k === 'prato' && S().prato === S().dia ? 'Já comeu' : S().folego >= K.energy ? 'Sem fome' : S().moedas < COMIDA[k].custo), full = () => `<p>Seu fôlego: ${S().folego} de ${K.energy}</p>`;
  /** What each shop has on its counter. */
  const BALCAO = {
    mercearia: () => show(`${top('Mercearia do Alcides')}<div class="cols"><section><h3>Comprar</h3>${list([...seeds(), feed()])}</section><section><h3>Vender</h3>${goods()}</section></div>${volta()}`),
    oficina: () => show(`${top('Oficina do Tião')}<div class="cols"><section><h3>Ferramentas melhores</h3>${list(Object.entries(TOOLS).map(([k, t]) => row(k, t.nome, t.t, t.custo, 't:' + k, S().tem[k] ? 'Já tem' : S().moedas < t.custo)))}</section><section><h3>Material de obra</h3>${list([row('madeira', 'Madeira', 'Cinco tábuas', custo.madeira, 'madeira', S().moedas < custo.madeira, `tem ${S().madeira}`), row('pedra', 'Pedra', 'Cinco blocos', custo.pedra, 'pedra', S().moedas < custo.pedra, `tem ${S().pedra}`)])}</section></div>${volta()}`),
    campo: () => { const [h, c] = vagas(), s = S(); show(`${top('Casa do Campo')}${list([row('galinha', 'Galinha', s.nv.galinheiro ? h > 0 ? 'Bota um ovo por dia se comer' : 'O galinheiro está cheio' : 'Primeiro construa o galinheiro', custo.galinha, 'galinha', !s.nv.galinheiro ? 'Sem lugar' : h <= 0 ? 'Cheio' : s.moedas < custo.galinha, s.nv.galinheiro ? `tem ${s.galinhas.length}` : ''), row('vaca', 'Vaca', s.nv.curral ? c > 0 ? 'Dá leite toda manhã' : 'O curral está cheio' : 'Primeiro construa o curral', custo.vaca, 'vaca', !s.nv.curral ? 'Sem lugar' : c <= 0 ? 'Cheio' : s.moedas < custo.vaca, s.nv.curral ? `tem ${s.vacas.length}` : ''), feed()])}${volta()}`); },
    padaria: () => show(`${top('Padaria da Zefa', full())}${list([eat('pao'), eat('cafe'), eat('bolo')])}${volta()}`),
    pensao: () => show(`${top('Pensão da Lurdes', full())}${list([eat('prato', PRATOS[semana(S().dia)]), eat('cafe')])}<p>O prato do dia sai uma vez por dia.</p>${volta()}`),
  };
  const vende = { mercearia: 'Comprar ou vender', oficina: 'Ver o que tem', campo: 'Ver os bichos à venda', padaria: 'Comer alguma coisa', pensao: 'Ver o cardápio' };
  const talk = () => { const p = GENTE[quem], n = coracoes(S(), quem), shop = V.sala && PREDIOS[V.sala].loja?.dono.includes(quem) && V.aberta ? V.sala : null, got = (S().deu ||= {})[quem] === S().dia; again = talk; show(`<header><h2>${p.nome}</h2>${heart(n)}<button class="x" data-x="fecha" aria-label="Fechar">✕</button></header><p class="quem">${p.oficio}. ${p.familia}.</p><p class="frase">“${frase}”</p><div class="fim botoes">${shop ? `<button class="papel forte" data-x="v:balcao">${vende[shop]}</button>` : ''}<button class="papel" data-x="v:dar" ${got || !sum(S().bolso) ? 'disabled' : ''}>${got ? 'Já ganhou presente hoje' : 'Dar um presente'}</button><button class="papel" data-x="fecha">Até logo</button></div>`); };
  const like = (id, n) => { const was = coracoes(S(), id); (S().amigo ||= {})[id] = Math.min(30, (S().amigo[id] || 0) + n); return coracoes(S(), id) > was; };
  /** She speaks to somebody; `o` is where that person is (js/gente.js). */
  V.fala = (id, o) => { quem = id; V.onde = o; frase = fala(id, S(), o); (S().papo ||= {})[id] = (S().papo[id] || 0) + 1; if ((S().falou ||= {})[id] !== S().dia) { S().falou[id] = S().dia; like(id, 1); K.did('conversar'); } G.gente?.speak(id); talk(); };
  V.encerra = () => { quem = null; again = null; };
  /** The notice board: who opens when, and who is who. */
  V.mural = () => { quem = null; const s = S(), shops = Object.values(PREDIOS).filter(B => B.loja); show(`<header><h2>Mural da vila</h2><button class="x" data-x="fecha" aria-label="Fechar">✕</button></header><div class="cols"><section><h3>Horários</h3><ul class="lista">${shops.map(B => { const on = porta(B.id, s.dia, s.h).loja; return `<li><span><b>${B.nome}</b><small>${B.loja.abre}h às ${B.loja.fecha}h, ${B.loja.folga === null ? 'todos os dias' : `folga: ${SEMANA[B.loja.folga].toLowerCase()}`}</small></span><em class="${on ? 'ganha' : ''}">${on ? 'Aberta' : 'Fechada'}</em></li>`; }).join('')}</ul></section><section><h3>Moradores</h3><ul class="lista curta">${Object.values(GENTE).map(p => `<li><span><b>${p.nome}</b><small>${p.familia}</small></span>${heart(coracoes(s, p.id))}</li>`).join('')}</ul></section></div>`); };
  V.click = (a, k) => {
    const s = S(); if (a === 'falar') return talk(); if (a === 'balcao') { again = BALCAO[V.sala]; snd.tap(); return again(); }
    if (a === 'dar') { again = V.dar; return V.dar(); }
    if (a === 'toma') { const G2 = GENTE[quem], w = G2.gosta.indexOf(k); if (!(s.bolso[k] > 0) || s.deu[quem] === s.dia) return; if (!--s.bolso[k]) delete s.bolso[k]; s.deu[quem] = s.dia; const up = like(quem, w === 0 ? 6 : w === 1 ? 4 : 2); frase = w === 0 ? `${NOMES[k][0]}! É a coisa de que eu mais gosto! Obrigad${'oa'[+['neide', 'bia', 'zefa', 'lurdes', 'nina'].includes(quem)]}, Íris!` : w === 1 ? 'Que coisa boa! Vou aproveitar hoje mesmo.' : 'Para mim? Que gentileza a sua.'; if (up) { snd.chime(1.2); pop('Amizade', G.above()); } else snd.coin(0); G.gente?.glad(quem); K.did('presente'); hud(); K.save(); return talk(); }
    if (a === 'vende' || a === 'tudo') { const L2 = a === 'tudo' ? Object.keys(s.bolso) : [k]; let v = 0; for (const q of L2) { v += vale(q) * (s.bolso[q] || 0); delete s.bolso[q]; } if (!v) return; s.moedas += v; s.ganhou += v; snd.coin(0); K.did('entregar'); K.did('vender'); }
    if (a === 'come') { const c = COMIDA[k]; if (s.moedas < c.custo) return; s.moedas -= c.custo; const was = s.folego; s.folego = Math.min(K.energy, was + c.da); if (k === 'prato') s.prato = s.dia; pop(`+${s.folego - was} de fôlego`, G.above()); snd.chime(.8); K.did('comer'); }
    hud(); V.again(); K.save();
  };
  V.dar = () => show(`<header><h2>Presente para ${GENTE[quem].nome}</h2><button class="x" data-x="fecha" aria-label="Fechar">✕</button></header>${list(Object.entries(S().bolso).map(([k, n]) => `<li>${icon(k)}<span><b>${NOMES[k][0]}</b><small>${n} no bolso</small></span><button class="papel" data-x="v:toma:${k}">Dar</button></li>`))}${volta()}`);
  /** Shows again whatever counter she is at, after a purchase. */
  V.again = () => again?.();
  return V;
}
