// ---------- walking beside Khlong Phadung Krung Kasem, and not through the railway station
// Every walk is worked out with these weights, so the way keeps to the water where it can.
import type { Edge } from "./types";
import { city } from "./city";

export const CANAL = "คลองผดุงกรุงเกษม";
const NEAR = 35, STATION = "ทางรับส่งผู้โดยสาร", lines = city.canals.filter((c) => c.n === CANAL).map((c) => c.p);   // NEAR: metres from the middle of the canal, about a bank and a street. STATION: the drive in front of the platforms, behind the station's fence
function fromCanal(x: number, z: number) {
  let best = Infinity;
  for (const l of lines) for (let i = 1; i < l.length; i++) {
    const [ax, az] = l[i - 1], dx = l[i][0] - ax, dz = l[i][1] - az, t = Math.min(1, Math.max(0, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1)));
    best = Math.min(best, Math.hypot(x - ax - dx * t, z - az - dz * t));
  }
  return best;
}
const known = new Map<Edge, boolean>();
/** Does this street piece run beside the canal? */
export const beside = (e: Edge) => { let b = known.get(e); if (b === undefined) known.set(e, (b = fromCanal(e.a.x, e.a.z) < NEAR && fromCanal(e.b.x, e.b.z) < NEAR)); return b; };
/** What a metre counts on foot or by bicycle: a footpath on the bank before the street beside it, the station drive last. */
export const footWeight = (e: Edge) => (e.road.n === STATION ? 4 : beside(e) ? (e.road.d ? 0.5 : 0.4) : 1);
