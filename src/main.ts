// Street-level 3D walk through Nang Loeng, Bangkok, on the real map (OpenStreetMap data in city.json, see ../tools/make-city.py).
// Real: streets, lanes, canals, building outlines, trees, traffic lights, crossings, bus stops, names of public places.
// Made up: every character, bicycle and car, the colours and windows of the buildings, and most building heights.
//
// This file is the frame loop and the list of parts. Each part builds its share of the model when it loads, so the
// imports below are in the order the model is built: map, ground, street network, buildings, people, vehicles, trip, page.
import { version } from "../package.json";
import { guide, guideStep } from "./guide";
import { errors, loading } from "./dom";
import { city } from "./city";
import { clamp, wrap } from "./util";
import "./roads";
import { stage, renderer, gpu, PIXELS, FRAME_MS, labels, scene, camera, eyeCam, controls, sun, SUN, sky, shadowFloor } from "./scene";
import { UP, tmp } from "./scratch";
import { nodeList, NS, nearSeg, heightAt, isWalk, nearestNode } from "./network";
import { sigOf, lightOf } from "./junctions";
import { engine } from "./engine";
import { route, routeJS, routeWasm } from "./route";
import "./ground";
import { inBuilding, allowed } from "./buildings";
import "./bridges";
import { clearTrees, paintLights } from "./furniture";
import { declutter } from "./labels";
import { actors, pose } from "./people";
import { state, keys, joy, trip } from "./state";
import { goMark, meRing, meTag } from "./marks";
import { cars, KINDS, traffic, trafficKind, driveCars, drawCars } from "./vehicles";
import { whyText } from "./traffic";
import { drone, carRing } from "./drone";
import { newRound, bar, hero, placeNodes, routeOf, setPath, drawRoute, tourNext, goTo, setTour } from "./hero";
import { lastAng, headingIs, VIEW, setHero, setView, rideWith, paintModes } from "./view";
import { stepAuto, stepManual } from "./walk";
import { startTrip, tripOk, tripStep } from "./transit";
import { canalWalk, startCanalWalk } from "./canal-walk";
import { setMode } from "./panel";
import { pickAt, groundAt } from "./pointer";
import { drawMini, hud } from "./minimap";
import type { ViewName } from "./types";

// ---------- loop
const stats = { frames: 0 };
function resize() {
  const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2, Math.sqrt(PIXELS / (w * h)))); renderer.setSize(w, h, false); labels.setSize(w, h); camera.aspect = w / h; camera.fov = w < h ? 68 : 55; camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(stage); resize();
