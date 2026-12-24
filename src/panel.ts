// ---------- panel
// The panel beside the picture: facts about the model, places to go to, the public transport trip, the mode and speed buttons.
import { version } from "../package.json";
import { gpu } from "./scene";
import { createIcons } from "lucide";
import type { Mode, BusStop, PlaceNode } from "./types";
import { $, ICONS } from "./dom";
import { city } from "./city";
import { nearestNode } from "./network";
import { engine } from "./engine";
import { route, pathLen } from "./route";
import { state, trip } from "./state";
import { hero, placeNodes, setPath, goTo, setTour } from "./hero";
import { setView, paintModes } from "./view";
import { BUS, tripOk, startTrip } from "./transit";
import { canalWalk, startCanalWalk } from "./canal-walk";

{ // the version (calver.ts writes it): v26.12.24-alpha.1805, with its date in full
  const [y, m, d] = version.split("-")[0].split(".");
  $("#ver").textContent = "v" + version;
  $("#version").textContent = `รุ่น v${version} · 20${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
}
$("#e-stat").textContent = (engine.x ? `ตัวหาเส้นทางและกฎจราจรทำงานด้วย WebAssembly (engine.wasm ${engine.bytes.toLocaleString("en")} ไบต์) ` : "ตัวหาเส้นทางและกฎจราจรทำงานด้วย JavaScript (โหลด WebAssembly ไม่ได้) ") + "ภาพ 3D วาด" + (gpu.kind === "webgpu" ? "ด้วย WebGPU" : gpu.why ? `ด้วย WebGL (ขอ WebGPU แล้วไม่ได้: ${gpu.why})` : "ด้วย WebGL");
$("#h-stat").textContent = `ตึกในภาพ ${city.stats.buildings.toLocaleString("en")} หลัง มีความสูงจริงในแผนที่ ${city.stats.height_known.toLocaleString("en")} หลัง ที่เหลือเป็นค่าสมมติ สีตึกและหน้าต่างก็สมมติ`;
$("#w-stat").textContent = `สถานที่ราชการ โรงเรียน โรงพยาบาล และเขตทหาร แสดงเป็นตึกบนแผนที่สาธารณะเท่านั้น ทางภายในและทางส่วนบุคคล ${city.stats.ways_shut.toLocaleString("en")} เส้นวาดไว้ให้เห็น แต่ตัวการ์ตูนและรถไม่เข้าไป`;
{
  const ICON: Record<string, string> = { market: "store", ours: "store", place_of_worship: "landmark", park: "trees" }, list: { p: PlaceNode; m: number }[] = [];
  for (const p of placeNodes) { if (p.k === "government" || p.k === "school") continue; const r = p.node === hero.node ? [] : route(hero.node, p.node, "walk"); if (r) list.push({ p, m: pathLen(r) }); }
  const top = (p: PlaceNode) => (p.k === "ours" ? 2 : p.n === "ตลาดนางเลิ้ง" ? 1 : 0);
  list.sort((a, b) => top(b.p) - top(a.p) || a.m - b.m);
  for (const { p } of list.slice(0, 9)) {
    const b = document.createElement("button");
    b.innerHTML = `<i data-lucide="${ICON[p.k] || "map-pin"}"></i><span></span>`; b.querySelector("span")!.textContent = p.n;
    b.onclick = () => { goTo(p.node.x, p.node.z, p.n); if (state.view === "car") setView("follow"); };
    $("#goto").appendChild(b);
  }
  if (tripOk && BUS) {
    const km = (m: number) => (m >= 1000 ? (m / 1000).toFixed(1) + " กม." : m + " ม."), min = (m: number, kmh: number) => Math.max(1, Math.round(m / (kmh * 1000 / 60)));
    const exit = trip.exit.ref ? `ทางออก ${trip.exit.ref}` : "ทางออกที่ใกล้ป้ายที่สุด", name = (p: BusStop) => (p.n ? `ป้าย “${p.n}”` : "ป้ายที่ไม่มีชื่อในแผนที่");
    const rows = [["เดิน", `MRT หัวลำโพง (${exit}) ไป${name(trip.a)}`, `${km(trip.w1)} · ราว ${min(trip.w1, 4.5)} นาที`],
      ["รถเมล์", `สาย ${BUS.ref} ${BUS.name.includes("วนซ้าย") ? "(วนซ้าย)" : ""} ผ่าน ${BUS.stops.length - 2} ป้าย`, `${km(BUS.len)} · ราว ${min(BUS.len, 12)} นาที`],
      ["เดิน", `ลง${name(trip.b)} เดินเข้าร้าน`, `${km(trip.w2)} · ราว ${min(trip.w2, 4.5)} นาที`], ["ถึง", trip.shopName, ""]];
    for (const [k, t, m] of rows) { const li = document.createElement("li"); li.innerHTML = "<b></b><span></span><small></small>"; li.children[0].textContent = k; li.children[1].textContent = t; li.children[2].textContent = m; $("#trip-steps").appendChild(li); trip.steps.push(li); }
    if (trip.walkAll) $("#trip-walk").textContent = `เทียบ: เดินอย่างเดียวจาก MRT หัวลำโพงถึงร้าน ${km(trip.walkAll)} ราว ${min(trip.walkAll, 4.5)} นาที`;
    $("#trip-go").onclick = startTrip;
    if (canalWalk) { $("#canal-text").textContent = `${km(canalWalk.m)} · ราว ${min(canalWalk.m, 4.5)} นาที · ริมคลอง ${km(canalWalk.water)}`; $("#canal-go").onclick = startCanalWalk; } else $("#canal").hidden = true;
  } else $("#trip").hidden = true;
  createIcons(ICONS);
}
export function setMode(m: Mode) {
  hero.mode = m; paintModes();
  if (hero.auto && hero.path) { const e = hero.path[hero.path.length - 1], g = hero.goal; hero.node = nearestNode(hero.x, hero.z); const p = route(hero.node, e.b, m === "bike" ? "bike" : "walk"); if (p) setPath(hero, p, g); }
}
for (const b of document.querySelectorAll<HTMLButtonElement>("#modes button[data-mode]")) b.onclick = () => setMode(b.dataset.mode as Mode);
for (const b of document.querySelectorAll<HTMLButtonElement>("#speed button")) b.onclick = () => { state.speed = +b.dataset.speed!; paintModes(); };
$("#tour").onclick = () => { setTour(!state.tour); if (!state.tour) { setPath(hero, null); hero.auto = false; } };

/** Folds the panel away, so the picture fills the page, and back. The browser remembers it. */
export function foldPanel(on = !$("#app").classList.contains("folded")) {
  $("#app").classList.toggle("folded", on);
  const b = $("#fold"); b.setAttribute("aria-expanded", String(!on)); b.setAttribute("aria-label", on ? "เปิดแถบข้อมูล" : "พับแถบข้อมูล");
  try { localStorage.setItem("folded", on ? "1" : ""); } catch { /* storage is off: it just forgets */ }
}
$("#fold").onclick = () => foldPanel();
{ let was = ""; try { was = localStorage.getItem("folded") || ""; } catch { /* the same */ } if (was) foldPanel(true); }
