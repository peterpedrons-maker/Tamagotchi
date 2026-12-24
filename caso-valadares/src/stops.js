// The night train does not wait. When the clock reaches a station the train halts, three things get off at once,
// and Íris holds one of them; the inspector, who follows by road, writes about the other two.
import * as THREE from 'three';
import { $, btn } from './ui/kit.js';
const V3 = THREE.Vector3;

export function createStops(X) {
  const { C, S } = X, L = () => C.stops || [], n = () => X.G.stop || 0; let calm = 0, running = false;
  const pause = ms => new Promise(r => setTimeout(r, X.still ? 0 : ms)), missed = i => L()[i]?.cards.filter(c => !X.G.clues.includes(c.gain)) || [];
  const say = (title, sub, text, buttons, voice) => { S.near(true); const dur = voice === false ? 0 : S.speak('iris', text); const r = X.panel(title, sub, text, buttons, null, dur); X.W.cam.s.wantShift = X.lift(); return r; };
  const next = (title, sub, text, voice) => new Promise(r => say(title, sub, text, [btn('Continuar', () => r(), 'go', 'next')], voice));
  const cam = ([e, l, f], k) => { X.W.mode = 'close'; X.W.cam.shot(new V3(...e), new V3(...l), f, X.lift(), k); };
  const whistle = (v = 1) => { S.whistle(v); };

  async function run() {
    const i = n(), s = L()[i], W = X.W, G = X.G; running = true; W.halted = true; S.cast('parada'); whistle(); X.banner(s.name, `${X.clock.time(s.at)}. ${s.wait}`); X.enterState('stop'); await pause(1900);
    W.town = s.town; await X.scene('plataforma', { stage: s.stage.map(p => ({ ...p })), at: s.me }); X.enterState('stop'); S.room('plataforma'); S.music('jardim', 2); if (!G.rooms.includes('plataforma')) G.rooms.push('plataforma'); cam(s.shot, 60); W.cam.snap(); if (s.pan) cam(s.pan, .22);
    await next(s.name, `${X.clock.time(s.at)}. ${s.wait}`, s.lead);
    if (i) { const M = missed(i - 1); for (const c of M) X.gain('notes', c.gone, true); await next('Notícias de ' + L()[i - 1].name, 'Do Inspetor Barros', M.map(c => C.notes[c.gone].text).join(' '), false); }
    if (s.wire.gain) X.gain('clues', s.wire.gain, true); await next('', '', s.wire.text);
    const card = await new Promise(r => say('Só dá tempo de segurar uma coisa', 'As outras duas seguem viagem', 'O chefe já está com o apito na boca. O que eu seguro?', s.cards.map(c => btn(c.title, () => r(c), 'hold', c.icon, c.sub)), false));
    S.fx('carimbo'); (G.held ||= {})[i] = card.id; X.gain('clues', card.gain, true); G.stop = i + 1; G.part = X.clock.part(); S.found(true); X.settled(); $('notice').classList.add('side'); X.notice(card.gain); X.save(); if (card.shot || s.near) cam(card.shot || s.near, 1.6);
    await next(X.name(card.gain), 'Nova prova', card.say);
    if (i === L().length - 1) { const M = missed(i); for (const c of M) X.gain('notes', c.gone, true); await next('Inspetor Barros', 'Entre uma respiração e outra', M.map(c => C.notes[c.gone].text).join(' '), false); }
    if (s.after) await next('', '', s.after);
    X.save(); const go = await new Promise(r => say('', '', 'O Noturno apita uma vez. Seu Abílio olha para o relógio e, depois, para mim.', [btn('Voltar ao trem', () => r('carro'), 'go', 'door'), btn('Andar pela plataforma', () => r('plataforma'), 'half', 'map')], false));
    $('notice').hidden = true; $('notice').classList.remove('side'); running = false; if (go === 'carro') whistle(.7); await X.travel(go); X.goal(true);
  }
  const api = {
    get on() { return !!C.stops; }, get running() { return running; }, n,
    /** the minute the clock cannot pass by itself: the next station, or the closed signal at the end of the line */
    get limit() { return L()[n()]?.at ?? C.clock.end; },
    /** what went away for good at a stop, or is still to come: it cannot be looked for */
    lost: id => L().some(s => s.cards.some(c => c.gain === id) && !X.G.clues.includes(id)),
    /** the train moves unless it stands at a platform or waits for the signal */
    ride(to) { const W = X.W; if (!C.stops || X.hub) { W.halted = false; W.town = 0; return; } W.town = n(); W.halted = to === 'plataforma' || X.clock.now >= C.clock.end; },
    tick(dt) {
      if (!C.stops || running || X.hub || X.state !== 'walk' || X.busy || X.bag.busy || !X.G.began) { calm = 0; return; } if ((calm += dt) < 1.1) return; const g = X.G, s = L()[n()], left = X.clock.now, room = X.W.room.name;
      if (s && left >= s.at) { if (room === 'plataforma') return; calm = 0; return void run().catch(e => { console.error(e); running = false; X.walkMode(); }); }
      if (s && s.at - left <= 14 && g.warned !== n()) { g.warned = n(); whistle(.35); X.toast(`${s.name} em ${s.at - left} minutos`); }
      if (!s && left >= C.clock.end && !g.ended) { g.ended = 1; X.W.halted = true; X.toast(C.clock.ended); X.save(); }
    },
  };
  return api;
}
