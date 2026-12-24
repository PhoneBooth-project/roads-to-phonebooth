// ---------- the small map (north is up)
// Also here: the line of text that says where the hero is (hud).
import type { Pt } from "./types";
import { $ } from "./dom";
import { city } from "./city";
import { BOX } from "./util";
import { MAINRE, carRoads, footWays } from "./roads";
import { nearSeg } from "./network";
import { actors } from "./people";
import { state } from "./state";
import { toastTick } from "./toast";
import { cars } from "./vehicles";
import { hero, bar } from "./hero";
import { guide } from "./guide";
import { TR, BUS } from "./transit";

const mini = $<HTMLCanvasElement>("#mini"), mctx = mini.getContext("2d")!, MOX = 60 - BOX[0], MOZ = 60 - BOX[1], base = document.createElement("canvas");
{
  base.width = BOX[2] - BOX[0] + 120; base.height = BOX[3] - BOX[1] + 120; const c = base.getContext("2d")!;
  c.fillStyle = "#e8ebe2"; c.fillRect(0, 0, base.width, base.height); c.translate(MOX, MOZ);
  const fill = (polys: Pt[][], color: string) => { c.fillStyle = color; for (const p of polys) { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fill(); } };
  const line = (list: { p: Pt[]; w?: number }[], color: string, w?: number) => { c.strokeStyle = color; c.lineCap = c.lineJoin = "round"; for (const r of list) { c.lineWidth = (w || r.w)!; c.beginPath(); r.p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.stroke(); } };
  fill(city.grounds.filter((g) => g.c === "g").map((g) => g.p).concat(city.parks), "#bcdba6"); fill(city.water.map((w) => w.p), "#6fb3c8");
  line(city.canals.filter((k) => k.k === "canal" || k.k === "river"), "#6fb3c8", 14);
  fill(city.buildings.map((b) => b.p), "#cfc9bc"); line(footWays, "#f7f4ea", 3); line(carRoads, "#ffffff"); line(carRoads.filter((r) => MAINRE.test(r.k)), "#f3d98a");
}
{ // public transport on the small map
  const c = base.getContext("2d")!; c.setTransform(1, 0, 0, 1, MOX, MOZ); c.lineCap = c.lineJoin = "round";
  const line = (list: Pt[][], color: string, w: number, dash?: number[]) => { c.strokeStyle = color; c.lineWidth = w; c.setLineDash(dash || []); for (const p of list) { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.stroke(); } c.setLineDash([]); };
  line(TR.rail || [], "#6b5d4f", 2); line(TR.subway || [], "#1e4f9c", 5, [14, 10]);
  if (BUS) { line([BUS.line], "#f08a24", 6); c.fillStyle = "#fff"; c.strokeStyle = "#f08a24"; c.lineWidth = 3; for (const p of BUS.stops) { c.beginPath(); c.arc(p.at[0], p.at[1], 7, 0, 7); c.fill(); c.stroke(); } }
  c.fillStyle = "#1e4f9c"; for (const p of TR.stations || []) { c.beginPath(); c.arc(p.at[0], p.at[1], 11, 0, 7); c.fill(); }
}
export function drawMini() {
  const dpr = Math.min(devicePixelRatio, 2), W = mini.clientWidth * dpr; if (!W) return;
  if (mini.width !== W) mini.width = mini.height = W;
  const f = state.car || hero, win = state.view === "map" ? 900 : 300, k = W / win, sx = f.x + MOX - win / 2, sz = f.z + MOZ - win / 2;
  mctx.fillStyle = "#e8ebe2"; mctx.fillRect(0, 0, W, W); mctx.drawImage(base, sx, sz, win, win, 0, 0, W, W);
  const dot = (o: { x: number; z: number }, r: number, color: string) => { mctx.fillStyle = color; mctx.beginPath(); mctx.arc((o.x - f.x + win / 2) * k, (o.z - f.z + win / 2) * k, r * dpr, 0, 7); mctx.fill(); };
  for (const c of cars) if (c.path) dot(c, 2, "#4c5a52");
  for (const a of actors) if (a !== hero) dot(a, 2.4, "#e5483b");
  if (hero.path) { mctx.strokeStyle = "#2b7de9"; mctx.lineWidth = 2.5 * dpr; mctx.beginPath(); mctx.moveTo((hero.x - f.x + win / 2) * k, (hero.z - f.z + win / 2) * k); for (const e of hero.path.slice(hero.i)) mctx.lineTo((e.b.x - f.x + win / 2) * k, (e.b.z - f.z + win / 2) * k); mctx.stroke(); }
  if (guide.line.length > 1) { mctx.strokeStyle = "#e0a100"; mctx.lineWidth = 3 * dpr; mctx.lineJoin = "round"; mctx.beginPath(); guide.line.forEach((p, i) => { const x = (p[0] - f.x + win / 2) * k, z = (p[1] - f.z + win / 2) * k; if (i) mctx.lineTo(x, z); else mctx.moveTo(x, z); }); mctx.stroke(); }
  { // the bar: on its place, or at the edge of the map in its direction
    const dx = (bar.at[0] - f.x) * k, dz = (bar.at[1] - f.z) * k, far = Math.max(Math.abs(dx), Math.abs(dz)) / (W / 2 - 11 * dpr), q = far > 1 ? 1 / far : 1;
    mctx.fillStyle = "#0b5d3b"; mctx.strokeStyle = "#ffc933"; mctx.lineWidth = 3 * dpr; mctx.beginPath(); mctx.arc(W / 2 + dx * q, W / 2 + dz * q, 6 * dpr, 0, 7); mctx.fill(); mctx.stroke();
  }
  mctx.save(); mctx.translate((hero.x - f.x + win / 2) * k, (hero.z - f.z + win / 2) * k); mctx.rotate(Math.atan2(Math.sin(hero.ang), -Math.cos(hero.ang)));
  mctx.fillStyle = "#1f5fbf"; mctx.strokeStyle = "#fff"; mctx.lineWidth = 2 * dpr; mctx.beginPath(); mctx.moveTo(0, -8 * dpr); mctx.lineTo(6 * dpr, 6 * dpr); mctx.lineTo(0, 3 * dpr); mctx.lineTo(-6 * dpr, 6 * dpr); mctx.closePath(); mctx.stroke(); mctx.fill(); mctx.restore();
}
let hudAt = 0;
export function hud(now: number) {
  if (now - hudAt < 250) return; hudAt = now;
  const s = nearSeg(hero.x, hero.z, 45, (s) => s.road.n), near = city.places.map((p): [number, string] => [Math.hypot(p.at[0] - hero.x, p.at[1] - hero.z), p.n]).sort((a, b) => a[0] - b[0])[0];
  const text = [s && s.seg.road.n, near && near[0] < 90 && "ใกล้ " + near[1]].filter(Boolean).join(" · ") || "นางเลิ้ง";
  $("#where span").textContent = text; $("#s-where").textContent = text;
  $("#s-dist").textContent = hero.dist < 1000 ? Math.round(hero.dist) + " ม." : (hero.dist / 1000).toFixed(2) + " กม."; $("#s-speed").textContent = (hero.v * 3.6).toFixed(1);
  toastTick(now);
}
