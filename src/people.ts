// ---------- cartoon people and bicycles (our own shapes, nobody real)
import * as THREE from "three";
import type { Node, Mode, Look, PersonModel, BikeModel, Actor } from "./types";
import { rnd, hash } from "./util";
import { scene } from "./scene";
import { UP } from "./scratch";
import { heightAt } from "./network";

type V3 = [number, number, number];

export const SPEED: Record<Mode, number> = { walk: 1.5, run: 4.2, bike: 6.5 };   // metres a second
const LOOKS = { skin: [0xf2c9a0, 0xe0ac7e, 0xc98f62, 0xf6d7b8], shirt: [0xe5483b, 0xf0b732, 0x2f8f5b, 0x3f7fd0, 0x8e5bc0, 0xf28a3c, 0xffffff, 0x1f9aa8], pants: [0x2f3e56, 0x4a4a4a, 0x6b4f3a, 0x2e5c4a, 0x7a8794], hair: [0x1d1a18, 0x2f241c, 0x4a3524, 0x9a9a9a] };
function makePerson(look: Look): PersonModel {
  const g = new THREE.Group(), L = (c: number) => new THREE.MeshLambertMaterial({ color: c });
  const skin = L(look.skin), shirt = L(look.shirt), pants = L(look.pants), hair = L(look.hair), shoe = L(0x2a2a2a);
  const mesh = (geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; return m; };
  const body = new THREE.Group(), upper = new THREE.Group(); upper.position.y = 0.86; body.add(upper); g.add(body);
  upper.add(mesh(new THREE.CapsuleGeometry(0.23, 0.4, 4, 10), shirt, 0, 0.28, 0));
  const head = new THREE.Group(); head.position.set(0, 0.88, 0.02);
  head.add(mesh(new THREE.SphereGeometry(0.28, 16, 12), skin, 0, 0, 0), mesh(new THREE.SphereGeometry(0.295, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.52), hair, 0, 0.02, -0.03));
  for (const x of [-0.1, 0.1]) head.add(mesh(new THREE.SphereGeometry(0.04, 8, 6), shoe, x, 0.0, 0.255));
  if (look.cap) head.add(mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.1, 14), shirt, 0, 0.2, 0), mesh(new THREE.BoxGeometry(0.36, 0.04, 0.24), shirt, 0, 0.16, 0.3));
  if (look.bag) upper.add(mesh(new THREE.BoxGeometry(0.34, 0.42, 0.18), L(look.bag), 0, 0.3, -0.27));
  upper.add(head);
  const limb = (x: number, y: number, len: number, r: number, mat: THREE.Material, foot?: boolean) => {
    const p = new THREE.Group(); p.position.set(x, y, 0);
    p.add(mesh(new THREE.CapsuleGeometry(r, len, 3, 8), mat, 0, -len / 2 - r * 0.4, 0));
    if (foot) p.add(mesh(new THREE.BoxGeometry(0.15, 0.1, 0.28), shoe, 0, -len - r - 0.08, 0.06)); else p.add(mesh(new THREE.SphereGeometry(r * 1.15, 8, 6), skin, 0, -len - r, 0));
    return p;
  };
  const legL = limb(-0.12, 0.84, 0.62, 0.095, pants, true), legR = limb(0.12, 0.84, 0.62, 0.095, pants, true);
  const armL = limb(-0.32, 0.5, 0.4, 0.07, shirt), armR = limb(0.32, 0.5, 0.4, 0.07, shirt);
  body.add(legL, legR); upper.add(armL, armR);
  g.scale.setScalar(1.2);
  return { g, body, upper, head, legL, legR, armL, armR };
}
function makeBike(color: number): BikeModel {
  const g = new THREE.Group(), L = (c: number) => new THREE.MeshLambertMaterial({ color: c }), frame = L(color), dark = L(0x222222);
  const bar = (a: V3, b: V3, r: number, mat: THREE.Material) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, A.distanceTo(B), 6), mat); m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(UP, B.clone().sub(A).normalize()); m.castShadow = true; g.add(m); };
  const wheels = [0.56, -0.56].map((z) => { const w = new THREE.Group(); w.position.set(0, 0.36, z); const t = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.035, 6, 20).rotateY(Math.PI / 2), dark); t.castShadow = true; w.add(t, new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.62, 0.03), frame), new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.03, 0.62), frame)); g.add(w); return w; });
  bar([0, 0.36, -0.56], [0, 0.95, -0.22], 0.03, frame); bar([0, 0.95, -0.22], [0, 0.98, 0.42], 0.03, frame); bar([0, 0.45, 0.02], [0, 0.95, -0.22], 0.03, frame);
  bar([0, 0.45, 0.02], [0, 0.98, 0.42], 0.03, frame); bar([0, 0.36, -0.56], [0, 0.45, 0.02], 0.03, frame); bar([0, 0.36, 0.56], [0, 1.12, 0.4], 0.03, frame);
  bar([-0.26, 1.12, 0.4], [0.26, 1.12, 0.4], 0.025, dark);
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.06, 0.3), dark); seat.position.set(0, 1.0, -0.24); g.add(seat);
  g.scale.setScalar(1.2);
  return { g, wheels };
}
export const actors: Actor[] = [];
export function addActor(node: Node, mode: Mode, i: number) {
  const look = { skin: LOOKS.skin[hash(i) % 4], shirt: LOOKS.shirt[i % 8], pants: LOOKS.pants[hash(i + 3) % 5], hair: LOOKS.hair[hash(i + 7) % 4], cap: i % 3 === 1, bag: i % 4 === 0 ? 0x355c9a : 0 };
  const a = { id: i, x: node.x, z: node.z, ang: rnd() * 6.28, mode, v: 0, node, path: null, i: 0, auto: true, wait: 0, ph: rnd() * 6, dist: 0, jit: (rnd() - 0.5) * 1.2, goal: null, person: makePerson(look), bike: makeBike(LOOKS.shirt[(i + 3) % 8]) } as Actor;   // the cast: grp follows on the next line, y on the first frame
  a.grp = new THREE.Group(); a.grp.add(a.person.g, a.bike.g); scene.add(a.grp);
  actors.push(a); return a;
}
export function pose(a: Actor, dt: number) {   // swing arms and legs from how fast it really moves
  const p = a.person, sp = a.v, bike = a.mode === "bike", k = 1 - Math.exp(-dt * 10);
  a.bike.g.visible = bike;
  let leg = 0, arm = 0, lean = 0, bob = 0, base = 0, armBase = 0;
  if (bike) { a.ph += sp * dt * 1.5; leg = 0.5; base = -1.0; lean = 0.5; armBase = -1.05; for (const w of a.bike.wheels) w.rotation.x += (sp * dt) / 0.4; }
  else if (sp > 0.1) { const run = sp > 2.6; a.ph += sp * dt * (run ? 2.3 : 4.1); leg = run ? 0.95 : 0.55; arm = run ? 1.0 : 0.5; lean = run ? 0.2 : 0.03; bob = run ? 0.09 : 0.035; armBase = run ? -0.25 : 0; }
  const s = Math.sin(a.ph);
  p.legL.rotation.x += (base + s * leg - p.legL.rotation.x) * k; p.legR.rotation.x += (base - s * leg - p.legR.rotation.x) * k;
  p.armL.rotation.x += (armBase - s * arm - p.armL.rotation.x) * k; p.armR.rotation.x += (armBase + s * arm - p.armR.rotation.x) * k;
  p.upper.rotation.x += (lean - p.upper.rotation.x) * k; p.head.rotation.x = -p.upper.rotation.x * 0.8;
  p.body.position.y += ((bike ? 0.2 : Math.abs(s) * bob) - p.body.position.y) * k; p.body.position.z += ((bike ? -0.2 : 0) - p.body.position.z) * k;
  a.y = heightAt(a.x, a.z); a.grp.position.set(a.x, a.y, a.z); a.grp.rotation.y = a.ang;
}
