// ---------- the walk beside Khlong Phadung Krung Kasem: MRT Hua Lamphong to the bar with the water next to you
// Worked out from the map: streets and paths close to the canal's line count as shorter, so the way keeps to the water.
import type { Edge } from "./types";
import { city } from "./city";
import { routeJS, pathLen } from "./route";
import { costOf } from "./engine";
import { state, trip } from "./state";
import { toast } from "./toast";
import { hero, bar, setPath, setTour } from "./hero";
import { setView, paintModes, headingIs } from "./view";
import { leaveBus, tripOk } from "./transit";

const NAME = "คลองผดุงกรุงเกษม", NEAR = 35, lines = city.canals.filter((c) => c.n === NAME).map((c) => c.p);   // NEAR: metres from the middle of the canal, about a bank and a street
function fromCanal(x: number, z: number) {
  let best = Infinity;
  for (const l of lines) for (let i = 1; i < l.length; i++) {
    const [ax, az] = l[i - 1], dx = l[i][0] - ax, dz = l[i][1] - az, t = Math.min(1, Math.max(0, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1)));
    best = Math.min(best, Math.hypot(x - ax - dx * t, z - az - dz * t));
  }
  return best;
}
const known = new Map<Edge, boolean>();
const beside = (e: Edge) => { let b = known.get(e); if (b === undefined) known.set(e, (b = fromCanal(e.a.x, e.a.z) < NEAR && fromCanal(e.b.x, e.b.z) < NEAR)); return b; };
const path = tripOk && lines.length ? routeJS(trip.from, bar.node, "walk", (e) => costOf(e, "walk") * (beside(e) ? (e.road.d ? 0.5 : 0.4) : 1)) : null;   // a footpath on the bank before the street beside it

/** Metres of the walk, and metres of it beside the canal. null when the map has no such way. */
export const canalWalk = path && { path, m: Math.round(pathLen(path)), water: Math.round(pathLen(path.filter(beside))) };
export function startCanalWalk() {
  if (!canalWalk) return;
  leaveBus(); trip.stage = "off"; for (const li of trip.steps) li.classList.remove("on");
  setTour(false); state.car = null; hero.mode = "walk"; paintModes();
  hero.x = trip.from.x; hero.z = trip.from.z; hero.node = trip.from; hero.auto = true;
  setPath(hero, canalWalk.path, bar.n); hero.ang = Math.atan2(canalWalk.path[0].ux, canalWalk.path[0].uz); headingIs(hero.ang); setView("drone");
  toast(`เดินเลียบ${NAME}จาก MRT หัวลำโพง ${(canalWalk.m / 1000).toFixed(1)} กม.`);
}
