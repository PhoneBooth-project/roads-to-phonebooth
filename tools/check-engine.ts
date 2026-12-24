// Proves that the traffic in engine.wasm and its reference in src/traffic.ts are the same program: same start, same ticks, and
// after every tick every number of every vehicle must be equal, bit for bit. No browser needed.
//   bun run check                 10 simulated minutes at 40, 80 and 160 vehicles, and 3,000 routes
//   bun run check 60 200          60 minutes at 200 vehicles
const web = import.meta.dir + "/../web/", wasm = import.meta.dir + "/../wasm/";
const el: any = { classList: { add() {} } };   // the little of a page that the map and the street modules touch when they load
Object.assign(globalThis, { innerWidth: 1440, innerHeight: 900, location: { search: "" }, document: { querySelector: () => el, querySelectorAll: () => [] }, addEventListener() {},
  fetch: async (u: URL) => { const f = u.pathname.split("/").pop()!; return new Response(Bun.file((f.endsWith(".wasm") ? wasm : web) + f)); } });
const { engine } = await import("../src/engine"), { route, routeJS, routeWasm } = await import("../src/route"), { walkNodes, carNodes } = await import("../src/network");
const { jsTraffic } = await import("../src/traffic"), { wasmTraffic } = await import("../src/traffic-wasm");
if (!engine.x || !routeWasm) { console.log("engine.wasm did not load: " + engine.why); process.exit(1); }
const args = process.argv.slice(2).map(Number), minutes = args[0] || 10, fleets = args[1] ? [args[1]] : [40, 80, 160];
let s = 7; const r = () => (s = (s * 48271) % 2147483647) / 2147483647, any = <T>(l: T[]) => l[Math.floor(r() * l.length)];
const fail = (m: string): never => { console.log("FAIL  " + m); process.exit(1); };

let found = 0;
for (let k = 0; k < 3000; k++) {
  const kind = (["walk", "bike", "car"] as const)[k % 3], l = kind === "car" ? carNodes : walkNodes, a = any(l), b = k % 100 ? any(l) : a, p = routeJS(a, b, kind), q = routeWasm(a, b, kind);
  if ((p && p.map((e) => e.id).join()) !== (q && q.map((e) => e.id).join())) fail(`route ${kind} ${a.id} to ${b.id}`);
  if (p) found++;
}
console.log(`routes: 3000 equal, ${found} found`);

const REF = ["passing", "yieldTo", "giveWay", "jamBy", "node"] as const, SAME = ["x", "z", "ang", "v", "off", "d", "i", "lane", "ix", "iz", "ux", "uz", "laneAt", "backing", "giveT", "jamT", "stuckT", "odo", "odoMark", "holdUntil", "why", "jam", "jamSeen", "merging"] as const;
const COUNT = ["overtakes", "laneChanges", "hits", "hitPairs", "respawns", "backups", "trips"] as const;
for (const n of fleets) {
  const A = jsTraffic(n, 376), B = wasmTraffic(n, 376), dts = [0.05, 0.05, 0.016, 0.033, 0.05, 0.1];
  const people = Array.from({ length: 17 }, () => { const at = any(carNodes); return { x: at.x, z: at.z, node: at }; });
  let now = 0, ta = 0, tb = 0, ticks = 0, moving = 0;
  for (; now < minutes * 60000; ticks++) {
    const dt = dts[ticks % dts.length]; now += dt * 1000;
    if (ticks % 40 === 0) for (const p of people) { const e = any(p.node.car) || any(any(carNodes).car); p.node = e.b; p.x = e.b.x + 3 * r(); p.z = e.b.z + 3 * r(); }   // people step onto the road and away again
    if (ticks % 3000 === 1500) { const c = any(A.cars), p = route(any(carNodes), any(carNodes), "car"); if (p && A.cars.every((o) => o === c || !o.path || Math.hypot(o.x - p[0].a.x, o.z - p[0].a.z) > 20)) { A.place(c, p, 0.5); B.place(B.cars[c.id], p, 0.5); A.hold(c, now + 3000); B.hold(B.cars[c.id], now + 3000); } }   // what the bus trip does
    const t0 = performance.now(); A.step(dt, now, people); const t1 = performance.now(); B.step(dt, now, people); tb += performance.now() - t1; ta += t1 - t0;
    for (let i = 0; i < n; i++) {
      const a = A.cars[i], b = B.cars[i], at = () => `${n} vehicles, tick ${ticks}, vehicle ${i}: `;
      for (const k of SAME) if (a[k] !== b[k]) fail(at() + `${k} ${a[k]} against ${b[k]}`);
      for (const k of REF) if (a[k]?.id !== b[k]?.id) fail(at() + `${k} ${a[k]?.id} against ${b[k]?.id}`);
      if (!a.path !== !b.path || (a.path && (a.path.length !== b.path!.length || a.path[a.i] !== b.path![b.i] || a.path[a.path.length - 1] !== b.path![a.path.length - 1]))) fail(at() + "path");
      if (a.v > 1) moving++;
    }
    for (const k of COUNT) if (A.traffic[k] !== B.traffic[k]) fail(`${n} vehicles, tick ${ticks}: ${k} ${A.traffic[k]} against ${B.traffic[k]}`);
    if (A.rng() !== B.rng()) fail(`${n} vehicles, tick ${ticks}: random numbers`);
  }
  const t = B.traffic;
  console.log(`${n} vehicles, ${minutes} min, ${ticks} ticks: equal. overlaps ${t.hits}, trips ${t.trips}, overtakes ${t.overtakes}, backed up ${t.backups}, gave up ${t.respawns}, moving ${Math.round((100 * moving) / ticks / n)} %. ms a tick: TypeScript ${(ta / ticks).toFixed(3)}, WebAssembly ${(tb / ticks).toFixed(3)}`);
}
process.exit(0);
export {};
