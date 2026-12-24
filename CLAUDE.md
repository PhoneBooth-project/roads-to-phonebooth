# roads-to-phonebooth: every road leads to the bar

A 3D street model of old-town Bangkok on the real OpenStreetMap map, from Nang Loeng down to Yaowarat and
Hua Lamphong. Open source since 2026-12-24, on Nat's word.

## Purpose

- The bar is **Phone Booth Cider Bar · Brown Matcha House**, Soi Luk Luang 7, pinned by hand in `tools/make-city.py`.
- **Every road and every line leads to the bar.** A new feature earns its place by helping someone get there:
  on foot, by bicycle, by bus, MRT, train or canal boat. The bar is where a walk starts and where a trip ends.
- **It is a meeting place for people and AI.** The page is for a person finding the way; the data and the code
  are for an agent that wants to add to it.

## What to contribute

- A way to reach the bar that is not there yet (another bus line, the canal boat with its real timetable,
  a walk from another station), worked out from map data and checked on the page.
- Better street detail on the routes people really take to the bar: crossings, bridges, stops, shop fronts.
- Corrections where the model and the real street differ. Say where the fact comes from.

## Rules

- **The map is OpenStreetMap** (ODbL): keep the credit on the page. A fact that is not in the map (light timing,
  building colour, most heights, bus speed) is assumed, and the page says so.
- **Transport is worked out from data, not typed in.** `tools/make-city.py` searches the bus relations for the ride;
  it does not hold a hand-written route. When the data is wrong, fix the search or say so on the page.
- **Everything that moves is made up.** No real number plate, no photo of a real car, no face.
- **Public places only.** No private homes, no names or addresses of people. The one hand-added place is our own
  bar. Government and military sites are buildings on a public map and nothing more.
- **Vehicles never overlap.** `demo.soak(seconds)` in the page console counts overlaps in `demo.traffic.hits`;
  it must stay 0. Do not change how it counts.
- **The page stays light on the machine.** It draws at most 3.2 million points, 60 times a second (`PIXELS`,
  `FRAME_MS` in `src/scene.ts`), and the browser stops it when the tab is hidden. Close test tabs after each check.
- Web UI: Lucide icons, no emoji, text 12 px or larger. Thai on the page.
- No force or delete git operations. The page is published with `tools/deploy-pages.sh` (the `gh-pages` branch).
- This repo is public: no key, token, account id, private address or person's name goes into a file or a commit message.

## Build

```
uv run --with osmium python -I tools/cut-pbf.py <thailand.osm.pbf> 13.732 100.495 13.775 100.530 <raw folder>
python3 -I tools/make-city.py <raw folder> web/city.json     # prints the bus ride it found
bun run wasm                                     # only after editing wasm/engine.c (needs zig)
bun install && bun run build && bun run serve       # 127.0.0.1:4392
```

- `web/`: the page (`index.html`, `style.css`) and the map (`city.json`). `tools/`: scripts a person runs. The root holds only what a tool must find there.
- `tools/cut-pbf.py`: one area out of a Geofabrik `.osm.pbf` (streets, buildings, water, stops, transport relations).
- `tools/make-city.py`: metres from the origin (Nang Loeng market), the model box, the bar's pin, and `transit`.
- `src/*.ts`: TypeScript, strict (`bun run typecheck`). `types.ts` holds the data shapes; `network.ts` the street graph;
  `traffic.ts` lanes, lights and the overlap guard; `vehicles.ts` draws them; `walk.ts` and `hero.ts` the people; `transit.ts` the trip; `main.ts` the loop.
- `tools/calver.ts`: the version in `package.json`, shown on the page. Bump it with every deploy (`.claude/skills/calver`).
- `src/canal.ts`: the weights that keep every walk beside Khlong Phadung Krung Kasem and out of the railway station's fence.
  `src/canal-walk.ts`: the walk the game starts with.
- `src/guide.ts`: the way to the bar, always on: arrows, light, next-turn card. `newRound()` in `hero.ts` starts the next
  round. The page opens in the drone view and stays there until the person steers or picks a view.
- `src/gpu.ts`, `src/webgpu.ts`: the picture is drawn with WebGPU where the browser has it, else WebGL (`?gpu=webgl` asks
  for WebGL). The WebGPU code is a build chunk of its own. A change to materials, fog or shadows is looked at in both.
- `wasm/engine.c` -> `wasm/engine.wasm`: the route finder and the traffic. The reference is TypeScript: `routeJS()` in `src/route.ts`
  and `src/traffic.ts`. Both must give the same numbers bit for bit: change them together, `bun run wasm`, then `bun run check`
  (no browser needed). `src/engine.ts` packs the map for it; `?engine=js` runs the page on the reference, `?cars=120` sets the number of vehicles.
- Browser checks: desktop 1440x900 and phone 390x844 with touch, no page error, look at the pictures.
