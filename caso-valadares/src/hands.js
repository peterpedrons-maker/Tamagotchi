// Close-ups are worked by hand. A loose thing follows the finger; nothing says beforehand which things are loose.
// how each thing is moved, what it sounds like on the way and at the end
const LOOSE = {
  quadro: ['swing', 'arrasta', 'bate'], retrato_familia: ['swing', 'arrasta', 'bate'], casamento: ['swing', 'arrasta', 'bate'], relogio: ['swing', 'range', 'vidro'], cama: ['swing', 'pano', 'pano'],
  chave: ['swing', 'range', 'lata'],
  fornalha: ['swing', 'range', 'bate'], oratorio: ['swing', 'range', 'caixa'], confessionario: ['swing', 'pano', 'pano'], cortina7: ['swing', 'pano', 'pano'], armario7: ['swing', 'range', 'bate'], gaveta7: ['pull', 'arrasta', 'gaveta'], leito9: ['lift', 'pano', 'pano'], placa6: ['swing', 'range', 'lata'], cortina8: ['swing', 'pano', 'pano'], arquivo: ['pull', 'arrasta', 'gaveta'], pilha: ['swing', 'papel', 'papel'], arcaz: ['pull', 'arrasta', 'gaveta'], escaninho9: ['swing', 'pano', 'pano'], caixao: ['swing', 'arrasta', 'bate'], cabide: ['swing', 'pano', 'pano'], papagaio: ['dig', 'terra', 'perola'], gaveta: ['pull', 'arrasta', 'gaveta'], joias: ['lift', 'range', 'caixa'], mala: ['lift', 'range', 'caixa'], sonifero: ['lift', 'lata', 'lata'], vaso: ['dig', 'terra', 'perola'], globo: ['spin', 'range', ''],
}, REACH = { swing: 165, pull: 120, lift: 110, dig: 950 };

/** X: shared context. frame(view): puts the camera on the close-up again. opened(id): something came loose for good. */
export function createHands(X, { aim, opened, held = () => '' }) {
  const { S } = X; let id = null, spot = null, lean = [0, 0], g = null, spin = 0, n = 0, disc = false, purr = 0;
  const loose = () => LOOSE[id] && (id !== 'chave' || X.G.dark === 1) && (LOOSE[id][0] === 'spin' || !X.G.done[id]) ? LOOSE[id] : null;
  const on = (x, y, pad = 14) => { const b = loose() && X.W.partBox(id); return b && x > b.x0 - pad && x < b.x1 + pad && y > b.y0 - pad && y < b.y1 + pad; };
  function done() { const q = LOOSE[id]; g = null; X.G.done[id] = 1; X.save(); X.W.act(id); S.fx(q[2], { v: 1 }); opened(id); }
  function toy(x, y) {
    const pan = x / innerWidth * 1.4 - .7; if (id === 'piano') { S.fx('tecla' + Math.max(1, Math.min(8, Math.ceil(x / innerWidth * 8))), { v: .9, jitter: 0, pan, air: .3 }); X.motes.ring(x, y, '#fff3cf', 26); return; }
    if (id === 'gato' || id === 'gatinho') { purr = purr ? 0 : 1; S.fx('miado', { v: purr ? .7 : .4 }); S.loop('ronrom', purr ? .8 : 0, .5); X.motes.ring(x, y, '#ffb877', 26); return; }
    if (id === 'gramofone') { disc = !disc; S.fx(disc ? 'chiado' : 'agulha', { v: 1 }); disc ? S.music('final', .6) : S.home(); opened(id, disc); return; }
    S.fx({ champanhe: 'perola', fogao: 'bate', lareira: 'bate', fonte: 'pedra', bolo: 'toque', globo: 'bate', bandeja: 'louca', xicara: 'louca', brinco: 'perola' }[id] || 'toque', { v: .5, pan }); X.motes.ring(x, y, '#7f7aa8', 16);
  }
  return {
    get playing() { return disc; },
    start(i, s) { id = i; spot = s; lean = [0, 0]; g = null; spin = 0; purr = 0; }, stop() { if (g) X.W.dropPart(id, g.u); if (purr) S.loop('ronrom', 0, .6); id = null; g = null; purr = 0; }, left() { disc = false; },
    down(x, y) { if (!id) return; const q = loose(); if (q && on(x, y) && !held(id)) { X.W.grabPart(id); g = { u: 0, s: 0, way: q[0] === 'spin' ? [1, 0] : X.W.partWay(id) }; n = 0; } },
    move(x, y, dx, dy) {
      if (!id) return; if (!g) { lean[0] = Math.max(-.34, Math.min(.34, lean[0] - dx * .0024)); lean[1] = Math.max(-.16, Math.min(.26, lean[1] + dy * .0020)); return aim(id, spot, lean); }
      const [kind, noise] = LOOSE[id], step = Math.hypot(dx, dy); n += step; const every = kind === 'dig' ? 44 : kind === 'spin' ? 90 : 38; if (n > every) { n = 0; S.fx(noise, { v: kind === 'dig' ? .8 : .55, pan: x / innerWidth - .5 }); }
      if (kind === 'spin') { X.W.spinPart(id, dx * .013); spin = dx * .013 * 40; return; }
      if (kind === 'dig') { if (!on(x, y, 30)) return; g.s += step; X.motes.soil(x, y, 2); } else { g.s += dx * g.way[0] + dy * g.way[1]; }
      // a picture or a door gives way whichever way it is pushed; a drawer and a lid do not
      const s = kind === 'swing' ? Math.abs(g.s) : g.s; g.u = Math.max(0, Math.min(1, s / REACH[kind])); X.W.setPart(id, g.u); if (g.u >= .98) done();
    },
    up(x, y, tap) {
      if (!id) return; const q = g; g = null; if (!q) { if (tap) toy(x, y); return; } const [kind] = LOOSE[id]; if (kind === 'spin') { if (tap) toy(x, y); return; }
      if (tap) { X.W.setPart(id, kind === 'dig' ? .08 : .10); X.W.dropPart(id, .5); if (kind === 'dig') X.motes.soil(x, y, 5); S.fx(LOOSE[id][1], { v: .55 }); return; } // it gives a little: that is the only clue
      if (q.u > (kind === 'dig' ? .86 : .55)) { g = q; return done(); } if (kind !== 'dig') { X.W.dropPart(id, q.u); if (q.u > .15) S.fx('bate', { v: .4 }); } else X.W.dropPart(id, q.u);
    },
    /** arrow keys push the same way a finger does */
    key(code) { const d = { ArrowLeft: [-34, 0], ArrowRight: [34, 0], ArrowUp: [0, -34], ArrowDown: [0, 34] }[code], w = innerWidth, b = loose() && X.W.partBox(id); if (code === 'Enter') { toy(w / 2, innerHeight * .4); return true; } if (!d || !id) return false; if (!b) { this.move(0, 0, -d[0], d[1]); return true; } if (!g) { this.down(b.x, b.y); if (!g) return false; } const k = LOOSE[id][0] === 'dig' ? 4 : 1; this.move(b.x, b.y, d[0] * k, d[1] * k); return true; },
    tick(dt) { if (!X.W.room) return; if (Math.abs(spin) > .01 && id === 'globo' && !g) { X.W.spinPart('globo', spin * dt); spin *= Math.exp(-dt * .9); } if (disc && X.W.room.name === 'salao') X.W.spinPart('gramofone', dt * 4.2); },
  };
}
