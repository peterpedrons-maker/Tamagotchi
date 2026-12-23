import { loadCity } from "./buildings";
import { loadDriver } from "./driver";
import { loadNature } from "./nature";
import { QUALITY, type Quality } from "./post";
import { loadSurfaces } from "./surfaces";
import { loadTraffic } from "./traffic";

/** Loads every photo texture and model the road needs. */
export async function loadAssets(q: Quality, onProgress?: (done: number, total: number) => void): Promise<void> {
  let done = 0;
  const jobs = [loadSurfaces(QUALITY[q].tiles), loadNature(), loadCity(), loadTraffic(), loadDriver(), document.fonts?.ready ?? Promise.resolve()];
  const total = jobs.length;
  await Promise.all(jobs.map((j) => (j as Promise<unknown>).then(() => onProgress?.(++done, total))));
}
