// ---------- the traffic rules: where every vehicle goes. No picture and no page here, only numbers (all made up, no plates).
// Vehicles keep a gap, overtake on the right where there is a second lane, obey lights, give way, and never overlap.
//
// This is the reference. wasm/engine.c is the same program and must give the same numbers bit for bit (`bun run check`), so:
// change both together, keep the order and grouping of every sum, draw random numbers in the same order, and use no
// Math.hypot, sin or atan2 on numbers that move (their last bit is not the same everywhere; `dist` and `turnTo` are).
import type { Edge, Junction, KindData, Traffic, TrafficEngine, Vehicle } from "./types";
import { clamp } from "./util";
import { LANE } from "./roads";
import { carNodes } from "./network";
import { gatesIn, gatesOut } from "./gates";
import { lightOf } from "./junctions";
import { route } from "./route";

// About the many `c.path!` below: a vehicle's path is null while it is off the map. step() brings such a vehicle back
// (or skips it) in the first line of its loop, so from there on the path is there; TypeScript cannot see that through the `if`.

export const KINDS = {
  car: { n: "รถเก๋ง", share: 0.6, len: 4.6, half: 0.95 }, truck: { n: "รถบรรทุก", share: 0.12, len: 7, half: 1.2 },
  bus: { n: "รถเมล์", share: 0.1, len: 9.1, half: 1.25 }, songthaew: { n: "รถสองแถว", share: 0.18, len: 4.9, half: 0.95 },
} satisfies Record<string, KindData>;
const order = Object.values<KindData>(KINDS).flatMap((k) => Array<KindData>(Math.round(k.share * 50)).fill(k));
export const kindOf = (i: number) => order[(i * 17) % order.length];
/** Why a vehicle waits: bits of `why`. */
export const WHY = { held: 1, yield: 2, give: 4, lead: 8, jam: 16, red: 32, turn: 64, full: 128 };
export const whyText = (w: number) => Object.entries(WHY).filter((q) => w & q[1]).map((q) => q[0]).join(" ");
const TAU = 2 * Math.PI, dist = (x: number, z: number) => Math.sqrt(x * x + z * z), turnTo = (a: number) => a - TAU * Math.floor((a + Math.PI) / TAU);
export const laneOff = (e: Edge, lane: number) => (e.road.one ? ((e.road.L - 1) / 2 - lane) * LANE : (e.road.L - 0.5 - lane) * LANE);   // metres to the left of the middle; lane 0 is at the kerb
export const carAt = (c: Vehicle) => { const e = c.path![c.i], t = c.d / e.len; c.ux = e.ux; c.uz = e.uz; c.ix = e.a.x + (e.b.x - e.a.x) * t + e.uz * c.off; c.iz = e.a.z + (e.b.z - e.a.z) * t - e.ux * c.off; };   // where the lane says it should be
export const newCount = (): Traffic => ({ overtakes: 0, laneChanges: 0, hits: 0, hitPairs: 0, seconds: 0, respawns: 0, backups: 0, trips: 0, jams: [], walls: [], log: [], walkSteps: 0, inWall: 0 });
const street = (c: Vehicle) => (c.path ? c.path[c.i].road.n || c.path[c.i].road.k : "-");
/** Rows for a person to read in the console: a vehicle that gave up, and two that overlapped. */
export const jamRow = (c: Vehicle, by: Vehicle | null) => [Math.round(c.x), Math.round(c.z), street(c), c.kind.n, whyText(c.why), by ? "by " + by.kind.n + " " + whyText(by.why) : ""];
export const hitRow = (a: Vehicle, b: Vehicle) => [Math.round(a.x), Math.round(a.z), street(a), street(b), a.kind.n + "/" + b.kind.n];

