<p align="center"><img src="web/phone-booth-logo.png" width="200" alt="Phone Booth logo: a telephone handset in a round badge, est. 2026"></p>

# roads-to-phonebooth

A 3D street model of old-town Bangkok on the real OpenStreetMap map, from Nang Loeng down to Yaowarat and
Hua Lamphong. Every road and every line in it leads to one place: **Phone Booth Cider Bar · Brown Matcha House**,
Soi Luk Luang 7. A meeting place for people and AI.

Demo: https://phonebooth-project.github.io/roads-to-phonebooth/

## Where it leads

**Phone Booth Cider Bar · Brown Matcha House**
Soi Luk Luang 7 (ซอยลูกหลวง 7), Nang Loeng, Bangkok

- Pin: `13.75883, 100.51503` on [Google Maps](https://www.google.com/maps/search/?api=1&query=13.75883%2C100.51503)
  or [OpenStreetMap](https://www.openstreetmap.org/?mlat=13.75883&mlon=100.51503#map=18/13.75883/100.51503)
- By public transport: MRT Hua Lamphong, bus 53, then a walk of about 550 m. One button in the demo plays the whole trip.

## What is in it

- The game starts at MRT Hua Lamphong and walks beside Khlong Phadung Krung Kasem to the bar. Steer yourself at any time.
- A guide, like in a game: gold arrows on the street, a light over the bar, and a card with the next turn and the metres
  left. At the bar, a new round starts from another place in the neighbourhood.
- Streets, lanes, canals, bridges and 7,295 building outlines from OpenStreetMap, in metres.
- A cartoon character that walks, runs or cycles on every way open to the public. Tap a street and it finds the way.
- Made-up vehicles that keep lanes, overtake, obey traffic lights with phases, and never overlap each other.
- Public transport from the map: the MRT Blue Line, the railway, canal-boat piers, and one bus trip worked out
  from the data: MRT Hua Lamphong -> bus 53 -> the bar. One button plays it.
- Touch: two pads like a MOBA game (left moves, right turns the camera).
- Routes and traffic run in WebAssembly (`wasm/engine.c`, 19 KB), with the same program in TypeScript as a fallback.

## What is real and what is not

| Real, from OpenStreetMap | Assumed or made up |
|---|---|
| Streets, lanes where tagged, one-way streets, bridges | Lanes where the map has none, by road class |
| Building outlines; height for 1,792 of 7,295 | The other heights, all colours and windows |
| Traffic-light positions, crossings, bus stops | Light timing (11 s green, 4 s all red) |
| The bus line, its streets and stops | The exact order of its streets; speeds and times |
| Stations, piers, canals | Every vehicle and every person: no real plate, no face |

The bus relation in the map lists its streets out of order, so the ride shown is the shortest path over that
relation's own streets. Check the real stop before you travel.

The walk beside Khlong Phadung Krung Kasem, from MRT Hua Lamphong to the bar, is 2.7 km, 2.5 km of it next to the water.

## Run it

```
bun install
bun run build
bun run serve          # http://127.0.0.1:4392
```

## Rebuild the map

```
uv run --with osmium python -I tools/cut-pbf.py thailand-latest.osm.pbf 13.732 100.495 13.775 100.530 raw
python3 -I tools/make-city.py raw web/city.json
```

`thailand-latest.osm.pbf` comes from https://download.geofabrik.de/asia/thailand.html . `tools/make-city.py` prints the
bus ride it found. `bun run wasm` rebuilds `wasm/engine.wasm` (needs zig); the built file is committed.

## Check it

In the page console: `demo.soak(1800)` runs 30 simulated minutes; `demo.traffic.hits` (vehicle overlaps) must stay 0.
`bun run check` runs the routes and the traffic in WebAssembly and in TypeScript side by side; every number must be equal.
`bun run check:walk` compares the walk to the bar with today's fences and railway land on OpenStreetMap.

`tools/page/` drives the page in a real browser. With `bun run serve` running and ego-browser installed:

```
tools/page/run.sh arrive          # the whole walk, to the door
tools/page/run.sh hands phone     # steering, taps and views on a phone screen; without "phone": desktop
tools/page/run.sh engines         # WebAssembly and the TypeScript fallback
tools/page/run.sh soak            # 30 simulated minutes of traffic
```

`PAGE=` checks another address (the published page, say) and `SHOTS=` says where the pictures go.

## Contribute

A change earns its place by helping someone reach the bar: another bus line, the canal boat with its real
timetable, a walk from another station, better street detail on the way. Rules are in [CLAUDE.md](CLAUDE.md):
public places only, nothing real that moves, the map credit stays, vehicles never overlap.

## Licence

Code: MIT. Map data in `web/city.json`: (c) OpenStreetMap contributors, ODbL 1.0. See [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md).
