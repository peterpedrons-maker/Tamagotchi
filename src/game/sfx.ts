/**
 * Audio: a truck "radio" that plays a playlist of Japanese tracks (PeriTune,
 * Maou-Damashii) streamed from MP3, plus recorded sound effects. Credits in
 * public/audio/CREDITS.txt.
 */

export interface Track {
  file: string;
  title: string;
  artist: string;
}

/** Menu / arrival music. */
const MENU: Track = { file: "hanagoyomi2.mp3", title: "Hanagoyomi 2 (花暦)", artist: "PeriTune" };
/**
 * Radio playlist: koto, shakuhachi and shamisen pieces by PeriTune (CC BY 4.0)
 * alternating with Japanese songs, most with vocals, by Maou-Damashii (音楽：魔王魂).
 */
const PLAYLIST: Track[] = [
  { file: "sakuya.mp3", title: "Sakuya (咲夜)", artist: "PeriTune" },
  { file: "yoake-no-highway.mp3", title: "Yoake no Highway (夜明けのHighway)", artist: "Maou-Damashii" },
  { file: "koi-wazurai.mp3", title: "Koi Wazurai (恋煩い)", artist: "PeriTune" },
  { file: "sakurabiyori.mp3", title: "Sakurabiyori (桜日和)", artist: "Maou-Damashii" },
  { file: "michikusa2.mp3", title: "Michikusa 2 (道草)", artist: "PeriTune" },
  { file: "tsuki-to-okami.mp3", title: "Tsuki to Ōkami (月と狼)", artist: "Maou-Damashii" },
  { file: "minamo.mp3", title: "Minamo (水面)", artist: "PeriTune" },
  { file: "hatsumode.mp3", title: "Hatsumōde (初詣)", artist: "Maou-Damashii" },
  { file: "sakuya2.mp3", title: "Sakuya 2 (咲夜)", artist: "PeriTune" },
  { file: "shirogane-no-kobune.mp3", title: "Shirogane no Kobune (白銀の小舟)", artist: "Maou-Damashii" },
  { file: "hanagoyomi.mp3", title: "Hanagoyomi (花暦)", artist: "PeriTune" },
  { file: "wa-no-wa.mp3", title: "Wa no Wa (和の輪)", artist: "Maou-Damashii" },
  { file: "oboro.mp3", title: "Oboro (朧)", artist: "PeriTune" },
  { file: "shinkiro.mp3", title: "Sore wa Shinkirō Datta (それは蜃気楼だった)", artist: "Maou-Damashii" },
  { file: "koharu.mp3", title: "Koharu (小春)", artist: "PeriTune" },
  { file: "karenai-hana.mp3", title: "Karenai Hana (枯れない花)", artist: "Maou-Damashii" },
  { file: "sakuya3.mp3", title: "Sakuya 3 (咲夜)", artist: "PeriTune" },
  { file: "yureru-chochin.mp3", title: "Yureru Chōchin (揺れる提灯)", artist: "Maou-Damashii" },
  { file: "otogi2.mp3", title: "Otogi 2 (御伽)", artist: "PeriTune" },
  { file: "awayuki.mp3", title: "Awayuki (淡雪)", artist: "PeriTune" },
  MENU,
];

const FILES = {
  engine: "engine.wav",
  horn: "horn.mp3",
  crash: "crash.mp3",
  start: "start.mp3",
  whoosh: "whoosh.mp3",
} as const;

type Sound = keyof typeof FILES;
const MUTE_KEY = "dekotora-mute";

interface Playing {
  audio: HTMLAudioElement;
  gain: GainNode | null;
  track: Track;
}

export class Sfx {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private musicBus!: GainNode;
  private sfxBus!: GainNode;
  private buffers = new Map<Sound, AudioBuffer>();
  private music: Playing | null = null;
  private radioOn = false;
  private menuOn = false;
  private radioIdx = Math.floor(Math.random() * (PLAYLIST.length - 1));
  private engine: { src: AudioBufferSourceNode; gain: GainNode } | null = null;
  private wantEngine = false;
  muted = false;
  /** Called whenever the radio starts a new song (for the "now playing" banner). */
  onTrack: ((t: Track) => void) | null = null;

  constructor() {
    try {
      this.muted = localStorage.getItem(MUTE_KEY) === "1";
    } catch {
      this.muted = false;
    }
  }

