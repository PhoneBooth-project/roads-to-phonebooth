// Helpers for the flat things on the ground: filled outlines, ribbons along a line, painted dashes.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Pt } from "./types";
import { scene } from "./scene";

// flat things on the ground are painted in a fixed order with no depth test, so nothing flickers
export const shapeOf = (poly: Pt[]) => { const s = new THREE.Shape(); poly.forEach((p, i) => (i ? s.lineTo(p[0], -p[1]) : s.moveTo(p[0], -p[1]))); return s; };
const flatMat = (color: number) => new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, depthWrite: false, depthTest: false });
export function flat(polys: Pt[][], color: number, order: number) {
  const gs = [];
  for (const p of polys) if (p.length > 2) { try { gs.push(new THREE.ShapeGeometry(shapeOf(p))); } catch { /* a broken outline is skipped */ } }
  if (!gs.length) return;
  const g = mergeGeometries(gs); g.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(g, flatMat(color)); m.renderOrder = order - 30; scene.add(m);
}
export const quad = (out: number[], x1: number, z1: number, x2: number, z2: number, w: number) => {
  const l = Math.hypot(x2 - x1, z2 - z1); if (!l) return;
  const nx = (-(z2 - z1) / l) * w, nz = ((x2 - x1) / l) * w;
  out.push(x1 + nx, 0, z1 + nz, x2 + nx, 0, z2 + nz, x2 - nx, 0, z2 - nz, x1 + nx, 0, z1 + nz, x2 - nx, 0, z2 - nz, x1 - nx, 0, z1 - nz);
};
export function strip(pos: number[], color: number, order: number) {
  if (!pos.length) return null;
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  const m = new THREE.Mesh(g, flatMat(color)); m.renderOrder = order - 30; m.frustumCulled = false; scene.add(m); return m;
}
export function ribbons(list: { p: Pt[]; w: number }[], color: number, order: number, grow = 0) {
  const pos: number[] = [];
  for (const r of list) {
    const w = r.w / 2 + grow;
    for (let i = 0; i < r.p.length - 1; i++) {
      const [x1, z1] = r.p[i], [x2, z2] = r.p[i + 1], l = Math.hypot(x2 - x1, z2 - z1); if (!l) continue;
      const ex = ((x2 - x1) / l) * w * 0.45, ez = ((z2 - z1) / l) * w * 0.45;      // a little longer, so bends have no gaps
      quad(pos, x1 - ex, z1 - ez, x2 + ex, z2 + ez, w);
    }
  }
  return strip(pos, color, order);
}
export function dashes(out: number[], p: Pt[], off: number, on: number, gap: number, w: number) {   // a painted line along a road, `off` metres to the left of its middle
  let ph = 0; const per = on + gap;
  for (let i = 0; i < p.length - 1; i++) {
    const [x1, z1] = p[i], [x2, z2] = p[i + 1], l = Math.hypot(x2 - x1, z2 - z1); if (!l) continue;
    const ux = (x2 - x1) / l, uz = (z2 - z1) / l, ox = x1 + uz * off, oz = z1 - ux * off;
    for (let t = 0; t < l;) {
      const draw = ph < on, step = Math.min(l - t, (draw ? on : per) - ph);
      if (draw) quad(out, ox + ux * t, oz + uz * t, ox + ux * (t + step), oz + uz * (t + step), w);
      t += step; ph = (ph + step) % per;
    }
  }
}
