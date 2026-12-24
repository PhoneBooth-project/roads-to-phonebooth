// How you look at the model, and which character you are: the two cannot be told apart in the code
// (changing character resets the view; a view hides or shows the character).
import * as THREE from "three";
import type { Actor, Vehicle, ViewName } from "./types";
import { controls } from "./scene";
import { tmp } from "./scratch";
import { nearestNode } from "./network";
import { inBuilding } from "./buildings";
import { actors } from "./people";
import { state, trip } from "./state";
import { toast } from "./toast";
import { hero, heroIs, showGoal, tourNext, atBar } from "./hero";

// The heading the camera's subject had on the last frame: the camera turns by the difference. Whoever changes the subject sets it
export let lastAng = hero.ang;
export function headingIs(a: number) { lastAng = a; }

export function setHero(a: Actor) {
  if (hero && hero !== a) { hero.auto = true; hero.person.g.visible = true; if (!hero.path) { hero.node = nearestNode(hero.x, hero.z); tourNext(hero); } }
  heroIs(a); if (state.tour && a.auto && !atBar(a)) { a.node = nearestNode(a.x, a.z); tourNext(a); }
  a.dist = 0; state.car = null; lastAng = a.ang;
  if (state.view === "car") state.view = "follow";
  setView(state.view); showGoal(); paintModes();
}
export function paintModes() {
  for (const b of document.querySelectorAll<HTMLButtonElement>("#modes button[data-mode]")) b.classList.toggle("on", b.dataset.mode === hero.mode);
  for (const b of document.querySelectorAll<HTMLButtonElement>("#views button")) b.classList.toggle("on", b.dataset.view === state.view);
  for (const b of document.querySelectorAll<HTMLButtonElement>("#speed button")) b.classList.toggle("on", +b.dataset.speed! === state.speed);
}

// ---------- camera: five ways to look, all through the same orbit control (drag to turn, wheel or pinch to zoom)
export const VIEW: Record<ViewName, { min: number; max: number; lo: number; hi: number; y: number; off: (s: number, c: number) => THREE.Vector3 }> = {
  follow: { min: 3, max: 140, lo: 0.08, hi: 0.488, y: 2.0, off: (s, c) => tmp.set(-s * 9.5, 3.6, -c * 9.5) },
  eye: { min: 0.4, max: 0.4, lo: 0.25, hi: 0.66, y: 2.02, off: (s, c) => tmp.set(-s * 0.4, 0.02, -c * 0.4) },
  map: { min: 90, max: 1700, lo: 0.02, hi: 0.47, y: 0, off: () => tmp.set(110, 400, 300) },
  car: { min: 12, max: 500, lo: 0.08, hi: 0.488, y: 1.4, off: (s, c) => tmp.set(-s * 30, 19, -c * 30) },
  drone: { min: 3, max: 140, lo: 0.08, hi: 0.488, y: 2.0, off: (s, c) => {   // where the page opens: the character and the street ahead seen from a drone, from a side where no roof is in the way
    for (const a of [0, 0.8, -0.8, 1.6, -1.6, 2.4, -2.4, Math.PI]) {
      const ca = Math.cos(a), sa = Math.sin(a), dx = -(s * ca + c * sa) * 26, dz = -(c * ca - s * sa) * 26; let clear = true;
      for (const k of [0.12, 0.25, 0.4, 0.55, 0.7, 0.85, 1]) { const b = inBuilding(hero.x + dx * k, hero.z + dz * k); if (b && b.hh + 0.6 > 2 + 19 * k) { clear = false; break; } }
      if (clear) return tmp.set(dx, 19, dz);
    }
    return tmp.set(-s * 5, 30, -c * 5);
  } },
};
export function setView(v: ViewName) {
  state.view = v; state.settle = 1.4;
  const o = VIEW[v];
  controls.minDistance = o.min; controls.maxDistance = o.max; controls.minPolarAngle = Math.PI * o.lo; controls.maxPolarAngle = Math.PI * o.hi;
  controls.enableZoom = v !== "eye"; controls.rotateSpeed = v === "eye" ? -0.45 : 0.9;
  if (v !== "car") state.car = null;
  for (const a of actors) { const hide = (v === "eye" && a === hero) || a === trip.rider; a.person.g.visible = !hide; a.bike.g.traverse((m) => { if ((m as THREE.Mesh).isMesh) m.visible = !hide; }); }   // at eye level you do not see yourself
  paintModes();
}
export function rideWith(c: Vehicle) { state.car = c; lastAng = c.ang; setView("car"); toast(`โดรนตาม${c.kind.n}คันนี้ (รถสมมติ)`); }
for (const b of document.querySelectorAll<HTMLButtonElement>("#views button")) b.onclick = () => setView(b.dataset.view as ViewName);
