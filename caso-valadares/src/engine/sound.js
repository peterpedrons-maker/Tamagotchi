// Small synthesised soundscape: rain, thunder, steps, clock, paper and a sleepy vibraphone.
export function createSound() {
  let ac = null, out, song, rain, on = true, vol = [.7, .8], next = 0, beat = 0, tick = 0, clockOn = false, muffled = .5;
  const noise = (sec, fn) => { const b = ac.createBuffer(1, ac.sampleRate * sec, ac.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; l = fn ? fn(l, w) : w; d[i] = l; } return b; };
  function start() {
    if (ac) { ac.resume?.(); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return; try { ac = new A(); } catch { ac = null; return; }
    out = ac.createGain(); out.gain.value = on ? vol[1] : 0; out.connect(ac.destination); song = ac.createGain(); song.gain.value = on ? vol[0] : 0; song.connect(ac.destination); const s = ac.createBufferSource(); s.buffer = noise(3); s.loop = true; const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900; rain = { g: ac.createGain(), f }; rain.g.gain.value = .05; s.connect(f).connect(rain.g).connect(out); s.start(); next = ac.currentTime + 1;
  }
  const env = (g, t, a, d, v) => { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); };
  function tone(f, t, d, v, type = 'sine', bus = out) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; env(g, t, .008, d, v); o.connect(g).connect(bus); o.start(t); o.stop(t + d + .1); }
  function puff(freq, d, v, q = 1, type = 'bandpass') { if (!ac) return; const s = ac.createBufferSource(); s.buffer = puff.b || (puff.b = noise(.5)); const f = ac.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; const g = ac.createGain(); env(g, ac.currentTime, .004, d, v); s.connect(f).connect(g).connect(out); s.start(ac.currentTime, Math.random() * .2, d + .1); }
  const vib = (f, t, v, bus) => { tone(f, t, 1.9, v, 'sine', bus); tone(f * 4, t, .5, v * .16, 'sine', bus); };
  const level = () => { if (!ac) return; out.gain.setTargetAtTime(on ? vol[1] : 0, ac.currentTime, .04); song.gain.setTargetAtTime(on ? vol[0] : 0, ac.currentTime, .04); };
  const N = m => 440 * 2 ** ((m - 69) / 12), CH = [[50, 65, 69, 72, 76], [55, 65, 69, 71, 74], [48, 64, 67, 71, 74], [45, 61, 67, 70, 76]];
  return {
    start, get on() { return on; }, set on(v) { on = v; level(); }, /** music and effects, 0 to 1 */ volume(m, f) { vol = [m, f]; level(); },
    room(name) { muffled = { fachada: 1, jardim: .8, salao: .35, biblioteca: .35, quarto: .35 }[name] ?? .22; clockOn = false; if (rain) { rain.g.gain.setTargetAtTime(.02 + muffled * .10, ac.currentTime, .4); rain.f.frequency.setTargetAtTime(500 + muffled * 2600, ac.currentTime, .4); } },
    step(hard) { puff(hard ? 900 : 380, .07, hard ? .10 : .07, 1.4); }, click() { puff(2400, .03, .10, 3); }, take() { puff(520, .10, .16, 2); puff(1900, .16, .05, 1); }, latch() { puff(1500, .04, .20, 6); setTimeout(() => puff(1100, .05, .16, 6), 90); }, brush() { puff(5200, .30, .05, .6); }, paper() { puff(3600, .22, .07, .7); }, wood() { puff(260, .18, .22, 2); puff(700, .10, .10, 3); },
    thunder() { if (!ac) return; const s = ac.createBufferSource(); s.buffer = noise(3, (l, w) => l * .985 + w * .03); const g = ac.createGain(); env(g, ac.currentTime, .25, 2.6, .5 * (.4 + muffled)); s.connect(g).connect(out); s.start(); },
    chime(ok) { if (!ac) return; const t = ac.currentTime; (ok ? [69, 73, 76, 81] : [57, 56]).forEach((m, i) => vib(N(m), t + i * .11, .10)); },
    tickMusic() { if (!ac || !on) return; if (next < ac.currentTime - 1) next = ac.currentTime + .1; while (next < ac.currentTime + .4) { const c = CH[(beat >> 3) % 4], k = beat % 8; if (k === 0) tone(N(c[0] - 12), next, 1.6, .055, 'triangle', song); if (k === 4) tone(N(c[0] - 5), next, 1.0, .035, 'triangle', song); if ([0, 3, 6].includes(k) && Math.random() < .8) vib(N(c[1 + Math.floor(Math.random() * 4)]), next, .030, song); if (k === 5 && Math.random() < .35) vib(N(c[4] + 12), next, .016, song); beat++; next += k % 2 ? .30 : .42; } },
  };
}
