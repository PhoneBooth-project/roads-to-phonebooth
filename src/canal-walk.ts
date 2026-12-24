// ---------- the walk beside Khlong Phadung Krung Kasem: MRT Hua Lamphong to the bar with the water next to you
// The game starts with it. The way itself comes from the weights in canal.ts, like every other walk.
import { route, pathLen } from "./route";
import { beside, CANAL } from "./canal";
import { state, trip } from "./state";
import { toast } from "./toast";
import { hero, bar, setPath, setTour } from "./hero";
import { setView, paintModes, headingIs } from "./view";
import { leaveBus, tripOk } from "./transit";

const path = tripOk ? route(trip.from, bar.node, "walk") : null;

/** Metres of the walk, and metres of it beside the canal. null when the map has no such way. */
export const canalWalk = path && { path, m: Math.round(pathLen(path)), water: Math.round(pathLen(path.filter(beside))) };
export function startCanalWalk() {
  if (!canalWalk) return;
  leaveBus(); trip.stage = "off"; for (const li of trip.steps) li.classList.remove("on");
  setTour(false); state.car = null; hero.mode = "walk"; paintModes();
  hero.x = trip.from.x; hero.z = trip.from.z; hero.node = trip.from; hero.auto = true;
  setPath(hero, canalWalk.path, bar.n); hero.ang = Math.atan2(canalWalk.path[0].ux, canalWalk.path[0].uz); headingIs(hero.ang); setView("drone");
  toast(`เดินเลียบ${CANAL}จาก MRT หัวลำโพง ${(canalWalk.m / 1000).toFixed(1)} กม.`);
}
