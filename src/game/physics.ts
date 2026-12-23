import type { TruckSpec } from "./trucks";

/**
 * Heavy-truck driving model, in road coordinates: `s` metres along the road,
 * `lat` metres right of its centre line and `psi`, the heading relative to the
 * road (radians, to the right). Everything is per kilogram of truck.
 *
 * - steering: a dynamic single-track model with saturating tyres (it runs wide
 *   when it is too fast for the bend), melting into pure rolling geometry at
 *   walking pace, where the rear wheels cut the corner;
 * - engine: a diesel torque curve behind a seven-speed automatic, air drag,
 *   rolling resistance, gradients, engine braking and a speed limiter;
 * - body: sprung roll and pitch;
 * - a semi-trailer that is pulled by its kingpin and folds when reversing.
 */

export interface Controls {
  /** 0..1 */
  gas: number;
  brake: number;
  /** -1 (left) .. 1 (right) */
  steer: number;
  /** steered with buttons or keys: all or nothing, so the wheel is fed in progressively */
  digital?: boolean;
}

export interface Road {
  curveAt(s: number): number;
  slopeAt(s: number): number;
  /** how far left / right a corner of the truck may go at `s` */
  left(s: number, lat: number): number;
  right(s: number, lat: number): number;
}

const G = 9.81;
const IDLE = 600;
const REDLINE = 2200;
/** road speed at the red line in each gear, as a share of the top speed */
const RATIOS = [0.13, 0.21, 0.32, 0.46, 0.63, 0.82, 1.06];
const SHIFT_TIME = 0.32;
const SUB = 1 / 240;
/** tyre cornering stiffness per unit of load, front and rear: a loaded truck understeers */
const CF = 5.6;
const CR = 8;
const MU = 0.64;
/** understeer: extra steering angle per m/s² of cornering */
const UNDER = (1 / CF - 1 / CR) / 9.81;
/** steering help: how briskly it straightens up (1/s), and the share of a bend it holds with buttons */
const STRAIGHTEN = 1.9;
const BEND_HELP = 0.8;
/** engines are a little livelier than in the brochure: nobody wants 40 s to 80 km/h */
const BOOST = 1.45;

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const smooth = (t: number) => {
  const k = clamp(t, 0, 1);
  return k * k * (3 - 2 * k);
};

/** Diesel torque, 1 on the plateau. */
function torque(rpm: number): number {
  if (rpm < 1000) return 0.72 + (0.28 * (rpm - IDLE)) / 400;
  if (rpm < 1500) return 1;
  if (rpm < 2000) return 1 - (0.2 * (rpm - 1500)) / 500;
  return Math.max(0, 0.8 * (1 - (rpm - 2000) / 330));
}

export class TruckPhysics {
  s = 0;
  lat = 0;
  psi = 0;
  /** forward speed (negative in reverse), sideways speed at the centre of mass, yaw rate */
  v = 0;
  vy = 0;
  yaw = 0;
  /** steering position -1..1 after the wheel has been turned, and the angle of the front wheels */
  wheel = 0;
  steerAngle = 0;
  /** heading of the trailer relative to the tractor (to the right) */
  hitch = 0;
  /** lean of the body (to the left) and pitch (nose up) */
  roll = 0;
  pitch = 0;
  private rollV = 0;
  private pitchV = 0;
  /** accelerations felt in the cab */
  ax = 0;
  ay = 0;
  /** 1..7, 0 = neutral (standing), -1 = reverse */
  gear = 0;
  rpm = IDLE;
  gas = 0;
  brake = 0;
  reversing = false;
  private shift = 0;
  private hold = 0;
  /** strongest knock against a barrier in the last step, m/s */
  hit = 0;
  /** rubbing along a barrier */
  scraping = false;
  /** straightens the truck when nobody steers, and with buttons leans part of the way into the bends */
  assist = true;

  // geometry (forward coordinates: metres ahead of the model's origin)
  front = 5.5;
  rear = -5.5;
  half = 1.25;
  private base = 7;
  private a = 4;
  private b = 3;
  private cg = 0;
  private k2 = 12;
  private pin: number | null = null;
  private tail = 0;
  private drawbar = 8;

  constructor(public spec: TruckSpec) {
    this.setSpec(spec);
  }

