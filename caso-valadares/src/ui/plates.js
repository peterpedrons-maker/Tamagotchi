// The lighted glass in the X-ray room. Films are laid on it one or two at a time, moved and turned over; what they mean is for the player to say.
// Two films together: the one below glows cold, the one on top glows warm, and where the bones agree the light is white.
import { $, el, btn } from './kit.js';
import { paperCanvas } from '../engine/papers.js';
// who = whose bones they are; metal = what shines on the film; done = only once its hiding place was opened
const FILMS = [
  { id: 'moca', of: 'arquivo', done: 1, tex: 'chapa_moca', label: 'Leito 9', sub: 'segunda', who: 'moca', metal: 'Uma medalhinha no cordão, um pouco abaixo do pescoço. Só isso.' },
  { id: 'tropeiro', of: 'arquivo', done: 1, tex: 'chapa_tropeiro', label: 'Leito 9', sub: 'quarta', who: 'tropeiro' },
  { id: 'chave', of: 'chapa9', tex: 'chapa_chave', label: 'Leito 9', sub: 'quinta', who: 'prata', metal: 'Uma chave. Pequena, inteira e a caminho.' },
  { id: 'com46', of: 'arquivo', done: 1, tex: 'chapa_comendador', label: 'Leito 8', sub: 'maio de 1946', who: 'aristeu' },
  { id: 'alta', of: 'pilha', done: 1, tex: 'chapa_alta', label: 'Leito 8', sub: 'março de 1949', who: 'aristeu', flip: 1 }, // it was filed face down
];
const PRADO = ['moca', 'tropeiro', 'prata'];

