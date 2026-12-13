import { laneOffsets, Land, type Region, type RoadHit, type Way, RC } from "./region";

/** Wheelbase used by the steering model (metres). */
const WHEELBASE = 6.4;
const VMAX = 31; // ≈ 112 km/h
const VMAX_OFFROAD = 12;
const VREV = -6;

export interface DriveInput {
  /** -1 … 1, positive = left */
  steer: number;
  throttle: number;
  brake: number;
}

/** One step of the route the lane assist follows: way segment k driven in direction dir. */
interface Step {
  w: Way;
  k: number;
  dir: 1 | -1;
  ax: number;
  az: number;
  bx: number;
  bz: number;
  len: number;
  /** unit direction of travel */
  dx: number;
  dz: number;
  /** node the step ends on */
  end: number;
}

export type AssistEvent = "engaged" | "noroad" | "wrongway" | "deadend" | "turned" | "lane";

/**
 * Truck physics (kinematic bicycle model) on the region's roads, plus the
 * "piloto de faixa" lane assist that steers along a lane by itself, follows
 * the road through junctions and keeps a cruising speed.
 *
 * Heading: `yaw` is the truck's rotation about Y; forward = (-sin yaw, -cos yaw).
 */
export class Driver {
  x = 0;
  z = 0;
  y = 0;
  vy = 0;
  yaw = 0;
  pitch = 0;
  speed = 0;
  steer = 0;
  onRoad: RoadHit | null = null;
  offroad = false;

  assist = false;
  /** cruising speed the assist holds (m/s) */
  cruise = 16.7;
  lane = 0;
  laneOff = 0;
  /** +1 = turn left at the next junction, -1 = right */
  turnIntent = 0;
  private intentLeft = 0;
  private route: Step[] = [];
  private hit = {} as RoadHit;
  private hit2 = {} as RoadHit;
  onEvent: (e: AssistEvent, info?: string) => void = () => {};
  onBump: (force: number) => void = () => {};

  constructor(private region: Region) {}

  get fx(): number {
    return -Math.sin(this.yaw);
  }
  get fz(): number {
    return -Math.cos(this.yaw);
  }

  place(x: number, z: number, yaw: number): void {
    this.x = x;
    this.z = z;
    this.yaw = yaw;
    this.speed = 0;
    this.steer = 0;
    this.vy = 0;
    const s = this.region.surface(x, z, 50, this.hit);
    this.y = s.h;
    this.route = [];
  }

  // ------------------------------------------------------------------ assist

  /** Turns the lane assist on (snapping to the nearest road) or off. */
  setAssist(on: boolean): boolean {
    if (!on) {
      this.assist = false;
      this.route = [];
      return true;
    }
    const r = this.region.nearest(this.x, this.z, this.y, 12, this.hit);
    if (!r) {
      this.onEvent("noroad");
      return false;
    }
    const along = r.dx * this.fx + r.dz * this.fz;
    const dir: 1 | -1 = along >= 0 || (this.speed < 0.5 && !r.way.oneway && along > -0.2) ? 1 : -1;
    if (r.way.oneway && dir < 0) {
      this.onEvent("wrongway");
      return false;
    }
    this.route = [this.step(r.way, r.k, dir)];
    const travelLeft = dir > 0 ? r.lat : -r.lat;
    const offs = laneOffsets(r.way);
    let best = 0;
    offs.forEach((o, i) => {
      if (Math.abs(o - travelLeft) < Math.abs(offs[best] - travelLeft)) best = i;
    });
    this.lane = best;
    this.laneOff = travelLeft;
    this.turnIntent = 0;
    this.assist = true;
    this.cruise = Math.max(this.cruise, Math.min(22, Math.max(8, this.speed)));
    if (this.speed > 2) this.cruise = this.speed;
    this.onEvent("engaged", r.way.name);
    return true;
  }

  /** Lane change (or, from the outermost lane, a turn at the next junction). +1 = left. */
  nudge(side: number): void {
    if (!this.assist || !this.route.length) return;
    const offs = laneOffsets(this.route[0].w);
    const next = this.lane - side;
    if (next >= 0 && next < offs.length && this.turnIntent === 0) {
      this.lane = next;
      this.onEvent("lane");
      return;
    }
    this.turnIntent = this.turnIntent === side ? 0 : side;
    this.intentLeft = 600;
    this.replan();
  }

