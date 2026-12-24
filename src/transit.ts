// ---------- public transport: lines and stops from the map, and ONE trip: MRT Hua Lamphong -> bus -> our shop
import * as THREE from "three";
import type { Pt, Node, Edge, Transit } from "./types";
import { city } from "./city";
import { quad, strip } from "./flat";
import { carNodes, nearSeg, isWalk, nearestNode } from "./network";
import { route, pathLen } from "./route";
import { inBuilding } from "./buildings";
import { label } from "./labels";
import { state, trip } from "./state";
import { meTag } from "./marks";
import { toast } from "./toast";
import { cars, KINDS, laneOff, carAt } from "./vehicles";
import { hero, setPath, goTo, setTour } from "./hero";
import { setView, paintModes, headingIs } from "./view";

// About `BUS!` and `trip.bus!` below: the map may hold no bus line, so both can be missing. tripSetup() checks that once
// and the trip only ever starts when it succeeded (tripOk); TypeScript cannot see that from inside the steps.

export const TR: Transit = city.transit || {}, BUS = TR.bus;   // the trip itself (`trip`) is in state.ts: the vehicles and the views read it too
{
  const along = (lines: Pt[][], color: number, w: number, order: number) => { const pos: number[] = []; for (const p of lines) for (let i = 0; i + 1 < p.length; i++) quad(pos, p[i][0], p[i][1], p[i + 1][0], p[i + 1][1], w); if (pos.length) strip(pos, color, order); };
  along(TR.rail || [], 0x6b5d4f, 0.5, 26); along(TR.subway || [], 0x1e4f9c, 0.9, 27);   // the Blue Line runs under the ground: drawn as a line on it
  if (BUS) { along([BUS.line], 0xf08a24, 0.7, 28); BUS.stops.forEach((p, i) => label(`ป้ายสาย ${BUS.ref}${p.n ? " · " + p.n : ""}`, "l-bus", p.at[0], 4.2, p.at[1], i === 0 || i === BUS.stops.length - 1 ? 900 : 260)); }
  for (const p of TR.piers || []) label(p.n, "l-pier", p.at[0], 3.2, p.at[1], 260);
}
function tripSetup() {
  if (!BUS || BUS.stops.length < 2) return false;
  const nearCar = (x: number, z: number) => { let b = null, bd = 1e18; for (const n of carNodes) { const d = (n.x - x) ** 2 + (n.z - z) ** 2; if (d < bd) { bd = d; b = n; } } return b; };
  const ns: Node[] = []; for (const q of BUS.line) { const n = nearCar(q[0], q[1])!; if (ns[ns.length - 1] !== n) ns.push(n); }
  const path: Edge[] = [];
  for (let i = 0; i + 1 < ns.length; i++) { const e = ns[i].car.find((e) => e.b === ns[i + 1]), p = e ? [e] : route(ns[i], ns[i + 1], "car"); if (!p) return false; path.push(...p); }
  if (!path.length) return false;
  trip.path = path; trip.cum = [0]; for (const e of path) trip.cum.push(trip.cum[trip.cum.length - 1] + e.len); trip.total = trip.cum[path.length];
  trip.bus = cars.find((c) => c.kind === KINDS.bus) || cars[0];
  const mrt = (TR.stations || []).find((s) => s.k === "subway" && s.n.includes("หัวลำโพง")), a = BUS.stops[0], b = BUS.stops[BUS.stops.length - 1], shop = city.places.find((p) => p.k === "ours");
  if (!mrt || !shop) return false;
  const walkNode = (at: Pt) => { const s = nearSeg(at[0], at[1], 120, isWalk); return s ? (Math.hypot(s.seg.a.x - at[0], s.seg.a.z - at[1]) < Math.hypot(s.seg.b.x - at[0], s.seg.b.z - at[1]) ? s.seg.a : s.seg.b) : nearestNode(at[0], at[1]); };
  const stop = walkNode(a.at), far = (at: Pt) => { const p = route(walkNode(at), stop, "walk"); return p ? pathLen(p) : Infinity; };
  const exit = (TR.exits || []).filter((x) => Math.hypot(x.at[0] - mrt.at[0], x.at[1] - mrt.at[1]) < 300).map((x) => ({ x, m: far(x.at) })).sort((p, q) => p.m - q.m)[0]?.x || mrt;   // the exit with the shortest walk to the stop, not the one nearest on the map: exit 2 is nearer but its way goes back through the tunnel
  Object.assign(trip, { from: walkNode(exit.at), board: walkNode(a.at), off: walkNode(b.at), shop: walkNode(shop.at), exit, a, b, shopName: shop.n });
  const w1 = route(trip.from, trip.board, "walk"), w2 = trip.off === trip.shop ? [] : route(trip.off, trip.shop, "walk");
  if (!w1 || !w2) return false;
  trip.w1 = Math.round(pathLen(w1)); trip.w2 = Math.round(pathLen(w2)); const all = route(trip.from, trip.shop, "walk"); trip.walkAll = all ? Math.round(pathLen(all)) : 0;
  const out = w1.find((e) => !inBuilding(e.b.x, e.b.z) && !inBuilding((e.a.x + e.b.x) / 2, (e.a.z + e.b.z) / 2)); if (out) trip.from = out.b;   // the exit is under the station roof: the game starts at the first street corner in the open
  return true;
}
export const tripOk = tripSetup();
const tripSay = (i: number) => { trip.steps.forEach((li, k) => li.classList.toggle("on", k === i)); };
function busToStart() {   // put the bus on its line at the first stop, only when that spot is free
  const c = trip.bus!, e = trip.path![0], d = Math.min(1, e.len / 2), off = laneOff(e, 0), x = e.a.x + e.ux * d + e.uz * off, z = e.a.z + e.uz * d - e.ux * off;
  if (cars.some((o) => o !== c && o.path && Math.hypot(o.x - x, o.z - z) < 14)) return false;
  Object.assign(c, { path: trip.path, i: 0, d, lane: 0, off, node: e.a, v: 0, passing: null, backing: 0, giveT: 0, jam: false, stuckT: 0, odoMark: c.odo || 0 }); carAt(c); c.x = c.ix; c.z = c.iz; c.ang = Math.atan2(c.ux, c.uz);
  c.kind.mesh.setColorAt(c.slot, new THREE.Color(0xfff0c8)); c.kind.mesh.instanceColor!.needsUpdate = true;
  return true;
}
function getOff(x: number, z: number, then?: () => void) {
  const a = trip.rider || hero, n = nearSeg(x, z, 120, isWalk), node = n ? (Math.hypot(n.seg.a.x - x, n.seg.a.z - z) < Math.hypot(n.seg.b.x - x, n.seg.b.z - z) ? n.seg.a : n.seg.b) : nearestNode(x, z);
  a.x = node.x; a.z = node.z; a.node = node; trip.rider = null; meTag.element.textContent = "ตัวเรา"; setView(state.car === trip.bus || state.view === "car" ? "drone" : state.view);   // setView shows the passenger again
  if (then) then();
}
export function startTrip() {
  if (!tripOk || !BUS) return toast("ยังหาเส้นทางขนส่งสาธารณะจากแผนที่ไม่ได้");
  if (trip.rider) getOff(trip.lx, trip.lz);
  setTour(false); state.car = null; hero.mode = "walk"; paintModes();
  hero.x = trip.from.x; hero.z = trip.from.z; hero.node = trip.from; hero.auto = true; trip.who = hero; trip.next = 1;
  setPath(hero, route(trip.from, trip.board, "walk"), `ป้ายรถเมล์สาย ${BUS.ref}`); if (hero.path) hero.ang = Math.atan2(hero.path[0].ux, hero.path[0].uz); headingIs(hero.ang); setView("drone");
  trip.stage = "walk1"; tripSay(0); toast(`ออกจาก MRT หัวลำโพง เดิน ${trip.w1} ม. ไปป้ายรถเมล์สาย ${BUS.ref}`);
}
export function tripStep(simNow: number) {   // simNow: the model clock in milliseconds (main.ts keeps it)
  if (trip.stage === "off" || trip.stage === "done") return;
  const c = trip.bus!;
  if (hero !== trip.who || !hero.auto || (trip.rider && hero.path)) {   // the person took over, or picked another character: the trip ends here
    if (trip.rider) getOff(trip.lx, trip.lz); trip.stage = "off"; tripSay(-1); return;
  }
  if (trip.stage === "walk1" && !hero.path) { trip.stage = "wait"; toast(`ถึงป้ายแล้ว รอรถเมล์สาย ${BUS!.ref}`); }
  if (trip.stage === "wait" && busToStart()) {
    trip.stage = "ride"; trip.rider = hero; trip.lx = c.x; trip.lz = c.z; state.car = c; headingIs(c.ang); c.holdUntil = simNow + 3000; tripSay(1); setView("car");   // the drone view shows the whole bus; setView hides the passenger
    meTag.element.textContent = `เราอยู่บนรถเมล์สาย ${BUS!.ref}`;
    toast(`ขึ้นรถเมล์สาย ${BUS!.ref} นั่ง ${BUS!.len.toLocaleString("en")} ม.`);
  }
  if (trip.stage === "ride") {
    if (c.path !== trip.path) {   // the bus left its line (a jam the model could not solve): get off where it last was and walk the rest
      return getOff(trip.lx, trip.lz, () => { trip.stage = "walk2"; tripSay(2); goTo(trip.shop.x, trip.shop.z, trip.shopName); hero.auto = true; });
    }
    hero.x = trip.lx = c.x; hero.z = trip.lz = c.z; hero.y = c.y || 0; hero.ang = c.ang;
    const at = trip.cum[c.i] + c.d, st = BUS!.stops[trip.next];
    if (st && trip.next < BUS!.stops.length - 1 && at >= st.s - 6) { c.holdUntil = simNow + 3500; trip.next++; toast(`จอดป้าย ${st.n || "(ไม่มีชื่อในแผนที่)"}`); }
    if (at >= Math.min(trip.total - 2, trip.b.s - 4)) getOff(trip.b.at[0], trip.b.at[1], () => { c.holdUntil = simNow + 3000; trip.stage = "walk2"; tripSay(2); goTo(trip.shop.x, trip.shop.z, trip.shopName); hero.auto = true; });
  } else if (trip.stage === "walk2" && !hero.path) { trip.stage = "done"; tripSay(3); toast("ถึงร้านแล้ว"); }
}
