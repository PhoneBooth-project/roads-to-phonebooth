// ---------- names from the map: public places, canals, streets. Shown only when close enough to matter
import { CSS2DObject } from "three/addons/renderers/CSS2DRenderer.js";
import type { Pt } from "./types";
import { city } from "./city";
import { inBox } from "./util";
import { MAINRE, carRoads } from "./roads";
import { scene, labels, eyeCam } from "./scene";
import { P, V2 } from "./scratch";
import { inBuilding } from "./buildings";
import { state } from "./state";

/** One name on the screen, with its size and place in pixels. */
interface Tag { el: HTMLElement; w: number; h: number; rank: number; x: number; y: number; far: number }

const RANK = ["l-me", "l-go", "l-mkt", "l-key", "l-gate", "l-road"], sizeOf = new Map<string, [number, number]>(), tags: CSS2DObject[] = [];
export function label(text: string, cls: string, x: number, y: number, z: number, lim?: number) {
  const el = document.createElement("div"); el.className = cls; el.textContent = text;
  const o = new CSS2DObject(el); o.position.set(x, y, z); o.userData.lim = lim; scene.add(o); if (lim) tags.push(o); return o;
}
for (const g of city.places) { const key = g.n === "ตลาดนางเลิ้ง", ours = g.k === "ours"; label(g.n, ours ? "l-gate l-key l-mkt l-ours" : key ? "l-gate l-key l-mkt" : "l-gate", g.at[0], ours ? (inBuilding(g.at[0], g.at[1])?.hh || 6) + 4 : key ? 17 : g.k === "bridge" ? 7 : 15, g.at[1], key || ours ? 5000 : 650); }
const nameOnce = (list: { n: string; p: Pt[] }[], cls: string, y: number, lim: number) => {
  const by = new Map<string, Pt[]>();
  for (const r of list) if (r.n) by.set(r.n, (by.get(r.n) || []).concat(r.p));
  for (const [n, pts] of by) {
    const mx = pts.reduce((a, p) => a + p[0], 0) / pts.length, mz = pts.reduce((a, p) => a + p[1], 0) / pts.length;
    const at = pts.reduce((a, p) => (Math.hypot(p[0] - mx, p[1] - mz) < Math.hypot(a[0] - mx, a[1] - mz) ? p : a));
    if (inBox(at[0], at[1], -40)) label(n, cls, at[0], y, at[1], lim);
  }
};
const BIG = /^คลอง(ผดุงกรุงเกษม|มหานาค)$/, canals = [...city.canals, ...city.water].filter((c) => /^คลอง/.test(c.n));
nameOnce(canals.filter((c) => BIG.test(c.n)), "l-gate l-key l-water", 4, 2500);
nameOnce(canals.filter((c) => !BIG.test(c.n)), "l-gate l-water", 4, 500);
nameOnce(carRoads.filter((r) => MAINRE.test(r.k) && !/_link$/.test(r.k)), "l-road", 5, 1300);
nameOnce(city.roads.filter((r) => !MAINRE.test(r.k)), "l-road l-soi", 4, 300);
let tidyAt = -1e9;
export function declutter(now: number) {   // names must not cover each other: the more important one stays
  if (now - tidyAt < 200 && now >= tidyAt) return;
  tidyAt = now;
  const items: Tag[] = [], W = labels.domElement.clientWidth, H = labels.domElement.clientHeight;
  const street = state.view === "map" ? 1 : 0.4;   // down on the street only the names nearby matter
  for (const o of tags) o.visible = eyeCam.position.distanceTo(o.position) < o.userData.lim * (o.userData.lim > 2000 ? 1 : street);
  scene.traverseVisible((o) => {
    if (!(o as { isCSS2DObject?: boolean }).isCSS2DObject) return;   // the two casts: traverse hands out plain objects; three.js sets this flag on a name (its types do not list it)
    const el = (o as CSS2DObject).element;
    P.setFromMatrixPosition(o.matrixWorld).project(eyeCam);
    if (P.z > 1 || Math.abs(P.x) > 1.1 || Math.abs(P.y) > 1.1) return;
    if (state.view !== "map" && !el.classList.contains("l-me") && !el.classList.contains("l-go") && !el.classList.contains("l-ours")) {   // a name behind a building is not shown through the wall
      const c = eyeCam.position, w = V2.setFromMatrixPosition(o.matrixWorld); let behind = false;
      for (let k = 1; k < 16 && !behind; k++) { const t = k / 16, bl = inBuilding(c.x + (w.x - c.x) * t, c.z + (w.z - c.z) * t); if (bl && c.y + (w.y - c.y) * t < bl.hh) behind = true; }
      if (behind) { el.classList.add("hid"); return; }
    }
    const key = el.className.replace(" hid", "") + "|" + el.textContent.length + "|" + innerWidth;
    if (!sizeOf.has(key) && el.offsetWidth) sizeOf.set(key, [el.offsetWidth, el.offsetHeight]);
    const [w, h] = sizeOf.get(key) || [70, 22], rank = RANK.findIndex((c) => el.classList.contains(c));
    items.push({ el, w, h, rank: rank < 0 ? 9 : rank, x: (P.x * W) / 2, y: (-P.y * H) / 2, far: P.z });
  });
  items.sort((a, b) => a.rank - b.rank || a.far - b.far);
  const kept: Tag[] = [];
  for (const i of items) {
    const hit = kept.some((k) => Math.abs(k.x - i.x) < (k.w + i.w) / 2 + 3 && Math.abs(k.y - i.y) < (k.h + i.h) / 2 + 3);
    i.el.classList.toggle("hid", hit);
    if (!hit) kept.push(i);
  }
}
