// Every spoken line of a case as JSON: [pack, who, mood, text]. usage: node lines.mjs ../src/data/case1.js
import { readFileSync } from 'node:fs';
const { CASE: C } = await import('data:text/javascript;base64,' + Buffer.from(readFileSync(process.argv[2])).toString('base64')), out = [], seen = new Set();
const add = (pack, who, mood, text) => { const k = who + '|' + text; if (!text || !/[a-zà-ú]/i.test(text) || seen.has(k)) return; seen.add(k); out.push([pack, who, mood || 'neutral', text]); };
const say = (pack, who, v) => { if (!v) return; for (const b of typeof v[0] === 'string' ? [v] : v) if (Array.isArray(b)) add(pack, b[0] === 'iris' ? 'iris' : who, b[0], b[1]); };
for (const t of C.intro) add('abertura', 'narra', '', t);
for (const [id, p] of Object.entries(C.people)) { say(id, id, p.hello); for (const t of p.again) add(id, id, '', t); for (const q of p.ask) say(id, id, q.a); for (const r of Object.values(p.react)) say(id, id, r); for (const o of p.other) say(id, id, o); }
for (const L of Object.values(C.chatter)) for (const c of L) for (const [who, t] of c) add(who, who, '', t);
for (const d of C.duets) for (const [who, t] of d) add(who, who, '', t);
for (const [id, p] of Object.entries(C.people)) { say(id, id, p.hurt); for (const t of p.closed || []) add(id, id, 'suspicious', t); for (const q of p.ask) say(id, id, q.lie?.caught); if (C.dark[id]) add(id, id, '', C.dark[id]); }
for (const e of C.ears) { for (const [who, mood, t] of e.lines) add(who || 'noite', who || 'narra', mood, t); for (const [who, t] of e.hush) add(who, who, '', t); }
for (const r of C.night.rows) add('noite', 'narra', '', r.text); add('noite', 'narra', '', C.night.done[1]); add('noite', 'narra', '', C.night.wrong);
// the train: what happens at each station, told by Íris
for (const s of C.stops || []) for (const t of [s.lead, s.wire.text, ...s.cards.map(c => c.say), s.after]) add('parada', 'iris', '', t);
const A = C.accuse, B = 'barros'; say(B, B, A.ask); for (const w of Object.values(A.wrong)) say(B, B, w); say(B, B, A.stunned); for (const s of A.steps) { say(B, B, s.ask); say(B, B, ['suspicious', s.miss]); } say(B, B, A.proofAsk); say(B, B, ['suspicious', A.proofMiss]); say(B, B, ['neutral', A.wait]);
for (const [who, mood, t] of C.ending) add('final', who || 'narra', mood, t);
// the wrong ending
const { FALLEN } = await import('data:text/javascript;base64,' + Buffer.from(readFileSync(process.argv[2].replace(/[^/]*$/, 'fallen.js'))).toString('base64')), F = FALLEN[C.id];
say(B, B, F.few); say(B, B, F.stake); say(B, B, F.warn); say(B, B, F.falls); for (const L of [...Object.values(F.taken), F.last]) for (const [who, mood, t] of L) add(who && who !== 'iris' ? who : 'final', who || 'narra', mood, t);
// what a good or a bad name changes: people who tell more, people who shut up, the inspector's warning
const { HONOR: H } = await import('data:text/javascript;base64,' + Buffer.from(readFileSync(process.argv[2].replace(/[^/]*$/, 'honor.js'))).toString('base64'));
for (const [who, m] of Object.entries(H.shut[C.id] || {})) for (const v of Object.values(m)) say(who, who, v); for (const [who, q] of Object.entries(H.open[C.id] || {})) say(who, who, q.a); if (H.stake[C.id]) { say(B, B, H.stake[C.id]); say(B, B, H.few); say(B, B, H.extra); } for (const m of Object.values(H.absent[C.id] || {})) for (const [who, mood, t] of Object.values(m)) add('final', who, mood, t);
// the office: telephone calls
const { OFFICE: O } = await import('data:text/javascript;base64,' + Buffer.from(readFileSync(process.argv[2].replace(/[^/]*$/, 'office.js'))).toString('base64'));
if (C.id === 'cap1') for (const c of [...Object.values(O.calls), ...Object.values(H.calls)]) for (const [m, t] of c.lines) add('escritorio', m === 'iris' ? 'iris' : c.who, m, t);
if (C.id === 'cap1') for (const f of Object.values(H.favors)) for (const k of ['hello', 'done', 'yes', 'no']) if (f[k]) add('escritorio', f.who, ...f[k]);
// the opening scene
if (C.id === 'cap1') add('filme', 'lia', 'happy', 'Todo mundo sorrindo!');
if (C.id === 'cap1') for (const L of [['celeste', 'happy', 'Esta é a da ponta.'], ['celeste', 'neutral', 'Com garfo, inspetor.'], ['leta', 'happy', 'Bom dia, Sereno.'], ['tonico', 'happy', 'Bom dia, Seu V.! …Dona V.!'], ['barros', 'neutral', 'Bom dia.'], ['barros', 'sad', '…Boa tarde, então.'], ['custodia', 'neutral', 'Duzentas e doze. Acabou.'], ['abilio', 'neutral', 'Quatro minutos de atraso. …Valeu.'], ['abilio', 'sad', 'Trinta passagens. Trinta e um passageiros.'], ['jovino', 'sad', 'Trinta passagens. Trinta e um passageiros.']]) add('passagens', ...L); // the scenes between chapters
console.log(JSON.stringify(out));
