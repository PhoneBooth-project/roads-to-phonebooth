// ---------- scene
// The three.js scene: renderer, camera, orbit control, sun, sky, and the floor that catches the shadows.
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { CSS2DRenderer } from "three/addons/renderers/CSS2DRenderer.js";
import { $, errors } from "./dom";
import { makeRenderer } from "./gpu";
import { clamp, SMALL } from "./util";

export const stage = $("#stage");
// WebGPU where the browser has it, else WebGL; ?gpu=webgl asks for WebGL (see gpu.ts). `canvas` is the one the renderer really draws on
export const gpu = await makeRenderer($<HTMLCanvasElement>("#c"), new URLSearchParams(location.search).get("gpu"), (m) => errors.push(m));
export const renderer = gpu.renderer, canvas = gpu.canvas;
// The picture is drawn at no more than PIXELS points and 60 times a second, whatever the screen: a 5K 120 Hz screen would
// otherwise ask for four times the work of a laptop for no visible gain (measured 2026-12-24: GPU 93-97 % busy on m5)
export const PIXELS = 3.2e6, FRAME_MS = 1000 / 60 - 1.2;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
export const labels = new CSS2DRenderer();
labels.domElement.className = "labels";
stage.appendChild(labels.domElement);
export const scene = new THREE.Scene() as THREE.Scene & { fog: THREE.Fog };   // the cast: the fog is set two lines below and never taken away
const HORIZON = 0xe3eef2;
scene.fog = new THREE.Fog(HORIZON, 150, 1500);
export const camera = new THREE.PerspectiveCamera(55, 1, 0.2, 9000), eyeCam = camera.clone();
export const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true; controls.enablePan = false;
controls.mouseButtons = { LEFT: THREE.MOUSE.ROTATE, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.ROTATE };   // right drag turns the camera too, no Shift needed
scene.add(new THREE.HemisphereLight(0xffffff, 0xb9c2b4, 1.15));
export const sun = new THREE.DirectionalLight(0xfff1d6, 2.1), SUN = new THREE.Vector3(-0.55, 1, 0.4).normalize();
sun.castShadow = true; sun.shadow.mapSize.set(SMALL ? 1024 : 2048, SMALL ? 1024 : 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.25;
sun.shadow.camera.near = 10; sun.shadow.camera.far = 1400;
scene.add(sun, sun.target);
export const sky = (() => {
  const g = new THREE.SphereGeometry(4200, 24, 14), p = g.attributes.position, col: number[] = [], top = new THREE.Color(0x77b8ee), low = new THREE.Color(HORIZON), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) { c.copy(low).lerp(top, Math.pow(clamp(p.getY(i) / 4200, 0, 1), 0.6)); col.push(c.r, c.g, c.b); }
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false, depthTest: false }));
  m.renderOrder = -50; m.frustumCulled = false; scene.add(m); return m;
})();
export const shadowFloor = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ opacity: 0.24, depthWrite: false }));
shadowFloor.position.y = 0.03; shadowFloor.receiveShadow = true; shadowFloor.renderOrder = 2; scene.add(shadowFloor);
