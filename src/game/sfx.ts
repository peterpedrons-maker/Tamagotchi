/**
 * Audio: recorded sound effects (CC0 / CC-BY, see public/audio/CREDITS.txt) and
 * the game's music, composed for the game and played with sampled shamisen,
 * koto, shakuhachi and taiko (FluidR3 GM soundfont).
 */

const FILES = {
  drive: "drive.mp3",
  title: "title.mp3",
  win: "win.mp3",
  lose: "lose.mp3",
  koto: "koto.mp3",
  engine: "engine.wav",
  horn: "horn.mp3",
  crash: "crash.mp3",
  start: "start.mp3",
  whoosh: "whoosh.mp3",
} as const;

type Sound = keyof typeof FILES;
type Music = "drive" | "title";

/** Loop length of each music file (the file holds a little more than one loop). */
const LOOP: Record<Music, number> = { drive: 55.652, title: 53.3333 };
const LOOP_START = 0.5;
const MUTE_KEY = "dekotora-mute";

export class Sfx {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private musicBus!: GainNode;
  private sfxBus!: GainNode;
  private buffers = new Map<Sound, AudioBuffer>();
  private music: { name: Music; src: AudioBufferSourceNode; gain: GainNode } | null = null;
  private wantedMusic: Music | null = null;
  private engine: { src: AudioBufferSourceNode; gain: GainNode } | null = null;
  private wantEngine = false;
  private musicTimer = 0;
  muted = false;

  constructor() {
    try {
      this.muted = localStorage.getItem(MUTE_KEY) === "1";
    } catch {
      this.muted = false;
    }
  }

  /** Creates the context and starts downloading; safe to call before a user gesture. */
  init(): void {
    if (this.ctx) return;
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    const ctx = new Ctor();
    this.ctx = ctx;
    this.master = ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 1;
    this.master.connect(ctx.destination);
    this.musicBus = ctx.createGain();
    this.musicBus.gain.value = 0.55;
    this.musicBus.connect(this.master);
    this.sfxBus = ctx.createGain();
    this.sfxBus.connect(this.master);
    const base = `${import.meta.env.BASE_URL}audio/`;
    void Promise.all(
      (Object.keys(FILES) as Sound[]).map(async (name) => {
        try {
          const res = await fetch(base + FILES[name]);
          const data = await res.arrayBuffer();
          const buf = await new Promise<AudioBuffer>((ok, fail) => ctx.decodeAudioData(data, ok, fail));
          this.buffers.set(name, buf);
          if (name === this.wantedMusic && !this.music) this.playMusic(name);
          if (name === "engine" && this.wantEngine && !this.engine) this.startEngine();
        } catch (err) {
          console.warn("audio failed to load:", name, err);
        }
      }),
    );
  }

  /** Call from a user gesture (tap / key) so the browser lets audio play. */
  unlock(): void {
    this.init();
    if (this.ctx && this.ctx.state === "suspended") void this.ctx.resume();
  }

  setMuted(m: boolean): void {
    this.muted = m;
    try {
      localStorage.setItem(MUTE_KEY, m ? "1" : "0");
    } catch {
      /* ignore */
    }
    if (this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 1, this.ctx.currentTime, 0.05);
  }

  private play(name: Sound, opts: { gain?: number; rate?: number; offset?: number; duration?: number; delay?: number } = {}): void {
    const buf = this.buffers.get(name);
    if (!this.ctx || !buf) return;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = opts.rate ?? 1;
    const g = this.ctx.createGain();
    const level = opts.gain ?? 1;
    g.gain.value = level;
    src.connect(g).connect(this.sfxBus);
    const t = this.ctx.currentTime + (opts.delay ?? 0);
    if (opts.duration !== undefined) {
      g.gain.setValueAtTime(level, t + Math.max(0, opts.duration - 0.08));
      g.gain.linearRampToValueAtTime(0, t + opts.duration);
      src.start(t, opts.offset ?? 0, opts.duration);
    } else {
      src.start(t, opts.offset ?? 0);
    }
  }

