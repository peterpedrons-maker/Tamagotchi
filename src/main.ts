import "./style.css";
import { Game } from "./game/Game";

// Forces an immediate update check against any old service worker still
// controlling this origin from a previous version of the game (see sw.js).
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.getRegistrations().then((regs) => {
    for (const reg of regs) reg.update();
  });
}

const game = new Game(document.getElementById("game-root")!);
if (import.meta.env.DEV) (window as unknown as { __game: Game }).__game = game;
