// Sound: the blade and the blows are made here out of noise; steps, cloth and the chime come from recordings (som/efeitos.mp3).
const CUTS = { passo: [[.038, .43], [.523, .31], [.888, .29], [1.235, .39], [1.678, .33], [2.064, .32]], bate: [[2.433, .21], [2.698, .20]], pano: [[2.959, .38], [3.394, .30]], fim: [[3.744, .91]] };
export function createSound() {
  let ac = null, out = null, noise = null, rec = null, music = null, on = true; const rnd = (a, b) => a + Math.random() * (b - a);
  const S = { get on() { return on; },
    async start() { if (ac) { ac.resume?.(); return; } try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch { return; } out = ac.createGain(); out.gain.value = on ? .9 : 0; const c = ac.createDynamicsCompressor(); out.connect(c); c.connect(ac.destination); const b = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; noise = b;
      fetch('./som/efeitos.mp3').then(r => r.arrayBuffer()).then(b => ac.decodeAudioData(b)).then(b => { rec = b; }).catch(() => 0); music = new Audio('./som/musica.mp3'); music.loop = true; music.volume = .26; if (on) music.play().catch(() => 0); },
    set(v) { on = v; if (out) out.gain.setTargetAtTime(v ? .9 : 0, ac.currentTime, .03); if (music) v ? music.play().catch(() => 0) : music.pause(); },
    hush(h) { if (music) h ? music.pause() : on && music.play().catch(() => 0); },
    play(name, vol = 1, rate = 1) { if (!rec) return; const L = CUTS[name], [t, l] = L[Math.floor(Math.random() * L.length)], s = ac.createBufferSource(), g = ac.createGain(); s.buffer = rec; s.playbackRate.value = rate * rnd(.94, 1.06); g.gain.value = vol; s.connect(g); g.connect(out); s.start(0, t, l); },
    /** Air parting: noise through a band that sweeps up and down. */
    swish(k = 1) { if (!ac) return; const t = ac.currentTime, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), l = .20 + .12 * k; s.buffer = noise; s.loop = true; f.type = 'bandpass'; f.Q.value = 1.6; f.frequency.setValueAtTime(500, t); f.frequency.exponentialRampToValueAtTime(rnd(2300, 2900) / (.7 + .3 * k), t + l * .42); f.frequency.exponentialRampToValueAtTime(420, t + l); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.42 + .16 * k, t + l * .38); g.gain.exponentialRampToValueAtTime(.001, t + l); s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random() * .5, l + .05); },
    /** Steel into straw and cloth: a crunch on top of a thump. */
    hit(k = 1) { if (!ac) return; const t = ac.currentTime, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; f.type = 'bandpass'; f.frequency.value = rnd(1500, 2100); f.Q.value = .8; g.gain.setValueAtTime(.75, t); g.gain.exponentialRampToValueAtTime(.001, t + .13 + .05 * k); s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random() * .5, .3); const o = ac.createOscillator(), h = ac.createGain(); o.frequency.setValueAtTime(165 - 18 * k, t); o.frequency.exponentialRampToValueAtTime(48, t + .14 + .05 * k); h.gain.setValueAtTime(.55 + .15 * k, t); h.gain.exponentialRampToValueAtTime(.001, t + .20 + .06 * k); o.connect(h); h.connect(out); o.start(t); o.stop(t + .4); S.play('bate', .5, .8); },
    slam() { S.hit(3); S.play('passo', .9, .55); } };
  return S;
}
