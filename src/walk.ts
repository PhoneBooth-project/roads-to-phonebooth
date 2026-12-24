// How a character moves: by itself along its path, or steered by the person.
import type { Edge, Actor } from "./types";
import { rnd, clamp, wrap } from "./util";
import { nearSeg, isWalk } from "./network";
import { inBuilding, allowed } from "./buildings";
import { SPEED } from "./people";
import { state, joy } from "./state";
import { toast } from "./toast";
import { hero, setPath, tourNext, atBar } from "./hero";

function roomBeside(e: Edge, side: number) {   // metres free of buildings on the left (1) or right (-1) of a street piece, measured once
  const key = side > 0 ? "roomL" : "roomR"; if (e[key] !== undefined) return e[key];
  const max = e.road.w / 2 + 2; let room = 0;
  for (let o = 0.4; o <= max + 0.01; o += 0.4) {
    let free = true;
    for (let t = 0; t <= e.len && free; t += 2) if (inBuilding(e.a.x + e.ux * t + e.uz * o * side, e.a.z + e.uz * t - e.ux * o * side)) free = false;
    if (free && inBuilding(e.b.x + e.uz * o * side, e.b.z - e.ux * o * side)) free = false;
    if (!free) break; room = o;
  }
  return (e[key] = Math.max(0, room - 0.5));
}
export function stepAuto(a: Actor, dt: number) {
  if (!a.path) {
    a.v = 0;
    if (a !== hero || state.tour) { if ((a.wait -= dt) < 0) { a.wait = 1.5 + rnd() * 3; tourNext(a); } }
    return;
  }
  const e = a.path[a.i], hw = e.road.w / 2;
  const wish = e.road.c ? (a.mode === "bike" ? Math.max(hw - 0.9, 0) : hw + 1.3) + a.jit * 0.5 : a.jit * 0.5;   // people on the pavement, bicycles at the kerb, both on the left
  const off = clamp(wish, -roomBeside(e, -1), roomBeside(e, 1));                                              // but never further out than the buildings leave room
  const tx = e.b.x + e.uz * off, tz = e.b.z - e.ux * off, dx = tx - a.x, dz = tz - a.z, d = Math.hypot(dx, dz);
  const da = wrap(Math.atan2(dx, dz) - a.ang), sp = SPEED[a.mode] * (Math.abs(da) > 1.1 ? 0.35 : 1), step = Math.min(sp * dt, d);
  a.ang += clamp(da, -5 * dt, 5 * dt);
  let nx = a.x + Math.sin(a.ang) * step, nz = a.z + Math.cos(a.ang) * step;
  if (!allowed(nx, nz)) {   // a corner cut would go through a wall: go along the middle of the street instead
    const t = clamp(((a.x - e.a.x) * e.ux + (a.z - e.a.z) * e.uz + step) / e.len, 0, 1), mx = e.a.x + (e.b.x - e.a.x) * t, mz = e.a.z + (e.b.z - e.a.z) * t, md = Math.hypot(mx - a.x, mz - a.z) || 1, k = Math.min(1, (step + 0.02) / md);
    nx = a.x + (mx - a.x) * k; nz = a.z + (mz - a.z) * k;
    if (!allowed(nx, nz)) { const s = nearSeg(a.x, a.z, 30, isWalk); if (s) { const sd = Math.hypot(s.x - a.x, s.z - a.z) || 1, q = Math.min(1, (step + 0.02) / sd); nx = a.x + (s.x - a.x) * q; nz = a.z + (s.z - a.z) * q; } }   // first back to the nearest street
    a.ang += clamp(wrap(Math.atan2(mx - a.x, mz - a.z) - a.ang), -5 * dt, 5 * dt);
  }
  if (!allowed(nx, nz)) {   // still a wall in the way: stand, and after two seconds step back onto the middle of the nearest street
    a.wallT = (a.wallT || 0) + dt; nx = a.x; nz = a.z;
    if (a.wallT > 2) { const s = nearSeg(a.x, a.z, 40, isWalk); if (s) { nx = s.x; nz = s.z; } a.wallT = 0; }
  } else a.wallT = 0;
  a.x = nx; a.z = nz; a.v = sp; a.dist += step;
  if (d < Math.max(1.2, step * 1.6)) {
    a.node = e.b;
    if (++a.i >= a.path.length) { const g = a.goal; setPath(a, null); a.wait = 2 + rnd() * 2; if (a === hero && atBar(a)) a.wait = 8; if (a === hero) toast(g ? "ถึงแล้ว: " + g : "ถึงแล้ว"); }
  }
}
export function stepManual(a: Actor, dt: number, f: number, t: number) {
  if (!allowed(a.x, a.z)) { const s = nearSeg(a.x, a.z, 80, isWalk); if (s) { a.x = s.x; a.z = s.z; } }
  a.ang -= t * 2.3 * dt;
  const sp = SPEED[joy.run && a.mode === "walk" ? "run" : a.mode] * (f >= 0 ? f : f * 0.5), nx = a.x + Math.sin(a.ang) * sp * dt, nz = a.z + Math.cos(a.ang) * sp * dt, ox = a.x, oz = a.z;
  if (allowed(nx, nz)) { a.x = nx; a.z = nz; } else if (allowed(nx, a.z)) a.x = nx; else if (allowed(a.x, nz)) a.z = nz;
  const moved = Math.hypot(a.x - ox, a.z - oz); a.v = dt ? moved / dt : 0; a.dist += moved;
}
