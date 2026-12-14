/**
 * The game's own icon set: chunky glyphs drawn on a 24×24 grid, filled with
 * `currentColor` so they take the colour of the button or lamp they sit in.
 * (They replace the emoji the menus used to show, which looked different on
 * every phone.)
 */

const svg = (body: string, cls = "") => `<svg class="ico${cls ? ` ${cls}` : ""}" viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
/** stroked glyph (round ends) */
const line = (d: string, w = 2.6) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ring = (cx: number, cy: number, r: number, hole: number) =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z` +
  (hole ? `M${cx - hole} ${cy}a${hole} ${hole} 0 1 1 ${2 * hole} 0a${hole} ${hole} 0 1 1 ${-2 * hole} 0z` : "");

/** a toothed gear, built round the centre */
function gearPath(): string {
  const pts: string[] = [];
  const teeth = 8;
  for (let i = 0; i < teeth * 4; i++) {
    const a = (i / (teeth * 4)) * Math.PI * 2 - Math.PI / 2 + Math.PI / (teeth * 4);
    const r = i % 4 < 2 ? 10.4 : 7.8;
    pts.push(`${(12 + Math.cos(a) * r).toFixed(2)} ${(12 + Math.sin(a) * r).toFixed(2)}`);
  }
  return `M${pts.join("L")}zM8.6 12a3.4 3.4 0 1 1 6.8 0a3.4 3.4 0 1 1-6.8 0z`;
}

/** a star (the dekotora "ichiban-boshi", number one star) */
function starPath(r = 10.5, k = 0.45, cx = 12, cy = 12.6): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const rr = i % 2 ? r * k : r;
    pts.push(`${(cx + Math.cos(a) * rr).toFixed(2)} ${(cy + Math.sin(a) * rr).toFixed(2)}`);
  }
  return `M${pts.join("L")}z`;
}

/** sun rays round a centre, from r0 to r1 */
function rays(cx: number, cy: number, r0: number, r1: number, n: number, from = 0, to = Math.PI * 2): string {
  let d = "";
  for (let i = 0; i < n; i++) {
    const a = from + ((to - from) * i) / (to - from >= Math.PI * 2 ? n : n - 1);
    d += `M${(cx + Math.cos(a) * r0).toFixed(2)} ${(cy + Math.sin(a) * r0).toFixed(2)}L${(cx + Math.cos(a) * r1).toFixed(2)} ${(cy + Math.sin(a) * r1).toFixed(2)}`;
  }
  return d;
}

