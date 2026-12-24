import { CASE } from './data/cases.js';
// Everything the browser remembers: the case in progress, the options and the best results.
const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); keeps.ok = true; if (/cap\d/.test(k)) keeps.at = Date.now(); } catch { keeps.ok = false; /* no room or not allowed: play on, and say so */ } };
/** does this browser keep the progress, and when was the case last written */
export const keeps = { ok: true, at: 0, ask() { navigator.storage?.persist?.().catch?.(() => 0); } };
try { localStorage.setItem('valadares-teste', '1'); keeps.ok = localStorage.getItem('valadares-teste') === '1'; localStorage.removeItem('valadares-teste'); } catch { keeps.ok = false; }
export const blank = start => ({ room: start, clues: [], done: {}, notes: [], ded: [], asked: {}, met: [], rooms: [], trail: [], looked: [], found: [], sewn: {}, sus: {}, miss: 0, fallen: null, extra: 0, alibi: null, solved: 0, time: 0, began: false, dark: 0, phase: 0, caught: {}, sore: {}, heard: [], hush: {}, night: {} });
// the case was rewritten: an investigation begun before that keeps what was found, and starts its talks and conclusions afresh
const STORY = 2, reopen = (g, id) => !g || id !== 'cap1' || g.story === STORY || g.solved ? g : { ...g, notes: [], ded: [], sewn: {}, asked: {}, met: [], found: [], seen: [], sus: {}, story: STORY };
export const caseFile = { get: (id = CASE.id) => reopen(read('valadares-' + id), id), set: g => caseFile.put(CASE.id, g), put: (id, g) => write('valadares-' + id, { ...g, story: STORY }) };
/** a new game: every case and the office are forgotten; medals and options stay */
export const forget = () => { try { for (const k of Object.keys(localStorage)) if (/^valadares-(cap\d+|escritorio|geral|atual)$/.test(k)) localStorage.removeItem(k); } catch { /* nothing kept, nothing to forget */ } };
export const best = { get: () => ({ stars: Math.max(read('valadares-geral')?.stars || 0, read('valadares-cap1')?.solved || 0) }), set: stars => write('valadares-geral', { stars: Math.max(best.get().stars, stars) }) };
/** the office: loose ends, clothes, calls and solved cases outlive any one investigation */
export const officeFile = { get: () => read('valadares-escritorio') || {}, set: v => write('valadares-escritorio', v) };
const DEF = { sound: true, music: 7, fx: 8, voice: 8, cam: 5, mouse: true, quality: 'auto', speed: 'normal', big: false, glint: false, full: true, easy: null /* simple controls; null = not asked yet */ };
export const options = { ...DEF, ...(read('valadares-opcoes') || {}) };
if (!read('valadares-opcoes') && read('valadares-som') === 0) options.sound = false; // carried over from the first version
export const saveOptions = () => write('valadares-opcoes', options);
