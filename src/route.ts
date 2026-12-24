// Finding the way through the street network: for people, bicycles and cars.
import type { Node, Edge, RouteKind, Router } from "./types";
import { nodeList, allEdges } from "./network";
import { engine, costOf } from "./engine";


export function routeJS(src: Node, dst: Node, kind: RouteKind, cost = costOf) {   // kind: car | walk | bike; `cost`: another way to count a street piece (canal-walk.ts). The reference: wasm/engine.c is this, step for step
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
      const nd = d + cost(e, kind);
      if (nd < dist[e.b.id]) { dist[e.b.id] = nd; prev[e.b.id] = e; push([nd, e.b.id]); }
    }
  }
  if (!prev[dst.id]) return null;
  const path = []; for (let e = prev[dst.id]; e; e = prev[e.a.id]) path.push(e);
  return path.reverse();
}
export const pathLen = (p: Edge[]) => p.reduce((n, e) => n + e.len, 0);
// The route finder runs in WebAssembly (engine.ts). If that cannot load, the same code in TypeScript takes over
const KIND: Record<RouteKind, number> = { walk: 0, bike: 1, car: 2 };
export const routeWasm: Router | null = engine.x && ((src, dst, kind) => { const n = engine.x!.route(src.id, dst.id, KIND[kind]); if (n < 0) return null; const out = engine.i32(engine.x!.ptr(0), n), p = new Array<Edge>(n); for (let i = 0; i < n; i++) p[i] = allEdges[out[i]]; return p; });
export const route: Router = routeWasm || routeJS;