  // --- music ------------------------------------------------------------------

  playMusic(name: Music, fadeIn = 1.2): void {
    this.wantedMusic = name;
    window.clearTimeout(this.musicTimer);
    if (this.music?.name === name) return;
    this.stopMusic(0.8, false);
    const buf = this.buffers.get(name);
    if (!this.ctx || !buf) return; // starts once loaded
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    src.loopStart = LOOP_START;
    src.loopEnd = LOOP_START + LOOP[name];
    const gain = this.ctx.createGain();
    const t = this.ctx.currentTime;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(1, t + fadeIn);
    src.connect(gain).connect(this.musicBus);
    src.start(t);
    this.music = { name, src, gain };
  }

  stopMusic(fade = 0.8, forget = true): void {
    if (forget) this.wantedMusic = null;
    window.clearTimeout(this.musicTimer);
    if (!this.music || !this.ctx) return;
    const { src, gain } = this.music;
    const t = this.ctx.currentTime;
    gain.gain.cancelScheduledValues(t);
    gain.gain.setValueAtTime(gain.gain.value, t);
    gain.gain.linearRampToValueAtTime(0, t + fade);
    src.stop(t + fade + 0.05);
    this.music = null;
  }

  // --- engine -------------------------------------------------------------------

  startEngine(): void {
    this.wantEngine = true;
    const buf = this.buffers.get("engine");
    if (!this.ctx || !buf || this.engine) return;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    src.playbackRate.value = 0.7;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.3, this.ctx.currentTime + 0.6);
    src.connect(gain).connect(this.sfxBus);
    src.start();
    this.engine = { src, gain };
    this.play("start", { gain: 0.5 });
  }

  /** speedRatio 0..1 — the recorded diesel loop is pitched up with speed. */
  updateEngine(speedRatio: number): void {
    if (!this.ctx || !this.engine) return;
    const t = this.ctx.currentTime;
    this.engine.src.playbackRate.setTargetAtTime(0.68 + speedRatio * 0.55, t, 0.12);
    this.engine.gain.gain.setTargetAtTime(0.2 + speedRatio * 0.15, t, 0.12);
  }

  stopEngine(): void {
    this.wantEngine = false;
    if (!this.ctx || !this.engine) return;
    const { src, gain } = this.engine;
    const t = this.ctx.currentTime;
    src.playbackRate.setTargetAtTime(0.45, t, 0.4);
    gain.gain.setTargetAtTime(0.0001, t, 0.35);
    src.stop(t + 1.6);
    this.engine = null;
  }

  // --- effects ------------------------------------------------------------------

  /** Whoosh plus a koto pluck that climbs the Yo scale with the combo. */
  nearMiss(combo: number, close: boolean): void {
    this.play("whoosh", { gain: 0.8, rate: 0.9 + Math.random() * 0.25 });
    const step = Math.min(7, combo - 1);
    this.play("koto", { offset: step, duration: 0.95, gain: 0.9 });
    if (close) this.play("koto", { offset: 8, duration: 0.7, gain: 0.85, delay: 0.06 });
  }

  crash(): void {
    this.play("crash", { gain: 1 });
    this.play("koto", { offset: 9, duration: 1.4, gain: 0.9 });
  }

  horn(): void {
    this.play("horn", { gain: 0.75 });
  }

  /** Result jingle, then the calm title theme on the results screen. */
  gameOver(won: boolean): void {
    this.stopMusic(0.4);
    const name = won ? "win" : "lose";
    this.play(name, { gain: 0.9, delay: 0.3 });
    const len = (this.buffers.get(name)?.duration ?? 5) * 1000;
    this.musicTimer = window.setTimeout(() => this.playMusic("title", 2.5), len + 300);
  }
}