export const ICON = {
  /** a dekotora seen from the side, marker lamps on the roof */
  truck: svg(
    `<path fill-rule="evenodd" d="M1.5 6.6h13.3v9H1.5zM15.6 8.4h4.3l3 3.5v3.7h-7.3zM17 9.7v2.3h4l-1.9-2.3z"/>` +
      `<path d="${ring(5.2, 18.2, 2.2, 0.8)}${ring(11.4, 18.2, 2.2, 0.8)}${ring(19.2, 18.2, 2.2, 0.8)}" fill-rule="evenodd"/>` +
      `<g>${[2.6, 5.3, 8, 10.7, 13.4].map((x) => `<circle cx="${x}" cy="4.6" r="1"/>`).join("")}</g>`,
  ),
  /** free driving: the steering wheel */
  wheel: svg(`<path fill-rule="evenodd" d="${ring(12, 12, 10.4, 7.6)}"/><path d="M4.6 10.4c2.4-1.2 4.8-1.8 7.4-1.8s5 .6 7.4 1.8l-.5 2.4c-1.4-.5-2.7-.7-4-.6l-1.3 1.6v6.6h-3.2v-6.6l-1.3-1.6c-1.3-.1-2.6.1-4 .6z"/><circle cx="12" cy="12.6" r="2.6"/>`),
  /** the road running off to the horizon */
  road: svg(`<path fill-rule="evenodd" d="M9.3 3h5.4l6.3 18H3zM11.3 5.6v2.8h1.4V5.6zM11.1 10.6v3.4h1.8v-3.4zM10.8 16.3v3.6h2.4v-3.6z"/>`),
  wrench: svg(
    `<path d="M15.4 2.6a5.6 5.6 0 0 0-5.3 7.4l-7 7a2.3 2.3 0 0 0 3.3 3.3l7-7a5.6 5.6 0 0 0 7.4-5.3c0-.6-.1-1.1-.2-1.6l-3.3 3.3-3.2-.9-.9-3.2 3.3-3.3c-.5-.1-1-.2-1.6-.2z"/>`,
  ),
  gear: svg(`<path fill-rule="evenodd" d="${gearPath()}"/>`),
  play: svg(`<path d="M7 4.2v15.6c0 .8.9 1.3 1.6.8l11.6-7.8c.6-.4.6-1.2 0-1.6L8.6 3.4C7.9 2.9 7 3.4 7 4.2z"/>`),
  back: svg(`<path d="M10.8 4.2 3.4 11.3c-.4.4-.4 1 0 1.4l7.4 7.1V15H20a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-9.2z"/>`),
  next: svg(`<path d="M13.2 4.2l7.4 7.1c.4.4.4 1 0 1.4l-7.4 7.1V15H4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h9.2z"/>`),
  chevL: svg(line("M15 4.5 7.5 12l7.5 7.5", 3.6)),
  chevR: svg(line("M9 4.5l7.5 7.5L9 19.5", 3.6)),
  lock: svg(`<rect x="4.5" y="10.4" width="15" height="11" rx="2.2"/>` + line("M8 10.6V8a4 4 0 0 1 8 0v2.6", 2.8)),
  check: svg(line("M4.5 12.8l4.8 4.7L19.5 7", 3.6)),
  pause: svg(`<rect x="5.5" y="4" width="4.6" height="16" rx="1.2"/><rect x="13.9" y="4" width="4.6" height="16" rx="1.2"/>`),
  camera: svg(`<path fill-rule="evenodd" d="M8.6 4.5h6.8l1.5 2.4H20a2 2 0 0 1 2 2v9.6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.9a2 2 0 0 1 2-2h3.1z${ring(12, 13.4, 4.3, 2.4)}"/>`),
  /** truck air horns: two trumpets */
  horn: svg(`<path d="M2.5 9.5h4l12-5.7v8.4l-12-1.2h-4zM2.5 12.6h4l9 1.4v6.2l-9-3.9h-4z"/><rect x="19.4" y="3.2" width="2.2" height="9.6" rx="1"/><rect x="16.4" y="13.6" width="2.2" height="7.2" rx="1"/>`),
  soundOn: svg(`<path d="M3 9h4l6-5v16l-6-5H3z"/>` + line("M16.2 8.6a4.6 4.6 0 0 1 0 6.8M18.8 5.8a8.4 8.4 0 0 1 0 12.4", 2.3)),
  soundOff: svg(`<path d="M3 9h4l6-5v16l-6-5H3z"/>` + line("M16 9l5 6M21 9l-5 6", 2.6)),
  /** an old CRT set */
  tv: svg(`<path fill-rule="evenodd" d="M3.5 7.5h17a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-17a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2zM4.5 10v7.5h12V10z"/><circle cx="19.6" cy="11.4" r="1.1"/><circle cx="19.6" cy="15" r="1.1"/>` + line("M8 3l4 4 4-4", 2)),
  help: svg(`<path fill-rule="evenodd" d="${ring(12, 12, 10.2, 0)}M12 5.8c-2.4 0-4 1.4-4.1 3.5h2.6c.1-.9.6-1.4 1.5-1.4.8 0 1.4.5 1.4 1.2 0 .6-.3 1-1.2 1.6-1 .6-1.5 1.3-1.4 2.6v.6h2.5v-.5c0-.6.2-.9 1.1-1.5 1-.7 1.7-1.5 1.7-2.8 0-1.9-1.6-3.3-4.1-3.3zM12 15.6a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/>`),
  install: svg(`<path fill-rule="evenodd" d="M7 1.5h10a2 2 0 0 1 2 2v17a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-17a2 2 0 0 1 2-2zM7.3 4v14h9.4V4z"/><path d="M10.6 5.6h2.8v4.6h2.4L12 14.4l-3.8-4.2h2.4z"/>`),
  restart: svg(line("M19.5 12.5a7.5 7.5 0 1 1-2.4-5.6", 2.8) + `<path d="M20.8 3.4v6.4h-6.4z"/>`),
  /** menu: the torii gate */
  torii: svg(`<path d="M1.4 3.4c7 1.9 14.2 1.9 21.2 0l-.7 3.1c-6.5 1.4-13.3 1.4-19.8 0z"/><rect x="3.4" y="9.2" width="17.2" height="2.3" rx=".5"/><rect x="10.9" y="6.4" width="2.2" height="3"/><path d="M6 6.6h2.5l-.3 14.9H5.6zM15.5 6.6H18l.4 14.9h-2.6z"/>`),
  /** stages: a route with stops */
  route: svg(line("M5 19.5C8 14 17 16.5 17.6 9.8", 2.6) + `<circle cx="5" cy="19.5" r="2.6"/><path fill-rule="evenodd" d="M18 1.2a3.9 3.9 0 0 0-3.9 3.9c0 2.9 3.9 6.4 3.9 6.4s3.9-3.5 3.9-6.4A3.9 3.9 0 0 0 18 1.2zM18 3.6a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z"/>`),
  /** a yen coin */
  yen: svg(`<path fill-rule="evenodd" d="${ring(12, 12, 10.2, 0)}M7.2 5.6h2.8l2 3.6 2-3.6h2.8l-2.9 4.8h2.2v1.8h-2.9v1.2h2.9V15h-2.9v3.4h-2.4V15H7.9v-1.6h2.9v-1.2H7.9v-1.8h2.2z"/>`),
  star: svg(`<path d="${starPath()}"/>`),
  note: svg(`<path d="M9 4.5 20 2v13.2a3 3 0 1 1-2.2-2.9V6.3L11.2 7.8v9.6A3 3 0 1 1 9 14.5z"/>`),
  /** left/right: change lanes */
  lanes: svg(`<path d="M1.5 12 7 6.5v3.6h10V6.5l5.5 5.5-5.5 5.5v-3.6H7v3.6z"/>`),
  /** up/down: change gear */
  gears: svg(`<path d="M12 1.5 17.5 7h-3.6v10h3.6L12 22.5 6.5 17h3.6V7H6.5z"/>`),
  /** box of freight */
  cargo: svg(`<path fill-rule="evenodd" d="M3 6.5 12 2l9 4.5v11L12 22l-9-4.5zM12 4.4 6.3 7.2 12 10l5.7-2.8zM5.2 9v7.2l5.7 2.9v-7.3z"/>`),
  flag: svg(`<path d="M4 2.5h2.4V22H4z"/><path fill-rule="evenodd" d="M7 3.5h14l-2.6 4.8L21 13H7zM9 5.3v2.2h2.4V5.3zM13.8 5.3v2.2h2.4V5.3zM11.4 7.5v2.2h2.4V7.5zM16.2 7.5v2.2h2.2l-.2-.4zM9 9.7v1.8h2.4V9.7zM13.8 9.7v1.8h2.4V9.7z"/>`),
  /** service-area pictograms for the pause sign */
  cup: svg(`<path d="M4 6h13v6.4a5.6 5.6 0 0 1-5.6 5.6H9.6A5.6 5.6 0 0 1 4 12.4zM17 7.6h1.6a3 3 0 0 1 0 6H16.8v-2.2h1.8a.8.8 0 0 0 0-1.6H17zM3 19.6h16V22H3z"/>` + line("M8 1.6v2.2M11.6 1.6v2.2", 1.8)),
  fuel: svg(`<path fill-rule="evenodd" d="M4 3.5A1.5 1.5 0 0 1 5.5 2h8A1.5 1.5 0 0 1 15 3.5V20h1V22H3V20h1zM6.2 4.6v5h6.6v-5z"/>` + line("M15 8.5h2.4l2.1 2.1v7.6a1.3 1.3 0 0 1-2.6 0v-4h-1.9", 2)),
  parking: svg(`<path fill-rule="evenodd" d="M4.5 2h15A2.5 2.5 0 0 1 22 4.5v15a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 19.5v-15A2.5 2.5 0 0 1 4.5 2zM8.2 6v12h2.8v-3.8h2.4a4.1 4.1 0 0 0 0-8.2zM11 8.5h2.2a1.6 1.6 0 0 1 0 3.2H11z"/>`),
} as const;