interface Bystander { x: number; z: number }
export function jsTraffic(count: number, seed: number): TrafficEngine & { rng: () => number } {
  const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };   // its own random numbers: mulberry32
  const pick = <T>(a: T[]): T => a[Math.floor(rnd() * a.length)];
  const cars: Vehicle[] = [], traffic = newCount();
  function newTrip(c: Vehicle) {
    for (let t = 0; t < 6; t++) { const p = route(c.node, pick(gatesOut), "car"); if (p && p.length > 1) { c.path = p; c.i = 0; c.d = 0; return; } }
    c.node = pick(carNodes); c.path = null;   // stuck at a dead end: start again somewhere else
  }
  for (let i = 0; i < count; i++) {
    const c: Vehicle = { id: i, node: pick(carNodes), k: 0.7 + rnd() * 0.5, x: 0, z: 0, ang: 0, v: 0, lane: 0, off: 0, path: null, kind: kindOf(i), laneAt: 0, i: 0, d: 0, ix: 0, iz: 0, ux: 0, uz: 0, y: 0,
      passing: null, yieldTo: null, backing: 0, giveT: 0, giveWay: null, jam: false, jamBy: null, jamT: 0, jamSeen: false, stuckT: 0, odo: 0, odoMark: 0, holdUntil: 0, why: 0, merging: false };
    for (let t = 0; t < 30; t++) {   // start clear of the others
      c.node = pick(carNodes); newTrip(c); if (!c.path) continue;
      c.d = rnd() * c.path[0].len; c.off = laneOff(c.path[0], 0); carAt(c); c.x = c.ix; c.z = c.iz; c.ang = Math.atan2(c.ux, c.uz);
      if (cars.every((o) => !o.path || dist(o.x - c.x, o.z - c.z) > 16)) break;
      c.path = null;   // no free place yet: it drives in from the edge later
    }
    cars.push(c);
  }
  function laneFree(c: Vehicle, shift: number, back: number, ahead: number) {   // is the lane `shift` metres to the left clear, from `back` behind to `ahead` in front?
    for (const o of cars) {
      if (o === c || !o.path) continue;
      const dx = o.x - c.x, dz = o.z - c.z, al = dx * c.ux + dz * c.uz; if (al < -back || al > ahead) continue;
      if (Math.abs(dx * c.uz - dz * c.ux - shift) < 2.3) return false;
    }
    return true;
  }
  function touchCount(a: Vehicle, b: Vehicle, m: number) {   // the very test the collision counter uses, with `m` metres to spare
    if (a.id > b.id) [a, b] = [b, a];
    const dx = b.x - a.x, dz = b.z - a.z;
    return Math.abs(a.ux * b.ux + a.uz * b.uz) > 0.7 ? Math.abs(dx * a.ux + dz * a.uz) < (a.kind.len + b.kind.len) / 2 - 0.3 + m && Math.abs(dx * a.uz - dz * a.ux) < a.kind.half + b.kind.half - 0.25 + m : dist(dx, dz) < 2.1 + m;
  }
  function boxesMeet(a: Vehicle, b: Vehicle) {       // the two bodies as real rectangles (a little slimmer than drawn), so crossing vehicles do not cut through a long bus either
    const dx = b.x - a.x, dz = b.z - a.z, la = a.kind.len / 2 - 0.25, wa = a.kind.half - 0.2, lb = b.kind.len / 2 - 0.25, wb = b.kind.half - 0.2;
    const c = Math.abs(a.ux * b.ux + a.uz * b.uz), s = Math.abs(a.ux * b.uz - a.uz * b.ux);
    return Math.abs(dx * a.ux + dz * a.uz) < la + lb * c + wb * s && Math.abs(dx * a.uz - dz * a.ux) < wa + lb * s + wb * c && Math.abs(dx * b.ux + dz * b.uz) < lb + la * c + wa * s && Math.abs(dx * b.uz - dz * b.ux) < wb + la * s + wa * c;
  }
  const clash = (a: Vehicle, b: Vehicle) => touchCount(a, b, 0.15) || boxesMeet(a, b);
  function inTheWay(c: Vehicle) { for (const o of cars) if (o !== c && o.path && Math.abs(o.x - c.x) <= 14 && Math.abs(o.z - c.z) <= 14 && clash(c, o)) return o; return null; }
  // The fields a move can change: saved before each move, put back when the move is not made. They have different types, and
  // TypeScript cannot follow `c[k] = OLD[k]` over a union of keys, so the keys are typed as `never`, which switches the check off for those lines only.
  // The casts on OLD and NEW: both are filled by a loop over KEEP before anything is read from them
  const KEEP = ["path", "i", "d", "off", "x", "z", "ix", "iz", "ux", "uz", "lane", "node", "ang", "passing"] as never[], OLD = {} as Vehicle, NEW = {} as Vehicle;
  function respawn(c: Vehicle) {            // a vehicle that could not move for a long time leaves and comes back on a free street far away; counted
    for (let t = 0; t < 40; t++) {
      c.node = pick(gatesIn); c.path = null as Edge[] | null; newTrip(c); if (!c.path) continue;
      c.lane = 0; c.off = laneOff(c.path[0], 0); c.d = Math.min(1, c.path[0].len / 2); carAt(c); c.x = c.ix; c.z = c.iz; c.ang = Math.atan2(c.ux, c.uz); c.v = 0; c.passing = null; c.backing = 0; c.giveT = 0; c.jam = false; c.stuckT = 0; c.odoMark = c.odo;
      if (cars.every((o) => o === c || !o.path || dist(o.x - c.x, o.z - c.z) > 25)) return true;
    }
    return false;
  }
  let before = new Set<string>(), touching = new Set<string>();
  const onEdge = new Map<Edge, Vehicle[]>(), claims = new Map<Junction, [Edge, number][]>(), STOP = 9, CLEAR = 9;
  function wayClear(c: Vehicle, k: number, b: Junction) {   // keep the junction clear: do not drive in while the way through or out is standing
    for (let j = k + 1, out = 0; j < c.path!.length && out < 60; out += c.path![j].len, j++) {
      if (c.path![j].a.box !== b) break;
      const inside = c.path![j].b.box === b, l = onEdge.get(c.path![j]);
      if (l) for (const o of l) if (o !== c && o.v < 0.6 && (inside || o.d < 12 + c.kind.len)) return false;
    }
    return true;
  }
  function step(dt: number, now: number, people: Bystander[]) {   // one tick of `dt` seconds; now = the model clock, ms
    const mayEnter = (b: Junction, e: Edge) => (b.sig ? lightOf(b, e.ph, now) !== "r" : b.own === e);
    onEdge.clear(); claims.clear();
    const claim = (b: Junction, key: Edge, dist: number) => { const l = claims.get(b); if (l) l.push([key, dist]); else claims.set(b, [[key, dist]]); };
    for (const c of cars) {
      if (!c.path) continue;
      const e = c.path[c.i], l = onEdge.get(e); if (l) l.push(c); else onEdge.set(e, [c]);
      const B = e.a.box;
      if (B && (e.b.box === B || c.d < CLEAR)) { let j = c.i - 1; while (j >= 0 && c.path[j].a.box === B) j--; if (j >= 0) claim(B, c.path[j], -1); }   // still inside, or just leaving
      for (let k = c.i, far = e.len - c.d; k < c.path.length && far < STOP + 2 + c.v * 1.4; k++, far += k < c.path.length ? c.path[k].len : 0) { const b = c.path[k].b.box; if (b && c.path[k].a.box !== b && wayClear(c, k, b)) claim(b, c.path[k], far); }   // only an approach that can really get through asks for the junction
    }
    for (const [n, l] of claims) {
      if (n.sig) continue;
      if (n.own && l.some((q) => q[0] === n.own && q[1] < STOP + 3) && !(now - n.ownAt > 14000 && l.some((q) => q[0] !== n.own) && !l.some((q) => q[0] === n.own && q[1] < 4))) continue;
      const old = n.own; let best = null; for (const q of l) if ((!best || q[1] < best[1]) && (q[0] !== old || l.every((x) => x[0] === old))) best = q;
      n.own = best![0]; n.ownAt = now;
    }
    for (const c of cars) {
      if (!c.path) { if (!respawn(c)) { c.path = null; continue; } }
      for (const k of KEEP) OLD[k] = c[k];
      // No real progress for a long time (a jam that backing up did not solve): counted, and the vehicle leaves
      let held = false, heldBy = 0; if (c.odo - c.odoMark > 8) { c.odoMark = c.odo; c.stuckT = 0; c.jamSeen = false; } else if (!(c.holdUntil > now) && !(c.why & WHY.red && !(c.why & WHY.full))) c.stuckT += dt; if (c.jam) c.jamSeen = true;   // waiting at a red light or standing at a bus stop is not being stuck
      // Two vehicles that stand in each other's way: one backs up a few metres and lets the other through, as drivers do
      c.jamT = c.jam ? c.jamT + dt : 0;
      if (!(c.backing > 0) && c.jamT > 3 && c.jamBy && c.jamBy.path) {
        let ring = false, top = c.id;   // a ring of vehicles each stopped by the next: only the one with the highest number backs up
        for (let o: Vehicle | null = c.jamBy, n = 0; o && o.jam && n < 6; o = o.jamBy, n++) { if (o === c) { ring = true; break; } top = Math.max(top, o.id); }
        if ((ring && top === c.id) || c.jamT > 18) { c.backing = 7; c.giveWay = c.jamBy; c.giveT = 6; c.jamT = 0; c.passing = null; traffic.backups++; }
      }
      if (c.backing > 0) {
        const step = Math.min(2 * dt, c.backing); c.backing -= step; c.d -= step; c.v = 0; c.jam = false;
        while (c.d < 0 && c.i > 0) { c.i--; c.d += c.path![c.i].len; }
        if (c.d < 0) { c.d = 0; c.backing = 0; }
        carAt(c); { const dx = c.ix - c.x, dz = c.iz - c.z, d = dist(dx, dz), st = Math.min(d, step * 1.5 + 0.5 * dt); if (d > 1e-6) { c.x += (dx / d) * st; c.z += (dz / d) * st; } }
        if (inTheWay(c)) { for (const k of KEEP) c[k] = OLD[k]; c.backing = 0; }   // no room behind either
        continue;
      }
      if (c.giveT > 0) c.giveT -= dt;
      const e = c.path![c.i], v0 = e.v * c.k, look = 9 + c.v * 2.2;
      let want = v0, lead: Vehicle | null = null, gapLead = 1e9, blocked = false;
      for (const o of cars) {
        if (o === c || !o.path) continue;
        const dx = o.x - c.x, dz = o.z - c.z, al = dx * c.ux + dz * c.uz;
        if (Math.abs(dx) < 34 && Math.abs(dz) < 34) {   // look ahead three seconds: will the two paths meet? Then the one behind, or at a crossing the later number, waits
          const sameWay = c.ux * o.ux + c.uz * o.uz > 0.5, mine = o.v > 0.5 && (sameWay ? al > 0 && Math.abs(dx * c.uz - dz * c.ux) >= 1.9 : c.id > o.id);   // a standing vehicle is not guessed at: the guard below deals with it
          if (mine && !(o.yieldTo === c)) for (let t = 0.3, across = Math.abs(c.ux * o.ux + c.uz * o.uz) < 0.6; t <= 3; t += 0.3) {
            const cv = Math.max(c.v, 3) * t, ov = o.v * t, rx = dx + o.ux * ov - c.ux * cv, rz = dz + o.uz * ov - c.uz * cv;   // where it will be, seen from this driver's seat
            if (across ? dist(rx, rz) < 4.6 : Math.abs(rx * c.uz - rz * c.ux) < c.kind.half + o.kind.half + 0.3 && Math.abs(rx * c.ux + rz * c.uz) < (c.kind.len + o.kind.len) / 2 + 1) { blocked = true; c.yieldTo = o; break; }
          }
        }
        { // side by side and one of us is moving over: the one behind lets the other go first
          const side = Math.abs(dx * c.uz - dz * c.ux), reach = (c.kind.len + o.kind.len) / 2 + 2;
          if ((c.merging || o.merging) && c.ux * o.ux + c.uz * o.uz > 0.5 && side >= 1.2 && side < 4.2 && Math.abs(al) < reach && (al > 0.05 || (al > -0.05 && c.id > o.id))) { want = Math.min(want, Math.max(0, o.v - 2.5)); held = true; }
        }
        if (al <= 0 || al > look + 8) continue;
        const lat = Math.abs(dx * c.uz - dz * c.ux), gap = al - (c.kind.len + o.kind.len) / 2, same = c.ux * o.ux + c.uz * o.uz > 0.5;
        if (same) { if (lat < 1.9 && gap < gapLead && al < look + o.kind.len / 2) { lead = o; gapLead = gap; } }
        else if (o.v > 0.5 && gap < 5 && lat < 2.4 && !(o.yieldTo === c && c.id < o.id)) { blocked = true; c.yieldTo = o; }   // crossing or meeting traffic at a junction: the one that got there second waits
      }
      if (!blocked) c.yieldTo = null;
      // the same lane along the route, also round a bend where "straight ahead" does not see it
      for (let k = 0, far = -c.d; k < 3 && c.i + k < c.path!.length && far < look + 6; far += c.path![c.i + k].len, k++) {
        const l = onEdge.get(c.path![c.i + k]); if (!l) continue;
        for (const o of l) {
          if (o === c || (k === 0 && o.d <= c.d)) continue;
          if (Math.abs(o.lane - c.lane) > 0 && k === 0 && Math.abs(o.off - c.off) > 2) continue;
          const gap = far + o.d - (c.kind.len + o.kind.len) / 2;
          if (gap < gapLead && gap < look) { lead = o; gapLead = gap; }
        }
      }
      { const nx = c.path![c.i + 1]; if (nx && e.len - c.d < 45 && c.lane > nx.road.L - 1) c.lane = nx.road.L - 1; }   // the road ahead has fewer lanes: move over early
      if (lead) {
        const slower = lead.v < v0 - 0.8, L = e.road.L;
        if (slower && L > 1 && c.lane < L - 1 && now - c.laneAt > 2500 && laneFree(c, -LANE, 8, look + 6)) { c.lane++; c.laneAt = now; c.passing = lead; traffic.laneChanges++; }
        else want = Math.min(want, gapLead < 2.5 ? 0 : lead.v + (gapLead - 5) * 0.7);
      } else if (c.lane > 0 && now - c.laneAt > 4000 && laneFree(c, LANE, 9, 22)) { c.lane--; c.laneAt = now; traffic.laneChanges++; }   // back to the left lane when it is clear
      if (c.passing) { const o = c.passing, al = (o.x - c.x) * c.ux + (o.z - c.z) * c.uz; if (al < -(c.kind.len + o.kind.len) / 2) { traffic.overtakes++; c.passing = null; } else if (now - c.laneAt > 25000) c.passing = null; }
      if (blocked) want = 0;
      if (c.giveT > 0 && c.giveWay && c.giveWay.path && dist(c.giveWay.x - c.x, c.giveWay.z - c.z) < 16) { want = 0; held = true; }   // wait for the one it made room for
      for (let k = c.i, far = e.len - c.d; k < c.path!.length && far < STOP + 2 + c.v * 1.4; k++, far += k < c.path!.length ? c.path![k].len : 0) {
        const b = c.path![k].b.box; if (!b || c.path![k].a.box === b) continue;
        const ok = mayEnter(b, c.path![k]) && (far <= 2 || wayClear(c, k, b));
        if (ok) continue;
        if (far > STOP - 3) { want = Math.min(want, Math.max(0, far - STOP) * 0.9); held = true; heldBy = (b.sig ? WHY.red : WHY.turn) | (mayEnter(b, c.path![k]) ? WHY.full : 0); } break;   // wait at the line; a car already past the line drives on and clears
      }
      for (const a of people) {   // people first
        const dx = a.x - c.x, dz = a.z - c.z, al = dx * c.ux + dz * c.uz; if (al < 0 || al > c.kind.len / 2 + 4 + c.v * 0.9) continue;
        if (Math.abs(dx * c.uz - dz * c.ux) < c.kind.half + 0.9) want = 0;
      }
      if (c.holdUntil > now) want = 0;   // a bus standing at its stop
      c.why = (held ? WHY.held : 0) | (blocked ? WHY.yield : 0) | (c.giveT > 0 ? WHY.give : 0) | (lead && want < 0.5 ? WHY.lead : 0) | (c.jam ? WHY.jam : 0) | heldBy;
      c.v += clamp(want - c.v, -10 * dt, 2.6 * dt); if (c.v < 0) c.v = 0;
      c.jam = false;
      if (c.stuckT > (c.jamSeen ? 40 : 100)) { c.stuckT = 0; c.jamSeen = false; traffic.respawns++; traffic.jams.push(jamRow(c, c.jamBy)); for (const k of KEEP) OLD[k] = c[k]; if (!respawn(c)) for (const k of KEEP) c[k] = OLD[k]; continue; }   // a standing jam: this one leaves, never through another vehicle
      let move = c.v * dt; const moved = move;
      while (move > 0 && c.path) {
        const e = c.path[c.i], left = e.len - c.d;
        if (move < left) { c.d += move; move = 0; }
        else { move -= left; c.d = 0; c.node = e.b; if (++c.i >= c.path.length) { if (!respawn(c)) for (const k of KEEP) c[k] = OLD[k]; traffic.trips++; move = 0; break; } else c.lane = Math.min(c.lane, c.path[c.i].road.L - 1); }
      }
      const e2 = c.path![c.i], target = laneOff(e2, Math.min(c.lane, e2.road.L - 1));
      c.merging = Math.abs(target - c.off) > 0.3; c.off += clamp(target - c.off, -2.2 * dt, 2.2 * dt);
      carAt(c);
      { // the body glides to that point and never jumps: at a corner it swings through the junction instead of snapping to the next lane
        const dx = c.ix - c.x, dz = c.iz - c.z, d = dist(dx, dz), step = Math.min(d, c.v * dt * 2.4 + 1.5 * dt);
        if (d > 40) { c.x = c.ix; c.z = c.iz; } else if (d > 1e-6) { c.x += (dx / d) * step; c.z += (dz / d) * step; }
      }
      c.ang += turnTo(Math.atan2(c.ux, c.uz) - c.ang) * Math.min(1, dt * 7);
      // The rule that makes overlaps impossible: a move that would put this body into another one is not made. Vehicles move one after another, so no move can start an overlap
      let o = inTheWay(c);
      if (!o) c.odo += moved;
      if (o) {
        const dNew = dist(o.x - c.x, o.z - c.z); for (const k of KEEP) { NEW[k] = c[k]; c[k] = OLD[k]; }
        if (clash(c, o) && dNew > dist(o.x - c.x, o.z - c.z)) for (const k of KEEP) c[k] = NEW[k];   // already touching (should not happen): moving apart is allowed
        else {   // second try: straight on, without moving sideways (two vehicles side by side where the lanes become one)
          for (const k of KEEP) c[k] = NEW[k];
          c.off = OLD.off; carAt(c); const fwd = (NEW.x - OLD.x) * c.ux + (NEW.z - OLD.z) * c.uz; c.x = OLD.x + c.ux * Math.max(0, fwd); c.z = OLD.z + c.uz * Math.max(0, fwd);
          const o2 = fwd > 0.001 ? inTheWay(c) : o;
          if (o2) { for (const k of KEEP) c[k] = OLD[k]; c.v = 0; c.jam = true; c.jamBy = o2; }
        }
      }
    }
    // collision check: two bodies overlapping. Counted once per pair per meeting, never hidden
    traffic.seconds += dt;
    touching.clear();
    for (let i = 0; i < cars.length; i++) for (let j = i + 1; j < cars.length; j++) {
      const a = cars[i], b = cars[j]; if (!a.path || !b.path) continue;
      const dx = b.x - a.x, dz = b.z - a.z; if (Math.abs(dx) > 12 || Math.abs(dz) > 12) continue;
      const same = Math.abs(a.ux * b.ux + a.uz * b.uz) > 0.7;
      const hit = same ? Math.abs(dx * a.ux + dz * a.uz) < (a.kind.len + b.kind.len) / 2 - 0.3 && Math.abs(dx * a.uz - dz * a.ux) < a.kind.half + b.kind.half - 0.25 : dist(dx, dz) < 2.1;
      if (hit) { const k = i + "-" + j; touching.add(k); if (!before.has(k)) { traffic.hits++; traffic.log.push(hitRow(a, b)); } }
    }
    traffic.hitPairs = touching.size; [before, touching] = [touching, before];
  }
  return {
    kind: "js", cars, traffic, step, rng: () => seed >>> 0,
    place(c, path, d) { Object.assign(c, { path, i: 0, d, lane: 0, off: laneOff(path[0], 0), node: path[0].a, v: 0, passing: null, backing: 0, giveT: 0, jam: false, stuckT: 0, odoMark: c.odo }); carAt(c); c.x = c.ix; c.z = c.iz; c.ang = Math.atan2(c.ux, c.uz); },
    hold(c, until) { c.holdUntil = until; },
  };
}
