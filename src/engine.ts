// ---------- engine.wasm: loads it and hands it the world. Routes (route.ts) and traffic (traffic-wasm.ts) run in it.
// The world goes in as one block of numbers: a header, then the sections named in SEC, each on a multiple of 8 bytes.
import type { Edge, Junction, Node, RouteKind } from "./types";
import { nodeList, allEdges, carNodes } from "./network";
import { junctions, GREEN, ALLRED } from "./junctions";
import { LANE } from "./roads";
import { gatesIn, gatesOut } from "./gates";
import { footWeight } from "./canal";

/** What engine.wasm offers (wasm/engine.c). ptr: 0 the last route, 1 the vehicles, 2 the people, 3 the event rows, 4 the counters */
interface EngineExports {
  memory: WebAssembly.Memory;
  alloc(bytes: number): number;
  init(at: number): number;
  route(src: number, dst: number, kind: number): number;
  cars_init(n: number, maxPeople: number, seed: number): number;
  place(id: number, edges: number, d: number): void;
  step(dt: number, now: number, people: number): void;
  ptr(what: number): number;
  path_ptr(id: number): number;
  rng(): number;
}

/** What a street piece costs a route: seconds for a car, metres on foot (steps count more, the canal bank less). */
export const costOf = (e: Edge, kind: RouteKind) => (kind === "car" ? e.len / e.v : e.len * footWeight(e) * (e.road.k === "steps" ? (kind === "bike" ? 30 : 1.5) : 1));

const MAGIC = 0x31424850;
function packWorld() {
  const boxId = new Map<Junction, number>(junctions.map((b, i) => [b, i])), ids = (l: Node[]) => Int32Array.from(l, (n) => n.id);
  const E = (f: (e: Edge) => number) => Float64Array.from(allEdges, f), Ei = (f: (e: Edge) => number) => Int32Array.from(allEdges, f);
  const net = (k: "walk" | "car") => { const off = new Int32Array(nodeList.length + 1), adj: number[] = []; nodeList.forEach((n, i) => { off[i] = adj.length; for (const e of n[k]) adj.push(e.id); }); off[nodeList.length] = adj.length; return [off, Int32Array.from(adj)]; };
  const parts = [   // the order is the SEC table in engine.c
    Float64Array.of(LANE, GREEN, ALLRED),
    Ei((e) => e.a.id), Ei((e) => e.b.id), Ei((e) => e.road.L || 1), Ei((e) => (e.road.one ? 1 : 0)), Ei((e) => e.ph ?? -1), E((e) => e.len), E((e) => e.ux), E((e) => e.uz), E((e) => Math.atan2(e.ux, e.uz)), E((e) => e.v),
    Float64Array.from(nodeList, (n) => n.x), Float64Array.from(nodeList, (n) => n.z), Int32Array.from(nodeList, (n) => (n.box ? boxId.get(n.box)! : -1)),
    ...net("walk"), ...net("car"), E((e) => costOf(e, "walk")), E((e) => costOf(e, "bike")), E((e) => costOf(e, "car")),
    Int32Array.from(junctions, (b) => (b.sig ? 1 : 0)), Int32Array.from(junctions, (b) => b.ph.length), Int32Array.from(junctions.flatMap((b) => [0, 1, 2, 3].map((i) => b.ph[i] ?? -1))), Float64Array.from(junctions, (b) => b.off),
    ids(carNodes), ids(gatesIn), ids(gatesOut),
  ];
  let at = 8 + parts.length * 8; const head = [MAGIC, parts.length];
  for (const p of parts) { head.push(at, p.length); at += (p.byteLength + 7) & ~7; }
  const all = new Uint8Array(at); all.set(new Uint8Array(Int32Array.from(head).buffer));
  parts.forEach((p, i) => all.set(new Uint8Array(p.buffer), head[2 + i * 2]));
  return all;
}

export const engine = {
  x: null as EngineExports | null, bytes: 0, why: "",
  /** Views into the engine's memory. They go dead when that memory grows, so they are made again on every use */
  i32: (at: number, n: number) => new Int32Array(engine.x!.memory.buffer, at, n),
  f64: (at: number, n: number) => new Float64Array(engine.x!.memory.buffer, at, n),
};
try {
  if (new URLSearchParams(location.search).get("engine") === "js") throw new Error("?engine=js");   // asks for the TypeScript reference
  const res = await fetch(new URL("engine.wasm", import.meta.url)); if (!res.ok) throw new Error("engine.wasm " + res.status);
  const buf = await res.arrayBuffer(), { instance } = await WebAssembly.instantiate(buf, {}), x = instance.exports as unknown as EngineExports;   // the cast: WebAssembly exports carry no types
  const world = packWorld(), at = x.alloc(world.length); if (!at) throw new Error("no memory");
  new Uint8Array(x.memory.buffer, at, world.length).set(world);
  const bad = x.init(at); if (bad) throw new Error("engine.wasm init " + bad);
  engine.x = x; engine.bytes = buf.byteLength;
} catch (e) { engine.why = String((e as Error).message || e); }
