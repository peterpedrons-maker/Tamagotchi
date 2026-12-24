// The case on the table. Everybody holds the same CASE object; taking another case changes what is inside it.
import { CASE as cap1 } from './case1.js';
import { CASE as cap2 } from './case2.js';
import { CASE as cap3 } from './case3.js';
import { CASE as cap4 } from './case4.js';
import { riders } from './riders.js';
import { FALLEN } from './fallen.js';
export const CASES = { cap1, cap2, cap3, cap4 }, CASE = {};
cap4.riders = riders;
for (const k in CASES) CASES[k].fallen = FALLEN[k];
const KEY = 'valadares-atual', last = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
export function take(id) {
  if (!CASES[id]) return false; for (const k of Object.keys(CASE)) delete CASE[k]; Object.assign(CASE, CASES[id]); try { localStorage.setItem(KEY, id); } catch { /* private window */ } return true;
}
const asked = new URLSearchParams(location.search).get('caso'); // ?caso=cap2 opens a case directly
Object.assign(CASE, CASES[asked] || CASES[last()] || cap1);
