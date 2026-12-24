"""Cut one area out of a Geofabrik .osm.pbf into the files make-city.py reads.
Usage: uv run --with osmium python -I cut-pbf.py <file.osm.pbf> <south> <west> <north> <east> <out folder>

  buildings.json  every building outline, with its tags
  roads.json      every way a car, a bicycle or a person can use (cars: ROAD, people: WALK), with its tags
  nature.json     water and parks (areas), canals (lines), trees (points)
  grounds.json    land use and other areas: only for the colour of the ground
  places.json     named things, as one point each
  street.json     traffic signals, crossings, bus stops, street lamps (points)
  transit.json    public transport: route relations (bus, subway, train, ferry) with their way ids and stop node ids,
                  railway lines (rail, subway, light rail), stations, subway entrances, stop positions and platforms

The .pbf is only read. Data (c) OpenStreetMap contributors, ODbL."""
import json, os, sys, osmium
src = sys.argv[1]; S, W, N, E = map(float, sys.argv[2:6]); out = sys.argv[6]
ROAD = {"motorway", "trunk", "primary", "secondary", "tertiary", "unclassified", "residential", "living_street"}
ROAD |= {k + "_link" for k in list(ROAD)}
WALK = {"footway", "pedestrian", "path", "cycleway", "steps", "service", "track"}
PLACE = ("amenity", "tourism", "office", "leisure", "landuse", "historic", "railway", "man_made")
GROUND = ("landuse", "leisure", "amenity", "natural", "highway", "man_made", "tourism")
STREET = {"traffic_signals", "crossing", "bus_stop", "street_lamp"}
roads, builds, nature, grounds, places, street = [], [], [], [], [], []
routes, rails, stops = [], [], []
RAIL = {"rail", "subway", "light_rail", "tram"}; ROUTE = {"bus", "subway", "train", "light_rail", "ferry", "trolleybus"}
hit = lambda lat, lon: S <= lat <= N and W <= lon <= E
geo = lambda nodes: [{"lat": round(n.lat, 7), "lon": round(n.lon, 7)} for n in nodes]
fp = osmium.FileProcessor(src).with_areas().with_filter(osmium.filter.KeyFilter("highway", "building", "natural", "waterway", "route", "public_transport", *PLACE))
for o in fp:
    t = o.tags
    if o.is_relation():
        if t.get("type") == "route" and t.get("route") in ROUTE:
            routes.append({"id": o.id, "tags": dict(t), "ways": [m.ref for m in o.members if m.type == "w"], "nodes": [[m.ref, m.role] for m in o.members if m.type == "n"]})
        continue
    if o.is_node():
        if not hit(o.lat, o.lon): continue
        if "public_transport" in t or t.get("highway") == "bus_stop" or t.get("railway") in ("station", "halt", "stop", "subway_entrance", "tram_stop") or t.get("amenity") == "ferry_terminal":
            stops.append({"type": "node", "id": o.id, "lat": o.lat, "lon": o.lon, "tags": dict(t)})
        if t.get("natural") == "tree": nature.append({"type": "node", "lat": o.lat, "lon": o.lon, "tags": dict(t)})
        elif t.get("highway") in STREET: street.append({"type": "node", "lat": o.lat, "lon": o.lon, "tags": dict(t)})
        elif "name" in t and any(k in t for k in PLACE): places.append({"type": "node", "lat": o.lat, "lon": o.lon, "tags": dict(t)})
    elif o.is_way():
        h = t.get("highway")
        road = h in ROAD or h in WALK
        if t.get("railway") in RAIL:
            ns = [n for n in o.nodes if n.location.valid()]
            if len(ns) > 1 and any(hit(n.lat, n.lon) for n in ns): rails.append({"type": "way", "id": o.id, "geometry": geo(ns), "tags": dict(t)})
            continue
        if not road and "waterway" not in t: continue
        ns = [n for n in o.nodes if n.location.valid()]
        if len(ns) > 1 and any(hit(n.lat, n.lon) for n in ns):
            (roads if road else nature).append({"type": "way", "id": o.id, "geometry": geo(ns), "tags": dict(t)})
    elif o.is_area():
        named = "name" in t and any(k in t for k in PLACE)
        kind = builds if "building" in t else nature if t.get("natural") == "water" or t.get("leisure") == "park" else grounds if any(k in t for k in GROUND) else None
        if kind is None and not named: continue
        for ring in o.outer_rings():
            if not any(hit(n.lat, n.lon) for n in ring): continue
            g = geo(ring)
            if kind is not None: kind.append({"type": "way", "id": o.orig_id(), "geometry": g, "tags": dict(t)})
            if named:
                places.append({"type": "area", "lat": sum(p["lat"] for p in g) / len(g), "lon": sum(p["lon"] for p in g) / len(g), "tags": dict(t)})
os.makedirs(out, exist_ok=True)
near = {r["id"] for r in roads} | {r["id"] for r in rails}
routes = [r for r in routes if any(w in near for w in r["ways"])]       # only lines that touch the area
json.dump({"routes": routes, "rails": rails, "stops": stops}, open(os.path.join(out, "transit.json"), "w"), ensure_ascii=False); print("routes", len(routes), "rails", len(rails), "stops", len(stops))
for n, v in (("buildings", builds), ("roads", roads), ("nature", nature), ("grounds", grounds), ("places", places), ("street", street)):
    json.dump({"elements": v}, open(os.path.join(out, n + ".json"), "w"), ensure_ascii=False); print(n, len(v))