  /** Creates the context and starts downloading the effects; safe before a user gesture. */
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
    this.musicBus.gain.value = 0.8;
    this.musicBus.connect(this.master);
    this.sfxBus = ctx.createGain();
    this.sfxBus.gain.value = 0.8;
    this.sfxBus.connect(this.master);
    const base = `${import.meta.env.BASE_URL}audio/`;
    void Promise.all(
      (Object.keys(FILES) as Sound[]).map(async (name) => {
        try {
          const res = await fetch(base + FILES[name]);
          const data = await res.arrayBuffer();
          const buf = await new Promise<AudioBuffer>((ok, fail) => ctx.decodeAudioData(data, ok, fail));
          this.buffers.set(name, buf);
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
    if (this.music?.audio.paused) void this.music.audio.play().catch(() => undefined);
  }

  /** Pause menu: freezes the engine, the effects and the radio song where they are. */
  pause(on: boolean): void {
    if (this.ctx) void (on ? this.ctx.suspend() : this.ctx.resume());
    if (!this.music) return;
    if (on) this.music.audio.pause();
    else void this.music.audio.play().catch(() => undefined);
  }

  setMuted(m: boolean): void {
    this.muted = m;
    try {
      localStorage.setItem(MUTE_KEY, m ? "1" : "0");
    } catch {
      /* ignore */
    }
    if (this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 1, this.ctx.currentTime, 0.05);
    else if (this.music) this.music.audio.muted = m;
  }

  private play(name: Sound, opts: { gain?: number; rate?: number; delay?: number } = {}): void {
    const buf = this.buffers.get(name);
    if (!this.ctx || !buf) return;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = opts.rate ?? 1;
    const g = this.ctx.createGain();
    g.gain.value = opts.gain ?? 1;
    src.connect(g).connect(this.sfxBus);
    src.start(this.ctx.currentTime + (opts.delay ?? 0));
  }

  // --- music ------------------------------------------------------------------

  private startTrack(track: Track, loop: boolean, fadeIn: number): void {
    if (this.music?.track === track && !this.music.audio.paused) {
      this.music.audio.loop = loop;
      return;
    }
    this.fadeOut(1.2);
    const audio = new Audio(`${import.meta.env.BASE_URL}audio/music/${track.file}`);
    audio.preload = "auto";
    audio.loop = loop;
    let gain: GainNode | null = null;
    if (this.ctx) {
      const src = this.ctx.createMediaElementSource(audio);
      gain = this.ctx.createGain();
      const t = this.ctx.currentTime;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(1, t + fadeIn);
      src.connect(gain).connect(this.musicBus);
    } else {
      audio.muted = this.muted;
    }
    const playing: Playing = { audio, gain, track };
    audio.addEventListener("ended", () => {
      if (this.music === playing && this.radioOn) this.nextTrack();
    });
    this.music = playing;
    // may be refused until the first tap; unlock() retries
    void audio.play().catch(() => undefined);
  }

  private fadeOut(seconds: number): void {
    const old = this.music;
    this.music = null;
    if (!old) return;
    if (this.ctx && old.gain) {
      const t = this.ctx.currentTime;
      old.gain.gain.cancelScheduledValues(t);
      old.gain.gain.setValueAtTime(Math.max(0.0001, old.gain.gain.value), t);
      old.gain.gain.exponentialRampToValueAtTime(0.0001, t + seconds);
    }
    window.setTimeout(() => {
      old.audio.pause();
      old.audio.removeAttribute("src");
      old.audio.load();
    }, seconds * 1000 + 100);
  }

  /** Calm theme for the title and arrival screens (loops). */
  /** Calm menu song (keeps playing if it already is). */
  menuMusic(): void {
    if (this.menuOn) return;
    this.menuOn = true;
    this.radioOn = false;
    this.startTrack(MENU, true, 2);
  }

  /** Soft tick for menu buttons. */
  click(): void {
    this.play("whoosh", { gain: 0.12, rate: 2.4 });
  }

  /** Starts the truck radio: the playlist, one song after another. */
  startRadio(): void {
    this.menuOn = false;
    this.radioOn = true;
    this.radioIdx = (this.radioIdx + 1) % PLAYLIST.length;
    const track = PLAYLIST[this.radioIdx];
    this.startTrack(track, false, 2.5);
    this.onTrack?.(track);
  }

  nextTrack(): void {
    if (this.radioOn) this.startRadio();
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
    gain.gain.exponentialRampToValueAtTime(0.16, this.ctx.currentTime + 0.8);
    src.connect(gain).connect(this.sfxBus);
    src.start();
    this.engine = { src, gain };
    this.play("start", { gain: 0.4 });
  }

  /** `revs` 0..1 of the red line and `load` 0..1 of the throttle: the recorded diesel is pitched by them. */
  updateEngine(revs: number, load: number, pitch = 1): void {
    if (!this.ctx || !this.engine) return;
    const t = this.ctx.currentTime;
    this.engine.src.playbackRate.setTargetAtTime((0.46 + revs * 0.72) * pitch, t, 0.07);
    this.engine.gain.gain.setTargetAtTime(0.075 + revs * 0.04 + load * 0.07, t, 0.12);
  }

  stopEngine(): void {
    this.wantEngine = false;
    if (!this.ctx || !this.engine) return;
    const { src, gain } = this.engine;
    const t = this.ctx.currentTime;
    src.playbackRate.setTargetAtTime(0.45, t, 0.5);
    gain.gain.setTargetAtTime(0.0001, t, 0.5);
    src.stop(t + 2.2);
    this.engine = null;
  }

  // --- effects ------------------------------------------------------------------

  private last = { scrape: 0, beep: 0 };

  /** Rubbing along the guard rail. */
  scrape(): void {
    const t = this.ctx?.currentTime ?? 0;
    if (t - this.last.scrape < 0.35) return;
    this.last.scrape = t;
    this.play("crash", { gain: 0.09, rate: 1.6 + Math.random() * 0.4 });
  }

  /** The hiss of the air brakes as the truck comes to a stand. */
  airBrake(): void {
    this.play("whoosh", { gain: 0.2, rate: 2.1 });
  }

  /** Reversing beeper. */
  reverseBeep(): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    if (t - this.last.beep < 0.9) return;
    this.last.beep = t;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.frequency.value = 1180;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.035, t + 0.01);
    g.gain.setValueAtTime(0.035, t + 0.38);
    g.gain.linearRampToValueAtTime(0, t + 0.42);
    o.connect(g).connect(this.sfxBus);
    o.start(t);
    o.stop(t + 0.45);
  }

  overtake(): void {
    this.play("whoosh", { gain: 0.45, rate: 0.95 + Math.random() * 0.2 });
  }

  /** Bent paintwork, not a wreck; another driver complains about it. */
  bump(car: boolean, force: number): void {
    this.play("crash", { gain: 0.45 * force, rate: 1.15 });
    if (car) this.play("horn", { gain: 0.25, rate: 1.7, delay: 0.25 });
  }

  horn(): void {
    this.play("horn", { gain: 0.65 });
  }
}
