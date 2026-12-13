import Phaser from "phaser";
import "./style.css";
import { RoadScene } from "./game/RoadScene";

// Forces an immediate update check against any old service worker still
// controlling this origin from a previous version of the game (see sw.js).
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.getRegistrations().then((regs) => {
    for (const reg of regs) reg.update();
  });
}

// Phaser bakes text into textures, so the web fonts must be ready before the
// scene starts; give up after a short wait and fall back to system fonts.
function waitForFonts(): Promise<unknown> {
  if (!document.fonts) return Promise.resolve();
  const loads = Promise.all([document.fonts.load("32px Bungee"), document.fonts.load("800 20px Rubik")]);
  return Promise.race([loads, new Promise((r) => setTimeout(r, 2500))]).catch(() => undefined);
}

waitForFonts().then(() => {
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: "game-root",
    width: 540,
    height: 960,
    backgroundColor: "#07041a",
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    scene: [RoadScene],
  });
  if (import.meta.env.DEV) (window as unknown as { __game: Phaser.Game }).__game = game;
});
