// The sound of the house: recorded effects and loops, a live band that comes and goes, and the spoken lines (public/som).
import { readLips } from './lips.js';
import { FX } from '../gen/fx.js';
import { VOX } from '../gen/vox.js';
import { VOX as VOX2 } from '../gen/vox2.js';
import { VOX as VOX3 } from '../gen/vox3.js';
import { VOX as VOX4 } from '../gen/vox4.js';
const URL_ = n => `${import.meta.env.BASE_URL}som/${n}.mp3`, RATE = 32000;
// each scene has its records. One plays to its end, the rain has the room for a while, then the next one: nobody hears the same tune twice in a row
const RECORDS = { titulo: ['malandros', 'cafe'], casa: ['azedo', 'saul', 'malandros'], misterio: ['labuta', 'cafe'], jardim: ['tomo', 'azedo'], acusacao: ['delirio'], final: ['manha'], jornal: ['saul', 'manha'], escritorio: ['cafe', 'saul', 'labuta'] }, PAUSE = { titulo: 2.5, acusacao: .5, final: 2, jornal: 4 };
const LOOP = { chuva: 9.6, calha: 18, fogo: 12, fonte: 7.2, ronrom: 4.4, trilho: 10.4 };
// each place: its music, how loud and how open the rain is, and what else can be heard
const PLACE = {
  fachada: { tune: 'titulo', rain: .17, open: 6500, calha: .13, floor: 'pedra' }, hall: { tune: 'casa', rain: .22, open: 1500 }, salao: { tune: 'casa', rain: .19, open: 1300 }, jantar: { tune: 'casa', rain: .24, open: 1700 }, lavabo: { tune: 'casa', rain: .10, open: 900, floor: 'pedra' }, corredor: { tune: 'misterio', rain: .30, open: 2400 }, banheiro: { tune: 'misterio', rain: .30, open: 2600, floor: 'pedra' }, adega: { tune: 'misterio', rain: .08, open: 500, floor: 'pedra' }, cozinha: { tune: 'casa', rain: .20, open: 1700, calha: .12, floor: 'pedra', fogo: .35 },
  biblioteca: { tune: 'misterio', rain: .34, open: 3200, fogo: .60 }, escritorio: { tune: 'escritorio', rain: .30, open: 2600 }, quarto: { tune: 'misterio', rain: .36, open: 3600 },
  cela: { tune: 'misterio', rain: .06, open: 700, floor: 'pedra' }, patio: { tune: 'jardim', rain: 0, open: 6500, floor: 'pedra' }, sala: { tune: 'casa', rain: 0, open: 2600 }, musica: { tune: 'jardim', rain: 0, open: 2600 }, corredore: { tune: 'casa', rain: 0, open: 3200, floor: 'pedra' }, dormitorioe: { tune: 'jardim', rain: 0, open: 2600 },
  praca: { tune: 'jardim', rain: 0, open: 6500, fogo: .5, floor: 'pedra' }, recepcao: { tune: 'escritorio', rain: 0, open: 2600, floor: 'pedra' }, velorio: { tune: 'misterio', rain: 0, open: 1800 }, quarto7: { tune: 'misterio', rain: 0, open: 2600 }, cozinhah: { tune: 'casa', rain: 0, open: 1700, floor: 'pedra', fogo: .45 }, cartorio: { tune: 'escritorio', rain: 0, open: 2200 }, quartoleta: { tune: 'casa', rain: 0, open: 1500 }, capela: { tune: 'misterio', rain: 0, open: 1700, floor: 'pedra' }, portaria: { tune: 'escritorio', rain: 0, open: 1900, floor: 'pedra' }, enfermaria: { tune: 'misterio', rain: 0, open: 2300, floor: 'pedra', fogo: .22 }, raiosx: { tune: 'misterio', rain: 0, open: 1200 }, farmacia: { tune: 'escritorio', rain: 0, open: 1500, floor: 'pedra' }, diretoria: { tune: 'casa', rain: 0, open: 1700 }, capelas: { tune: 'misterio', rain: 0, open: 1700, floor: 'pedra' }, varanda: { tune: 'jardim', rain: 0, open: 6000, floor: 'pedra' }, rouparia: { tune: 'casa', rain: 0, open: 1500 }, restaurante: { tune: 'casa', rain: 0, open: 1700, trilho: .42 }, carro: { tune: 'misterio', rain: 0, open: 1700, trilho: .55 }, cabine9: { tune: 'misterio', rain: 0, open: 1300, trilho: .46 }, cabine4: { tune: 'casa', rain: 0, open: 1300, trilho: .40 }, cabine5: { tune: 'misterio', rain: 0, open: 1000, trilho: .40 }, copa: { tune: 'casa', rain: 0, open: 1700, floor: 'pedra', fogo: .3, trilho: .50 }, bagagem: { tune: 'misterio', rain: 0, open: 1900, trilho: .85 }, varandat: { tune: 'misterio', rain: 0, open: 6500, floor: 'madeira', trilho: 1.1 }, plataforma: { tune: 'jardim', rain: 0, open: 6500, floor: 'pedra', fogo: .15 }, jardim: { tune: 'jardim', rain: .46, open: 7000, calha: .30, floor: 'pedra', fonte: .55 },
};
// what a thing sounds like when it is picked up
const TOUCH = { xicara: 'louca', bandeja: 'louca', brinco: 'perola', vaso: 'perola', joias: 'caixa', sonifero: 'lata', luvas: 'pano', relogio: 'vidro', quadro: 'papel' };

