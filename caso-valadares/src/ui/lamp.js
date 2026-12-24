// Two sheets of thin paper against a strong light. The top one follows the finger; whether the two hands are one is for the player to say.
import { $, el, btn } from './kit.js';
const HAND = '"Homemade Apple", "Segoe Script", cursive', NAME = 'V. Valadares';
// what can be laid on the glass: seed = the way the name was written that day. A tracing repeats its model.
const SHEETS = [
  ...['Lote 6', 'Lote 7', 'Lote 8', 'Lote 9'].map((t, i) => ({ id: 'e' + i, of: 'escrituras', label: 'Escritura', sub: t, seed: 7, head: 'ESCRITURA', w: 1, tilt: [-.05, .04, .07, -.08][i] })),
  { id: 'c7', of: 'escrivaninha', label: 'Conta', sub: 'Quarto 7', seed: 21, head: 'GRANDE HOTEL SERENO', w: 1.04, tilt: .06, smear: 1 }, { id: 'f47', of: 'cabide', label: 'Folha 47', sub: '1912', seed: 34, head: 'GARIMPO, 1912', w: .94, tilt: -.07, smear: 1, done: true },
];
const rng = s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };

export function createLamp(X) {
  const { S } = X, B = $('lamp'), cv = $('glass'), g = cv.getContext('2d'), T = $('lampTray'), M = $('lampSay'), J = $('lampAsk'); let on = [], open = false, drag = null, back = null, won = false, k = 1, w = 0, h = 0;
  const have = () => SHEETS.filter(s => X.has(s.of) && (!s.done || X.G.done[s.of])), say = t => { M.textContent = t; };
  /** one signature, letter by letter: every hand trembles a little, and only a copy trembles the same way twice */
  function name(s, x, y, size) {
    const r = rng(s.seed * 7919), q = v => (r() - .5) * 2 * v; for (let i = 0; i < 5; i++) r(); g.save(); g.translate(x, y); g.rotate(q(.035)); g.font = `${size}px ${HAND}`; g.textBaseline = 'alphabetic'; g.fillStyle = '#1d2c5e'; const full = g.measureText(NAME).width; let at = -full / 2;
    if (s.smear) { const f = rng(s.seed); g.fillStyle = 'rgba(40,55,110,.10)'; for (let i = 0; i < 16; i++) { g.beginPath(); g.ellipse(-full * .3 + f() * full * .95, -size * .16 + f() * size * .22, size * (.3 + f() * .5), size * (.05 + f() * .08), -.05, 0, 7); g.fill(); } g.fillStyle = '#1d2c5e'; }
    [...NAME].forEach((c, i) => { const w = g.measureText(NAME.slice(0, i + 1)).width - g.measureText(NAME.slice(0, i)).width; g.save(); g.translate(at + q(size * .055), q(size * .085)); g.rotate(q(.07)); g.scale(1 + q(.09), 1 + q(c === 'V' ? .16 : .11)); g.fillText(c, 0, 0); g.restore(); at += w; }); g.restore();
  }
  const size = s => [Math.min(w * .60, h * 1.05) * s.w, Math.min(w * .60, h * 1.05) * .60 * s.w], gap = () => on.length < 2 ? 1e9 : Math.hypot(on[1].x - on[0].x, on[1].y - on[0].y), lean = o => o.s.tilt * Math.min(1, on.length < 2 ? 1 : gap() / (90 * k));
  function draw() {
    if (!open) return; g.setTransform(k, 0, 0, k, 0, 0); g.globalCompositeOperation = 'source-over'; const l = g.createRadialGradient(w / 2, h * .46, 10, w / 2, h * .5, Math.max(w, h) * .62); l.addColorStop(0, '#fff8df'); l.addColorStop(.4, '#ffe3a0'); l.addColorStop(.8, '#e09a45'); l.addColorStop(1, '#8a4a24'); g.fillStyle = l; g.fillRect(0, 0, w, h);
    on.forEach(o => {
      const [a, b] = size(o.s); g.save(); g.translate(o.x, o.y); g.rotate(lean(o)); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(238,214,166,.92)'; g.beginPath(); g.rect(-a / 2, -b * .62, a, b); g.fill(); g.strokeStyle = 'rgba(70,40,20,.75)'; g.lineWidth = 2; g.stroke();
      const f = rng(o.s.seed + o.s.id.charCodeAt(1)); g.strokeStyle = 'rgba(150,110,60,.18)'; g.lineWidth = 1; for (let i = 0; i < 40; i++) { const x = (f() - .5) * a * .92, y = (f() - .62) * b * .9, t = f() * 6; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(t) * 9, y + Math.sin(t) * 9, x + Math.cos(t + .5) * 16, y + Math.sin(t + .5) * 16); g.stroke(); }
      g.textAlign = 'center'; g.fillStyle = 'rgba(60,34,22,.75)'; g.font = `${a * .046}px Limelight, Georgia, serif`; g.fillText(o.s.head, 0, -b * .47); g.font = `${a * .040}px "Courier Prime", monospace`; g.fillText(o.s.sub, 0, -b * .37); g.textAlign = 'left'; g.fillStyle = 'rgba(60,34,22,.55)'; g.fillRect(-a * .36, b * .09, a * .72, 1.5); name(o.s, 0, b * .05, a * .108 / o.s.w); g.restore();
    }); g.globalCompositeOperation = 'source-over'; g.strokeStyle = '#17120f'; g.lineWidth = 3; g.strokeRect(1.5, 1.5, w - 3, h - 3);
  }
  function layout() { if (!open) return; const r = cv.parentElement.getBoundingClientRect(), W0 = w, H0 = h; w = r.width; h = r.height; k = Math.min(2, devicePixelRatio || 1); cv.width = w * k; cv.height = h * k; if (W0) for (const o of on) { o.x *= w / W0; o.y *= h / H0; } draw(); }
  function lay(s) {
    const i = on.findIndex(o => o.s === s); if (i >= 0) on.splice(i, 1); else { if (on.length > 1) on.shift(); const n = on.length; if (n) { on[0].x = w * .36; on[0].y = h * .54; } on.push({ s, x: n ? w * .66 : w * .5, y: n ? h * .60 : h * .54 }); } S.fx('papel', { v: .8 }); say(on.length < 2 ? on.length ? 'Falta outra folha.' : 'Ponho duas folhas no vidro.' : 'Arraste a folha de cima até uma assinatura cair sobre a outra.'); tray(); draw();
  }
  function tray() {
    T.replaceChildren(...have().map(s => { const b = el('button', 'leaf', el('span', '', s.label), el('small', '', s.sub)); b.type = 'button'; b.setAttribute('aria-pressed', on.some(o => o.s === s)); b.addEventListener('click', () => lay(s)); return b; }));
    J.replaceChildren(...(won ? [btn('Guardar os papéis', hide, 'go', 'check')] : [btn('É a mesma, traço por traço', () => judge(true), 'half'), btn('São duas assinaturas', () => judge(false), 'half')])); for (const b of J.children) b.disabled = !won && on.length < 2;
  }
  function judge(same) {
    if (on.length < 2) return; if (gap() > 5) { S.tap(); return say('Ainda estão desencontradas. Assim eu não posso jurar nada.'); } const [a, b] = on, copy = a.s.seed === b.s.seed;
    if (copy && same) { S.fx('carimbo'); say('Nem um fio de diferença. O mesmo tremor, na mesma perna do mesmo V. Ninguém assina duas vezes igual, nem querendo.'); if (!X.G.clues.includes('luz')) { won = true; X.gain('clues', 'luz', true); S.found(true); } return tray(); }
    if (copy) { S.wrong(); return say('Duas? Procuro a diferença. Procuro de novo. Não acho.'); }
    if (same) { S.wrong(); return say('Parecidas, sim. Mas uma perna do V cai aqui, e a outra cai ali. Não é a mesma, por mais que eu queira.'); }
    S.detail(); say(a.s.smear && b.s.smear ? 'São duas. A mesma pessoa, em dias diferentes: o borrão é irmão, o traço é só primo.' : 'São duas. E só uma delas tem borrão.');
  }
  function show(done) { back = done; on = []; won = false; w = 0; open = true; B.querySelector('h2 span, h2').lastChild.textContent = 'Contra a luz'; X.overlay('lamp', B, true); layout(); tray(); say('Ponho duas folhas no vidro.'); document.fonts.load(`40px ${HAND}`).then(draw, () => 0); B.querySelector('.close').focus({ preventScroll: true }); }
  function hide() { if (!open) return; open = false; X.overlay(null, B, false); const f = back; back = null; f?.(); }
  const at = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }, top = () => on[on.length - 1];
  cv.addEventListener('pointerdown', e => { const o = open && top(); if (!o) return; const [x, y] = at(e); drag = { x, y, n: 0 }; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (!drag || !top()) return; const [x, y] = at(e), o = top(); o.x = Math.max(0, Math.min(w, o.x + x - drag.x)); o.y = Math.max(0, Math.min(h, o.y + y - drag.y)); if ((drag.n += Math.hypot(x - drag.x, y - drag.y)) > 90) { drag.n = 0; S.fx('papel', { v: .25 }); } drag.x = x; drag.y = y; draw(); });
  const settle = () => { if (on.length > 1 && gap() < 16) { on[1].x = on[0].x; on[1].y = on[0].y; S.fx('toque', { v: .5 }); draw(); } }, up = () => { if (drag) { drag = null; settle(); } }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); addEventListener('resize', () => setTimeout(layout, 60));
  B.querySelector('.close').addEventListener('click', () => { if (!open) return; S.click(); hide(); });
  return { ask: 'Pôr dois papéis contra a luz', icon: 'bulb', show, hide, layout, get open() { return open; }, get can() { return X.has('escrituras'); }, lay: id => lay(SHEETS.find(s => s.id === id)), judge,
    key(c) { const o = top(), d = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[c]; if (!d || !o) return false; o.x += d[0]; o.y += d[1]; settle(); draw(); return true; } };
}
