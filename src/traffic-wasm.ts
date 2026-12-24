// ---------- the traffic run by engine.wasm, with the same face as jsTraffic() in traffic.ts.
// The vehicles live in the engine's memory. After every step their numbers are copied onto the Vehicle objects the page reads.
import type { Edge, TrafficEngine } from "./types";
import { allEdges, nodeList } from "./network";
import { engine } from "./engine";
import { jsTraffic, newCount, jamRow, hitRow } from "./traffic";

// A vehicle in memory: 21 numbers, then 16 whole numbers (Veh in engine.c)
const NUM = ["k", "x", "z", "ang", "v", "off", "d", "ix", "iz", "ux", "uz", "laneAt", "backing", "giveT", "jamT", "stuckT", "odo", "odoMark", "holdUntil"] as const, LEN = 19, HALFW = 20, SIZE = 232;
const I = { node: 0, lane: 1, on: 2, i: 3, plen: 4, pathId: 6, passing: 7, yieldTo: 8, giveWay: 9, jamBy: 10, jam: 11, jamSeen: 12, merging: 13, why: 14 };
const COUNT = ["overtakes", "laneChanges", "hits", "hitPairs", "respawns", "backups", "trips"] as const, EVMAX = 64, MAXPEOPLE = 256;

export function wasmTraffic(count: number, seed: number): TrafficEngine & { rng: () => number } {
  const x = engine.x!, first = jsTraffic(count, seed), cars = first.cars, traffic = newCount(), seen = new Int32Array(count);   // the reference sets everyone at their start; from there the engine drives
  if (x.cars_init(count, MAXPEOPLE, first.rng() | 0)) throw new Error("engine.wasm: no memory for the vehicles");
  const base = x.ptr(1), num = (id: number) => engine.f64(base + id * SIZE, 21), int = (id: number) => engine.i32(base + id * SIZE + 168, 16);
  const place = (id: number, path: Edge[], d: number) => { engine.i32(x.ptr(0), path.length).set(path.map((e) => e.id)); x.place(id, path.length, d); };
  const ref = (n: number) => (n < 0 ? null : cars[n]);
  function read(id: number) {
    const c = cars[id], f = num(id), n = int(id);
    for (let k = 0; k < NUM.length; k++) c[NUM[k]] = f[k];
    c.node = nodeList[n[I.node]]; c.lane = n[I.lane]; c.i = n[I.i]; c.why = n[I.why];
    c.passing = ref(n[I.passing]); c.yieldTo = ref(n[I.yieldTo]); c.giveWay = ref(n[I.giveWay]); c.jamBy = ref(n[I.jamBy]);
    c.jam = !!n[I.jam]; c.jamSeen = !!n[I.jamSeen]; c.merging = !!n[I.merging];
    if (!n[I.on]) { c.path = null; seen[id] = 0; }
    else if (seen[id] !== n[I.pathId]) { seen[id] = n[I.pathId]; c.path = Array.from(engine.i32(x.path_ptr(id), n[I.plen]), (e) => allEdges[e]); }
  }
  for (const c of cars) {
    const f = num(c.id), n = int(c.id); f[0] = c.k; f[LEN] = c.kind.len; f[HALFW] = c.kind.half;
    n[I.node] = c.node.id; n[I.passing] = n[I.yieldTo] = n[I.giveWay] = n[I.jamBy] = -1;
    if (c.path) { place(c.id, c.path, c.d); seen[c.id] = int(c.id)[I.pathId]; }
  }
  return {
    kind: "wasm", cars, traffic, rng: () => x.rng() >>> 0,
    step(dt, now, people) {
      const np = Math.min(MAXPEOPLE, people.length), P = engine.f64(x.ptr(2), np * 2);
      for (let i = 0; i < np; i++) { P[i * 2] = people[i].x; P[i * 2 + 1] = people[i].z; }
      x.step(dt, now, np);
      for (let id = 0; id < count; id++) read(id);
      const C = engine.i32(x.ptr(4), 9); COUNT.forEach((k, i) => { traffic[k] = C[i]; }); traffic.seconds += dt;
      for (const which of [0, 1]) for (let r = 0; r < C[7 + which]; r++) {
        const [a, b, ax, az, e, e2, why, why2] = engine.f64(x.ptr(3) + (which * EVMAX + r) * 64, 8), at = (id: number, e: number, why: number) => ({ ...cars[id], x: ax, z: az, path: [allEdges[e]], i: 0, why });
        if (which) traffic.log.push(hitRow(at(a, e, why), at(b, e2, why2))); else traffic.jams.push(jamRow(at(a, e, why), b < 0 ? null : at(b, e, why2)));
      }
    },
    place(c, path, d) { place(c.id, path, d); read(c.id); c.path = path; },   // the caller's own array, so it can see whether the vehicle is still on it
    hold(c, until) { num(c.id)[18] = until; c.holdUntil = until; },
  };
}
