// Finding the way through the street network: for people, bicycles and cars.
import type { Node, Edge, RouteKind, Router } from "./types";
import { nodeList, allEdges } from "./network";

/** What engine.wasm offers (wasm/engine.c). `ptr(what, k)` gives the address of one of its tables. */
interface EngineExports {
  memory: WebAssembly.Memory;
  setup(nodes: number, edges: number, walkSlots: number, carSlots: number): number;
  ptr(what: number, k: number): number;
  route(src: number, dst: number, kind: number): number;
}

export function routeJS(src: Node, dst: Node, kind: RouteKind) {   // kind: car | walk | bike. The reference: wasm/engine.c is this, step for step
  const n = nodeList.length, dist = new Float64Array(n).fill(Infinity), prev = new Array<Edge | null>(n).fill(null), heap = [[0, src.id]], out = kind === "car" ? "car" : "walk";
  dist[src.id] = 0;
  const push = (v: number[]) => { let i = heap.push(v) - 1; while (i > 0) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => {
    const top = heap[0], last = heap.pop();
    if (heap.length) { heap[0] = last!; let i = 0; for (;;) { let m = i; const l = 2 * i + 1, r = l + 1; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } }
    return top;
  };
  while (heap.length) {
    const [d, u] = pop();
    if (d > dist[u]) continue;
    if (u === dst.id) break;
    for (const e of nodeList[u][out]) {
      const nd = d + (kind === "car" ? e.len / e.v : e.len * (e.road.k === "steps" ? (kind === "bike" ? 30 : 1.5) : 1));
      if (nd < dist[e.b.id]) { dist[e.b.id] = nd; prev[e.b.id] = e; push([nd, e.b.id]); }
    }
  }
  if (!prev[dst.id]) return null;
  const path = []; for (let e = prev[dst.id]; e; e = prev[e.a.id]) path.push(e);
  return path.reverse();
}
export const pathLen = (p: Edge[]) => p.reduce((n, e) => n + e.len, 0);
// The route finder runs in WebAssembly (engine.wasm, built from wasm/engine.c). If it cannot load, the same code in JS takes over
export let route: Router = routeJS, routeWasm: Router | null = null; export const engine = { kind: "js", bytes: 0, why: "" };
try {
  const res = await fetch("engine.wasm"); if (!res.ok) throw new Error("engine.wasm " + res.status);
  const buf = await res.arrayBuffer(), { instance } = await WebAssembly.instantiate(buf, {}), ex = instance.exports as unknown as EngineExports;   // the cast: WebAssembly exports carry no types
  const KIND: Record<string, number> = { walk: 0, bike: 1, car: 2 }, nets = ["walk", "car"] as const, slots = nets.map((k) => nodeList.reduce((n, o) => n + o[k].length, 0));
  if (!ex.setup(nodeList.length, allEdges.length, slots[0], slots[1])) throw new Error("no memory");
  const I32 = (p: number, n: number) => new Int32Array(ex.memory.buffer, p, n), F64 = (p: number, n: number) => new Float64Array(ex.memory.buffer, p, n);
  I32(ex.ptr(0, 0), allEdges.length).set(allEdges.map((e) => e.b.id)); I32(ex.ptr(1, 0), allEdges.length).set(allEdges.map((e) => e.a.id));
  nets.forEach((k, i) => { const off = I32(ex.ptr(2, i), nodeList.length + 1), adj = I32(ex.ptr(3, i), slots[i]); let at = 0; nodeList.forEach((n, j) => { off[j] = at; for (const e of n[k]) adj[at++] = e.id; }); off[nodeList.length] = at; });
  for (const kind in KIND) F64(ex.ptr(4, KIND[kind]), allEdges.length).set(allEdges.map((e) => (kind === "car" ? e.len / e.v : e.len * (e.road.k === "steps" ? (kind === "bike" ? 30 : 1.5) : 1))));   // the very same numbers routeJS adds up
  const out = I32(ex.ptr(5, 0), nodeList.length);
  routeWasm = (src, dst, kind) => { const n = ex.route(src.id, dst.id, KIND[kind]); if (n < 0) return null; const p = new Array<Edge>(n); for (let i = 0; i < n; i++) p[i] = allEdges[out[i]]; return p; };
  route = routeWasm; engine.kind = "wasm"; engine.bytes = buf.byteLength;
} catch (e) { engine.why = String((e as Error).message || e); }
