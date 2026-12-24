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
let routeMesh: THREE.Mesh | null = null;
export let routeOf: Edge[] | null = null;
/** The one place the hero changes hands. setHero() in view.ts is what the rest of the code calls. */
export function heroIs(a: Actor) { hero = a; }

export function setPath(a: Actor, path: Edge[] | null, goal?: string | null) { a.path = path && path.length ? path : null; a.i = 0; a.goal = a.path ? goal || null : null; if (a === hero) showGoal(); }
export function showGoal() {
  routeOf = null;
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
export function tourNext(a: Actor) {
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

// ---------- start: the hero in front of the market, the others spread around the neighbourhood
{
  const used = new Set<Node>();
  for (const p of city.places) {
    if (Math.hypot(p.at[0], p.at[1]) > 620) continue;
    const s = nearSeg(p.at[0], p.at[1], 90, isWalk); if (!s) continue;
    const node = Math.hypot(s.seg.a.x - p.at[0], s.seg.a.z - p.at[1]) < Math.hypot(s.seg.b.x - p.at[0], s.seg.b.z - p.at[1]) ? s.seg.a : s.seg.b;
    if (!used.has(node)) { used.add(node); placeNodes.push({ n: p.n, k: p.k, node, at: p.at }); }
  }
  const home = city.places.find((p) => p.k === "ours");   // the walk starts at our own shop
  const s = ((home && nearSeg(home.at[0], home.at[1], 60, isWalk)) || nearSeg(-6, -34, 120, (s) => isWalk(s) && s.road.n === "ถนนนครสวรรค์") || nearSeg(0, 0, 120, isWalk))!;   // the model always has a street to walk on near its middle
  const me = addActor(s.seg.a, "walk", 0); me.x = s.x + s.seg.uz * (s.seg.road.w / 2 + 1.3); me.z = s.z - s.seg.ux * (s.seg.road.w / 2 + 1.3);
  const close = walkNodes.filter((n) => Math.hypot(n.x - me.x, n.z - me.z) < 420), modes: Mode[] = ["walk", "bike", "walk", "run", "walk", "bike", "walk"];
  for (let i = 1; i < (SMALL ? 10 : 17); i++) addActor(pick(close), modes[i % modes.length], i);
  hero = me;
}
