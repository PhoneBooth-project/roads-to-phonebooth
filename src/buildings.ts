// ---------- buildings: real outlines; colour, windows and (mostly) height are assumed
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Pt, Building } from "./types";
import { city } from "./city";
import { hash, inPoly } from "./util";
import { scene } from "./scene";
import { shapeOf } from "./flat";
import { cellOf, put, nearSeg, isWalk } from "./network";

const bGrid = new Map<number, Building[]>();   // which buildings touch each 40 m cell

{
  const WALL = [0xf3ead7, 0xf6f1e7, 0xe9dcc3, 0xf2dfc9, 0xdfe8dc, 0xdde6ee, 0xf0d9d3, 0xe6e2da, 0xfaf6ee, 0xead7b8].map((c) => new THREE.Color(c));
  const ROOF = [0xb9b4aa, 0xa9a39a, 0xc2b9ad, 0x9aa0a3, 0xb0705a, 0x8f958f].map((c) => new THREE.Color(c));
  const TW = new THREE.Color(0xfbf1dc), TR = new THREE.Color(0xc8552b);
  const pos: number[] = [], nor: number[] = [], uv: number[] = [], col: number[] = [], roofs: THREE.BufferGeometry[] = [];
  city.buildings.forEach((b, i) => {
    let p = b.p; if (p.length < 3) return;
    let area = 0; for (let k = 0, j = p.length - 1; k < p.length; j = k++) area += p[j][0] * p[k][1] - p[k][0] * p[j][1];
    if (area < 0) p = p.slice().reverse();
    const hs = hash(i), h = b.h || (b.t ? 12 : b.k === "h" ? 6.4 : b.k === "r" ? 3.6 : b.k === "a" ? 19.2 : 3.2 * (2 + (hs % 3)));   // height not in the map: assumed
    b.hh = h;
    const wc = b.t ? TW : WALL[hs % WALL.length], rc = b.t ? TR : ROOF[(hs >>> 5) % ROOF.length], floors = Math.max(1, Math.round(h / 3.2));
    for (let k = 0; k < p.length; k++) {
      const a = p[k], c = p[(k + 1) % p.length], dx = c[0] - a[0], dz = c[1] - a[1], l = Math.hypot(dx, dz); if (l < 0.05) continue;
      const nx = dz / l, nz = -dx / l, u1 = l < 2.2 ? 0.14 : Math.max(1, Math.round(l / 3.2));
      // two triangles, wound so the outside is the front
      const corners: [Pt, number, number, number][] = [[a, 0, 0, 0], [a, h, 0, floors], [c, h, u1, floors], [a, 0, 0, 0], [c, h, u1, floors], [c, 0, u1, 0]];
      for (const [q, y, u, v] of corners) { pos.push(q[0], y, q[1]); nor.push(nx, 0, nz); uv.push(u, v); col.push(wc.r, wc.g, wc.b); }
    }
    try {
      const g = new THREE.ShapeGeometry(shapeOf(p)); g.rotateX(-Math.PI / 2); g.translate(0, h, 0); g.deleteAttribute("uv");
      const c = new Float32Array(g.attributes.position.count * 3); for (let k = 0; k < c.length; k += 3) { c[k] = rc.r; c[k + 1] = rc.g; c[k + 2] = rc.b; }
      g.setAttribute("color", new THREE.BufferAttribute(c, 3)); roofs.push(g);
    } catch { /* skipped */ }
    let x1 = 1e9, x2 = -1e9, z1 = 1e9, z2 = -1e9; for (const q of p) { x1 = Math.min(x1, q[0]); x2 = Math.max(x2, q[0]); z1 = Math.min(z1, q[1]); z2 = Math.max(z2, q[1]); }
    put(bGrid, x1, z1, x2, z2, b);
  });
  const cv = document.createElement("canvas"); cv.width = cv.height = 128;   // one window bay: 3.2 m wide, one floor high
  const c2 = cv.getContext("2d")!; c2.fillStyle = "#fff"; c2.fillRect(0, 0, 128, 128);
  c2.fillStyle = "#d9d5cc"; c2.fillRect(0, 122, 128, 6);
  c2.fillStyle = "#e9e6de"; c2.fillRect(26, 28, 76, 72); c2.fillStyle = "#56687a"; c2.fillRect(31, 33, 66, 62); c2.fillStyle = "#7d8fa1"; c2.fillRect(31, 33, 66, 20);
  c2.fillStyle = "#e9e6de"; c2.fillRect(62, 33, 4, 62);
  const tex = new THREE.CanvasTexture(cv); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  const walls = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: tex, vertexColors: true, side: THREE.DoubleSide }));
  const roof = new THREE.Mesh(mergeGeometries(roofs), new THREE.MeshLambertMaterial({ vertexColors: true }));
  for (const m of [walls, roof]) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; scene.add(m); }
}
export function inBuilding(x: number, z: number) {
  const l = bGrid.get(cellOf(x) * 1000 + cellOf(z)); if (!l) return null;
  for (const b of l) if (inPoly(x, z, b.p)) return b;
  return null;
}
// where a person may stand: on a street or its pavement, never inside a building (a passage through one is a street)
export function allowed(x: number, z: number) {
  const s = nearSeg(x, z, 24, isWalk, (s, d) => d - s.road.w / 2); if (!s) return false;
  if (s.d <= 1.6) return true;
  return s.d - s.seg.road.w / 2 <= 3.2 && !inBuilding(x, z);
}
