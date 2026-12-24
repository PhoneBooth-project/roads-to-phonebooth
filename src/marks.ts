// The marks of the hero: the ring under it, its name tag, and the ring and tag at the place it is going to.
import * as THREE from "three";
import { scene } from "./scene";
import { label } from "./labels";

export const goMark = new THREE.Mesh(new THREE.RingGeometry(1.3, 1.9, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x1f5fbf, transparent: true, opacity: 0.9, depthWrite: false, depthTest: false, side: THREE.DoubleSide }));
goMark.renderOrder = -1; goMark.visible = false; scene.add(goMark);
export const goTag = label("", "l-go", 0, 4, 0); goTag.visible = false;
export const meRing = new THREE.Mesh(new THREE.RingGeometry(0.75, 1.0, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x1f5fbf, transparent: true, opacity: 0.85, depthWrite: false, depthTest: false, side: THREE.DoubleSide }));
meRing.renderOrder = -1; scene.add(meRing);
export const meTag = label("ตัวเรา", "l-me", 0, 0, 0);
