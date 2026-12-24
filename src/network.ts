// ---------- the street network: one node per map point, one edge each way
// Also here: the grid that finds the street piece nearest to a point (nearSeg), and the height of the ground (bridges).
import type { Pt, Node, Edge, NearHit } from "./types";
import { city } from "./city";
import { clamp, HALF } from "./util";

const nodes = new Map<string, Node>();
export const nodeList: Node[] = [], segs: Edge[] = [], allEdges: Edge[] = [];
const nodeAt = (p: Pt) => {
  const k = p[0] + "," + p[1]; let n = nodes.get(k);
  if (!n) { n = { id: nodeList.length, x: p[0], z: p[1], walk: [], car: [] }; nodes.set(k, n); nodeList.push(n); }
  return n;
};
const CARV = (k: string) => (/_link$/.test(k) ? 8 : /^(motorway|trunk|primary|secondary)/.test(k) ? 12 : /^tertiary/.test(k) ? 10 : 6.5);   // metres a second
{ // a street point right in front of our shop, so a walk ends at the door and not at the next corner. The line itself does not change
  const shop = city.places.find((p) => p.k === "ours");
  let bd = 60, at: { p: Pt[]; i: number; q: Pt } | null = null;
  if (shop) for (const r of city.roads) if (r.f !== 0) for (let i = 0; i + 1 < r.p.length; i++) {
    const [ax, az] = r.p[i], dx = r.p[i + 1][0] - ax, dz = r.p[i + 1][1] - az, l2 = dx * dx + dz * dz; if (!l2) continue;
    const t = clamp(((shop.at[0] - ax) * dx + (shop.at[1] - az) * dz) / l2, 0, 1), q: Pt = [ax + dx * t, az + dz * t], d = Math.hypot(q[0] - shop.at[0], q[1] - shop.at[1]);
    if (d < bd) { bd = d; at = { p: r.p, i, q }; }
  }
  if (at && Math.min(Math.hypot(at.q[0] - at.p[at.i][0], at.q[1] - at.p[at.i][1]), Math.hypot(at.q[0] - at.p[at.i + 1][0], at.q[1] - at.p[at.i + 1][1])) > 3) at.p.splice(at.i + 1, 0, at.q);
}
for (const r of city.roads) {
  let along = 0;
  for (let i = 0; i < r.p.length - 1; i++) {
    const a = nodeAt(r.p[i]), b = nodeAt(r.p[i + 1]); if (a === b) continue;
    const len = Math.hypot(b.x - a.x, b.z - a.z), v = CARV(r.k), s0 = along; along += len;
    const mk = (a: Node, b: Node, sa: number, sb: number) => { const e: Edge = { id: allEdges.length, a, b, len, road: r, ux: (b.x - a.x) / len, uz: (b.z - a.z) / len, v, sa, sb }; allEdges.push(e); return e; };
    const ab = mk(a, b, s0, along), ba = mk(b, a, along, s0);
    segs.push(ab);
    if (r.f !== 0) { a.walk.push(ab); b.walk.push(ba); }
    if (r.c) { a.car.push(ab); (b.inc || (b.inc = [])).push(ab); if (!r.one) { b.car.push(ba); (a.inc || (a.inc = [])).push(ba); } (a.nb || (a.nb = new Set())).add(b); (b.nb || (b.nb = new Set())).add(a); }
  }
}
export const CELL = 40, cellOf = (v: number) => Math.floor((v + HALF + 200) / CELL), segGrid = new Map<number, Edge[]>();
export const put = <T>(grid: Map<number, T[]>, x1: number, z1: number, x2: number, z2: number, item: T) => {
  for (let i = cellOf(Math.min(x1, x2)); i <= cellOf(Math.max(x1, x2)); i++) for (let j = cellOf(Math.min(z1, z2)); j <= cellOf(Math.max(z1, z2)); j++) {
    const k = i * 1000 + j; let l = grid.get(k); if (!l) grid.set(k, (l = [])); l.push(item);
  }
};
for (const s of segs) put(segGrid, s.a.x, s.a.z, s.b.x, s.b.z, s);
export const NS: { seg: Edge | null; d: number; x: number; z: number } = { seg: null, d: 0, x: 0, z: 0 };
export function nearSeg(x: number, z: number, reach: number, test?: (s: Edge) => unknown, score?: (s: Edge, d: number) => number): NearHit | null {   // the closest street piece; `score` lets wide roads win over a nearer narrow path
  let best = Infinity; NS.seg = null;
  for (let i = cellOf(x - reach); i <= cellOf(x + reach); i++) for (let j = cellOf(z - reach); j <= cellOf(z + reach); j++) {
    const l = segGrid.get(i * 1000 + j); if (!l) continue;
    for (const s of l) {
      if (test && !test(s)) continue;
      const t = clamp(((x - s.a.x) * s.ux + (z - s.a.z) * s.uz) / s.len, 0, 1), px = s.a.x + (s.b.x - s.a.x) * t, pz = s.a.z + (s.b.z - s.a.z) * t, d = Math.hypot(x - px, z - pz);
      const sc = score ? score(s, d) : d;
      if (sc < best && d <= reach) { best = sc; NS.seg = s; NS.d = d; NS.x = px; NS.z = pz; }
    }
  }
  return NS.seg ? (NS as NearHit) : null;   // the cast: seg was checked on this very line
}
export const edgeY = (e: Edge, t: number) => (e.road.H ? e.road.H * Math.sin((Math.PI * clamp(e.sa + (e.sb - e.sa) * t, 0, e.road.len)) / e.road.len) : 0);
const onBridge = (s: Edge) => s.road.b;
export function heightAt(x: number, z: number) {   // how high the ground is here: only bridges rise
  const s = nearSeg(x, z, 14, onBridge, (s, d) => d - s.road.w / 2); if (!s || s.d > s.seg.road.w / 2 + (s.seg.road.d ? 2.6 : 0.4)) return 0;
  const e = s.seg; return edgeY(e, clamp(((x - e.a.x) * e.ux + (z - e.a.z) * e.uz) / e.len, 0, 1));
}
{ // people stay on the part of the network that hangs together around the market
  const start = nodeList.reduce((a, n) => (n.walk.length && Math.hypot(n.x, n.z) < Math.hypot(a.x, a.z) ? n : a), { x: 1e9, z: 1e9 } as Node), todo = [start]; start.main = true;   // the cast: a far-away stand-in that any real node beats
  while (todo.length) { const n = todo.pop()!; for (const e of n.walk) if (!e.b.main) { e.b.main = true; todo.push(e.b); } }
}
export const walkNodes = nodeList.filter((n) => n.main), carNodes = nodeList.filter((n) => n.car.length);
export const isWalk = (s: Edge) => s.road.f !== 0 && s.a.main;
export function nearestNode(x: number, z: number) {
  const s = nearSeg(x, z, 80, isWalk);
  if (s) return Math.hypot(s.seg.a.x - x, s.seg.a.z - z) < Math.hypot(s.seg.b.x - x, s.seg.b.z - z) ? s.seg.a : s.seg.b;
  return walkNodes.reduce((a, n) => (Math.hypot(n.x - x, n.z - z) < Math.hypot(a.x - x, a.z - z) ? n : a));
}