  setSpec(t: TruckSpec): void {
    this.spec = t;
    const zf = t.axles[0][0];
    const drive = t.pin !== undefined ? t.axles.slice(1, 3) : t.axles.slice(1);
    const zr = drive.reduce((n, x) => n + x[0], 0) / drive.length;
    this.base = zr - zf;
    // about 40 % of the weight stands on the front axle
    this.b = this.base * 0.4;
    this.a = this.base - this.b;
    this.cg = -(zf + this.a);
    this.k2 = this.a * this.b * 1.05;
    this.front = -(t.nose?.z ?? t.cab.z) + 0.25;
    this.rear = -t.box.z1 - 0.2;
    this.half = t.width / 2;
    if (t.pin !== undefined) {
      const bogie = t.axles.slice(3);
      this.pin = -t.pin;
      this.drawbar = bogie.reduce((n, x) => n + x[0], 0) / bogie.length - t.pin;
      this.tail = t.box.z1 - t.pin + 0.2;
    } else this.pin = null;
  }

  place(s: number, lat: number, v = 0): void {
    this.s = s;
    this.lat = lat;
    this.v = v;
    this.psi = this.vy = this.yaw = this.wheel = this.steerAngle = this.hitch = 0;
    this.roll = this.pitch = this.rollV = this.pitchV = this.ax = this.ay = 0;
    this.gas = this.brake = this.shift = this.hold = this.hit = 0;
    this.reversing = this.scraping = false;
    this.gear = v > 0.5 ? RATIOS.length : 0;
    this.rpm = IDLE;
  }

  /** Largest angle of the front wheels at speed `v`: the lock when crawling, a gentle arc at speed. */
  private maxAngle(v: number): number {
    const lock = (this.spec.lock * Math.PI) / 180;
    return Math.min(lock, (this.base / Math.max(1, v * v) + UNDER) * this.spec.grip);
  }

  /** Lateral position of the middle of the body `x` metres ahead of the origin (behind it if negative). */
  bodyLat(x: number): number {
    if (this.pin !== null && x < this.pin) return this.lat + this.pin * Math.sin(this.psi) + (x - this.pin) * Math.sin(this.psi + this.hitch);
    return this.lat + x * Math.sin(this.psi);
  }

  step(dt: number, c: Controls, road: Road): void {
    this.hit = 0;
    this.scraping = false;
    const n = Math.max(1, Math.ceil(dt / SUB));
    const h = dt / n;
    this.pedals(dt, c);
    let ax = 0;
    let ay = 0;
    for (let i = 0; i < n; i++) {
      this.sub(h, c, road);
      ax += this.ax / n;
      ay += this.ay / n;
    }
    this.ax = ax;
    this.ay = ay;
  }

  /** Feet and hands take time; so does the air in the brakes. */
  private pedals(dt: number, c: Controls): void {
    // standing on the brake at a standstill selects reverse, the throttle selects drive again
    if (!this.reversing) {
      this.hold = Math.abs(this.v) < 0.25 && c.brake > 0.5 && c.gas < 0.1 ? this.hold + dt : 0;
      if (this.hold > 0.55) this.reversing = true;
    } else if (c.gas > 0.1 && this.v > -0.35) {
      this.reversing = false;
      this.hold = 0;
    }
    const gas = this.reversing ? c.brake : c.gas;
    const brake = this.reversing ? c.gas : c.brake;
    const go = (from: number, to: number, up: number, down: number) => (to > from ? Math.min(to, from + up * dt) : Math.max(to, from - down * dt));
    this.gas = go(this.gas, gas, 2.6, 6);
    this.brake = go(this.brake, brake, 3.4, 7);
    // a button is a whole turn of the wheel: at speed the driver does not use all of it
    const steer = c.digital ? c.steer * (1 - 0.14 * smooth((Math.abs(this.v) - 6) / 12)) : c.steer;
    const back = Math.sign(steer) !== Math.sign(this.wheel) || Math.abs(steer) < Math.abs(this.wheel);
    const rate = this.spec.quick * (c.digital ? (back ? 2.2 : 0.75) : back ? 1.45 : 1) * dt;
    this.wheel += clamp(steer - this.wheel, -rate, rate);
  }

