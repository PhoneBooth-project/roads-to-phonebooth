// ---------- small helpers
import * as THREE from "three";
import type { Pt } from "./types";
import { city } from "./city";

// The model has its own random numbers, so every visit starts the same. The order of the calls matters:
// vehicles draw first (vehicles.ts), then people (hero.ts). Change that order and everyone starts somewhere else.

let seed = 376;
export const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const pick = <T>(a: T[]): T => a[Math.floor(rnd() * a.length)];
export const hash = (i: number) => ((i + 1) * 2654435761) >>> 0;
export const clamp = THREE.MathUtils.clamp;
export const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
export const BOX = city.box, HALF = Math.max(...BOX.map(Math.abs)), inBox = (x: number, z: number, m = 0) => x >= BOX[0] - m && x <= BOX[2] + m && z >= BOX[1] - m && z <= BOX[3] + m;   // BOX: west, north, east, south edge in metres
export const SMALL = Math.min(innerWidth, innerHeight) < 700;
export function inPoly(x: number, z: number, poly: Pt[]) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i], b = poly[j];
    if ((a[1] > z) !== (b[1] > z) && x < ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]) + a[0]) c = !c;
  }
  return c;
}
