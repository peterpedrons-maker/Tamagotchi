// What a person feels, as it shows: brows, lids, cheeks and lips on springs, where the eyes go, how the shoulders sit, and lips that follow the words.
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), rnd = (a, b) => a + Math.random() * (b - a);
// a pair is [the side this person favours, the other side]
const EX = {
  neutral: {},
  happy: { smile: [1.0, .88], cheek: [.80, .70], lid: [.95, .85], squint: .12, browOut: .10, grin: 1 },
  nervous: { browIn: [1, .85], squeeze: .55, browUp: .25, wide: .45, press: .45, frown: .30, ee: .18 },
  suspicious: { browDown: [.95, .10], squeeze: .30, browOut: [0, 1], browUp: [0, .45], squint: [.75, .20], cheek: [.35, 0], smile: [.28, 0], press: .30 },
  surprised: { wide: 1, browUp: 1.05, browOut: .75, browIn: .35, open: .30, ooh: .12 },
  sad: { browIn: [1.1, 1], squeeze: .40, frown: .85, squint: .30, press: .12 },
  angry: { browDown: 1.1, squeeze: 1, sneer: [.85, .45], squint: [.40, .30], upper: .28, wide: .20, frown: .25 },
  sleep: { blink: 1 },
};
// the body goes along: [head down, head tilt, shoulders up, chest sunk, lean forward, breaths, how deep]
const BODY = { neutral: [0, 0, 0, 0, 0, 1, 1], happy: [-.05, .05, .12, -.04, .02, 1.15, 1.1], nervous: [.05, -.04, .42, .06, -.01, 1.9, 1.2], suspicious: [.09, .10, .05, .02, .05, .85, .8], surprised: [-.08, 0, .55, -.05, -.06, 1.5, 1.7], sad: [.17, .08, -.22, .12, .02, .75, 1.3], angry: [.09, 0, .30, -.03, .08, 1.5, 1.5], sleep: [0, 0, 0, 0, 0, .6, 1.5] };
const AVERT = { neutral: .22, happy: .16, nervous: .55, suspicious: .08, surprised: .05, sad: .60, angry: .04 };
// how strongly each one shows things, which half of the face leads, what the face does when it does nothing
const WHO = {
  iris: { k: .92, side: 1, rest: { browOut: [.14, .02] }, hands: .8 }, lia: { k: 1.12, side: -1, grin: 1, rest: { smile: .14, browUp: .10, wide: .12 }, hands: 1.3 }, otavio: { k: 1.15, side: -1, grin: .8, rest: { smile: [.30, .04], browOut: [0, .22], cheek: [.12, 0] }, hands: 1.2 },
  jussara: { k: 1.25, side: 1, grin: .6, rest: { browUp: .14, press: .04, browOut: .06 }, hands: 1.35 }, vidal: { k: .9, side: -1, rest: { browUp: .22, press: .14, smile: .04 }, hands: .9, chin: -.05 }, anacleto: { k: .95, side: 1, rest: { browUp: [.18, .10], press: .12, frown: .10 }, hands: .9 },
  leta: { k: .84, side: -1, rest: { browOut: [.02, .20], press: .18, frown: .06 }, hands: .8, chin: -.05 }, fausto: { k: 1.12, side: 1, grin: .7, rest: { smile: .26, browUp: .08, cheek: .10 }, hands: 1.2 }, tonico: { k: 1.2, side: -1, grin: 1, rest: { smile: .10, browUp: .12, wide: .10 }, hands: 1.3 },
  celeste: { k: 1.05, side: 1, grin: .35, rest: { browOut: .22, browUp: .06, press: .08 }, hands: .9, chin: -.05 }, severino: { k: .78, side: 1, rest: { browUp: [.02, .20], press: .22, frown: .08 }, hands: .6, chin: -.06 },
  aristeu: { k: 1.2, side: 1, grin: .5, rest: { browOut: [.24, .04], press: .10, smile: [.10, 0] }, hands: 1.25 }, custodia: { k: .78, side: -1, rest: { press: .24, browUp: .10, frown: .10, lid: .10 }, hands: .6, chin: -.05 }, norma: { k: .95, side: 1, grin: .4, rest: { browOut: [.26, 0], lid: .22, smile: [.10, 0] }, hands: .9 },
  heitor: { k: 1.05, side: -1, grin: .8, rest: { squint: .26, browOut: [.16, .06], smile: .12 }, hands: 1.1, chin: -.09 }, olimpia: { k: 1.15, side: 1, grin: .7, rest: { smile: .28, browIn: .22, browUp: .14, cheek: .16 }, hands: 1.2 }, inacio: { k: 1.0, side: -1, grin: .3, rest: { browIn: .26, browUp: .12, wide: .14, press: .12 }, hands: 1.05, chin: .03 },
  abilio: { k: .95, side: 1, rest: { browUp: .16, press: .18, browOut: [.10, 0] }, hands: .9, chin: -.07 }, gloria: { k: 1.3, side: 1, grin: 1, rest: { browOut: [.30, .10], lid: .10, smile: [.14, .04] }, hands: 1.45, chin: -.06 }, eulalia: { k: .5, side: 1, rest: {}, hands: .9, chin: .10 }, filo: { k: 1.0, side: -1, grin: .5, rest: { smile: .24, cheek: .14, browIn: .10 }, hands: 0 },
  pericles: { k: 1.05, side: -1, grin: .3, rest: { browOut: [.28, .06], sneer: [.16, 0], press: .08 }, hands: 1.1, chin: -.09 }, jovino: { k: 1.2, side: 1, grin: 1, rest: { smile: .26, browUp: .12, wide: .08 }, hands: 1.4 }, quirino: { k: 1.1, side: 1, grin: .6, rest: { browUp: .12, smile: .12, cheek: .10 }, hands: 1.0 },
  menino: { k: 1.2, side: 1, grin: 1, rest: { smile: .24, wide: .14, browUp: .10 }, hands: 1.2 }, senhora: { k: .9, side: 1, rest: { smile: .16, browUp: .06 }, hands: .7 }, roceiro: { k: .8, side: 1, rest: { press: .10, squint: .16 }, hands: .7 }, viajante: { k: .9, side: -1, rest: { browDown: .08, press: .08 }, hands: .9 },
  barros: { k: 1.0, side: -1, rest: { browDown: .18, squeeze: .12, frown: .16 }, hands: 1. }, augusto: { k: 1.0, side: 1, rest: { smile: .16, cheek: .16, browIn: .10 }, hands: .9 },
};
// some people show their teeth when they smile, others keep it to the lips and the eyes
const GRIN = { open: .07, upper: .42 };
const PAIR = new Set(['smile', 'sneer', 'cheek', 'browUp', 'browOut', 'browIn', 'browDown', 'wide', 'squint', 'lid']), MOUTH = new Set(['open', 'purse', 'press', 'ee', 'ooh', 'upper', 'frown', 'sad']);
const SPEED = k => k[0] === 'b' && k !== 'blink' ? 15 : k === 'squint' || k === 'lid' || k === 'wide' || k === 'blink' ? 20 : k === 'open' || k === 'ooh' || k === 'ee' || k === 'press' || k === 'upper' ? 26 : 11;

