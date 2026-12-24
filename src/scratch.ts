// Scratch values the drawing code fills and reads on the spot, so that nothing is allocated in the frame loop.
// Never keep one across a call into another function: that function may use it too.
import * as THREE from "three";

export const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), P = new THREE.Vector3(), SC = new THREE.Vector3(), tmp = new THREE.Vector3(), V2 = new THREE.Vector3();