export function createPlates(X) {
  const { S } = X, B = $('lamp'), cv = $('glass'), g = cv.getContext('2d'), T = $('lampTray'), M = $('lampSay'), J = $('lampAsk'), art = {}; let on = [], open = false, drag = null, back = null, won = false, k = 1, w = 0, h = 0;
  const say = t => { M.textContent = t; }, have = () => FILMS.filter(s => X.has(s.of) && (!s.done || X.G.done[s.of])), top = () => on[on.length - 1], gap = () => on.length < 2 ? 1e9 : Math.hypot(on[1].x - on[0].x, on[1].y - on[0].y);
  /** the painted film as light: cold, warm, or plain white when it is alone */
  function film(s, tint) {
    const key = s.tex + tint, a = art[key]; if (a?.done) return a.cv; const src = art[s.tex] ||= paperCanvas(s.tex), out = art[key] ||= { cv: Object.assign(document.createElement('canvas'), { width: src.cv.width, height: src.cv.height }) };
    const make = () => { const q = out.cv.getContext('2d'), im = src.cv.getContext('2d').getImageData(0, 0, src.cv.width, src.cv.height), d = im.data, c = [[.93, .97, 1], [.42, .78, .86], [1, .60, .36]][tint]; for (let i = 0; i < d.length; i += 4) { const l = d[i]; d[i] = l * c[0]; d[i + 1] = l * c[1]; d[i + 2] = l * c[2]; d[i + 3] = 255; } q.putImageData(im, 0, 0); };
    make(); src.ready.then(() => { make(); out.done = true; draw(); }); return out.cv;
  }
  const size = () => { const b = Math.min(h * .93, w * .62 * 560 / 432); return [b * 432 / 560, b]; };
  function draw() {
    if (!open) return; const [a, b] = size(); g.setTransform(k, 0, 0, k, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; const l = g.createRadialGradient(w / 2, h * .48, 10, w / 2, h * .5, Math.max(w, h) * .62); l.addColorStop(0, '#fffdf0'); l.addColorStop(.6, '#f3ead0'); l.addColorStop(1, '#b8ab8a'); g.fillStyle = l; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(40,30,20,.10)'; for (let x = 0; x < w; x += 46) g.fillRect(x, 0, 2, h);
    on.forEach((o, i) => { g.save(); g.translate(o.x, o.y); g.globalCompositeOperation = 'source-over'; if (!i || gap() > b) { g.fillStyle = '#0d0c0e'; g.fillRect(-a / 2, -b / 2, a, b); } g.restore(); });
    if (on.length > 1) { const o = on[1]; g.save(); g.beginPath(); g.rect(0, 0, w, h); g.rect(on[0].x - a / 2 + a, on[0].y - b / 2, -a, b); g.clip('evenodd'); g.fillStyle = '#0d0c0e'; g.fillRect(o.x - a / 2, o.y - b / 2, a, b); g.restore(); }
    on.forEach((o, i) => { g.save(); g.translate(o.x, o.y); if (o.flip) g.scale(-1, 1); g.globalCompositeOperation = 'screen'; g.beginPath(); g.rect(-a / 2, -b / 2, a, b); g.clip(); g.globalCompositeOperation = 'lighter'; g.drawImage(film(o.s, on.length < 2 ? 0 : i ? 2 : 1), -a / 2, -b / 2, a, b); g.restore(); g.strokeStyle = '#17120f'; g.lineWidth = 2; g.strokeRect(o.x - a / 2, o.y - b / 2, a, b); });
    g.strokeStyle = '#17120f'; g.lineWidth = 3; g.strokeRect(1.5, 1.5, w - 3, h - 3);
  }
  function layout() { if (!open) return; const r = cv.parentElement.getBoundingClientRect(), W0 = w, H0 = h; w = r.width; h = r.height; k = Math.min(2, devicePixelRatio || 1); cv.width = w * k; cv.height = h * k; if (W0) for (const o of on) { o.x *= w / W0; o.y *= h / H0; } draw(); }
  function lay(s) {
    const i = on.findIndex(o => o.s === s); if (i >= 0) { on.splice(i, 1); if (on[0]) { on[0].x = w / 2; on[0].y = h / 2; } } else { if (on.length > 1) on.shift(); const n = on.length; if (n) { on[0].x = w * .36; on[0].y = h * .5; } on.push({ s, flip: !!s.flip, x: n ? w * .66 : w * .5, y: h * .5 }); }
    won = false; S.fx('papel', { v: .8 }); say(!on.length ? 'Ponho uma chapa no vidro. Ou duas.' : on.length < 2 ? 'Uma chapa só. Metal aparece branco e sem vergonha.' : 'Uma por cima da outra. Onde os ossos combinam, a luz fica branca.'); tray(); draw();
  }
  function turn() { const o = top(); if (!o) return; o.flip = !o.flip; S.fx('papel', { v: .9 }); draw(); }
  function tray() {
    T.replaceChildren(...have().map(s => { const b = el('button', 'leaf', el('span', '', s.label), el('small', '', s.sub)); b.type = 'button'; b.setAttribute('aria-pressed', on.some(o => o.s === s)); b.addEventListener('click', () => lay(s)); return b; }));
    const f = btn('Virar a chapa de cima', turn, 'half', 'turn'), two = on.length > 1; J.replaceChildren(...(won ? [btn('Guardar as chapas', hide, 'go', 'check')] : two ? [f, btn('É a mesma pessoa', () => judge(true), 'half'), btn('São duas pessoas', () => judge(false), 'half')] : [f, btn('Tem metal aqui', () => metal(true), 'half'), btn('Não há metal nenhum', () => metal(false), 'half')])); for (const b of J.children) b.disabled = !on.length;
  }
  const find = id => { won = true; X.gain('clues', id, true); S.found(true); };
  function metal(yes) {
    const s = top()?.s; if (!s) return; if (yes && !s.metal) { S.wrong(); return say('Procuro de novo, costela por costela. Metal é branco como lua, e aqui só há osso.'); } if (!yes && s.metal) { S.wrong(); return say('Há, sim. Alguma coisa brilha mais do que osso tem direito de brilhar.'); }
    if (s.metal) { S.detail(); return say(s.metal); } if (s.who !== 'aristeu') { S.detail(); return say('Nenhum. Só um osso que colou como pôde.'); }
    if (!X.has('n_bala')) { S.detail(); return say('Nenhum metal. Por enquanto, isto não me diz nada.'); } S.fx('carimbo'); say('Nada. Nem .32, nem outra. Trinta e dois passos até o coração, e não há ninguém no caminho.'); if (!X.G.clues.includes('bala')) find('bala'); tray();
  }
  function judge(same) {
    if (on.length < 2) return; if (gap() > 6) { S.tap(); return say('Ainda estão desencontradas. Preciso de uma coluna em cima da outra.'); } const [a, b] = on, one = a.s.who === b.s.who;
    if (one && a.flip !== b.flip) { S.tap(); return say(same ? 'Quase. A costela torta cai de um lado nesta e do outro naquela.' : 'Não sei. Uma parece o espelho da outra.'); }
    if (one) { if (!same) { S.wrong(); return say('Duas? A mesma costela em garfo, no mesmo palmo de peito. Coincidência assim não existe.'); } S.fx('carimbo'); say('A mesma pessoa, osso por osso. Só a mancha do pulmão não veio. Em três anos, ela foi embora. Ele, não.'); if (!X.G.clues.includes('curado')) find('curado'); return tray(); }
    if (same) { S.wrong(); return say('Não. Um ombro sobra, uma costela falta. Aqui há gente demais para um nome só.'); }
    const p = [a.s.who, b.s.who]; if (!p.every(x => PRADO.includes(x))) { S.detail(); return say('São duas. Um é o Comendador, e o outro, com certeza, não é.'); }
    const G = X.G, L = G.pairs ||= []; for (const x of p) if (!L.includes(x)) L.push(x); X.save(); if (L.length < 3) { S.detail(); return say(have().filter(s => PRADO.includes(s.who)).length < 3 ? 'São duas pessoas. E, nas duas chapas, está escrito o mesmo nome. A ficha fala de três dias. Aqui só tenho dois.' : 'São duas pessoas. E, nas duas chapas, está escrito o mesmo nome.'); }
    S.fx('carimbo'); say('Também não combina. Uma moça, um homem de ombro torto e um homem com uma chave no estômago. Três pessoas, e todas se chamam Anselmo Prado.'); if (!G.clues.includes('tres')) find('tres'); tray();
  }
  function show(done) { back = done; on = []; won = false; w = 0; open = true; B.classList.add('xray'); B.querySelector('h2 span, h2').lastChild.textContent = 'Vidro aceso'; cv.setAttribute('aria-label', 'Chapas de raio X no vidro aceso. Use as setas para mover a de cima e V para virar.'); X.overlay('lamp', B, true); layout(); tray(); say('Ponho uma chapa no vidro. Ou duas.'); B.querySelector('.close').focus({ preventScroll: true }); }
  function hide() { if (!open) return; open = false; on = []; X.overlay(null, B, false); B.classList.remove('xray'); const f = back; back = null; f?.(); }
  const at = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }, move = (dx, dy) => { const o = top(); o.x = Math.max(0, Math.min(w, o.x + dx)); o.y = Math.max(0, Math.min(h, o.y + dy)); };
  cv.addEventListener('pointerdown', e => { if (!open || !top()) return; const [x, y] = at(e); drag = { x, y, n: 0 }; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (!open || !drag || !top()) return; const [x, y] = at(e); move(x - drag.x, y - drag.y); if ((drag.n += Math.hypot(x - drag.x, y - drag.y)) > 90) { drag.n = 0; S.fx('papel', { v: .25 }); } drag.x = x; drag.y = y; draw(); });
  const settle = () => { if (on.length > 1 && gap() < 18) { on[1].x = on[0].x; on[1].y = on[0].y; S.fx('toque', { v: .5 }); draw(); } }, up = () => { if (drag) { drag = null; settle(); } }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); addEventListener('resize', () => setTimeout(layout, 60));
  B.querySelector('.close').addEventListener('click', () => { if (!open) return; S.click(); hide(); });
  return { ask: 'Pôr chapas no vidro', icon: 'bulb', show, hide, layout, turn, metal, judge, get open() { return open; }, get can() { return have().length > 0; }, lay: id => lay(FILMS.find(s => s.id === id)), onto() { if (on.length > 1) { on[1].x = on[0].x; on[1].y = on[0].y; draw(); } },
    key(c) { if (c === 'KeyV') { turn(); return true; } const d = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[c]; if (!d || !top()) return false; move(...d); settle(); draw(); return true; } };
}
/** Whatever table this case has: the lamp of Sereno, the glass of the sanatorium or the berths of the night train. */
export const benches = (papers, plates, berths, C) => new Proxy({}, { get: (_, k) => { const t = C.bench === 'negatoscopio' ? plates : C.berths ? berths : papers, v = t[k]; return v; } });
