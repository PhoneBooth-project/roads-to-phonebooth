// ---------- pointer: a tap picks a character, a vehicle, or a place on a street to go to
import * as THREE from "three";
import type { Actor, Vehicle, ViewName } from "./types";
import { $ } from "./dom";
import { clamp, inBox } from "./util";
import { canvas, camera, eyeCam, controls } from "./scene";
import { UP, tmp, V2 } from "./scratch";
import { actors } from "./people";
import { state, keys, joy } from "./state";
import { toast } from "./toast";
import { cars } from "./vehicles";
import { hero, goTo } from "./hero";
import { setHero, setView, rideWith } from "./view";
import { setMode, foldPanel } from "./panel";

/** What a tap landed on. */
type Picked = { kind: "actor"; obj: Actor } | { kind: "car"; obj: Vehicle };

const ray = new THREE.Raycaster(), GROUND = new THREE.Plane(UP, 0), NDC = new THREE.Vector2();
export function pickAt(cx: number, cy: number): Picked | null {
  const r = canvas.getBoundingClientRect(); let best: Picked | null = null, bd = 1e9;
  const test = (kind: Picked["kind"], obj: Actor | Vehicle, x: number, y: number, z: number, reach: number) => {
    V2.set(x, y, z).project(eyeCam); if (V2.z > 1) return;
    const d = Math.hypot((V2.x * 0.5 + 0.5) * r.width + r.left - cx, (-V2.y * 0.5 + 0.5) * r.height + r.top - cy);
    if (d < reach && d < bd) { bd = d; best = { kind, obj } as Picked; }   // the cast: every call below passes a kind with its own sort of object
  };
  for (const a of actors) if (a !== hero || state.view === "car") { test("actor", a, a.x, 1.2, a.z, 30); test("actor", a, a.x, 2.2, a.z, 30); }
  for (const c of cars) if (c.path) test("car", c, c.x, 1, c.z, 30);
  return best;
}
export function groundAt(cx: number, cy: number) {
  const r = canvas.getBoundingClientRect(); NDC.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(NDC, eyeCam);
  return ray.ray.intersectPlane(GROUND, new THREE.Vector3());
}
let downAt: [number, number, number] | null = null;
canvas.addEventListener("pointerdown", (e) => { state.settle = 0; state.drag = true; downAt = [e.clientX, e.clientY, performance.now()]; });
canvas.addEventListener("pointerup", (e) => {
  state.drag = false; if (!downAt) return;
  if (e.button !== 0) { downAt = null; return; }   // only a left click or a tap picks or sends the character
  const still = Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) < 7 && performance.now() - downAt[2] < 600; downAt = null;
  if (!still) return;
  const hit = pickAt(e.clientX, e.clientY);
  if (hit) return hit.kind === "car" ? rideWith(hit.obj) : (setHero(hit.obj), toast("เปลี่ยนมาเป็นตัวนี้แล้ว"));
  const g = groundAt(e.clientX, e.clientY);
  if (g && inBox(g.x, g.z) && g.distanceTo(eyeCam.position) < 1800) { if (state.view === "car") setView("follow"); goTo(g.x, g.z); }
});
canvas.addEventListener("pointercancel", () => { state.drag = false; downAt = null; });
canvas.addEventListener("pointermove", (e) => { if (!state.drag && e.pointerType === "mouse") canvas.style.cursor = pickAt(e.clientX, e.clientY) ? "pointer" : "grab"; });
canvas.addEventListener("wheel", () => { state.settle = 0; }, { passive: true });
const MOVE: Record<string, number> = { KeyW: 1, ArrowUp: 1, KeyS: 1, ArrowDown: 1, KeyA: 1, ArrowLeft: 1, KeyD: 1, ArrowRight: 1 };
addEventListener("keydown", (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test((e.target as HTMLElement).tagName)) return;
  if (MOVE[e.code]) { keys.add(e.code); e.preventDefault(); }
  else if (e.code === "Digit1") setMode("walk"); else if (e.code === "Digit2") setMode("run"); else if (e.code === "Digit3") setMode("bike");
  else if (e.code === "KeyP") foldPanel();
  else if (e.code === "KeyV") { const next: Record<string, ViewName> = { drone: "follow", follow: "eye", eye: "map", map: "drone", car: "drone" }; setView(next[state.view]); }
});
addEventListener("keyup", (e) => keys.delete(e.code));
addEventListener("blur", () => keys.clear());
{ // two pads on touch screens, as in a MOBA game: the left one moves the character, the right one turns the camera
  const el = $("#stick"), knob = el.firstElementChild as HTMLElement; let id: number | null = null;
  const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(), R = r.width / 2; let x = (e.clientX - r.left - R) / R, y = (e.clientY - r.top - R) / R; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } knob.style.transform = `translate(${x * R * 0.6}px, ${y * R * 0.6}px)`; joy.t = Math.abs(x) < 0.18 ? 0 : x; joy.f = Math.abs(y) < 0.18 ? 0 : -y; joy.run = l >= 0.95 && joy.f > 0.5; el.classList.toggle("run", joy.run); };   // pushed to the edge = run
  const end = () => { id = null; joy.f = joy.t = 0; joy.run = false; knob.style.transform = ""; el.classList.remove("run"); };
  el.addEventListener("pointerdown", (e) => { id = e.pointerId; el.setPointerCapture(id); move(e); e.preventDefault(); });
  el.addEventListener("pointermove", (e) => { if (e.pointerId === id) move(e); });
  el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end);
  const pad = $("#look"), dot = pad.firstElementChild as HTMLElement, SP = new THREE.Spherical(); let pid: number | null = null, px = 0, py = 0, ox = 0, oy = 0;
  const turn = (dx: number, dy: number) => {   // the same turn a drag on the picture makes
    SP.setFromVector3(tmp.copy(camera.position).sub(controls.target)); SP.theta -= dx * 0.008;
    SP.phi = clamp(SP.phi - dy * 0.006, controls.minPolarAngle, controls.maxPolarAngle); camera.position.setFromSpherical(SP).add(controls.target); state.settle = 0;
  };
  pad.addEventListener("pointerdown", (e) => { pid = e.pointerId; pad.setPointerCapture(pid); px = ox = e.clientX; py = oy = e.clientY; state.drag = true; e.preventDefault(); });
  pad.addEventListener("pointermove", (e) => { if (e.pointerId !== pid) return; turn((e.clientX - px) * (state.view === "eye" ? -0.5 : 1), e.clientY - py); px = e.clientX; py = e.clientY; const R = pad.clientWidth / 2, x = clamp((px - ox) / R, -1, 1), y = clamp((py - oy) / R, -1, 1); dot.style.transform = `translate(${x * R * 0.6}px, ${y * R * 0.6}px)`; });
  const stop = () => { pid = null; state.drag = false; dot.style.transform = ""; };
  pad.addEventListener("pointerup", stop); pad.addEventListener("pointercancel", stop);
}
