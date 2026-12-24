// Takes the player's progress from the browser to the game installed on an iPhone. Apple gives the installed game a memory of its own, empty at first,
// so the address kept by the icon carries a packed copy, read once, the first time the icon is opened.
const MARK = '#jogo=', MINE = k => k.startsWith('valadares-') && !/video|instalar/.test(k);
export const installed = () => navigator.standalone === true || ['standalone', 'fullscreen'].some(m => matchMedia(`(display-mode:${m})`).matches) && !document.fullscreenElement;
const pipe = async (bytes, stream) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
const text = b => { let s = ''; for (const v of b) s += String.fromCharCode(v); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }, bytes = t => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
/** everything worth keeping, short enough for an address; '' when there is nothing to take or no way to pack it */
export async function pack() { try { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (MINE(k)) o[k] = localStorage.getItem(k); } if (!Object.keys(o).some(k => /cap\d|escritorio/.test(k))) return ''; const t = MARK + text(await pipe(new TextEncoder().encode(JSON.stringify(o)), new CompressionStream('deflate-raw'))); return t.length < 30000 ? t : ''; } catch { return ''; } }
export const label = t => { try { history.replaceState(history.state, '', location.pathname + location.search + t); } catch { /* framed page */ } };
async function unpack() {
  if (!location.hash.startsWith(MARK)) return; const h = location.hash.slice(MARK.length); label(''); if (!installed()) return;
  try { for (let i = 0; i < localStorage.length; i++) if (/^valadares-(cap\d|escritorio)$/.test(localStorage.key(i))) return; // already playing here
    const o = JSON.parse(new TextDecoder().decode(await pipe(bytes(h), new DecompressionStream('deflate-raw')))); let n = 0; for (const [k, v] of Object.entries(o)) if (MINE(k) && typeof v === 'string') { JSON.parse(v.startsWith('cap') ? '0' : v); localStorage.setItem(k, v); n++; } if (n) location.reload();
  } catch { /* a damaged copy: start afresh */ }
}
unpack();
