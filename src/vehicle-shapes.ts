// The four vehicle shapes, each one merged geometry with its colours painted on the corners.
// White parts (OWN) take the colour of the single vehicle; the rest keep their own.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

type RGB = [number, number, number];

const paintGeo = (g: THREE.BufferGeometry, r: number, gr: number, b: number) => {
  g = g.index ? g.toNonIndexed() : g; g.deleteAttribute("uv");
  const n = g.attributes.position.count, c = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { c[i * 3] = r; c[i * 3 + 1] = gr; c[i * 3 + 2] = b; }
  g.setAttribute("color", new THREE.BufferAttribute(c, 3)); return g;
};
const box = (w: number, h: number, d: number, x: number, y: number, z: number, c: RGB) => paintGeo(new THREE.BoxGeometry(w, h, d).translate(x, y, z), ...c);   // length (front = +x), height, width
const wheels = (xs: number[], r: number, half: number) => xs.flatMap((x) => [half, -half].map((z) => paintGeo(new THREE.CylinderGeometry(r, r, 0.35, 12).rotateX(Math.PI / 2).translate(x, r, z), 0.07, 0.07, 0.07)));
const OWN: RGB = [1, 1, 1], GLASS: RGB = [0.1, 0.14, 0.13], METAL: RGB = [0.8, 0.82, 0.8], LAMP: RGB = [1, 1, 0.8], TAIL: RGB = [0.9, 0.1, 0.1];
const finish = (parts: THREE.BufferGeometry[], k = 1) => mergeGeometries(parts).rotateY(-Math.PI / 2).scale(k, k, k);   // front = +z
export const truckGeometry = () => finish([box(1.7, 2, 2.2, 2.7, 1.6, 0, OWN), box(0.1, 0.8, 1.9, 3.56, 2.1, 0, GLASS), box(1, 0.7, 2.24, 2.9, 2.1, 0, GLASS), box(5, 2.3, 2.3, -0.8, 2.15, 0, METAL), box(6.8, 0.3, 1.8, 0, 0.75, 0, GLASS),
  box(0.08, 0.25, 1.9, 3.57, 0.95, 0, LAMP), box(0.08, 0.25, 1.9, -3.32, 0.95, 0, TAIL), ...wheels([2.5, -1.4, -2.4], 0.5, 1)]);
export const busGeometry = () => finish([box(9, 2.5, 2.4, 0, 1.75, 0, OWN), box(8.3, 0.85, 2.44, -0.1, 2.25, 0, GLASS), box(0.1, 1.3, 2.1, 4.48, 2.05, 0, GLASS), box(0.08, 0.25, 2, 4.52, 0.85, 0, LAMP), box(0.08, 0.3, 2, -4.52, 0.95, 0, TAIL), ...wheels([3, -2.8], 0.5, 1.05)]);
export const songthaewGeometry = () => finish([box(4.8, 0.65, 1.8, 0, 0.75, 0, OWN), box(1.3, 0.75, 1.65, 0.85, 1.4, 0, OWN), box(0.08, 0.55, 1.5, 1.5, 1.45, 0, GLASS), box(1, 0.45, 1.68, 0.85, 1.5, 0, GLASS),
  box(2.7, 0.14, 1.85, -1.1, 2.2, 0, OWN), box(2.5, 0.5, 1.7, -1.1, 1.35, 0, [0.85, 0.8, 0.7]), ...[[0.15, 0.85], [0.15, -0.85], [-2.35, 0.85], [-2.35, -0.85]].map(([x, z]) => box(0.09, 1.1, 0.09, x, 1.65, z, OWN)),
  box(0.08, 0.2, 1.5, 2.42, 0.8, 0, LAMP), box(0.08, 0.2, 1.5, -2.42, 0.8, 0, TAIL), ...wheels([1.5, -1.5], 0.4, 0.85)]);
export function carGeometry() {
  const side = new THREE.Shape();   // sedan seen from the side, metres, front = +x
  [[-2.25, 0.3], [2.25, 0.3], [2.3, 0.8], [1.45, 0.98], [0.65, 1.5], [-1.15, 1.5], [-1.95, 1.02], [-2.3, 0.92]].forEach((p, i) => (i ? side.lineTo(p[0], p[1]) : side.moveTo(p[0], p[1])));
  return finish([
    paintGeo(new THREE.ExtrudeGeometry(side, { depth: 1.8, bevelEnabled: false }).translate(0, 0, -0.9), 1, 1, 1),
    paintGeo(new THREE.BoxGeometry(1.7, 0.4, 1.86).translate(-0.25, 1.2, 0), ...GLASS), paintGeo(new THREE.BoxGeometry(0.75, 0.05, 1.6).rotateZ(-0.58).translate(1.06, 1.25, 0), ...GLASS),
    paintGeo(new THREE.BoxGeometry(0.85, 0.05, 1.6).rotateZ(0.54).translate(-1.56, 1.27, 0), ...GLASS), paintGeo(new THREE.BoxGeometry(0.08, 0.2, 1.5).translate(2.29, 0.66, 0), ...LAMP),
    paintGeo(new THREE.BoxGeometry(0.08, 0.18, 1.5).translate(-2.29, 0.8, 0), ...TAIL),
    ...[[1.4, 0.9], [1.4, -0.9], [-1.4, 0.9], [-1.4, -0.9]].map(([x, z]) => paintGeo(new THREE.CylinderGeometry(0.37, 0.37, 0.3, 14).rotateX(Math.PI / 2).translate(x, 0.37, z), 0.07, 0.07, 0.07)),
  ]);
}
