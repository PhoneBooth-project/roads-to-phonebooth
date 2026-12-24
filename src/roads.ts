// ---------- roads: width and lanes. Lanes come from the map where it has them; the rest is a guess by road class
// The numbers are written onto the roads of city.json themselves (w, L, len, H: see Road in types.ts).
import { city } from "./city";

export const MAINRE = /^(motorway|trunk|primary|secondary|tertiary)/, LANE = 3.1;
for (const r of city.roads) {
  const cls = r.k.replace("_link", ""), link = /_link$/.test(r.k);
  if (r.d) {
    const byClass: Record<string, number> = { primary: r.one ? 3 : 4, secondary: r.one ? 2 : 2, trunk: 2, motorway: 2 };
    const guess = link ? 1 : byClass[cls] || (r.one ? 1 : 2);
    const lanes = r.lanes || guess;
    r.L = Math.max(1, r.one ? lanes : Math.floor(lanes / 2));                // lanes one way
    r.w = Math.max((r.one ? r.L : r.L * 2) * LANE, MAINRE.test(cls) ? 7 : 5);
  } else r.w = r.k === "pedestrian" ? 5 : r.k === "service" ? 4 : 2.4;
  if (r.b) { r.len = 0; for (let i = 0; i < r.p.length - 1; i++) r.len += Math.hypot(r.p[i + 1][0] - r.p[i][0], r.p[i + 1][1] - r.p[i][1]); r.H = Math.min(1.7, r.len * 0.07); }   // a bridge rises in the middle (height assumed)
}
export const carRoads = city.roads.filter((r) => r.d), footWays = city.roads.filter((r) => !r.d), lanes = footWays.filter((r) => r.k === "service");
