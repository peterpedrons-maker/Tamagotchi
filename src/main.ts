import "./style.css";
import "./install";
import { loadAssets } from "./game/assets";
import { Game } from "./game/Game";
import { loadQuality } from "./game/post";

// The installed game's service worker (network first, offline fallback).
// Registering it also replaces any old worker left on this path.
if ("serviceWorker" in navigator && import.meta.env.PROD) {
  navigator.serviceWorker.register(`${import.meta.env.BASE_URL}app-sw.js`).catch(() => {});
}

const root = document.getElementById("game-root")!;
const loading = document.createElement("div");
loading.className = "loading";
loading.textContent = "CARREGANDO…";
root.appendChild(loading);

const progress = (done: number, total: number) => {
  loading.textContent = `CARREGANDO… ${Math.round((done / total) * 100)}%`;
};

loadAssets(loadQuality(), progress)
  .then(() => {
    loading.remove();
    const game = new Game(root);
    if (import.meta.env.DEV) (window as unknown as { __game: Game }).__game = game;
  })
  .catch((err) => {
    loading.textContent = "Erro ao carregar. Recarregue a página.";
    console.error(err);
  });
