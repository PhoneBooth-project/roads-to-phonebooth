// ---------- the hero: the one character you move. Any character can become it
// This file: who the hero is, where it is going (path, goal, the tour from place to place), and where everyone starts.
// Becoming another character is setHero() in view.ts; the walking itself is walk.ts.
import * as THREE from "three";
import type { Node, Edge, Mode, Actor, PlaceNode } from "./types";
// Vehicles are placed before people. Nothing below needs them, but both draw from the model's random numbers (util.ts),
// and vehicles drew first in the one-file version: this line keeps that order whatever loads this file.
import "./vehicles";
import { $ } from "./dom";
import { city } from "./city";
import { pick, SMALL } from "./util";
import { scene } from "./scene";
import { quad, strip } from "./flat";
import { nearSeg, isWalk, walkNodes, nearestNode } from "./network";
import { route, pathLen } from "./route";
import { addActor } from "./people";
import { state } from "./state";
import { goMark, goTag } from "./marks";
import { toast } from "./toast";

export const placeNodes: PlaceNode[] = [];
export let hero: Actor;
/** Our own shop, where every walk leads: its name, its pin, and the street corner nearest to it. */
export let bar: PlaceNode;
export const atBar = (a: Actor) => Math.hypot(a.x - bar.node.x, a.z - bar.node.z) < 6;
let routeMesh: THREE.Mesh | null = null;
export let routeOf: Edge[] | null = null;
/** The one place the hero changes hands. setHero() in view.ts is what the rest of the code calls. */
export function heroIs(a: Actor) { hero = a; }

export function setPath(a: Actor, path: Edge[] | null, goal?: string | null) { a.path = path && path.length ? path : null; a.i = 0; a.goal = a.path ? goal || null : null; if (a === hero) showGoal(); }
export function showGoal() {
  drawRoute();
  const e = hero.path && hero.path[hero.path.length - 1];
  goMark.visible = goTag.visible = !!e;
  if (e) { goMark.position.set(e.b.x, 0, e.b.z); goTag.position.set(e.b.x, 4.5, e.b.z); goTag.element.textContent = hero.goal ? "ไป " + hero.goal : "ไปตรงนี้"; }
}
export function drawRoute() {
  routeOf = hero.path;
  if (routeMesh) { scene.remove(routeMesh); routeMesh.geometry.dispose(); routeMesh = null; }
  if (!hero.path) return;
  const pos: number[] = []; for (const e of hero.path.slice(hero.i)) quad(pos, e.a.x, e.a.z, e.b.x, e.b.z, 0.35);
  routeMesh = strip(pos, 0x2b7de9, 29);
}
/** The game starts again: the hero stands at another public place, at least 250 m from the bar, and sets off for it. */
export function newRound() {
  const far = placeNodes.filter((p) => Math.hypot(p.node.x - bar.node.x, p.node.z - bar.node.z) > 250);
  for (let t = 0; t < 8 && far.length; t++) {
    const s = pick(far), p = route(s.node, bar.node, hero.mode === "bike" ? "bike" : "walk"); if (!p || !p.length) continue;
    hero.x = s.node.x; hero.z = s.node.z; hero.node = s.node; hero.ang = Math.atan2(p[0].ux, p[0].uz); hero.auto = true;
    setPath(hero, p, bar.n); return toast(`รอบใหม่ เริ่มจาก ${s.n}`);
  }
}
export function tourNext(a: Actor) {
  if (a === hero) {   // the hero always heads for the bar; once there, a new round starts from somewhere else
    if (atBar(a)) return newRound();
    const p = route(a.node, bar.node, a.mode === "bike" ? "bike" : "walk"); if (p && p.length) return setPath(a, p, bar.n);
  }
  for (let t = 0; t < 5; t++) {
    const to = a === hero && placeNodes.length ? pick(placeNodes) : null, dst = to ? to.node : pick(walkNodes);
    if (dst === a.node) continue;
    const p = route(a.node, dst, a.mode === "bike" ? "bike" : "walk");
    if (p && p.length > 1 && (a === hero || pathLen(p) < 900)) return setPath(a, p, to && to.n);
  }
}
export function goTo(x: number, z: number, name?: string) {
  const dst = nearestNode(x, z); hero.node = nearestNode(hero.x, hero.z);
  if (dst === hero.node) return toast(name ? "อยู่ที่ " + name + " แล้ว" : "อยู่ตรงนี้แล้ว");
  const p = route(hero.node, dst, hero.mode === "bike" ? "bike" : "walk");
  if (!p) return toast("ไปตรงนั้นไม่ได้ ไม่มีทางเดินในแผนที่");
  hero.auto = true; setTour(false); setPath(hero, p, name);
  toast(`${name ? "ไป " + name : "ไปตรงนั้น"} · ${Math.round(pathLen(p))} ม.`);
}
export function setTour(on: boolean) { state.tour = on; const b = $("#tour"); b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); if (on) { hero.auto = true; hero.node = nearestNode(hero.x, hero.z); if (!hero.path) tourNext(hero); } }

// ---------- start: the others spread around Nang Loeng market and MRT Hua Lamphong. The hero is placed at the market first; the opening trip (main.ts) moves it to Hua Lamphong
{
  const used = new Set<Node>();
  for (const p of city.places) {
    if (Math.hypot(p.at[0], p.at[1]) > 620) continue;
    const s = nearSeg(p.at[0], p.at[1], 90, isWalk); if (!s) continue;
    const node = Math.hypot(s.seg.a.x - p.at[0], s.seg.a.z - p.at[1]) < Math.hypot(s.seg.b.x - p.at[0], s.seg.b.z - p.at[1]) ? s.seg.a : s.seg.b;
    if (!used.has(node)) { used.add(node); placeNodes.push({ n: p.n, k: p.k, node, at: p.at }); }
  }
  const home = city.places.find((p) => p.k === "ours")!, h = nearSeg(home.at[0], home.at[1], 120, isWalk)!.seg, near = (n: Node) => Math.hypot(n.x - home.at[0], n.z - home.at[1]);   // make-city.py always writes our shop, on a street
  bar = { n: home.n, k: home.k, at: home.at, node: near(h.a) < near(h.b) ? h.a : h.b };
  const s = (nearSeg(-6, -34, 120, (s) => isWalk(s) && s.road.n === "ถนนนครสวรรค์") || nearSeg(0, 0, 120, isWalk))!;   // the model always has a street to walk on near its middle
  const me = addActor(s.seg.a, "walk", 0); me.x = s.x + s.seg.uz * (s.seg.road.w / 2 + 1.3); me.z = s.z - s.seg.ux * (s.seg.road.w / 2 + 1.3);
  const close = walkNodes.filter((n) => Math.hypot(n.x - me.x, n.z - me.z) < 420), modes: Mode[] = ["walk", "bike", "walk", "run", "walk", "bike", "walk"];
  const mrt = city.transit?.stations?.find((p) => p.k === "subway" && p.n.includes("หัวลำโพง")), mrtSide = mrt ? walkNodes.filter((n) => Math.hypot(n.x - mrt.at[0], n.z - mrt.at[1]) < 260) : [];
  for (let i = 1; i < (SMALL ? 10 : 17); i++) addActor(pick(i % 3 === 2 && mrtSide.length ? mrtSide : close), modes[i % modes.length], i);
  hero = me;
}
