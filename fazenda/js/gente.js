// The people of the village: who lives with whom, where each one is at any hour of any day, the way they walk there, and what they say.
// Where somebody is depends on nothing but the clock, so a house is empty exactly while its people are somewhere else.
import * as THREE from 'three';
import { PREDIOS, NOS, PONTOS, caminho } from './cidade.js';
import { POSES } from '../engine/poses.js';
import { Kit, R, S as SK, paintMat } from './props.js';
// sitting on a bench or a chair, hands on the thighs; standing with a rod in both hands
POSES.senta = { seat: { y: .60, z: -.10, lean: -.06, feet: [.11, .40], curl: .10, head: [.02, 0, 0] }, L: { at: [.15, .70, .24], hand: [-.25, -.2, .9], palm: [0, -1, -.1], curl: .30, lift: 2 }, R: { at: [.15, .70, .24], hand: [-.25, -.2, .9], palm: [0, -1, -.1], curl: .30, lift: 2 } };
POSES.pesca = { L: { at: [.02, 1.02, .34], hand: [-.75, .1, .6], palm: [-.1, .85, .3], curl: 1 }, R: { at: [.12, .90, .20], hand: [-.5, .0, .85], palm: [-.7, .1, -.4], curl: 1 } };
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
export const SEMANA = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'], semana = dia => ((dia - 1) % 7 + 7) % 7;
/** metres that somebody on foot does in one hour of the clock (js/game.js: an hour lasts 1 / .034 seconds) */
const PASSO = 1.42, HORA = PASSO / .034;

/** `rotina`: "hour place | …" for the ordinary days; numbers are weekdays that go otherwise (0 is Monday, 6 Sunday).
    A place is a building, a spot of js/cidade.js, or oeste / leste: gone out of the village by that road. `gosta`: loves, likes. */
