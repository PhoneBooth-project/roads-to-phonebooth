// ---------- the guide: wherever you are, the way to the bar
// Gold arrows on the ground, a light over the bar, and a card that says the next turn and how far is left.
// It works while the character walks by itself, while you steer, and on the bus trip.
import * as THREE from "three";
import type { Pt, Edge } from "./types";
import { $ } from "./dom";
import { wrap, clamp } from "./util";
import { scene } from "./scene";
import { nearSeg, isWalk, nearestNode, heightAt } from "./network";
import { route, pathLen } from "./route";
import { trip } from "./state";
import { hero, bar, atBar, newRound } from "./hero";
import { BUS } from "./transit";

type Turn = "up" | "left" | "right" | "back" | "bus" | "flag";
/** `line`: the way ahead along the middle of the street, starting BACK metres behind the hero (so the first heading is steady). `left`: metres to the bar, the bus ride included. `from`: metres when this round began. */
export const guide = { line: [] as Pt[], left: 0, from: 0, turn: "up" as Turn, arrived: false };

const AHEAD = 600, BACK = 10, GAP = 5, MANY = 40, SHARP = 0.7;   // metres looked ahead for a turn; metres the line starts behind the hero; metres between arrows, arrows shown, radians that count as a turn
const arrows = (() => {
  const s = new THREE.Shape(); [[-0.95, -0.7], [0, 0.35], [0.95, -0.7], [0.95, 0.05], [0, 1.1], [-0.95, 0.05]].forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  const g = new THREE.ShapeGeometry(s).rotateX(Math.PI / 2);   // flat on the ground, pointing south (+z), which is heading 0 in this model
  const m = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ color: 0xffc933, side: THREE.DoubleSide, transparent: true, depthWrite: false }), MANY);
  m.frustumCulled = false; m.renderOrder = 3; scene.add(m); return m;
})();
const light = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 170, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0xffc933, transparent: true, opacity: 0.4, side: THREE.DoubleSide, depthWrite: false, fog: false }));
light.position.set(bar.at[0], 85, bar.at[1]); light.renderOrder = 4; scene.add(light);

/** The way on foot from where the hero stands: by the end of its street piece that makes the whole way shorter. */
function wayToBar(): Pt[] {
  const s = nearSeg(hero.x, hero.z, 60, isWalk), kind = hero.mode === "bike" ? "bike" : "walk";
  const from: Pt = s ? [s.x, s.z] : [hero.x, hero.z];
  let best: Pt[] = [], bd = Infinity;
  for (const n of s ? [s.seg.a, s.seg.b] : [nearestNode(hero.x, hero.z)]) {
    const p = n === bar.node ? [] : route(n, bar.node, kind); if (!p) continue;
    const d = Math.hypot(n.x - from[0], n.z - from[1]) + pathLen(p);
    if (d < bd) { bd = d; best = [from, [n.x, n.z], ...p.map((e): Pt => [e.b.x, e.b.z])]; }
  }
  return best;
}
/** The rest of a path the hero is on, from the middle of the street beside it. */
function walkOn(path: Edge[], i: number): Pt[] { const e = path[i], t = clamp((hero.x - e.a.x) * e.ux + (hero.z - e.a.z) * e.uz, 0, e.len); return [[e.a.x + e.ux * t, e.a.z + e.uz * t], ...path.slice(i).map((e): Pt => [e.b.x, e.b.z])]; }
const lengthOf = (l: Pt[]) => { let n = 0; for (let i = 1; i < l.length; i++) n += Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]); return n; };
/** The point `s` metres along a line, and the heading there. */
function along(l: Pt[], s: number) {
  for (let i = 1; i < l.length; i++) {
    const dx = l[i][0] - l[i - 1][0], dz = l[i][1] - l[i - 1][1], d = Math.hypot(dx, dz); if (!d) continue;
    if (s <= d || i === l.length - 1) { const t = clamp(s / d, 0, 1); return { x: l[i - 1][0] + dx * t, z: l[i - 1][1] + dz * t, ang: Math.atan2(dx, dz) }; }
    s -= d;
  }
  return { x: l[0][0], z: l[0][1], ang: hero.ang };
}
/** The first real turn ahead. The street's heading 8 to 24 m before a point against 8 to 24 m after it: a gentle curve and a
 *  small sidestep at a crossing or a bridge are not turns. */