  private step(w: Way, k: number, dir: 1 | -1): Step {
    const { nx, nz } = this.region;
    const a = dir > 0 ? w.n[k] : w.n[k + 1];
    const b = dir > 0 ? w.n[k + 1] : w.n[k];
    const dx = nx[b] - nx[a];
    const dz = nz[b] - nz[a];
    const len = Math.hypot(dx, dz) || 1e-3;
    return { w, k, dir, ax: nx[a], az: nz[a], bx: nx[b], bz: nz[b], len, dx: dx / len, dz: dz / len, end: b };
  }

  /** The step that follows `s`: straight on, or a junction choice. */
  private nextStep(s: Step, laneIx: number): Step | null {
    const R = this.region;
    const node = s.end;
    const ways = R.nodeWays[node];
    // plain continuation along the same way when the node isn't a junction
    const kNext = s.dir > 0 ? s.k + 1 : s.k - 1;
    const cont = kNext >= 0 && kNext < s.w.n.length - 1 ? this.step(s.w, kNext, s.dir) : null;
    if (ways.length <= 1) return cont;
    const cands: { st: Step; turn: number; score: number }[] = [];
    for (const [wi, pos] of ways) {
      const w = R.ways[wi];
      for (const dir of [1, -1] as const) {
        const k = dir > 0 ? pos : pos - 1;
        if (k < 0 || k >= w.n.length - 1) continue;
        if (w.oneway && dir < 0) continue;
        if (w === s.w && dir !== s.dir) continue; // no U-turns
        const st = this.step(w, k, dir);
        const cross = s.dx * st.dz - s.dz * st.dx;
        const dot = s.dx * st.dx + s.dz * st.dz;
        // positive = left (left of travel is (dz, -dx))
        const turn = Math.atan2(-cross, dot);
        if (Math.abs(turn) > 2.4) continue;
        const classPenalty = Math.abs(w.cls - s.w.cls) * 0.12 + (w.cls === RC.Minor && s.w.cls !== RC.Minor ? 0.5 : 0) + (w.link !== s.w.link ? 0.3 : 0);
        cands.push({ st, turn, score: Math.abs(turn) + classPenalty });
      }
    }
    if (!cands.length) return null;
    let choice = cands.reduce((a, b) => (b.score < a.score ? b : a));
    if (this.turnIntent !== 0) {
      const wanted = cands.filter((c) => c.turn * this.turnIntent > 0.3 && (c.st.w.cls !== RC.Minor || s.w.cls === RC.Minor));
      if (wanted.length) {
        choice = wanted.reduce((a, b) => (Math.abs(b.turn - this.turnIntent * 1.57) < Math.abs(a.turn - this.turnIntent * 1.57) ? b : a));
        (choice.st as Step & { turned?: boolean }).turned = true;
      }
    } else {
      // keeping to the leftmost lane takes the left-hand exit (Japan exits on the left)
      const offs = laneOffsets(s.w);
      if (offs.length > 1 && laneIx === 0) {
        const left = cands.filter((c) => c.turn > 0.04 && c.turn < 0.8 && c.st.w.link);
        if (left.length) choice = left[0];
      }
    }
    return choice.st;
  }

  private replan(): void {
    if (this.route.length > 1) this.route.length = 1;
  }

  private extendRoute(distance: number): number {
    let total = 0;
    for (const s of this.route) total += s.len;
    let guard = 0;
    while (total < distance && guard++ < 60) {
      const last = this.route[this.route.length - 1];
      const nxt = this.nextStep(last, this.lane);
      if (!nxt) break;
      this.route.push(nxt);
      total += nxt.len;
    }
    return total;
  }