/** time-of-day glyphs, keyed by palette id */
export const TIME_ICON: Record<string, string> = {
  morning: svg(`<path d="M5.5 17a6.5 6.5 0 0 1 13 0z"/><path d="M2 18.4h20v2.2H2z"/>` + line(rays(12, 17, 8.8, 11, 5, Math.PI * 1.08, Math.PI * 1.92), 2)),
  day: svg(`<circle cx="12" cy="12" r="5"/>` + line(rays(12, 12, 7.6, 10.4, 8), 2.2)),
  golden: svg(`<circle cx="9.5" cy="9" r="4.4"/>` + line(rays(9.5, 9, 6.4, 8.6, 6, Math.PI * 0.75, Math.PI * 2.0), 2) + `<path d="M8.5 21a3.8 3.8 0 0 1 0-7.6 5 5 0 0 1 9.5-1.1A4.4 4.4 0 0 1 18 21z"/>`),
  sunset: svg(`<path d="M4.5 13.6a7.5 7.5 0 0 1 15 0z"/><path d="M2 15.2h20v2H2zM5 18.6h14v1.9H5zM8.5 21.6h7V23h-7z"/>`),
  night: svg(`<path d="M14.6 2.6a9.4 9.4 0 1 0 6.8 13.6A7.6 7.6 0 0 1 14.6 2.6z"/><path d="${starPath(3.3, 0.42, 19, 5.5)}"/>`),
};
