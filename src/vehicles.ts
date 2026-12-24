// ---------- vehicles: picks the traffic engine (WebAssembly, or its TypeScript reference) and draws what it says
import * as THREE from "three";
import type { KindData } from "./types";
import { SMALL, pick } from "./util";
import { scene } from "./scene";
import { M4, Q, UP, P, SC } from "./scratch";
import { edgeY } from "./network";
import { actors } from "./people";
import { trip } from "./state";
import { KINDS, jsTraffic } from "./traffic";
import { wasmTraffic } from "./traffic-wasm";
import { engine } from "./engine";
import { carGeometry, truckGeometry, busGeometry, songthaewGeometry } from "./vehicle-shapes";

const NCAR = Math.min(400, Math.max(1, Number(new URLSearchParams(location.search).get("cars")) || (SMALL ? 40 : 80)));   // ?cars=100 asks for another number
const run = engine.x ? wasmTraffic(NCAR, 376) : jsTraffic(NCAR, 376);
export const { cars, traffic, place, hold } = run, trafficKind = run.kind;
export { KINDS };

const PAINT = [0xffffff, 0xdfe4e1, 0x4a5a52, 0xc94a4a, 0x3f7fb8, 0xefe7d2, 0xa3a9a6, 0xe0b23c];
const LOOK: [KindData, () => THREE.BufferGeometry, number[]][] = [
  [KINDS.car, carGeometry, PAINT], [KINDS.truck, truckGeometry, [0xffffff, 0x3f7fb8, 0xe0b23c, 0x5a8f5a]],
  [KINDS.bus, busGeometry, [0xefe7d2, 0x7fb3d5, 0xe8773a]], [KINDS.songthaew, songthaewGeometry, [0xc8322b]],
];
const draw: { mesh: THREE.InstancedMesh; slot: number }[] = [], meshes: THREE.InstancedMesh[] = [];   // draw[id]: the mesh of a vehicle's kind, and its place in it
for (const [kind, shape, paint] of LOOK) {
  const mine = cars.filter((c) => c.kind === kind), mesh = new THREE.InstancedMesh(shape(), new THREE.MeshLambertMaterial({ vertexColors: true }), Math.max(1, mine.length));
  mesh.count = mine.length; mesh.frustumCulled = false; mesh.castShadow = true; scene.add(mesh); meshes.push(mesh);
  mine.forEach((c, slot) => { draw[c.id] = { mesh, slot }; mesh.setColorAt(slot, new THREE.Color(pick(paint))); });
}
export function paintCar(id: number, color: number) { const { mesh, slot } = draw[id]; mesh.setColorAt(slot, new THREE.Color(color)); mesh.instanceColor!.needsUpdate = true; }

const NONE = new THREE.Matrix4().makeScale(0, 0, 0);
export function driveCars(dt: number, now: number) { run.step(dt, now, trip.rider ? actors.filter((a) => a !== trip.rider) : actors); }   // the passenger is inside the bus, not in front of it
export function drawCars() {
  for (const c of cars) {
    const { mesh, slot } = draw[c.id];
    if (!c.path) { mesh.setMatrixAt(slot, NONE); continue; }
    const e = c.path[c.i]; c.y = edgeY(e, c.d / e.len);
    mesh.setMatrixAt(slot, M4.compose(P.set(c.x, c.y, c.z), Q.setFromAxisAngle(UP, c.ang), SC.setScalar(1.08)));
  }
  for (const m of meshes) m.instanceMatrix.needsUpdate = true;
}
