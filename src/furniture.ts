// ---------- trees, traffic lights, bus stops (positions from the map, shapes assumed)
import * as THREE from "three";
import type { Pt } from "./types";
import { city } from "./city";
import { hash, clamp } from "./util";
import { scene } from "./scene";
import { M4, Q, UP, P, SC } from "./scratch";
import { nearSeg } from "./network";
import { sigOf, lightOf } from "./junctions";

export let paintLights: (now: number) => void = () => {};   // paints the lamps of every traffic light; set below, once the lamps exist
function scatter<T>(geo: THREE.BufferGeometry, mat: THREE.Material, list: T[], place: (p: T, i: number) => unknown, shadow = true) {
  if (!list.length) return null;
  const m = new THREE.InstancedMesh(geo, mat, list.length);
  list.forEach((p, i) => { place(p, i); m.setMatrixAt(i, M4); });
  m.castShadow = shadow; m.frustumCulled = false; scene.add(m); return m;
}
{
  const sz = (i: number) => 0.8 + (hash(i) % 60) / 100;
  scatter(new THREE.CylinderGeometry(0.16, 0.24, 3, 6).translate(0, 1.5, 0), new THREE.MeshLambertMaterial({ color: 0x7a5a3c }), city.trees, (p, i) => M4.compose(P.set(p[0], 0, p[1]), Q.identity(), SC.setScalar(sz(i))));
  const leaf = scatter(new THREE.IcosahedronGeometry(2.3, 1).translate(0, 4.4, 0), new THREE.MeshLambertMaterial({ color: 0xffffff }), city.trees, (p, i) => M4.compose(P.set(p[0], 0, p[1]), Q.setFromAxisAngle(UP, i), SC.setScalar(sz(i))));
  const greens = [0x5f9a55, 0x6ba95f, 0x4f8a4d, 0x7bb268].map((c) => new THREE.Color(c));
  if (leaf) city.trees.forEach((_, i) => leaf.setColorAt(i, greens[hash(i) % 4]));
  const kerb = (p: Pt): Pt => { const s = nearSeg(p[0], p[1], 14, (s) => s.road.c); if (!s) return p; const d = Math.hypot(p[0] - s.x, p[1] - s.z) || 1, w = s.seg.road.w / 2 + 1; return s.d > w ? p : [s.x + (s.d < 0.3 ? s.seg.uz : (p[0] - s.x) / d) * w, s.z + (s.d < 0.3 ? -s.seg.ux : (p[1] - s.z) / d) * w]; };
  const sig = city.street.signal.map(kerb), bus = city.street.bus.map(kerb), dark = new THREE.MeshLambertMaterial({ color: 0x2c3531 }), at = (p: Pt) => M4.compose(P.set(p[0], 0, p[1]), Q.identity(), SC.setScalar(1));
  scatter(new THREE.CylinderGeometry(0.08, 0.1, 5, 6).translate(0, 2.5, 0), dark, sig, at);
  scatter(new THREE.BoxGeometry(0.38, 1.1, 0.38).translate(0, 4.7, 0), dark, sig, at);
  // each lamp head shows the light of the approach it stands at
  const heads = sig.map((p, i) => { const cl = sigOf[i]; let ph = null, bd = 1e9; if (cl) for (const n of cl.nodes) for (const e of n.inc!) if (e.ph !== undefined) { const t = clamp(((p[0] - e.a.x) * e.ux + (p[1] - e.a.z) * e.uz) / e.len, 0, 1), d = Math.hypot(p[0] - e.a.x - e.ux * e.len * t, p[1] - e.a.z - e.uz * e.len * t); if (d < bd) { bd = d; ph = e.ph; } } return { cl, ph, was: "" }; });
  const lamp: Record<string, [y: number, colour: number, mesh?: THREE.InstancedMesh | null]> = { r: [5.05, 0xff4a3d], y: [4.7, 0xffc233], g: [4.35, 0x3ddc6e] }, OFF = new THREE.Color(0x2f3532), ON = new THREE.Color();
  for (const k in lamp) { const m = scatter(new THREE.SphereGeometry(0.13, 8, 6).translate(0, lamp[k][0], 0), new THREE.MeshBasicMaterial({ color: 0xffffff }), sig, (p) => M4.compose(P.set(p[0], 0, p[1]), Q.identity(), SC.set(1.6, 1, 1.6)), false); lamp[k].push(m); if (m) sig.forEach((_, i) => m.setColorAt(i, OFF)); }
  paintLights = (now) => heads.forEach((h, i) => { const st = h.ph === null ? "g" : lightOf(h.cl!, h.ph, now); if (st === h.was) return; h.was = st; for (const k in lamp) { const m = lamp[k][2]!; m.setColorAt(i, k === st ? ON.set(lamp[k][1]) : OFF); m.instanceColor!.needsUpdate = true; } });
  scatter(new THREE.CylinderGeometry(0.05, 0.05, 2.9, 6).translate(0, 1.45, 0), new THREE.MeshLambertMaterial({ color: 0x8a8f8c }), bus, at);
  scatter(new THREE.BoxGeometry(0.7, 0.55, 0.07).translate(0, 2.75, 0), new THREE.MeshLambertMaterial({ color: 0x2a5fb8 }), bus, (p, i) => M4.compose(P.set(p[0], 0, p[1]), Q.setFromAxisAngle(UP, i * 1.3), SC.setScalar(1)));
}