  private engine(h: number): number {
    const v = Math.abs(this.v);
    const { top, mass, ps } = this.spec;
    const power = (ps * 735 * 0.88 * BOOST) / (mass * 1000);
    if (this.reversing) {
      this.gear = -1;
      this.rpm += (clamp((v / 3.2) * 1900, IDLE + this.gas * 500, REDLINE) - this.rpm) * Math.min(1, h * 8);
      return -this.gas * 1.5 * clamp((3.2 - v) / 0.6, 0, 1);
    }
    if (this.gear < 1) {
      if (this.gas > 0.02 || this.v > 0.6) this.gear = 1;
      this.rpm += (IDLE - this.rpm) * Math.min(1, h * 5);
      if (this.gear < 1) return 0;
    }
    if (v < 0.15 && this.gas < 0.02) {
      this.gear = 0;
      return 0;
    }
    this.shift = Math.max(0, this.shift - h);
    const at = (g: number) => (v / (RATIOS[g - 1] * top)) * REDLINE;
    const rpm = at(this.gear);
    const target = clamp(rpm, IDLE + this.gas * 450, REDLINE + 60);
    this.rpm += (target - this.rpm) * Math.min(1, h * (this.shift > 0 ? 6 : 14));
    if (this.shift === 0) {
      const up = 1250 + this.gas * 620;
      // never change up into a gear that cannot pull the hill
      if (rpm > up && this.gear < RATIOS.length && at(this.gear + 1) > 820) {
        this.gear++;
        this.shift = SHIFT_TIME;
      } else if (this.gear > 1 && rpm < 830 + this.gas * 170 && at(this.gear - 1) < up - 60) {
        this.gear--;
        this.shift = SHIFT_TIME * 0.7;
      }
    }
    if (this.shift > 0) return 0;
    const full = (power / (RATIOS[this.gear - 1] * top * (2000 / REDLINE))) * (torque(clamp(rpm, IDLE, 2400)) / 0.8);
    const limiter = clamp((top - v) / 1.1, 0, 1);
    const drive = Math.min(2.7, full) * this.gas * limiter;
    // lifting off: compression braking, stronger in the low gears
    const drag = this.gas < 0.05 && v > 1 ? 0.16 + (0.32 * clamp(rpm, IDLE, REDLINE)) / REDLINE / Math.sqrt(this.gear) : 0;
    return drive - drag;
  }

  private sub(h: number, c: Controls, road: Road): void {
    const { spec, a, b } = this;
    const speed = Math.abs(this.v);
    const kappa = road.curveAt(this.s);
    const slope = road.slopeAt(this.s);

    // --- along the truck ---
    const pull = this.engine(h);
    const air = (0.5 * 1.2 * 5.6 * this.v * speed) / (spec.mass * 1000);
    const stop = this.brake * spec.brake;
    let acc = pull - air - G * slope * Math.cos(this.psi);
    const resist = 0.07 + stop;
    if (speed < 0.12 && Math.abs(acc) < resist + (this.gas < 0.02 ? 1.5 : 0)) {
      // the brakes (or the driver's foot) hold it on the hill
      acc = -this.v / h;
    } else acc -= Math.sign(this.v || acc) * Math.min(resist, speed / h + Math.abs(acc));

    // --- steering ---
    const w = this.wheel;
    let most = this.maxAngle(speed);
    // buttons in the yard: turn at a pace a thumb can follow
    if (c.digital) most = Math.min(most, Math.atan((0.36 * this.base) / Math.max(0.5, speed)));
    let turn = 0.5 * w + 0.5 * w * w * w;
    if (this.assist && c.digital && this.v > 2.5) {
      // holding a button settles into a steady diagonal, flatter the faster it goes and nil at the rail
      const room = turn > 0 ? road.right(this.s, this.lat) - this.lat - this.half : this.lat - this.half - road.left(this.s, this.lat);
      const slant = (3.3 / Math.max(6, speed)) * clamp(room / 1.4, 0.05, 1);
      const k = smooth((this.v - 2.5) / 3);
      turn *= 1 - k * smooth(((Math.sign(turn) * this.psi) / slant - 0.35) / 0.65);
    }
    let angle = turn * most;
    if (this.assist && speed > 2.5 && this.v > 0) {
      const on = smooth((speed - 2.5) / 5);
      // close to a guard rail "straight" is a touch away from it
      const edge = Math.max(0, this.lat + this.half - road.right(this.s, this.lat) + 1.1) - Math.max(0, road.left(this.s, this.lat) + 1.1 - this.lat + this.half);
      const off = this.psi + clamp(edge * 0.06, -0.06, 0.06);
      if (Math.abs(c.steer) < 0.04) angle += clamp((-off * STRAIGHTEN * this.base) / speed, -0.055, 0.055) * on * (1 - Math.min(1, Math.abs(w) * 3));
      // buttons are for moving across the road: most of the bend itself is held for the player,
      // never more than the tyres can do
      if (c.digital) angle += kappa * (this.base + UNDER * speed * speed) * BEND_HELP * on * Math.max(0, Math.cos(this.psi * 2));
      angle = clamp(angle, -most, most);
    }
    // a folded semi-trailer holds the tractor back from folding any further
    if (this.pin !== null && this.v >= 0 && angle * this.hitch < 0) angle *= 1 - smooth((Math.abs(this.hitch) - 0.55) / 0.4);
    this.steerAngle = angle;
    // tyres: braking eats into the grip that is left for turning
    const used = clamp(Math.abs(acc) / (MU * G), 0, 0.92);
    const left = Math.sqrt(1 - used * used);
    const nf = (G * b) / this.base;
    const nr = (G * a) / this.base;
    const vx = Math.max(3, speed);
    const af = angle - Math.atan2(this.vy + a * this.yaw, vx);
    const ar = -Math.atan2(this.vy - b * this.yaw, vx);
    const df = MU * nf * left;
    const dr = MU * 1.08 * nr * left;
    const ff = df * Math.tanh((CF * nf * af) / df);
    const fr = dr * Math.tanh((CR * nr * ar) / dr);
    const vyD = this.vy + (ff * Math.cos(angle) + fr - this.v * this.yaw) * h;
    const yawD = this.yaw + ((a * ff - b * fr) / this.k2) * h;
    // rolling without slip, for manoeuvring and reversing
    const yawK = (this.v * Math.tan(angle)) / this.base;
    const k = this.v < 0 ? 0 : smooth((speed - 2.5) / 4);
    const ease = Math.min(1, h * 14);
    this.vy = (this.vy + (yawK * b - this.vy) * ease) * (1 - k) + vyD * k;
    this.yaw = (this.yaw + (yawK - this.yaw) * ease) * (1 - k) + yawD * k;
    this.ay = this.v * this.yaw;
    acc -= Math.abs(ff * Math.sin(angle)) * k * Math.sign(this.v);
    this.ax = acc;
    this.v += acc * h;

    // --- position: the origin sits `-cg` ahead of the centre of mass ---
    const side = this.vy - this.yaw * this.cg;
    const cp = Math.cos(this.psi);
    const sp = Math.sin(this.psi);
    const ds = (this.v * cp - side * sp) / Math.max(0.4, 1 - this.lat * kappa);
    this.s += ds * h;
    this.lat += (this.v * sp + side * cp) * h;
    this.psi += (this.yaw - kappa * ds) * h;
    this.psi = clamp(this.psi, -1.25, 1.25);
    if (this.pin !== null) {
      this.hitch += (-(this.v / this.drawbar) * Math.sin(this.hitch) - this.yaw) * h;
      this.hitch = clamp(this.hitch, -1.05, 1.05);
    }
    this.barriers(h, road);

    // --- the body on its springs ---
    const lean = spec.roll * 1.35 * this.ay;
    this.rollV += ((lean - this.roll) * 27 - this.rollV * 3.4) * h;
    this.roll += this.rollV * h;
    this.pitchV += ((this.ax * 0.0052 - this.pitch) * 46 - this.pitchV * 5) * h;
    this.pitch += this.pitchV * h;
  }

