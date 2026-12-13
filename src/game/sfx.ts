/** Procedural sound (Web Audio, no files): engine hum, rising near-miss chimes, crash noise. */
export class Sfx {
  private ctx: AudioContext | null = null;
  private engineOsc: OscillatorNode | null = null;
  private engineSub: OscillatorNode | null = null;
  private engineGain: GainNode | null = null;
  private engineFilter: BiquadFilterNode | null = null;

  private ensureContext(): AudioContext | null {
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    if (!this.ctx) this.ctx = new Ctor();
    if (this.ctx.state === "suspended") void this.ctx.resume();
    return this.ctx;
  }

  private tone(freq: number, duration: number, opts: { type?: OscillatorType; gain?: number; sweep?: number; delay?: number } = {}): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = opts.type ?? "triangle";
    const now = ctx.currentTime + (opts.delay ?? 0);
    osc.frequency.setValueAtTime(freq, now);
    if (opts.sweep) osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq + opts.sweep), now + duration);
    const peak = opts.gain ?? 0.15;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peak, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  startEngine(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.engineOsc) return;
    this.engineOsc = ctx.createOscillator();
    this.engineSub = ctx.createOscillator();
    this.engineGain = ctx.createGain();
    this.engineFilter = ctx.createBiquadFilter();
    this.engineOsc.type = "sawtooth";
    this.engineSub.type = "square";
    this.engineFilter.type = "lowpass";
    this.engineFilter.frequency.value = 420;
    this.engineGain.gain.value = 0.0001;
    this.engineOsc.connect(this.engineFilter);
    this.engineSub.connect(this.engineFilter);
    this.engineFilter.connect(this.engineGain).connect(ctx.destination);
    this.engineOsc.start();
    this.engineSub.start();
    this.engineGain.gain.exponentialRampToValueAtTime(0.05, ctx.currentTime + 0.4);
  }

  /** speedRatio 0..1 — pitch and brightness climb with speed. */
  updateEngine(speedRatio: number): void {
    if (!this.ctx || !this.engineOsc || !this.engineSub || !this.engineFilter) return;
    const t = this.ctx.currentTime;
    const f = 48 + speedRatio * 70;
    this.engineOsc.frequency.setTargetAtTime(f, t, 0.08);
    this.engineSub.frequency.setTargetAtTime(f / 2, t, 0.08);
    this.engineFilter.frequency.setTargetAtTime(300 + speedRatio * 700, t, 0.1);
  }

  stopEngine(): void {
    if (!this.ctx || !this.engineOsc || !this.engineGain) return;
    const t = this.ctx.currentTime;
    this.engineGain.gain.setTargetAtTime(0.0001, t, 0.15);
    const osc = this.engineOsc;
    const sub = this.engineSub;
    window.setTimeout(() => {
      osc.stop();
      sub?.stop();
    }, 600);
    this.engineOsc = null;
    this.engineSub = null;
    this.engineGain = null;
    this.engineFilter = null;
  }

  /** Near-miss chime — climbs in pitch with every consecutive near miss in the combo. */
  nearMiss(combo: number): void {
    const f = Math.min(1700, 440 * Math.pow(1.0595, (combo - 1) * 2));
    this.tone(f, 0.1, { type: "triangle", gain: 0.13 });
    this.tone(f * 1.5, 0.12, { type: "sine", gain: 0.08, delay: 0.04 });
  }

  crash(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const len = Math.floor(ctx.sampleRate * 0.45);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
    const src = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    src.buffer = buf;
    filter.type = "lowpass";
    filter.frequency.value = 900;
    gain.gain.value = 0.35;
    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start();
    this.tone(90, 0.35, { type: "square", gain: 0.12, sweep: -50 });
  }

  horn(): void {
    this.tone(330, 0.35, { type: "sawtooth", gain: 0.07 });
    this.tone(415, 0.35, { type: "sawtooth", gain: 0.06 });
  }

  gameOver(won: boolean): void {
    const base = won ? 523 : 300;
    this.tone(base, 0.18, { type: "triangle", gain: 0.14 });
    this.tone(base * (won ? 1.26 : 0.8), 0.18, { type: "triangle", gain: 0.12, delay: 0.15 });
    this.tone(base * (won ? 1.5 : 0.6), 0.3, { type: "triangle", gain: 0.12, delay: 0.3 });
  }
}