export function createFace(fig, who) {
  const me = WHO[who] || { k: 1, side: 1, rest: {}, hands: 1 }, names = fig.META.morphs, C = names.map(n => { const s = /[LR]$/.test(n) && PAIR.has(n.slice(0, -1)) ? n.slice(-1) : '', b = s ? n.slice(0, -1) : n; return { n, b, s, x: 0, v: 0, w: SPEED(b), p: Math.random() * 9 }; }), idx = Object.fromEntries(C.map(c => [c.n, c]));
  const o = { mood: 'neutral', body: [0, 0, 0, 0, 0, 1, 1], gx: 0, gy: 0, hx: 0, hy: 0, blink: 0, shut: 0, accent: 0, open: 0, hands: me.hands, chin: me.chin || 0 }; let t = Math.random() * 20, since = 9, pop = 0, tk = 0, nextLook = 0, lx = 0, ly = 0, away = 0, eyeT = rnd(1, 3), eyeP = 0, twice = false, slow = 0, on = 0;
  const L = [0, 0, 0, 0, 0, 0], val = (e, c) => { const v = e[c.b]; return v === undefined ? 0 : Array.isArray(v) ? v[(c.s === 'L') === (me.side > 0) ? 0 : 1] : v; };
  o.express = m => { m = EX[m] ? m : 'neutral'; if (m === o.mood) { since = Math.min(since, 1.2); return; } o.mood = m; since = 0; if (m !== 'sleep' && m !== 'neutral' && Math.random() < .7) eyeT = Math.min(eyeT, .05); nextLook = Math.min(nextLook, .3); };
  o.update = (dt, talking, live, watching) => {
    t += dt; since += dt; tk += ((talking ? 1 : 0) - tk) * (1 - Math.exp(-dt * 12)); const e = EX[o.mood], asleep = o.mood === 'sleep';
    // the lips: from the recorded voice, or mimed when nothing can be heard
    const mime = !live && tk > .02; if (mime) { const a = Math.max(0, Math.sin(t * 17) * .6 + Math.sin(t * 11.3) * .5) * (.55 + .45 * Math.sin(t * 3.1)); live = [a, Math.max(0, Math.sin(t * 7.3)) * .6, Math.max(0, Math.sin(t * 5.1 + 2)) * .6, Math.max(0, Math.sin(t * 9.7 + 1) - .75) * 3, 0, Math.max(0, Math.sin(t * 5.3) * Math.sin(t * 1.9 + 1))]; }
    for (let i = 0; i < 6; i++) L[i] += ((live ? live[i] || 0 : 0) * (talking ? 1 : 0) - L[i]) * (1 - Math.exp(-dt * [34, 20, 20, 40, 24, 16][i])); o.open = L[0]; o.accent = L[5];
    // a feeling arrives strong, then settles; what is left of it moves a little all the time
    const amp = asleep ? 1 : me.k * (o.mood === 'surprised' ? .55 + .50 * Math.exp(-Math.max(0, since - .9) * 1.1) : .74 + .34 * Math.exp(-Math.max(0, since - .8) * .55));
    for (const c of C) {
      const live2 = 1 + .16 * Math.sin(t * .83 + c.p) * Math.sin(t * .37 + c.p * 2.1); let g = (val(e, c) + (e.grin && GRIN[c.b] ? GRIN[c.b] * (me.grin || 0) : 0)) * amp * live2 + (asleep ? 0 : val(me.rest, c) * (o.mood === 'neutral' ? 1 : .5)); if (MOUTH.has(c.b)) g *= 1 - .80 * tk; else if (c.b === 'smile') g *= 1 - .22 * tk;
      if (tk > .01) { if (c.b === 'open') g += L[0] * .66 * tk; else if (c.b === 'ooh') g += L[1] * .85 * tk; else if (c.b === 'ee') g += L[2] * .75 * tk; else if (c.b === 'press') g += L[3] * .85 * tk; else if (c.b === 'upper') g += (L[4] * .6 + L[0] * .15) * tk;
        else if (c.b === (o.mood === 'angry' ? 'browDown' : o.mood === 'sad' || o.mood === 'nervous' ? 'browIn' : 'browUp')) g += L[5] * .48 * me.k * tk * (c.s && (c.s === 'L') === (me.side > 0) ? 1 : .7); }
      const h = Math.min(dt, .034), z = c.w > 19 ? .9 : .62, n = Math.ceil(h / .012) || 1; for (let i = 0; i < n; i++) { c.v += ((g - c.x) * c.w * c.w - 2 * z * c.w * c.v) * h / n; c.x += c.v * h / n; } fig.morph(c.n, clamp(c.x, -.15, 1.35));
    }
    o.shut = clamp(idx.blink?.x || 0, 0, 1);
    // blinks come in pairs now and then, faster when nervous
    eyeT -= dt; if (eyeT < 0 && eyeP <= 0 && !asleep) { eyeP = 1; slow = o.mood === 'sad' ? .26 : .15; twice = Math.random() < .16; } if (eyeP > 0) { eyeP -= dt / slow; if (eyeP <= 0) { eyeP = 0; eyeT = twice ? .09 : rnd(1.5, 5) * ({ nervous: .45, angry: 1.5, suspicious: 1.4, surprised: 1.6 }[o.mood] || 1); } } o.blink = eyeP > 0 ? Math.pow(Math.sin(Math.PI * eyeP), .7) : 0;
    // the eyes jump from eye to eye and to the mouth of whoever is in front, and away while looking for words
    nextLook -= dt; if (nextLook < 0) { const go = watching && tk > .5 && !away && Math.random() < (AVERT[o.mood] ?? .2); away = go ? 1 : 0; if (go) { lx = (Math.random() < .5 ? -1 : 1) * rnd(.18, .34); ly = o.mood === 'sad' || o.mood === 'nervous' ? rnd(.10, .24) : rnd(-.14, .10); nextLook = rnd(.45, 1.3); } else if (watching) { lx = rnd(-.045, .045); ly = rnd(-.02, .055); nextLook = rnd(.35, 1.7); } else { lx = rnd(-.20, .20); ly = rnd(-.06, .10); nextLook = rnd(.7, 2.8); } if (Math.hypot(lx - o.gx, ly - o.gy) > .16 && Math.random() < .5) eyeT = 0; }
    const q = 1 - Math.exp(-dt * 38), q2 = 1 - Math.exp(-dt * 4); if (asleep) lx = ly = 0; o.gx += (lx - o.gx) * q; o.gy += (ly - o.gy) * q; o.hx += (lx * (away ? .55 : .25) - o.hx) * q2; o.hy += (ly * (away ? .6 : .25) - o.hy) * q2;
    const B = BODY[o.mood], kb = 1 - Math.exp(-dt * (since < .6 && o.mood === 'surprised' ? 14 : 3.6)); for (let i = 0; i < 7; i++) { const z = i > 4 ? 1 : 0, g = z + (B[i] - z) * (i < 5 ? amp : 1); o.body[i] += (g * (i === 1 ? me.side : 1) - o.body[i]) * kb; }
    // the lines of the face
    const x = n => idx[n]?.x || 0; fig.own.agape.value = clamp(.10 + (x('open') + .6 * x('upper') + .5 * x('ee')) * 9, 0, 1); /* teeth hide in the dark of a closed smile */ const a = fig.own.wrA.value, b = fig.own.wrB.value; a.set(x('browUpL') + .4 * x('browOutL'), x('browUpR') + .4 * x('browOutR'), Math.max(x('squeeze') * .8, Math.min(1, (x('browDownL') + x('browDownR')) * .5)), (x('browInL') + x('browInR')) * .5); b.set(x('smileL') + .45 * x('sneerL') + .3 * x('ee'), x('smileR') + .45 * x('sneerR') + .3 * x('ee'), Math.max(x('cheekL') + x('squintL') + .5 * x('lidL'), x('cheekR') + x('squintR') + .5 * x('lidR')) * .42, x('frown'));
  };
  return o;
}
