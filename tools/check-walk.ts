// The walk the game starts with must cross no fence or wall and no railway land. Asks OpenStreetMap (Overpass) for today's
// fences along the way, so it also tells when the real map has changed.   bun run check:walk
const web = import.meta.dir + "/../web/", wasm = import.meta.dir + "/../wasm/", el: any = { classList: { add() {} } }, net = fetch;   // `el`: the little of a page that the street modules touch when they load
Object.assign(globalThis, { innerWidth: 1440, innerHeight: 900, location: { search: "" }, document: { querySelector: () => el, querySelectorAll: () => [] }, addEventListener() {},
  fetch: async (u: URL) => { const f = u.pathname.split("/").pop()!; return new Response(Bun.file((f.endsWith(".wasm") ? wasm : web) + f)); } });
const { city } = await import("../src/city"), { route, pathLen } = await import("../src/route"), { nearestNode, nearSeg, isWalk } = await import("../src/network"), { beside } = await import("../src/canal");
type P = [number, number];
const K = 111320, KX = K * Math.cos((city.origin[0] * Math.PI) / 180), xy = (p: { lat: number; lon: number }): P => [(p.lon - city.origin[1]) * KX, (city.origin[0] - p.lat) * K];
const mrt = city.transit!.stations!.find((s) => s.k === "subway" && s.n.includes("หัวลำโพง"))!, bar = city.places.find((p) => p.k === "ours")!, stop = at(city.transit!.bus!.stops[0].at);
function at(p: P) { const s = nearSeg(p[0], p[1], 120, isWalk); return s ? (Math.hypot(s.seg.a.x - p[0], s.seg.a.z - p[1]) < Math.hypot(s.seg.b.x - p[0], s.seg.b.z - p[1]) ? s.seg.a : s.seg.b) : nearestNode(p[0], p[1]); }
const toStop = (p: P) => { const w = route(at(p), stop, "walk"); return w ? pathLen(w) : Infinity; };
const exit = city.transit!.exits!.filter((x) => Math.hypot(x.at[0] - mrt.at[0], x.at[1] - mrt.at[1]) < 300).sort((p, q) => toStop(p.at) - toStop(q.at))[0];   // the exit the game starts at (tripSetup in src/transit.ts)
const walk = route(at(exit.at), at(bar.at), "walk"); if (!walk) { console.log("FAIL  no walk found"); process.exit(1); }
if (process.argv[2] === "points") { console.log(JSON.stringify(walk.map((e) => [e.b.x, e.b.z]))); process.exit(0); }
const pts = walk.flatMap((e) => [e.a, e.b]), lat = pts.map((n) => city.origin[0] - n.z / K), lon = pts.map((n) => city.origin[1] + n.x / KX);
const box = [Math.min(...lat) - 0.001, Math.min(...lon) - 0.001, Math.max(...lat) + 0.001, Math.max(...lon) + 0.001].map((v) => v.toFixed(5)).join();
const res = await net("https://overpass-api.de/api/interpreter", { method: "POST", headers: { "User-Agent": "street-model-check/1.0", "Content-Type": "application/x-www-form-urlencoded" }, body: "data=" + encodeURIComponent(`[out:json][timeout:40];(way[barrier~"^(fence|wall|hedge)$"](${box});way[landuse=railway](${box}););out tags geom;`) });
if (!res.ok) { console.log("no answer from Overpass: " + res.status); process.exit(2); }
const ways = ((await res.json()) as { elements: { id: number; tags: Record<string, string>; geometry: { lat: number; lon: number }[] }[] }).elements.map((e) => ({ id: e.id, t: e.tags, p: e.geometry.map(xy) }));
const bars = ways.filter((w) => w.t.barrier), land = ways.filter((w) => w.t.landuse === "railway");
const turn = (p: P, q: P, r: P) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]), cross = (a: P, b: P, c: P, d: P) => turn(a, b, c) * turn(a, b, d) < 0 && turn(c, d, a) * turn(c, d, b) < 0;
const inside = (p: P, l: P[]) => { let r = false; for (let i = 0, j = l.length - 1; i < l.length; j = i++) if (l[i][1] > p[1] !== l[j][1] > p[1] && p[0] < ((l[j][0] - l[i][0]) * (p[1] - l[i][1])) / (l[j][1] - l[i][1]) + l[i][0]) r = !r; return r; };
let bad = 0, rail = 0;
for (const e of walk) {
  const a: P = [e.a.x, e.a.z], b: P = [e.b.x, e.b.z];
  if (land.some((l) => inside([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], l.p))) rail += e.len;
  for (const w of bars) for (let i = 1; i < w.p.length; i++) if (cross(a, b, w.p[i - 1], w.p[i])) { bad++; console.log(`crosses ${w.t.barrier} (way ${w.id}) on ${e.road.n || e.road.k}`); }
}
console.log(`${Math.round(pathLen(walk))} m, ${Math.round(pathLen(walk.filter(beside)))} m beside the canal; ${bars.length} fences and walls, ${land.length} railway areas on the map: ${bad} crossed, ${Math.round(rail)} m on railway land`);
process.exit(bad || rail ? 1 : 0);
