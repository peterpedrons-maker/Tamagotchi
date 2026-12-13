import "./style.css";
import { loadAssets } from "./game/assets";
import { Game } from "./game/Game";

// Forces an immediate update check against any old service worker still
// controlling this origin from a previous version of the game (see sw.js).
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.getRegistrations().then((regs) => {
    for (const reg of regs) reg.update();
  });
}

const root = document.getElementById("game-root")!;
const loading = document.createElement("div");
loading.className = "loading";
loading.textContent = "CARREGANDO…";
root.appendChild(loading);

const progress = (done: number, total: number) => {
  loading.textContent = `CARREGANDO… ${Math.round((done / total) * 100)}%`;
};

loadAssets(progress)
  .then(() => {
    loading.remove();
    const game = new Game(root);
    if (import.meta.env.DEV) (window as unknown as { __game: Game }).__game = game;
  })
  .catch((err) => {
    loading.textContent = "Erro ao carregar. Recarregue a página.";
    console.error(err);
  });