function nextTurn(l: Pt[], total: number) {
  const head = (a: number, b: number) => { const p = along(l, clamp(a, 0, total - 3)), q = along(l, clamp(b, 3, total)); return Math.atan2(q.x - p.x, q.z - p.z); };
  const bend = (s: number) => wrap(head(s + 8, s + 24) - head(s - 24, s - 8));
  for (let s = BACK + 2; s < Math.min(total - 6, AHEAD); s += 2) {
    if (Math.abs(bend(s)) < SHARP) continue;
    let end = s; while (end < total - 4 && end < s + 40 && Math.abs(bend(end + 2)) >= SHARP) end += 2;   // the stretch where the bend shows; the corner is in its middle
    const at = (s + end) / 2, by = bend(at); return { at: Math.max(0, at - BACK), by: Math.abs(by) < SHARP ? bend(s) : by };
  }
  return null;
}
/** Starts the line BACK metres behind its first point, straight back along its first heading. */
function withBack(l: Pt[]): Pt[] { if (lengthOf(l) < 1) return []; const h = along(l, 0.01).ang; return [[l[0][0] - Math.sin(h) * BACK, l[0][1] - Math.cos(h) * BACK], ...l]; }
const metres = (m: number) => (m >= 1000 ? (m / 1000).toFixed(1) + " กม." : Math.max(5, Math.round(m / 5) * 5) + " ม.");
const roadAt = (x: number, z: number) => nearSeg(x, z, 12, (s) => s.road.n)?.seg.road.n || "";

const el = $("#guide"), again = $<HTMLButtonElement>("#g-again");
function say(turn: Turn, text: string, road: string, left: string) {
  guide.turn = turn; el.dataset.turn = turn;
  $("#g-turn").textContent = text; $("#g-road").textContent = road; $("#g-left").textContent = left;
  $("#g-bar").style.width = `${guide.arrived ? 100 : Math.round(clamp(1 - guide.left / (guide.from || 1), 0, 1) * 100)}%`;
}
/** A new round started somewhere else: progress counts from there. */
export function guideReset() { guide.from = 0; guide.arrived = false; planAt = 0; }
again.onclick = () => { newRound(); guideReset(); };

