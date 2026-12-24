// Nothing is exported: loading this file builds the bridges into the scene.
import * as THREE from "three";
import { city } from "./city";
import { scene } from "./scene";

/** One cross-section of a bridge: a point on its middle line, the unit vector to its left, and the metres along it. */
interface Cut { x: number; z: number; nx: number; nz: number; s: number }

{ // bridges: a deck that rises over the canal, with white railings (shape assumed, place and length from the map)
  const deck: number[] = [], road: number[] = [], rail: number[] = [], posts: number[][] = [];
  const band = (out: number[], a: Cut, b: Cut, ya: number, yb: number, la: number, lb: number, ha = 0, hb = 0) => {   // a strip between two cross-sections; l = metres left of the middle, h = extra height
    const P = (q: Cut, y: number, l: number, h: number) => [q.x + q.nx * l, y + h, q.z + q.nz * l], A1 = P(a, ya, la, ha), A2 = P(a, ya, lb, hb), B1 = P(b, yb, la, ha), B2 = P(b, yb, lb, hb);
    out.push(...A1, ...B1, ...B2, ...A1, ...B2, ...A2);
  };
  for (const r of city.roads) {
    if (!r.b || r.len < 3) continue;
    const pts: Cut[] = []; let s = 0;
    for (let i = 0; i < r.p.length - 1; i++) {
      const [x1, z1] = r.p[i], [x2, z2] = r.p[i + 1], l = Math.hypot(x2 - x1, z2 - z1); if (!l) continue;
      const n = Math.max(1, Math.ceil(l / 1.5));
      for (let k = i ? 1 : 0; k <= n; k++) pts.push({ x: x1 + ((x2 - x1) * k) / n, z: z1 + ((z2 - z1) * k) / n, nx: (z2 - z1) / l, nz: -(x2 - x1) / l, s: s + (l * k) / n });
      s += l;
    }
    const hw = r.w / 2, out = hw + (r.d ? 2.4 : 0.3), y = (q: Cut) => r.H * Math.sin((Math.PI * q.s) / r.len) + 0.05;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1], ya = y(a), yb = y(b);
      band(deck, a, b, ya, yb, out, -out); if (r.d) band(road, a, b, ya, yb, hw, -hw, 0.03, 0.03);
      for (const sd of [1, -1]) { band(deck, a, b, ya, yb, sd * out, sd * out, 0, -0.9); band(rail, a, b, ya, yb, sd * out, sd * out, 1.0, 0.82); band(rail, a, b, ya, yb, sd * out, sd * out, 0.55, 0.45); }
      if (i % 2 === 0) for (const sd of [1, -1]) posts.push([a.x + a.nx * sd * out, ya, a.z + a.nz * sd * out]);
    }
  }
  const solid = (pos: number[], color: number) => { if (!pos.length) return; const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color, side: THREE.DoubleSide })); m.castShadow = true; m.frustumCulled = false; scene.add(m); };
  solid(deck, 0xd9d6cb); solid(road, 0x5f6863); solid(rail, 0xf7f6f0);
  if (posts.length) { const m = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 1.1, 0.16).translate(0, 0.55, 0), new THREE.MeshLambertMaterial({ color: 0xf7f6f0 }), posts.length); const M = new THREE.Matrix4(); posts.forEach((p, i) => m.setMatrixAt(i, M.makeTranslation(p[0], p[1], p[2]))); m.castShadow = true; m.frustumCulled = false; scene.add(m); }
}