// The page opens in the drone view and stays there. Steering by hand, or a view button, changes it
setView("drone");
// The game starts at MRT Hua Lamphong with the walk beside the canal; the bus trip is a button in the panel. With neither in the map: a walk to the bar
if (canalWalk) startCanalWalk(); else if (tripOk) startTrip(); else { tourNext(hero); if (hero.path) { hero.ang = Math.atan2(hero.path[0].ux, hero.path[0].uz); headingIs(hero.ang); } }
/** Is a building between the camera and the character? */
function heroHidden() {
  const c = camera.position;
  for (let k = 0.04; k < 0.8; k += 0.04) { const b = inBuilding(hero.x + (c.x - hero.x) * k, hero.z + (c.z - hero.z) * k); if (b && b.hh > 1 + (c.y - 1) * k) return true; }
  return false;
}
let last = performance.now(), camT = 1, shadowR = 0, simNow = 0;   // simNow: the model clock in milliseconds; it runs faster or slower with the speed buttons
function frame(now: number) {
  if (now - last < FRAME_MS) { requestAnimationFrame(frame); return; }   // a faster screen: skip this turn
  const real = Math.min((now - last) / 1000, 0.05); last = now; stats.frames++;
  const dt = real * state.speed, T = now / 1000;

  // people
  let f = joy.f, t = joy.t;
  if (keys.has("KeyW") || keys.has("ArrowUp")) f += 1; if (keys.has("KeyS") || keys.has("ArrowDown")) f -= 1;
  if (keys.has("KeyD") || keys.has("ArrowRight")) t += 1; if (keys.has("KeyA") || keys.has("ArrowLeft")) t -= 1;
  f = clamp(f, -1, 1); t = clamp(t, -1, 1);
  if ((f || t) && hero.auto) { hero.auto = false; setTour(false); hero.auto = false; setPath(hero, null); if (state.view === "car" || state.view === "map" || state.view === "drone") setView("follow"); }
  for (const a of actors) { if (a === trip.rider) continue; if (a === hero && !a.auto) stepManual(a, dt, f, t); else stepAuto(a, dt); pose(a, dt); }
  simNow += dt * 1000; driveCars(dt, simNow); drawCars(); paintLights(simNow); tripStep(simNow);

  // the hero's marks
  if (routeOf !== hero.path) drawRoute();
  const sub = state.car || hero, dist = camera.position.distanceTo(controls.target);
  meRing.position.set(hero.x, hero.y + 0.06, hero.z); meRing.scale.setScalar(clamp(dist / 14, 1, 40)); 
  meTag.position.set(hero.x, hero.y + 3.4 + dist / 30, hero.z); meTag.visible = state.view === "map" || (state.view === "drone" && heroHidden()) || state.view === "car" || !!trip.rider; meRing.visible = !(trip.rider && state.car === trip.bus);
  goMark.scale.setScalar(clamp(dist / 20, 1, 30));
  carRing.visible = !!state.car; drone.visible = !!state.car || state.view === "drone";
  if (drone.visible && !state.car) {   // the drone view: it flies beside the character, always on the east side, right on the screen, so it never covers them
    tmp.set(hero.x + 6.5, (hero.y || 0) + 5, hero.z - 1);
    if (drone.position.distanceTo(tmp) > 60) drone.position.copy(tmp); else drone.position.lerp(tmp, 1 - Math.exp(-real / 0.4));
    drone.rotation.y = hero.ang; for (const r of drone.rotors) r.rotation.y += real * 38;
  }
  if (state.car) {
    const c = state.car; carRing.position.set(c.x, (c.y || 0) + 0.06, c.z);
    drone.position.lerp(tmp.set(c.x + 9.5, 7, c.z - 1), 1 - Math.exp(-real / 0.4)); drone.rotation.y = c.ang;
    for (const r of drone.rotors) r.rotation.y += real * 38;
  }

  // camera: glide with the subject, and turn with it unless a finger is turning the view
  const o = VIEW[state.view];
  const glide = state.view === "drone" || state.view === "car";
  tmp.set(sub.x, o.y + (state.view === "map" || glide ? 0 : sub.y || 0), sub.z).sub(controls.target); if (glide && tmp.length() < 60) tmp.multiplyScalar(1 - Math.exp(-real / 0.4));   // a drone follows softly; a jump to another place is at once
  camera.position.add(tmp); controls.target.add(tmp);
  const turn = wrap(sub.ang - lastAng); headingIs(sub.ang);
  if (state.view !== "map" && !glide && !state.drag) { tmp.copy(camera.position).sub(controls.target).applyAxisAngle(UP, turn); camera.position.copy(controls.target).add(tmp); }
  if (state.settle > 0) { state.settle -= real; const want = o.off(Math.sin(sub.ang), Math.cos(sub.ang)).add(controls.target); camera.position.lerp(want, 1 - Math.exp(-real / 0.22)); }
  controls.update();

  // close behind the character, the picture is drawn from a copy of the camera that steps in front of any building it would sit inside
  eyeCam.copy(camera);
  let want = 1;
  if (state.view === "follow") {
    tmp.copy(camera.position).sub(controls.target); want = 0.25;
    for (const k of [1, 0.85, 0.7, 0.56, 0.44, 0.34]) { const b = inBuilding(controls.target.x + tmp.x * k, controls.target.z + tmp.z * k); if (!b || controls.target.y + tmp.y * k > b.hh + 0.6) { want = k; break; } }
  }
  camT += (want - camT) * (want < camT ? 0.45 : 0.06);
  if (camT < 0.995) { eyeCam.position.copy(controls.target).add(tmp.copy(camera.position).sub(controls.target).multiplyScalar(camT)); }
  const near = clamp(dist / 45, 0.12, 25); if (Math.abs(near / eyeCam.near - 1) > 0.1 || eyeCam.aspect !== camera.aspect) { camera.near = near; camera.updateProjectionMatrix(); }
  eyeCam.near = camera.near; eyeCam.updateProjectionMatrix(); eyeCam.updateMatrixWorld();
  scene.fog.near = Math.max(140, dist * 1.3); scene.fog.far = Math.max(1500, dist * 5);
  sky.position.set(eyeCam.position.x, 0, eyeCam.position.z);
  const R = clamp(dist * 2.4, 70, 480);
  if (Math.abs(R / shadowR - 1) > 0.12) { shadowR = R; const s = sun.shadow.camera; s.left = s.bottom = -R; s.right = s.top = R; s.updateProjectionMatrix(); shadowFloor.scale.set(R * 2.2, 1, R * 2.2); }
  sun.target.position.set(sub.x, 0, sub.z); sun.position.copy(sun.target.position).addScaledVector(SUN, 600); shadowFloor.position.set(sub.x, 0.03, sub.z);

  clearTrees(eyeCam.position, controls.target, state.view === "drone" || state.view === "follow" || state.view === "car"); guideStep(now); gpu.draw(scene, eyeCam); labels.render(scene, eyeCam); declutter(now); drawMini(); hud(now);
  requestAnimationFrame(frame);
}
paintModes();
loading.remove();
requestAnimationFrame(frame);
// runs the traffic and the walkers with no picture, for the collision check: demo.soak(600) = ten minutes
function soak(seconds: number, dt = 0.05) { for (let i = 0; i < seconds / dt; i++) { simNow += dt * 1000; for (const a of actors) { if (a === trip.rider) continue; stepAuto(a, dt); traffic.walkSteps++; if (inBuilding(a.x, a.z) && !(nearSeg(a.x, a.z, 3, isWalk) && NS.d <= 1.6)) { traffic.inWall++; if (traffic.walls.length < 30) { const e = a.path && a.path[a.i]; traffic.walls.push([a.id, a.mode, +a.x.toFixed(1), +a.z.toFixed(1), e ? e.road.k + " " + e.road.n + " w" + e.road.w + " len" + Math.round(e.len) : "no path", nearSeg(a.x, a.z, 30, isWalk) ? +NS.d.toFixed(1) : -1, allowed(a.x, a.z)]); } } } driveCars(dt, simNow); tripStep(simNow); } last = performance.now(); return { ...traffic }; }
const demo = { version, guide, newRound, bar, gpu: { kind: gpu.kind, why: gpu.why }, stats, renderer, trip, startTrip, canalWalk, startCanalWalk, get simNow() { return simNow; }, soak, heightAt, lightOf, sigOf, engine, trafficKind, whyText, routeJS, routeWasm, nodeList, city, state, actors, cars, traffic, errors, camera, eyeCam, controls, allowed, inBuilding, nearSeg, nearestNode, route, pickAt, groundAt, goTo, setHero, setView, setMode, setTour, rideWith, placeNodes, keys, joy, KINDS, get hero() { return hero; } };   // for checks from the console
declare global { interface Window { demo: typeof demo } }
window.demo = demo;
