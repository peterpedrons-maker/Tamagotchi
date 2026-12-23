// Which case is on the table. Chapter 2 is still being built: only ?caso=cap2 opens it.
import { CASE as cap1 } from './case1.js';
import { CASE as cap2 } from './case2.js';
const CASES = { cap1, cap2 };
export const CASE = CASES[new URLSearchParams(location.search).get('caso')] || cap1;