export const GENTE = {
  alcides: { nome: 'Alcides', oficio: 'Dono da mercearia', mora: 'alcides', familia: 'Casado com a Neide, pai da Bia', gosta: ['mandioca', 'queijo'], rotina: '0 alcides|6.8 mercearia|18.1 banco1|19.3 alcides', 6: '0 alcides|9 banco1|12 alcides|15 pier2|17.5 alcides' },
  neide: { nome: 'Neide', oficio: 'Faz as contas da mercearia', mora: 'alcides', familia: 'Casada com o Alcides, mãe da Bia', gosta: ['laranja', 'ovo'], rotina: '0 alcides|8.2 mercearia|12 alcides|13.2 mercearia|14.6 fonte1|15.4 mercearia|17.4 alcides', 6: '0 alcides|9.2 banco2|12 alcides|15.5 fonte1|17.5 alcides' },
  bia: { nome: 'Bia', oficio: 'Quer ser pintora', mora: 'alcides', familia: 'Filha do Alcides e da Neide', gosta: ['laranja', 'cenoura'], rotina: '0 alcides|7.9 padaria|9.4 fonte3|12 alcides|13 pier3|16.6 fonte2|18.4 alcides', 6: '0 alcides|9.6 fonte2|12 alcides|14 pier3|18 alcides' },
  zefa: { nome: 'Zefa', oficio: 'Padeira', mora: 'padaria', familia: 'Avó do Juca', gosta: ['ovo', 'leite'], rotina: '0 padaria|17.1 banco3|18.8 padaria', 0: '0 padaria|9 mercearia|10.2 banco3|12 padaria|15 alcides|17 padaria', 6: '0 padaria|17.1 banco3|18.8 padaria' },
  juca: { nome: 'Juca', oficio: 'Neto da Zefa', mora: 'padaria', familia: 'Mora com a avó, em cima da padaria', gosta: ['cenoura', 'laranja'], rotina: '0 padaria|8 roda|11.8 padaria|13.6 pier1|16.2 roda|18.2 padaria' },
  tiao: { nome: 'Tião', oficio: 'Ferreiro e carpinteiro', mora: 'pensao', familia: 'Mora num quarto da pensão', gosta: ['beterraba', 'queijo'], rotina: '0 pensao|7.5 oficina|17.2 arvore|18.5 pensao', 3: '0 pensao|8.6 pier2|12 pensao|14 arvore|17 pensao' },
  lurdes: { nome: 'Lurdes', oficio: 'Dona da pensão', mora: 'pensao', familia: 'Irmã do Chico', gosta: ['mandioca', 'leite'], rotina: '0 pensao|7.6 mercearia|8.4 pensao|15 fonte2|16 pensao', 6: '0 pensao|15 banco4|16.4 pensao' },
  chico: { nome: 'Chico', oficio: 'Pescador', mora: 'chico', familia: 'Irmão da Lurdes, mora sozinho', gosta: ['mandioca', 'beterraba'], rotina: '0 chico|5.5 pesca|11.4 chico|15 pesca|18 pensao|20.4 chico' },
  nina: { nome: 'Nina', oficio: 'Cuida dos bichos da Casa do Campo', mora: null, familia: 'Filha do Olavo. Moram num rancho fora da vila', gosta: ['cenoura', 'leite'], rotina: '0 leste|7.8 campo|16.1 fonte2|17.2 leste', 5: '0 leste|10 banco4|12 leste' },
  olavo: { nome: 'Olavo', oficio: 'Criador', mora: null, familia: 'Pai da Nina. Moram num rancho fora da vila', gosta: ['beterraba', 'queijo'], rotina: '0 leste|9.6 campo|12.5 pensao|14 campo|15.4 leste', 5: '0 leste' },
  bento: { nome: 'Bento', oficio: 'Lavrador', mora: null, familia: 'Tem um sítio no Morro do Café', gosta: ['mandioca', 'ovo'], rotina: '0 oeste|9.8 mercearia|10.8 banco2|12.2 pensao|14 oficina|15.4 oeste', 6: '0 oeste|9.8 banco2|12 pensao|15 oeste' },
};
for (const id in GENTE) { const p = GENTE[id]; p.id = id; p.dias = Array.from({ length: 7 }, (_, d) => (p[d] || p.rotina).split('|').map(s => { const [h, l] = s.split(' '); return [+h, l]; })); }
const node = l => PREDIOS[l] ? l : PONTOS[l][0], ends = l => PREDIOS[l] ? NOS[l] : [PONTOS[l][1], PONTOS[l][2]];
const cache = new Map(); /** The walk from one place to another: points, and how long it is up to each. */
const via = (a, b) => { const k = a + '>' + b; if (cache.has(k)) return cache.get(k); const P = [ends(a), ...caminho(node(a), node(b)), ends(b)].filter((p, i, L) => !i || Math.hypot(p[0] - L[i - 1][0], p[1] - L[i - 1][1]) > .05), l = [0]; for (let i = 1; i < P.length; i++) l.push(l[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const w = { P, l, all: l.at(-1) }; cache.set(k, w); return w; };
/** Where somebody is: { em: building } inside it, { x, z, yaw, pose } at a spot, { x, z, yaw, anda } on the way to `vai`, or { fora } out of the village. */
export function onde(id, dia, h) {
  const p = GENTE[id], d = semana(dia), L = p.dias[d]; let i = L.length - 1; while (i > 0 && L[i][0] > h) i--; const [t, l] = L[i], was = i ? L[i - 1][1] : p.dias[(d + 6) % 7].at(-1)[1];
  if (was !== l) { const w = via(was, l), go = (h - t) * HORA; if (go < w.all) { let j = 1; while (w.l[j] < go) j++; const u = (go - w.l[j - 1]) / (w.l[j] - w.l[j - 1] || 1), [a, b] = [w.P[j - 1], w.P[j]]; return { x: a[0] + (b[0] - a[0]) * u, z: a[1] + (b[1] - a[1]) * u, yaw: Math.atan2(b[0] - a[0], b[1] - a[1]), anda: true, vai: l }; } }
  if (l === 'oeste' || l === 'leste') return { fora: l }; if (PREDIOS[l]) return { em: l }; const [, x, z, yaw, pose] = PONTOS[l]; return { x, z, yaw, pose, no: l };
}
export const dentro = (id, dia, h) => Object.keys(GENTE).filter(p => onde(p, dia, h).em === id);
const hora = h => `${h}h`;
/** Can one go into a building now? { abre: may one, loja: is it selling, porque: what the door says when not }. */
export function porta(id, dia, h) {
  const B = PREDIOS[id], d = semana(dia), J = B.loja, em = dentro(id, dia, h), dono = J && em.find(p => J.dono.includes(p)); h %= 24;
  if (J && d !== J.folga && h >= J.abre && h < J.fecha && dono) return { abre: true, loja: true, dono };
  const mora = em.filter(p => B.mora.includes(p)); if (mora.length && h >= 7 && h < 21) return { abre: true, loja: false, mora };
  if (J) { const times = `Funciona das ${hora(J.abre)} às ${hora(J.fecha)}${J.folga === null ? ', todo dia' : `, menos ${['na segunda', 'na terça', 'na quarta', 'na quinta', 'na sexta', 'no sábado', 'no domingo'][J.folga]}`}.`; return { abre: false, porque: d === J.folga ? `Hoje é folga. ${times}` : h >= J.abre && h < J.fecha ? 'Volto já.' : `Fechado. ${times}` }; }
  return { abre: false, porque: mora.length ? `${B.nome}: luzes apagadas. Já é hora de dormir.` : `${B.nome}: trancada. Não tem ninguém em casa.` };
}
/** One line on where to look for somebody. */
export const paradeiro = (id, dia, h) => { const o = onde(id, dia, h); if (o.fora) return 'fora da vila'; if (o.em) return PREDIOS[o.em].na === 'em casa' ? GENTE[id].mora === o.em ? 'em casa' : `na ${PREDIOS[o.em].nome}` : PREDIOS[o.em].na; if (o.anda) return 'na rua'; return /^pier|pesca/.test(o.no) ? 'no píer' : 'na praça'; };

// ---------- what they say ----------
/** By friendship: [from how many hearts, line]. Where the line only fits a place or a time, a third entry says when. */
const FALA = {
  alcides: [[0, 'Você é quem ficou com o sítio da lagoa? Coragem! Semente e ração, é comigo.'], [0, 'Trago tudo de barco lá do outro lado da lagoa.', o => o.em === 'mercearia'], [0, 'Fechei o caixa. Agora é sentar e ver o povo passar.', o => o.no], [1, 'A Neide é quem manda na loja. Eu só carrego os sacos.'], [1, 'Terra boa dá mandioca. É a que paga melhor.'], [2, 'A Bia não quer saber de loja, só de tinta. E sabe que ela pinta bem?'], [3, 'O seu sítio voltou a dar gosto de ver, menina.']],
  neide: [[0, 'Bom dia! Pago na hora pelo que você trouxer. Conto moeda por moeda.', o => o.em === 'mercearia'], [0, 'Vim tomar um ar. Número demais dá dor de cabeça.', o => o.no], [0, 'Ouça o rádio de manhã: ele diz o que está em falta, e eu pago mais.'], [1, 'O Alcides vende fiado e depois eu é que me viro.'], [2, 'Quando a Bia era pequena, a gente levava ela para pescar no seu píer.'], [3, 'Venha jantar um dia desses. É só bater quando a gente estiver em casa.']],
  bia: [[0, 'Oi! Não se mexe... pronto. Peguei o seu cachecol no desenho.'], [0, 'A luz na água muda a cada cinco minutos. Dá uma raiva boa.', o => /pier/.test(o.no || '')], [0, 'Meu pai quer que eu fique no balcão. Eu quero ficar aqui fora.'], [1, 'Um dia eu pinto a parede da padaria inteira. A Zefa já deixou.'], [2, 'Queria pintar as suas vacas. Elas ficam paradas mais que gente.'], [3, 'Fiz um quadro do seu sítio. Está na parede da nossa sala.']],
  zefa: [[0, 'Acordo às quatro para acender o forno. O pão não espera.', o => o.em === 'padaria'], [0, 'Hoje o forno descansa, e eu também.', (o, d) => d === 0], [0, 'Seu rosto está cansado. Come um pão quente que melhora.'], [1, 'O Juca é filho da minha filha. Ela trabalha na cidade e vem no fim do ano.'], [1, 'Ovo de galinha feliz faz bolo mais alto. Pode reparar.'], [2, 'Se você vir o Juca no píer, manda ele voltar antes de escurecer.'], [3, 'Você já é de casa. Pega um pãozinho, vai.']],
  juca: [[0, 'Você tem facão de verdade? Deixa eu ver? Só um pouquinho?'], [0, 'O Seu Chico disse que tem um peixe do meu tamanho aí embaixo.', o => /pier/.test(o.no || '')], [0, 'Estou contando as pedras da praça. Me fez perder a conta!', o => o.no === 'roda'], [1, 'Minha avó ronca. Não conta que eu contei.'], [2, 'Quando eu crescer vou ter uma vaca. Ou duas. Uma de cada cor.'], [3, 'Você é a adulta mais legal daqui!']],
  tiao: [[0, 'Ferramenta boa é meia lavoura. A outra metade é teimosia.', o => o.em === 'oficina'], [0, 'Tábua, pedra cortada, enxada nova: se é de bater martelo, eu faço.'], [0, 'Na quinta eu não pego em martelo nem que o teto caia.', (o, d) => d === 3], [1, 'Moro na pensão. A Lurdes cozinha melhor do que eu, e isso resolve tudo.'], [2, 'A sua casa tem madeira boa. Quem construiu sabia o que fazia.'], [3, 'Precisando de braço para levantar viga, me chama.']],
  lurdes: [[0, 'Entra, senta! Hoje tem prato quente.', o => o.em === 'pensao'], [0, 'Saí um instante. A panela está no fogo baixo.', o => o.no], [0, 'O Chico é meu irmão. Se eu não fizer a janta, ele come peixe cru.'], [1, 'Tem quarto vazio lá em cima. Quem sabe não chega gente nova?'], [2, 'Essa vila já teve tanta festa... Vai voltar a ter, você vai ver.'], [3, 'Com você no sítio, até a pensão ficou mais alegre.']],
  chico: [[0, 'Shhh. O peixe escuta.', o => o.no === 'pesca'], [0, 'Casa sobre a água não junta formiga.', o => o.em === 'chico'], [0, 'Vim jantar na minha irmã. Não conto o que eu almocei.', o => o.em === 'pensao'], [1, 'Vento virando para cá: amanhã a água fica lisa.'], [2, 'Conheci o dono antigo do seu sítio. Ele gostava de sentar no píer, igual a você.'], [3, 'Um dia eu te ensino a pescar. Você tem paciência de quem planta.']],
  nina: [[0, 'Galinha gosta de carinho, sim! Quem diz que não, nunca fez.'], [0, 'Pode olhar os bichos. Todos têm nome, mas você pode trocar.', o => o.em === 'campo'], [0, 'Deixei meu pai na loja um pouquinho. Coitados dos clientes.', o => o.no], [1, 'Meu pai fala pouco com gente e muito com vaca.'], [2, 'Se uma vaca sua ficar triste, me chama. Eu vou na hora.'], [3, 'Seus bichos estão lindos. Dá para ver que alguém cuida.']],
  olavo: [[0, 'Hum. Bom dia.'], [0, 'Vaca boa se conhece pelo olho.', o => o.em === 'campo'], [1, 'Pasto alto, vaca mansa. É só isso.'], [2, 'A Nina gosta de você. Então eu também gosto.'], [3, 'Se fosse para vender o rancho, eu vendia para você. Mas não vendo.']],
  bento: [[0, 'Lá no meu morro é só café. Aqui embaixo é que tem água boa.'], [0, 'Planta mandioca longe do caminho: ela demora, mas compensa.'], [1, 'Terra seca não faz nada. Molha todo dia, nem que seja um pouco.'], [2, 'Trabalhei no seu sítio quando era rapaz. O campo ia até o fim da cerca.'], [3, 'Está ficando como era antes. Melhor, até.']],
};
export function fala(id, S, o) { const n = coracoes(S, id), d = semana(S.dia), L = FALA[id].filter(([k, , when]) => k <= n && (!when || when(o, d))), hot = L.filter(([, , when]) => when), k = (S.dia * 5 + Math.floor(S.h)) % 3; const M = k === 0 && hot.length ? hot : L; return M[(S.dia * 3 + (S.papo?.[id] || 0)) % M.length][1]; }
/** Friendship in hearts, 0 to 5. */
export const coracoes = (S, id) => Math.min(5, Math.floor((S.amigo?.[id] || 0) / 6));

/** Brings them on stage: `load` makes the figures, `update` puts everyone where the clock says. */
export function createGente(shared, scene, sun, env, { createActor, ROOM, AT }) {
  const A = {}, W = { A, near: [], body: [], talk: null, eyes: null }; let waiting = null;
  const LAMP = [{ kind: 'moon', d: [0, -1, 0], power: 1.6 }];
  /** Makes everybody, one after another; `tell(n, of)` after each. */
  W.load = tell => waiting ||= (async () => { const ids = Object.keys(GENTE); let n = 0; for (const id of ids) { const a = await createActor(id, shared, {}); a.root.visible = false; a.root.traverse(o => { o.layers.enable(ROOM); o.layers.enable(3); }); a.lit = sun; a.bright = -.26; a.locks.share(.5); a.seen = false; scene.add(a.root); A[id] = a; if (id === 'chico') rod(a); tell?.(++n, ids.length); await new Promise(r => setTimeout(r, 0)); } })();
  /** His rod, held in both hands, and the line down to the water. */
  const rod = a => { const k = new Kit(3); k.rod([-.15, .84, .06], [.10, 1.14, .62], .014, .012, { t: .5, r: R.brown, k: SK.wood }, 7); k.rod([.10, 1.14, .62], [.42, 1.72, 1.9], .011, .004, { t: .7, r: R.camel, k: SK.wood }, 6); k.rod([.42, 1.72, 1.9], [.44, -.28, 2.05], .0035, .0035, { t: 1, r: R.ivory, k: SK.plain }, 4); k.at(new THREE.SphereGeometry(.05, 9, 7), [.44, -.24, 2.05], { t: .9, r: R.wine, k: SK.plain }); a.rod = k.mesh(paintMat(env)); a.rod.visible = false; a.rod.layers.enable(3); a.root.add(a.rod); };
  W.talk = null; W.speak = id => { W.talk = id; const a = A[id]; if (!a) return; a.mo.talk?.(2.4); a.mo.express?.('happy'); };
  W.hush = () => { if (W.talk) A[W.talk]?.mo.express?.('neutral'); W.talk = null; }; W.glad = id => { A[id]?.mo.express?.('happy'); A[id]?.mo.talk?.(1.6); };
  W.hide = () => { for (const id in A) { A[id].root.visible = false; A[id].seen = false; } W.near = []; W.body = []; };
  /** at: where Íris is; room: the building she is in, with its places for people; still: the clock is not running. */
  W.update = (dt, dia, h, at, { room = null, far = 19, still = false } = {}) => {
    LAMP[0].d = [-sun.x, -sun.y, -sun.z]; W.near = []; W.body = []; for (const id in A) {
      const a = A[id], o = onde(id, dia, h), r = a.root; let x, z, yaw, pose = o.pose || 'stand', walk = 0, show;
      if (room) { show = o.em === room.id; if (show) { const q = room.gente[id] || room.visita?.[room.lote[id] ??= Object.keys(room.lote).length % room.visita.length] || [1, 1, 0]; x = AT[0] + q[0]; z = AT[1] + q[1]; yaw = q[2]; pose = q[3] || 'stand'; } } else { show = o.x !== undefined && Math.hypot(o.x - at.x, o.z - at.z) < far; ({ x, z, yaw } = o); walk = o.anda && !still && W.talk !== id ? PASSO : 0; }
      if (!show) { r.visible = false; a.seen = false; continue; }
      const fresh = !a.seen; a.seen = true; r.visible = true; const d = Math.hypot(x - at.x, z - at.z);
      // whoever she speaks to, or who stands near her, turns to her
      if (!o.anda && !['senta', 'pesca'].includes(pose) && (W.talk === id || d < 1.9 && !room)) yaw = Math.atan2(at.x - x, at.z - z); else if (W.talk === id && o.anda) yaw = Math.atan2(at.x - x, at.z - z);
      if (a.pose !== pose) { a.setPose(pose); if (a.rod) a.rod.visible = pose === 'pesca'; } if (fresh) { a.place(x, 0, z, yaw); a.speed = walk; } else { r.position.x = x; r.position.z = z; const t = wrap(yaw - a.heading), s = t * (1 - Math.exp(-dt * 6)); a.heading += s; a.turn += (Math.max(-1, Math.min(1, t * 1.2)) * (walk ? 1 : 0) - a.turn) * (1 - Math.exp(-dt * 6)); a.speed += (walk - a.speed) * (1 - Math.exp(-dt * 8)); }
      a.light(LAMP, fresh ? 0 : dt); a.update(dt, W.talk === id || d < 3 ? W.eyes : null); W.near.push({ id, x, z, o, a, d }); if (pose !== 'senta' || !room) W.body.push([x, z, .24]);
    }
  };
  return W;
}