export function createSound() {
  let ac = null, out, song, soft, verb, voice, sheet = null, lead = 0, on = true, vol = [.7, .8, .9], place = null, amb = {}, rainF, scene = null, deck = null, last = {}, line = null, dip = 1, base = 1, inside = false; const bufs = new Map(), wait = new Map();
  // decoded at 32 kHz: plenty for this music, and half the memory
  const load = n => bufs.has(n) ? Promise.resolve(bufs.get(n)) : wait.get(n) || (wait.set(n, fetch(URL_(n)).then(r => { if (!r.ok) throw new Error(n); return r.arrayBuffer(); }).then(b => { const O = window.OfflineAudioContext || window.webkitOfflineAudioContext, c = (() => { try { return new O(1, 1, RATE); } catch { return ac || new O(1, 1, 44100); } })(); return new Promise((ok, no) => { const p = c.decodeAudioData(b, ok, no); p?.then?.(ok, no); }); }).then(b => { bufs.set(n, b); wait.delete(n); return b; }).catch(e => { wait.delete(n); throw e; })), wait.get(n));
  const ramp = (p, v, t) => { const n = ac.currentTime; p.cancelScheduledValues(n); p.setValueAtTime(p.value, n); p.linearRampToValueAtTime(v, n + t); };

  const click = b => { const d = b.getChannelData(0); let i = 0; const R = b.sampleRate; while (i < R && Math.abs(d[i]) < .4) i++; return i < R ? i / R : .05; }; // the opening click tells how much silence the mp3 decoder put in front

  // An iPhone treats a page's sound as a ringtone, silenced by the switch on its side, unless the page says it is media. Older ones only believe an <audio> that is playing.
  let hush_ = null; const APPLE = /iPhone|iPad|iPod/.test(navigator.userAgent) || /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1;
  function media() {
    if (navigator.audioSession) { try { navigator.audioSession.type = on ? 'playback' : 'ambient'; } catch { /* not allowed here */ } return; } if (!APPLE) return;
    if (!hush_) { const n = 4000, b = new Uint8Array(44 + n).fill(128), v = new DataView(b.buffer), w = (o, s) => { for (let i = 0; i < 4; i++) b[o + i] = s.charCodeAt(i); }; b.fill(0, 0, 44); w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); hush_ = document.createElement('audio'); hush_.src = 'data:audio/wav;base64,' + btoa(String.fromCharCode(...b)); hush_.loop = true; hush_.setAttribute('playsinline', ''); }
    if (on && !document.hidden) hush_.play()?.catch?.(() => 0); else hush_.pause();
  }
  /** after a call, a locked screen or another app the sound may only come back under a finger */
  const wake = () => { if (!ac || document.hidden) return; if (ac.state !== 'running') ac.resume?.()?.catch?.(() => 0); if (hush_?.paused) media(); };
  for (const e of ['touchend', 'pointerup', 'click', 'keydown']) addEventListener(e, wake, { capture: true, passive: true });
  function start() {
    media(); if (ac) { if (ac.state !== 'running') ac.resume?.(); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return; try { ac = new A(); } catch { ac = null; return; } if (ac.state !== 'running') ac.resume?.()?.catch?.(() => 0);
    const lim = ac.createDynamicsCompressor(); lim.threshold.value = -9; lim.ratio.value = 6; lim.attack.value = .004; lim.release.value = .2; lim.connect(ac.destination);
    out = ac.createGain(); out.gain.value = on ? vol[1] : 0; out.connect(lim); song = ac.createGain(); song.gain.value = on ? vol[0] : 0; soft = ac.createBiquadFilter(); soft.type = 'lowpass'; soft.frequency.value = 15000; soft.Q.value = .4; soft.connect(song); song.connect(lim);
    voice = ac.createGain(); voice.gain.value = on ? vol[2] : 0; voice.connect(lim);
    // a little of the room around every effect
    verb = ac.createConvolver(); const n = Math.floor(ac.sampleRate * .9), ir = ac.createBuffer(2, n, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let l = 0; for (let i = 0; i < n; i++) { const k = i / n; l += ((Math.random() * 2 - 1) - l) * (.55 - .4 * k); d[i] = i < 300 ? 0 : l * Math.exp(-k * 6.5); } } verb.buffer = ir; const vg = ac.createGain(); vg.gain.value = .5; verb.connect(vg).connect(out);
    load('efeitos').then(b => { lead = click(b); sheet = b; }).catch(() => 0);
    rainF = ac.createBiquadFilter(); rainF.type = 'lowpass'; rainF.frequency.value = 900; rainF.connect(out); if (place) room(place, true);
  }
  /** One recorded effect. v = loudness, rate = pitch, pan -1..1, air = how much of the room. */
  function fx(name, { v = 1, rate = 1, pan = 0, air = .16, late = 0, jitter = .05 } = {}) {
    const L = FX[name]; if (!ac || !sheet || !L || ac.state !== 'running') return null; let i = Math.floor(Math.random() * L.length); if (L.length > 1 && i === last[name]) i = (i + 1) % L.length; last[name] = i; const [a, d] = L[i], s = ac.createBufferSource(), g = ac.createGain(); s.buffer = sheet; s.playbackRate.value = rate * (1 + (Math.random() * 2 - 1) * jitter); g.gain.value = v * (1 - jitter * Math.random()); let e = s.connect(g); if (pan && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan)); e = e.connect(p); } e.connect(out); if (air) { const w = ac.createGain(); w.gain.value = air; e.connect(w).connect(verb); } s.start(ac.currentTime + late, lead + a, d); return { s, g };
  }
  // the music steps back for a moment (duck) or for as long as somebody talks (dip)
  const level = () => (on ? vol[0] : 0) * dip * base, duck = (k, t) => { if (!ac) return; const n = ac.currentTime, p = song.gain, v = level(); p.cancelScheduledValues(n); p.setValueAtTime(p.value, n); p.linearRampToValueAtTime(v * k, n + .08); p.setValueAtTime(v * k, n + t); p.linearRampToValueAtTime(v, n + t + 1.2); }, lean = (k, t = .5) => { if (k === dip) return; dip = k; if (ac) ramp(song.gain, level(), t); };

  // ---------- loops ----------
  function loop(name, v, t = 1.5) {
    if (!ac) return; const A = amb[name] ||= {}; A.v = v; if (A.g) return ramp(A.g.gain, v, t); if (!v) return;
    load(name).then(b => { if (A.g) return; const s = ac.createBufferSource(), g = A.g = ac.createGain(), at = Math.max(.01, (b.duration - LOOP[name]) / 2); s.buffer = b; s.loop = true; s.loopStart = at; s.loopEnd = at + LOOP[name]; g.gain.value = 0; s.connect(g).connect(name === 'chuva' ? rainF : out); s.start(0, at + Math.random() * 3); ramp(g.gain, A.v, t); }).catch(() => 0);
  }

  // ---------- music ----------
  const pile = {}; // which record is next in each scene, and where the last one stopped
  function music(name, t = 1.8) { if (S.still && name !== 'acusacao') name = null; if (name === scene) return; const D = deck; deck = null; if (D) { if (pile[scene]) pile[scene].at = D.s ? (ac.currentTime - D.t0) : 0; if (D.s) { ramp(D.g.gain, 0, t); try { D.s.stop(ac.currentTime + t + .1); } catch { /* already over */ } } } scene = name; if (ac && name) spin(t * .8); }
  function spin(t) {
    const name = scene, L = RECORDS[name], P = pile[name] ||= { i: 0, at: 0 }, song_ = L[P.i % L.length], D = deck = { name: song_ };
    load('m_' + song_).then(b => { if (deck !== D) return; const s = D.s = ac.createBufferSource(), g = D.g = ac.createGain(), from = P.at < b.duration - 12 ? P.at : 0; P.at = 0; s.buffer = b; s.connect(g).connect(soft); g.gain.setValueAtTime(from || t > 1 ? 0 : 1, ac.currentTime); g.gain.linearRampToValueAtTime(1, ac.currentTime + Math.max(.03, t)); s.start(0, from); D.t0 = ac.currentTime - from; s.onended = () => { if (deck !== D) return; P.i++; D.s = null; D.next = ac.currentTime + (PAUSE[name] ?? 12 + Math.random() * 14); }; for (const k of [...bufs.keys()]) if (k.startsWith('m_') && k !== 'm_' + song_) bufs.delete(k); }).catch(() => { if (deck === D) D.next = ac.currentTime + 20; });
  }
  function tick() { if (!ac || ac.state !== 'running') return; if (scene && !deck) spin(1); if (deck?.next && ac.currentTime > deck.next) spin(.05); }

  // ---------- voices ----------
  const reel = n => load('voz_' + n).then(b => { b.lead ??= click(b); for (const k of [...bufs.keys()]) if (k.startsWith('voz_') && k !== 'voz_' + n && bufs.size && ![...keep].includes(k.slice(4))) bufs.delete(k); return b; }), keep = new Set();
  /** Somebody says a line. Returns how long it takes, 0 when it was never recorded. */
  function speak(who, text, at = 1) {
    shut(); const K = `${who || 'narra'}|${text}`, V = ({ c2_: VOX2, c3_: VOX3, c4_: VOX4 })[S.tape]?.[K] || VOX[K]; if (!V) return 0; const [pack, a, d] = V, me = line = {}; if (!ac || !on || !vol[2]) return d;
    keep.delete(pack); keep.add(pack); if (keep.size > 2) keep.delete(keep.values().next().value); const asked = performance.now();
    reel(pack).then(b => { if (line !== me || performance.now() - asked > 2500) return; const s = me.s = ac.createBufferSource(), g = me.g = ac.createGain(); s.buffer = b; g.gain.value = at; const w = ac.createGain(); w.gain.value = who === 'narra' ? .05 : .10; const an = me.an = ac.createAnalyser(); an.fftSize = 1024; an.smoothingTimeConstant = .35; try { me.lips = readLips(b.getChannelData(0), b.sampleRate, b.lead + a, d, text); } catch { /* the mouth follows the loudness then */ } me.t0 = ac.currentTime + .04; s.connect(an); s.connect(g); g.connect(voice); g.connect(w).connect(verb); s.start(ac.currentTime + .04, b.lead + a, d); lean(.42, .25); s.onended = () => { if (line === me) { line = null; lean(1, 1.4); } }; }).catch(() => 0); return d;
  }
  const bins = new Uint8Array(512), mouthful = [0, 0, 0, 0, 0, 0];
  /** What the mouth does right now: how open, how round. null when nothing can be heard, so the figure mimes instead. */
  function mouth() {
    if (!line || !ac || ac.state !== 'running') return null; const an = line.an; mouthful.fill(0); if (!an) return mouthful;
    if (line.lips) { const { out, n, H } = line.lips, i = Math.floor((ac.currentTime - line.t0 + .05) * H); if (i >= 0 && i < n) for (let k = 0; k < 6; k++) mouthful[k] = out[i * 6 + k]; return mouthful; } /* a little ahead: lips move before the sound */ an.getByteFrequencyData(bins);
    const hz = ac.sampleRate / 1024, band = (a, b) => { let v = 0, n = 0; for (let i = Math.floor(a / hz); i < b / hz; i++) { v += bins[i]; n++; } return v / n / 255; }, first = band(300, 1000), low = band(120, 420), front = band(1500, 3000);
    mouthful[0] = Math.max(0, Math.min(1, (first - .47) * 2.4)); mouthful[1] = Math.max(0, Math.min(1, (low - front - .22) * 2.2)) * Math.min(1, low * 1.6); return mouthful;
  }
  function shut() { const l = line; line = null; if (!l) return; if (l.s) { ramp(l.g.gain, 0, .06); try { l.s.stop(ac.currentTime + .08); } catch { /* already over */ } } lean(1, 1.4); }

  // the menu keeps the storm far behind the music; a roof overhead takes the edge off it
  const SKY = { menu: [.12, 3400, .06], fora: [.22, 6500, .15], coreto: [.16, 1900, .24] }; let sky = 'fora';
  function weather(w, t = .9) { if (w === sky) return; sky = w; if (!ac || place !== 'fachada') return; const [r, o, c] = SKY[w]; loop('chuva', r * 1.4, t); ramp(rainF.frequency, o, t); loop('calha', c, t); }
  function room(name, now) { place = name; const P = PLACE[name] || PLACE.hall; if (!ac) return; const t = now ? .8 : 1.6, H = name === 'fachada' ? SKY[sky] : [P.rain * (name === 'escritorio' ? 1 - S.day : 1), P.open, P.calha || 0]; music(P.tune, t); loop('chuva', H[0] * 1.4, t); ramp(rainF.frequency, H[1], t); loop('calha', H[2], t); for (const k of ['fogo', 'fonte']) loop(k, (P[k] || 0) * (name === 'praca' ? 1 - S.day : 1), t); loop('ronrom', 0, .4); loop('trilho', P.trilho || 0, t); }
  const levels = t => { if (ac) { ramp(out.gain, on ? vol[1] : 0, t); ramp(song.gain, level(), t); ramp(voice.gain, on ? vol[2] : 0, t); } };
  const S = {
    /** where she stands in the storm: 'menu', 'fora' or 'coreto' */ weather,
    /** the lights are out: no gramophone, only the rain */ still: false,
    /** 0 night .. 1 day: by day the bonfire is out */ day: 0,
    /** The engine asks for the road: a steam whistle of four notes that slide up into place, and the breath behind them. */
    whistle(v = 1) {
      if (!ac || !on) return; const near = (place === 'plataforma' ? .10 : .055) * v, F = ac.createBiquadFilter(), w = ac.createGain(); F.type = 'lowpass'; F.frequency.value = place === 'plataforma' ? 3400 : 1500; w.gain.value = .5; F.connect(out); F.connect(w).connect(verb);
      const N = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = N.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      for (const [a, l] of v < .5 ? [[.1, 1.1]] : [[.1, 1.5], [1.85, .55]]) { const t = ac.currentTime + a, env = (g, k) => { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(k, t + .13); g.gain.setValueAtTime(k * .92, t + l); g.gain.exponentialRampToValueAtTime(1e-4, t + l + .42); };
        for (const [f, k] of [[293.7, 1], [349.2, .8], [440, .7], [587.3, .42]]) { const o = ac.createOscillator(), h = ac.createOscillator(), g = ac.createGain(), q = ac.createGain(); o.type = 'triangle'; h.type = 'sine'; for (const [x, r] of [[o, 1], [h, 3.01]]) { x.frequency.setValueAtTime(f * r * .93, t); x.frequency.exponentialRampToValueAtTime(f * r, t + .16); x.frequency.setValueAtTime(f * r, t + l); x.frequency.exponentialRampToValueAtTime(f * r * .95, t + l + .4); x.start(t); x.stop(t + l + .5); } q.gain.value = .16; env(g, near * k); o.connect(g); h.connect(q).connect(g); g.connect(F); }
        const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = N; s.loop = true; b.type = 'bandpass'; b.frequency.value = 1700; b.Q.value = .7; env(g, near * .55); s.connect(b).connect(g).connect(F); s.start(t); s.stop(t + l + .5); }
    },
    /** The chapel of Sereno strikes the hour: a bronze bell, made of the partials bells have. */
    bell(n) { if (!ac || !on) return; const near = place === 'praca' ? .13 : .05; for (let k = 0; k < n; k++) for (const [r, v, d] of [[.5, .55, 5.5], [1, 1, 4.2], [1.19, .62, 3.2], [1.5, .40, 2.4], [2, .66, 2.0], [2.53, .24, 1.2], [3.01, .20, .9], [4.1, .12, .5]]) { const t = ac.currentTime + .5 + k * 1.75, o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 392 * r * (1 + (k % 2) * .0006); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(near * v, t + .006); g.gain.exponentialRampToValueAtTime(1e-4, t + d); o.connect(g); g.connect(out); o.start(t); o.stop(t + d + .05); } },
    /** recordings kept ready for a film */ reel(...L) { for (const n of L) load(n).catch(() => 0); },
    /** One recording, played once or round and round. hz: how much of it comes through a wall. */
    clip(name, { v = 1, hz = 15000, loop = false } = {}) {
      if (!ac || ac.state !== 'running') return null; const g = ac.createGain(), F = ac.createBiquadFilter(); F.type = 'lowpass'; F.frequency.value = hz; g.gain.value = 0; F.connect(g).connect(out); let s = null, gone = false; const t0 = ac.currentTime;
      load(name).then(b => { if (gone) return; const late = Math.max(0, ac.currentTime - t0 - .06), at = Math.max(0, click(b) - .05); s = ac.createBufferSource(); s.buffer = b; s.loop = loop; s.connect(F); ramp(g.gain, v, loop ? .5 : .02); s.start(0, (loop ? 0 : at) + (loop ? 0 : late)); }).catch(() => 0);
      return { stop(f = .25) { if (gone) return; gone = true; if (!s) return; ramp(g.gain, 0, f); try { s.stop(ac.currentTime + f + .05); } catch { /* already over */ } } };
    },
    /** the gramophone as heard from here: how much of it comes through */ far(hz) { if (ac) ramp(soft.frequency, hz, .5); },
    /** which case the voices belong to: '' or 'c2_' */ tape: '',
    start, fx, music, tick, loop, duck, speak, shut, mouth,
    /** get these voices ready */
    cast(...L) { if (ac && on && vol[2]) for (let n of L.slice(0, 2)) { if (!['escritorio', 'filme', 'passagens'].includes(n)) n = S.tape + n; keep.add(n); if (keep.size > 2) keep.delete(keep.values().next().value); reel(n).catch(() => 0); } },
    get on() { return on; }, set on(v) { const was = on; on = v; levels(.1); if (!v) shut(); if (ac && was !== v) media(); }, volume(m, f, v) { vol = [m, f, v]; levels(.08); if (!v) shut(); },
    /** the wireless: what plays in a place from now on */ tune(at, name) { PLACE[at].tune = name; if (place === at) music(name, .8); },
    room, home() { music((PLACE[place] || PLACE.hall).tune, 1.4); }, get place() { return PLACE[place]; },
    /** the band plays lower while a conversation goes on */
    near(v) { const b = v ? .6 : 1; if (b === base) return; base = b; if (ac) ramp(song.gain, level(), .8); },
    /** Under the coat everything is heard through cloth. */
    inside(v) { if (!ac || v === inside) return; inside = v; if (amb.chuva?.g) ramp(rainF.frequency, v ? 420 : PLACE[place]?.open || 900, .35); ramp(soft.frequency, v ? 900 : 15000, .45); },
    step(hard) { const f = PLACE[place]?.floor || 'passo'; fx(f, { v: f === 'pedra' ? .30 : .42, rate: hard ? 1.04 : .98, jitter: .09, air: .12 }); },
    /** Walking into things: 0 a person, 1 wood, 2 cloth, 3 metal, 4 stone. */
    bump(kind, hard) { const [n, v, rate] = [['pano', .5, .9], ['bate', .5, .72], ['pano', .55, .8], ['lata', .28, .8], ['bate', .34, .55]][kind] || ['bate', .4, .7]; fx(n, { v: v * (.45 + .55 * hard), rate, jitter: .08, air: .12 }); }, rustle() { fx('pano', { v: .26, rate: 1.5, jitter: .2, air: .1 }); },
    click() { fx('botao', { v: .55, air: .05 }); }, tap() { fx('toque', { v: .6, air: .05 }); }, page() { fx('vira', { v: .7 }); }, paper() { fx('papel', { v: .8 }); },
    /** The sound of taking a given piece of evidence. */
    grab(id) { fx(TOUCH[id] || 'papel', { v: .8 }); }, pocket() { fx('bolso', { v: .9 }); },
    prize() { duck(.5, 1.4); fx('medalha', { v: .8, jitter: 0, air: .12 }); },
    found(big) { duck(.45, big ? 1.6 : 1); fx(big ? 'achado' : 'anotado', { v: .8, jitter: 0, air: .1 }); }, detail() { duck(.55, 1); fx('detalhe', { v: .8, jitter: 0, air: .1 }); }, wrong() { duck(.4, 1.2); fx('errado', { v: .8, jitter: 0 }); }, solved() { duck(.2, 3.6); fx('conclusao', { v: 1, jitter: 0, air: .1 }); },
    thunder(near = Math.random()) { fx('trovao', { v: (place === 'fachada' ? .9 : .5) * (.6 + .4 * near), rate: .85 + near * .2, air: 0, late: .25 + (1 - near) * 1.1 }); },
    get debug() { return { ac, bufs, deck, scene, sheet, lead, amb, song, out, voice, line, keep }; },
  };
  document.addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) { ac.suspend?.(); hush_?.pause(); } else wake(); });
  return S;
}
