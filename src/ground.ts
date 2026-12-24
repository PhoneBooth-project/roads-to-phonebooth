// The ground: grass, water, canals, every way of the map with its pavement, lane lines, kerbs and zebra crossings.
// Nothing is exported: loading this file paints the ground into the scene.
import * as THREE from "three";
import { city } from "./city";
import { MAINRE, LANE, carRoads, footWays, lanes } from "./roads";
import { scene } from "./scene";
import { flat, quad, strip, ribbons, dashes } from "./flat";
import { nearSeg } from "./network";

const ground = new THREE.Mesh(new THREE.PlaneGeometry(14000, 14000).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xe6e9df, depthWrite: false, depthTest: false }));
ground.renderOrder = -40; scene.add(ground);
flat(city.grounds.filter((g) => g.c === "p").map((g) => g.p), 0xdad9cf, 1);
flat(city.grounds.filter((g) => g.c === "g").map((g) => g.p), 0xbcdba6, 2);
flat(city.parks, 0xb0d69a, 2);
flat(city.water.map((w) => w.p), 0x6fb3c8, 3);
ribbons(city.canals.map((c) => ({ p: c.p, w: c.k === "canal" || c.k === "river" ? 14 : 4 })), 0x6fb3c8, 3);   // canals the map holds only as a line
// every way of the map is drawn, also the private ones nobody in the model uses, so no street is missing from the picture
ribbons(carRoads, 0xcfcfc6, 4, 2.4);        // pavement beside every street (assumed 2.4 m)
ribbons(footWays.filter((r) => r.k !== "service"), 0xd8d2c0, 5);
ribbons(lanes, 0xcfcfc6, 5, 0.5); ribbons(lanes, 0x8b918c, 6);   // back lanes and soi: concrete, narrow
ribbons(carRoads, 0x5f6863, 6);
{
  const white: number[] = [], yellow: number[] = [];
  for (const r of carRoads) {
    if (!MAINRE.test(r.k) || /_link$/.test(r.k)) continue;
    if (!r.one) dashes(yellow, r.p, 0, 1, 0, 0.11);
    for (let j = 1; j < r.L; j++) for (const s of r.one ? [1] : [1, -1]) dashes(white, r.p, s * (r.one ? (j - r.L / 2) * LANE : j * LANE), 3, 6, 0.08);
  }
  const kerbW: number[] = [], kerbB: number[] = [];             // black and white kerb of the big streets
  for (const r of carRoads) if (MAINRE.test(r.k)) for (const s of [1, -1]) { dashes(kerbW, r.p, s * (r.w / 2 + 0.1), 1, 0, 0.14); dashes(kerbB, r.p, s * (r.w / 2 + 0.1), 1, 1, 0.14); }
  strip(kerbW, 0xf2f2ec, 7); strip(kerbB, 0x2b302d, 7.5);
  strip(yellow, 0xe6c23a, 7); strip(white, 0xf2f2ec, 7);
}

// zebra crossings, where the map has one on a street
{
  const pos: number[] = [];
  for (const [x, z] of city.street.crossing) {
    const s = nearSeg(x, z, 4, (s) => s.road.c); if (!s) continue;
    const { ux, uz } = s.seg, w = s.seg.road.w;
    for (let o = -w / 2 + 0.5; o <= w / 2 - 0.5; o += 1.1) { const cx = s.x + uz * o, cz = s.z - ux * o; quad(pos, cx - ux * 1.6, cz - uz * 1.6, cx + ux * 1.6, cz + uz * 1.6, 0.28); }
  }
  strip(pos, 0xf4f4ee, 8);
}
