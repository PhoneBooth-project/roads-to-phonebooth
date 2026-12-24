// ---------- junctions. Map nodes that lie close together (a dual carriageway crossing has four) are ONE junction: nobody waits inside it.
// A junction with traffic lights gives green to one approach direction at a time; one without lets in one approach at a time, first come first served
// (The vehicles obey this in driveCars, vehicles.ts; the lamps are painted in furniture.ts.)
import type { Node, Junction } from "./types";
import { city } from "./city";
import { wrap } from "./util";
import { nodeList } from "./network";

export const GREEN = 11, ALLRED = 4, sigOf: (Junction | null)[] = [], junctions: Junction[] = [];   // seconds (assumed); sigOf[i] = the junction of traffic light i of the map
{
  const J = nodeList.filter((n) => n.nb && n.nb.size > 2 && n.inc), up = new Map<Node, Node>(J.map((n) => [n, n])), find = (n: Node) => { while (up.get(n) !== n) n = up.get(n)!; return n; };
  for (const n of J) for (const e of n.car) if (e.len < 34 && up.has(e.b)) up.set(find(n), find(e.b));
  const S = city.street.signal, near = S.map((p) => { let best = null, bd = 32; for (const n of J) { const d = Math.hypot(p[0] - n.x, p[1] - n.z); if (d < bd) { bd = d; best = n; } } return best; });
  for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) if (near[i] && near[j] && Math.hypot(S[i][0] - S[j][0], S[i][1] - S[j][1]) < 50) up.set(find(near[i]!), find(near[j]!));
  const boxes = new Map<Node, Junction>();
  for (const n of J) { const r = find(n); if (!boxes.has(r)) boxes.set(r, { nodes: [], ph: [], ref: null, off: (boxes.size * 7.3) % 40, sig: false, own: null, ownAt: 0 }); n.box = boxes.get(r)!; n.box.nodes.push(n); }
  S.forEach((_, i) => { sigOf[i] = near[i] ? near[i].box! : null; if (near[i]) near[i].box!.sig = true; });
  junctions.push(...boxes.values());
  for (const b of junctions) for (const n of b.nodes) for (const e of n.inc!) {
    if (e.a.box === b) continue;                                    // a short piece inside the junction: never held
    if (b.ref === null) b.ref = Math.atan2(e.ux, e.uz);
    e.ph = ((Math.round(wrap(Math.atan2(e.ux, e.uz) - b.ref) / (Math.PI / 2)) % 4) + 4) % 4;
    if (!b.ph.includes(e.ph)) b.ph.push(e.ph);
  }
}
export function lightOf(cl: Junction, ph: number | undefined, now: number) {   // g, y or r for cars that come from direction `ph`
  if (cl.ph.length < 2) return "g";
  const at = now / 1000 + cl.off, all = (GREEN + ALLRED) * cl.ph.length, t = at - all * Math.floor(at / all), i = Math.floor(t / (GREEN + ALLRED)), u = t - (GREEN + ALLRED) * i;   // written out, not `%`: engine.c does the same sum
  return cl.ph[i] !== ph || u >= GREEN ? "r" : u >= GREEN - 2.5 ? "y" : "g";
}