  /** Guard rails and walls: the corners of the body may not pass. */
  private barriers(h: number, road: Road): void {
    const hw = this.half;
    const knock = (x: number, trailer: boolean) => {
      const at = this.bodyLat(x);
      const sx = this.s + x * Math.cos(this.psi);
      const over = at + hw - road.right(sx, at);
      const under = road.left(sx, at) - (at - hw);
      const pen = over > 0 ? over : under > 0 ? -under : 0;
      if (!pen) return;
      if (trailer) {
        // the tail slides along the rail and is turned back in
        this.hitch = clamp(this.hitch + clamp(pen / this.tail, -0.02, 0.02), -1.05, 1.05);
        this.v -= Math.sign(this.v) * Math.min(Math.abs(this.v), 0.8 * h);
        this.scraping = true;
        return;
      }
      const dir = Math.sign(pen); // +1: pushed left
      this.lat -= clamp(pen, -0.12, 0.12);
      const arm = x + this.cg * -1;
      const cp = Math.cos(this.psi);
      const sp = Math.sin(this.psi);
      const out = (this.v * sp + (this.vy + this.yaw * arm) * cp) * dir;
      if (out <= 0) return;
      const j = (-1.12 * out * dir) / (1 + (arm * arm * cp * cp) / this.k2);
      this.vy += j * cp;
      this.v += j * sp;
      this.yaw += (arm * j * cp) / this.k2;
      // metal on metal
      this.v -= Math.sign(this.v) * Math.min(Math.abs(this.v), 0.28 * Math.abs(j));
      this.psi -= dir * Math.sign(x) * Math.min(0.02, Math.abs(j) * 0.02);
      this.hit = Math.max(this.hit, out);
      this.scraping = true;
    };
    knock(this.front, false);
    knock(this.pin === null ? this.rear : this.pin - 1.4, false);
    if (this.pin !== null) knock(this.pin - this.tail, true);
  }
}
