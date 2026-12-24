// ---------- the drone: only the camera of the picture, shown in the drone view and when a vehicle is followed
import * as THREE from "three";
import { scene } from "./scene";

export const drone = new THREE.Group() as THREE.Group & { rotors: THREE.Mesh[] };   // the cast: rotors is our own field on a three.js object, set below
{
  const dark = new THREE.MeshLambertMaterial({ color: 0x1b2620 }), shell = new THREE.MeshLambertMaterial({ color: 0xff7a1a });
  drone.add(new THREE.Mesh(new THREE.BoxGeometry(5, 1.8, 7), shell));
  drone.rotors = [];
  for (const [x, z] of [[6, 6], [-6, 6], [6, -6], [-6, -6]]) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.6, 8.6), dark); arm.position.set(x / 2, 0.2, z / 2); arm.rotation.y = Math.atan2(x, z); drone.add(arm);
    const rotor = new THREE.Mesh(new THREE.BoxGeometry(7, 0.15, 0.7), dark); rotor.position.set(x, 1.2, z); drone.add(rotor); drone.rotors.push(rotor);
  }
  drone.scale.setScalar(0.22); drone.visible = false; scene.add(drone);
}
export const carRing = new THREE.Mesh(new THREE.RingGeometry(3.4, 4, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x1f5fbf, transparent: true, opacity: 0.85, depthWrite: false, depthTest: false, side: THREE.DoubleSide }));
carRing.renderOrder = -1; carRing.visible = false; scene.add(carRing);