  /** Steering and throttle the assist wants this frame. */
  private assistControl(dt: number): DriveInput | null {
    if (!this.route.length) return null;
    // advance along the route
    let s = this.route[0];
    let t = ((this.x - s.ax) * s.dx + (this.z - s.az) * s.dz) / s.len;
    let guard = 0;
    while (t > 1 && guard++ < 10) {
      if (this.route.length < 2) this.extendRoute(s.len + 30);
      if (this.route.length < 2) break;
      const prev = this.route.shift()!;
      s = this.route[0];
      if ((s as Step & { turned?: boolean }).turned || (prev.w !== s.w && this.turnIntent !== 0 && Math.abs(prev.dx * s.dz - prev.dz * s.dx) > 0.3)) {
        this.turnIntent = 0;
        this.onEvent("turned", s.w.name);
      }
      if (prev.w !== s.w) {
        const offs = laneOffsets(s.w);
        if (this.lane >= offs.length) this.lane = offs.length - 1;
      }
      t = ((this.x - s.ax) * s.dx + (this.z - s.az) * s.dz) / s.len;
    }
    // lost the road? (shoved off, or driving across a gap)
    const lat = (this.x - (s.ax + s.dx * s.len * Math.max(0, Math.min(1, t)))) * s.dz - (this.z - (s.az + s.dz * s.len * Math.max(0, Math.min(1, t)))) * s.dx;
    if (Math.abs(lat) > 14) {
      this.setAssist(false);
      this.onEvent("noroad");
      return null;
    }
    if (this.turnIntent !== 0) {
      this.intentLeft -= Math.abs(this.speed) * dt;
      if (this.intentLeft < 0) {
        this.turnIntent = 0;
        this.replan();
      }
    }

    const look = 5 + Math.abs(this.speed) * 0.5;
    const total = this.extendRoute(Math.max(look, 120) + s.len);
    const offs = laneOffsets(s.w);
    const target = offs[Math.min(this.lane, offs.length - 1)];
    const rate = 2.2 * dt;
    this.laneOff += Math.max(-rate, Math.min(rate, target - this.laneOff));

    // look-ahead point on the route, shifted into the lane
    let d = Math.max(0, t) * s.len + look;
    let px = s.bx, pz = s.bz, lx = s.dz, lz = -s.dx;
    let prevDx = s.dx, prevDz = s.dz;
    let acc = 0;
    let stopAt = Infinity;
    /** fastest speed that still lets the truck slow down for every turn ahead */
    let allowed = Infinity;
    for (let i = 0; i < this.route.length; i++) {
      const r = this.route[i];
      if (i > 0) {
        const turn = Math.abs(Math.atan2(prevDx * r.dz - prevDz * r.dx, prevDx * r.dx + prevDz * r.dz));
        const dist = acc - Math.max(0, t) * s.len;
        if (turn > 0.08 && dist < 160) {
          const vTurn = Math.max(4.2, 17 - 8.5 * turn);
          allowed = Math.min(allowed, Math.sqrt(vTurn * vTurn + 2 * 2.2 * Math.max(0, dist - 6)));
        }
        prevDx = r.dx;
        prevDz = r.dz;
      }
      acc += r.len;
    }
    acc = 0;
    for (let i = 0; i < this.route.length; i++) {
      const r = this.route[i];
      if (d <= r.len) {
        px = r.ax + r.dx * d;
        pz = r.az + r.dz * d;
        lx = r.dz;
        lz = -r.dx;
        break;
      }
      d -= r.len;
      acc += r.len;
      if (i === this.route.length - 1) {
        px = r.bx;
        pz = r.bz;
        lx = r.dz;
        lz = -r.dx;
      }
    }
    if (total < look + 10) stopAt = total - Math.max(0, t) * s.len - 6;
    const tx = px + lx * this.laneOff - this.x;
    const tz = pz + lz * this.laneOff - this.z;
    const fwd = tx * this.fx + tz * this.fz;
    const left = tx * -Math.cos(this.yaw) + tz * Math.sin(this.yaw);
    const L2 = Math.max(1, fwd * fwd + left * left);
    const steer = Math.atan((2 * WHEELBASE * left) / L2);
    // speed: cruise, slowed for bends and turns, stopping at dead ends
    let want = this.cruise;
    want = Math.min(want, allowed);
    if (stopAt < 60) {
      want = Math.min(want, Math.max(0, stopAt * 0.25));
      if (stopAt < 3 && Math.abs(this.speed) < 0.5) {
        this.setAssist(false);
        this.onEvent("deadend");
      }
    }
    const err = want - this.speed;
    return {
      steer: Math.max(-1, Math.min(1, steer / this.maxSteer())),
      throttle: err > 0.3 ? Math.min(1, err * 0.5) : 0,
      brake: err < -0.5 ? Math.min(1, -err * 0.45) : 0,
    };
  }

  private maxSteer(): number {
    return 0.75 / (1 + Math.abs(this.speed) / 14);
  }

  // ------------------------------------------------------------------ physics