let planAt = 0, lastX = 0, lastZ = 0;
function plan() {
  if (Math.hypot(hero.x - lastX, hero.z - lastZ) > 60) { guide.from = 0; guide.arrived = false; }   // a jump: another character, or a new start
  lastX = hero.x; lastZ = hero.z;
  const riding = trip.stage === "ride", toStop = trip.stage === "walk1" || trip.stage === "wait", there = Math.hypot(hero.x - bar.node.x, hero.z - bar.node.z);
  guide.arrived = !riding && !toStop && (atBar(hero) || (guide.arrived && there < 40));   // still "there" until 40 m away, so the card does not flicker at the door
  again.hidden = !guide.arrived;
  if (guide.arrived) { guide.line = []; guide.left = 0; guide.from = 0; return say("flag", "ถึงแล้ว", bar.n.split(" · ")[0], "ถนนทุกสายมุ่งสู่ที่นี่"); }

  const mine = hero.auto && hero.path && (toStop || hero.path[hero.path.length - 1].b === bar.node) ? walkOn(hero.path, hero.i) : null;   // already walking there: show that very way
  guide.line = riding || (toStop && !mine) ? [] : withBack(mine || wayToBar());
  const total = lengthOf(guide.line), walk = Math.max(0, total - BACK);
  guide.left = riding && trip.bus ? Math.max(0, trip.b.s - (trip.cum[trip.bus.i] + trip.bus.d)) + trip.w2 : toStop ? walk + (BUS?.len || 0) + trip.w2 : walk;
  guide.from = Math.max(guide.from, guide.left);
  const left = `อีก ${metres(guide.left)} ถึง ${bar.n.split(" · ")[0]}`;
  if (riding) return say("bus", `นั่งรถเมล์สาย ${BUS?.ref}`, trip.b.n ? `ลงป้าย ${trip.b.n}` : "ลงป้ายสุดท้ายของเที่ยวนี้", left);
  if (toStop && !mine) return say("bus", `รอรถเมล์สาย ${BUS?.ref}`, trip.a.n ? `ป้าย ${trip.a.n}` : "", left);
  if (guide.line.length < 2) return say("up", "ไปต่อ", "", left);

  const first = along(guide.line, Math.min(BACK + 5, total)), off = wrap(Math.atan2(first.x - hero.x, first.z - hero.z) - hero.ang);
  if (!hero.auto && Math.abs(off) > 0.9) return say(Math.abs(off) > 2.3 ? "back" : off > 0 ? "left" : "right", Math.abs(off) > 2.3 ? "กลับหลัง" : off > 0 ? "หันซ้าย" : "หันขวา", "ตามลูกศรสีทองบนพื้น", left);
  const t = nextTurn(guide.line, total);
  if (!t && total > AHEAD) return say("up", "ตรงไปตามทาง", roadAt(hero.x, hero.z), left);   // no turn as far as it looks
  if (!t) return say("up", `ตรงไป ${metres(walk)}`, toStop ? `ถึงป้ายรถเมล์สาย ${BUS?.ref}` : "ถึงร้านเลย", left);
  const after = along(guide.line, Math.min(total, BACK + t.at + 14)), was = along(guide.line, Math.max(0, BACK + t.at - 14)), name = roadAt(after.x, after.z), road = name === roadAt(was.x, was.z) ? "" : name, side = Math.abs(t.by) > 2.5 ? "back" : t.by > 0 ? "left" : "right";
  say(t.at > 60 ? "up" : side, t.at > 60 ? `ตรงไป ${metres(t.at)}` : `${side === "back" ? "กลับหลัง" : side === "left" ? "เลี้ยวซ้าย" : "เลี้ยวขวา"} ใน ${metres(t.at)}`, t.at > 60 ? `แล้วเลี้ยว${t.by > 0 ? "ซ้าย" : "ขวา"}${road ? "เข้า" + road : ""}` : road ? "เข้า" + road : "", left);
}
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), UPV = new THREE.Vector3(0, 1, 0), AT = new THREE.Vector3(), ONE = new THREE.Vector3(1, 1, 1);
/** Called every frame. The way and the card are worked out four times a second; the arrows run every frame. */
export function guideStep(now: number) {
  if (now - planAt > 250 || now < planAt) { planAt = now; plan(); }
  light.visible = !guide.arrived;
  let n = 0;
  if (guide.line.length > 1) {
    const total = lengthOf(guide.line), a = guide.line[1], h = along(guide.line, 0.01).ang, gone = Math.max(0, (hero.x - a[0]) * Math.sin(h) + (hero.z - a[1]) * Math.cos(h));   // counted back from the far end, so the arrows do not slide with the walker
    for (let s = (total + (now / 1000) * 1.5) % GAP; s < total && n < MANY; s += GAP) { if (s < BACK + gone + 1.5) continue; const p = along(guide.line, s); M.compose(AT.set(p.x, heightAt(p.x, p.z) + 0.07, p.z), Q.setFromAxisAngle(UPV, p.ang), ONE); arrows.setMatrixAt(n++, M); }
  }
  arrows.count = n; arrows.visible = n > 0; arrows.instanceMatrix.needsUpdate = true;
}
