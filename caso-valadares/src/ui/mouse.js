// On a computer the mouse alone turns the camera: the pointer is held while Íris walks and let go as soon as there is something to click on.
// Where the browser will not hold it, the free pointer turns the camera as it moves, and keeps turning it at the edges of the picture.
export function createMouse(canvas, X) { // X: on() walking about?, turn(dx, dy), click(), lost(), mark(where)
  const dot = document.getElementById('aim'); let mine = false, asked = 0, tries = 0, edge = [0, 0], letGo = 0, seen = false, x = 0, y = 0;
  const held = () => document.pointerLockElement === canvas, M = { get held() { return held(); }, get seen() { return seen; }, at: () => held() ? [innerWidth / 2, innerHeight / 2] : seen && canvas.matches(':hover') ? [x, y] : null };
  const ask = () => { if (held() || !canvas.requestPointerLock || performance.now() - asked < 700) return; asked = performance.now(); tries++; try { canvas.requestPointerLock()?.catch?.(() => 0); } catch { /* stays free */ } };
  document.addEventListener('pointerlockchange', () => { if (held()) { mine = true; tries = 0; edge = [0, 0]; } else if (mine) { mine = false; if (performance.now() - letGo > 400 && X.on()) X.lost(); } });
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; seen = true; if (!X.on()) return; let dx = e.movementX, dy = e.movementY; if (Math.abs(dx) > 260 || Math.abs(dy) > 260) return; // some browsers jump now and then
    if (held()) return X.turn(dx, dy); x = e.clientX; y = e.clientY; if (e.target !== canvas) { edge = [0, 0]; return; } if (!e.buttons) X.turn(dx, dy); const w = innerWidth, h = innerHeight, k = Math.min(90, w * .08); edge = [x < k ? (x - k) / k : x > w - k ? (x - w + k) / k : 0, y < k * .5 ? (y - k * .5) / k : y > h - k * .5 ? (y - h + k * .5) / k : 0]; });
  document.addEventListener('mouseleave', () => { edge = [0, 0]; });
  canvas.addEventListener('mousedown', e => { if (!X.on()) return; if (held()) { if (e.button === 0) X.click(); } else { seen = true; tries = 0; asked = 0; ask(); } });
  M.tick = dt => { const on = X.on(); if (dot) dot.hidden = !(on && held()); if (on) { if (!held()) { if (tries < 6) ask(); if (edge[0] || edge[1]) X.turn(edge[0] * dt * 620, edge[1] * dt * 260); } } else { tries = 0; edge = [0, 0]; if (held()) { letGo = performance.now(); document.exitPointerLock(); } } };
  M.free = () => { if (held()) { letGo = performance.now(); document.exitPointerLock(); } }; return M;
}