  update(dt: number, input: DriveInput): void {
    const R = this.region;
    let inp = input;
    if (this.assist) {
      const a = this.assistControl(dt);
      if (a) inp = a;
    }
    const maxSteer = this.maxSteer();
    const target = Math.max(-1, Math.min(1, inp.steer)) * maxSteer;
    const rate = (this.assist ? 3.2 : 1.7) * dt;
    this.steer += Math.max(-rate, Math.min(rate, target - this.steer));

    const vmax = this.offroad ? VMAX_OFFROAD : VMAX;
    let a = 0;
    if (inp.throttle > 0) a += 2.6 * inp.throttle * Math.max(0, 1 - this.speed / vmax);
    if (inp.brake > 0) {
      if (this.speed > 0.4) a -= 7.5 * inp.brake;
      else if (!this.assist) a -= 2.4 * inp.brake;
    }
    const sgn = Math.sign(this.speed);
    a -= sgn * (0.18 + 0.0006 * this.speed * this.speed + (this.offroad ? 0.35 + 0.09 * Math.abs(this.speed) : 0));
    if (this.speed > vmax) a -= 3;
    const before = this.speed;
    this.speed += a * dt;
    if (before !== 0 && Math.sign(this.speed) !== Math.sign(before) && inp.throttle === 0 && !(inp.brake > 0 && before <= 0.4)) this.speed = 0;
    if (Math.abs(this.speed) < 0.05 && inp.throttle === 0 && inp.brake === 0) this.speed = 0;
    this.speed = Math.max(VREV, this.speed);

    this.yaw += (this.speed * Math.tan(this.steer) / WHEELBASE) * dt;
    const ox = this.x, oz = this.z;
    this.x += this.fx * this.speed * dt;
    this.z += this.fz * this.speed * dt;

    // edges of the map and the sea
    if (!R.inside(this.x, this.z, 30)) {
      this.x = ox;
      this.z = oz;
      this.speed *= 0.2;
    }
    const surf = R.surface(this.x, this.z, this.y, this.hit2);
    if (!surf.road && R.landAt(this.x, this.z) === Land.Sea) {
      this.x = ox;
      this.z = oz;
      if (Math.abs(this.speed) > 3) this.onBump(Math.abs(this.speed));
      this.speed = 0;
    }
    this.collideBuildings();

    // vertical: ride on the road surface, fall off edges
    const s2 = R.surface(this.x, this.z, this.y, this.hit2);
    this.onRoad = s2.road;
    this.offroad = !s2.road;
    if (s2.h >= this.y - 0.4) {
      this.y = s2.h;
      this.vy = 0;
    } else {
      this.vy -= 9.8 * dt;
      this.y = Math.max(s2.h, this.y + this.vy * dt);
      if (this.y === s2.h) {
        if (this.vy < -6) this.onBump(-this.vy);
        this.vy = 0;
      }
    }
    // pitch from the surface ahead and behind
    if (s2.road) {
      const f = R.surface(this.x + this.fx * 4, this.z + this.fz * 4, this.y + 0.5, this.hit);
      const b = R.surface(this.x - this.fx * 4, this.z - this.fz * 4, this.y + 0.5, this.hit);
      const p = Math.atan2(f.h - b.h, 8);
      this.pitch += (p - this.pitch) * Math.min(1, dt * 6);
    } else this.pitch *= 1 - Math.min(1, dt * 4);
  }

  private collideBuildings(): void {
    const R = this.region;
    const near = R.buildingsNear(this.x, this.z, 30);
    for (const off of [3.6, -3.6]) {
      let cx = this.x + this.fx * off;
      let cz = this.z + this.fz * off;
      const r = 1.6;
      for (const b of near) {
        if (this.y > b.levels * 3) continue;
        const c = Math.cos(b.a), s = Math.sin(b.a);
        const dx = cx - b.x, dz = cz - b.z;
        const u = dx * c + dz * s, v = -dx * s + dz * c;
        const cu = Math.max(-b.w / 2, Math.min(b.w / 2, u)), cv = Math.max(-b.d / 2, Math.min(b.d / 2, v));
        let ex = u - cu, ez = v - cv;
        let dist = Math.hypot(ex, ez);
        if (dist >= r) continue;
        if (dist < 1e-4) {
          // centre inside: push out through the nearest face
          const pu = b.w / 2 - Math.abs(u), pv = b.d / 2 - Math.abs(v);
          if (pu < pv) { ex = Math.sign(u) || 1; ez = 0; dist = -pu; } else { ex = 0; ez = Math.sign(v) || 1; dist = -pv; }
        } else { ex /= dist; ez /= dist; }
        const push = r - dist;
        const wx = ex * c - ez * s, wz = ex * s + ez * c;
        this.x += wx * push;
        this.z += wz * push;
        cx += wx * push;
        cz += wz * push;
        const into = -(this.fx * wx + this.fz * wz) * Math.sign(this.speed || 1);
        if (into > 0.2 && Math.abs(this.speed) > 2) this.onBump(Math.abs(this.speed));
        if (into > 0.2) this.speed *= 0.35;
      }
    }
  }
}
