"""cut-pbf.py output -> city.json in metres. x = east, z = south, origin = Nang Loeng market.
Usage: python3 -I make-city.py <folder of cut-pbf.py> <out.json>
Only what lies inside BOX is kept: Nang Loeng in the north, down to Yaowarat and Hua Lamphong in the south.
Data (c) OpenStreetMap contributors, ODbL.

Public transport (transit.json): the Blue Line and the railway as lines, their stations, the piers of the canal boat,
and ONE bus trip worked out from the map: from the bus stops at MRT Hua Lamphong to the stop nearest our shop.

Streets: every way open to the public. Left out: ways tagged private / no / customers, driveways and parking aisles,
and the inner ways of closed compounds (government, military, police, school, university, hospital): the page shows
those places as buildings on a public map and nothing more.
Names: public places only (PUBLIC below). No names of homes, shops or people, no addresses."""
import json, math, sys, os
src, out = sys.argv[1:3]
LAT, LON = 13.75914, 100.51215     # middle of the building named ตลาดนางเลิ้ง in the map
BOX = (-900, -900, 900, 2650)       # west, north, east, south edge of the model, metres from the market
KX, KZ = 111320 * math.cos(math.radians(LAT)), 110640
def pt(g): return [round((g["lon"] - LON) * KX, 1), round((LAT - g["lat"]) * KZ, 1)]
near = lambda p, m=0: BOX[0] - m <= p[0] <= BOX[2] + m and BOX[1] - m <= p[1] <= BOX[3] + m     # m = metres past the edge (minus = inside)
def load(n):
    try: return json.load(open(os.path.join(src, n + ".json")))["elements"]
    except (OSError, ValueError) as e: print("skip", n, e); return []
def num(s):
    try: return float(str(s).split()[0])
    except (ValueError, IndexError): return None
def clip(p):
    """pieces of a line that lie inside the model, so no road ends in the fog"""
    runs, run = [], []
    for q in p:
        if near(q, 60): run.append(q)
        else:
            if len(run) > 1: runs.append(run)
            run = []
    if len(run) > 1: runs.append(run)
    return runs
def in_poly(p, poly):
    c = False; j = len(poly) - 1
    for i in range(len(poly)):
        a, b = poly[i], poly[j]
        if (a[1] > p[1]) != (b[1] > p[1]) and p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]: c = not c
        j = i
    return c

# ---------- ground, and the closed compounds
GREEN = {("landuse", "grass"), ("landuse", "flowerbed"), ("landuse", "forest"), ("landuse", "cemetery"), ("leisure", "garden"), ("leisure", "pitch"),
         ("natural", "wood"), ("natural", "scrub"), ("natural", "grassland")}
PAVED = {("highway", "pedestrian"), ("highway", "footway"), ("amenity", "parking"), ("man_made", "bridge")}
CLOSED = {("landuse", "institutional"), ("landuse", "military"), ("amenity", "school"), ("amenity", "university"), ("amenity", "hospital"),
          ("amenity", "kindergarten"), ("amenity", "police")}
G, closed = [], []
for e in load("grounds"):
    t = e["tags"]; p = [pt(g) for g in e["geometry"]]; kinds = {(k, v) for k, v in t.items()}
    if not any(near(q) for q in p): continue
    if kinds & CLOSED: closed.append(p)
    c = "g" if kinds & GREEN else "p" if kinds & PAVED else None
    if c: G.append({"p": p, "c": c})

# ---------- buildings
KIND = {"house": "h", "residential": "h", "terrace": "s", "commercial": "s", "retail": "s", "apartments": "a", "roof": "r"}
B = []; known = 0
for e in load("buildings"):
    t = e["tags"]; p = [pt(g) for g in e["geometry"]]
    if p[0] == p[-1]: p.pop()
    if len(p) < 3 or not near(p[0]): continue
    h = num(t.get("height", "")) or (num(t.get("building:levels", "")) or 0) * 3.2
    known += bool(h)
    b = {"p": p, "h": round(h, 1)}          # h 0 = height not in OSM
    if t["building"] in ("temple", "pagoda") or t.get("amenity") == "place_of_worship": b["t"] = 1
    elif t["building"] in KIND: b["k"] = KIND[t["building"]]
    B.append(b)

# ---------- streets
CAR = {"motorway", "trunk", "primary", "secondary", "tertiary", "unclassified", "residential", "living_street"}
CAR |= {k + "_link" for k in list(CAR)}
R = []; left_out = 0
for e in load("roads"):
    t = e["tags"]; k = t["highway"]; car = k in CAR
    if t.get("area") == "yes": continue
    p = [pt(g) for g in e["geometry"]]
    if not any(near(q) for q in p): continue
    # every way is drawn, so no street is missing from the picture. shut = drawn, but nobody in the model walks or drives on it
    shut = t.get("access") in ("private", "no", "customers") or t.get("service") in ("driveway", "parking_aisle", "parking") \
        or (not car and any(in_poly(p[len(p) // 2], c) or in_poly(p[0], c) or in_poly(p[-1], c) for c in closed))
    left_out += shut
    one = t.get("oneway") in ("yes", "-1")
    if t.get("oneway") == "-1": p.reverse()
    for run in clip(p):
        r = {"p": run, "k": k, "n": "" if shut else t.get("name", "")}
        if shut: r["x"] = 1
        if t.get("bridge") and t.get("bridge") != "no": r["b"] = 1
        if car: r["d"] = 1                                                               # built for cars (drawn as a street)
        if car and not shut and t.get("motor_vehicle") not in ("no", "private"): r["c"] = 1   # open to cars
        if one: r["one"] = 1
        if num(t.get("lanes", "")): r["lanes"] = int(num(t["lanes"]))
        if t.get("foot") == "no" or shut: r["f"] = 0                                             # not for people on foot
        R.append(r)

# ---------- water, parks, trees
W, P, T, C = [], [], [], []
for e in load("nature"):
    t = e["tags"]
    if e["type"] == "node":
        if near(pt(e)): T.append(pt(e))
        continue
    p = [pt(g) for g in e["geometry"]]
    if "waterway" in t and t.get("natural") != "water":
        if t.get("tunnel"): continue
        C += [{"p": run, "n": t.get("name", ""), "k": t["waterway"]} for run in clip(p)]      # canal as a line
    elif not any(near(q) for q in p): continue
    elif t.get("natural") == "water": W.append({"p": p, "n": t.get("name", "")})
    elif t.get("leisure") == "park": P.append(p)

# ---------- things on the street: traffic lights, crossings, bus stops
S = {"signal": [], "crossing": [], "bus": []}
for e in load("street"):
    k = {"traffic_signals": "signal", "crossing": "crossing", "bus_stop": "bus"}.get(e["tags"]["highway"])
    if k and near(pt(e)) and not (k == "crossing" and e["tags"].get("crossing") == "unmarked"): S[k].append(pt(e))

# ---------- names: public places only
PUBLIC = {"amenity": {"marketplace", "place_of_worship", "school", "university", "college", "hospital", "townhall", "library", "theatre"},
          "office": {"government"}, "leisure": {"park", "stadium"}, "tourism": {"museum"}, "railway": {"station", "halt"}, "historic": {"monument", "memorial"},
          "man_made": {"bridge"}}
THAI = lambda s: any("\u0e00" <= ch <= "\u0e7f" for ch in s)      # the page is Thai: places with only a foreign name are left out
SKIP = {"ตึกไทยคู่ฟ้า"}             # Government House gets its one name from the map and nothing inside it
N, seen = [], set()
for e in load("buildings"):
    t = e["tags"]
    if t.get("name", "").startswith("ตลาด") and t["name"] not in seen:
        p = [pt(g) for g in e["geometry"]]; at = [round(sum(q[0] for q in p) / len(p), 1), round(sum(q[1] for q in p) / len(p), 1)]
        if near(at, -60): seen.add(t["name"]); N.append({"at": at, "n": t["name"], "k": "market"})
for e in load("places"):
    t = e["tags"]; at = pt(e); name = t["name"]
    kind = next((t[k] for k, ok in PUBLIC.items() if t.get(k) in ok), None)
    if not kind or not THAI(name) or not near(at, -60) or name in seen or name in SKIP: continue
    seen.add(name); N.append({"at": at, "n": name, "k": "market" if kind == "marketplace" else kind})
# Our own shop, added by hand on Nat's word (2026-12-24). Not in OpenStreetMap. The point is the shop's own public listing
# on Google Maps (Phone Booth Cider Bar & Co, ซอยลูกหลวง 7), read 2026-12-24.
N.append({"at": pt({"lat": 13.75883, "lon": 100.51503}), "n": "Phone Booth Cider Bar · Brown Matcha House", "k": "ours"})

# ---------- public transport
SHOP = N[-1]["at"]
def transit():
    try: X = json.load(open(os.path.join(src, "transit.json")))
    except (OSError, ValueError) as e: print("skip transit", e); return None
    roads = {e["id"]: e for e in load("roads")}
    dist = lambda a, b: math.hypot(a[0] - b[0], a[1] - b[1])
    key = lambda g: (g["lat"], g["lon"])
    def graph(ids):
        """the ways of one route relation as a street graph (one-way streets one way only). The order of the ways in the
        relation is not trusted: some relations list them out of order."""
        G = {}
        for w in ids:
            e = roads.get(w)
            if not e: continue
            g = e["geometry"]; one = e["tags"].get("oneway")
            if one == "-1": g = g[::-1]
            for a, b in zip(g, g[1:]):
                ka, kb = key(a), key(b); pa, pb = pt(a), pt(b); L = dist(pa, pb)
                G.setdefault(ka, [pa, []])[1].append((kb, L)); G.setdefault(kb, [pb, []])
                if one not in ("yes", "-1"): G[kb][1].append((ka, L))
        return G
    def ride(G, a, b):
        import heapq
        D = {a: 0}; prev = {}; H = [(0, a)]
        while H:
            dd, u = heapq.heappop(H)
            if dd > D[u]: continue
            if u == b: break
            for v, L in G[u][1]:
                if dd + L < D.get(v, 1e18): D[v] = dd + L; prev[v] = u; heapq.heappush(H, (dd + L, v))
        if b not in D: return None
        p = [b]
        while p[-1] != a: p.append(prev[p[-1]])
        return [G[k][0] for k in reversed(p)]
    def at_line(line, p):
        """nearest point of a line to p: (distance, metres along the line, side: plus = left of the travel direction)"""
        best = (1e9, 0, 0); run = 0
        for a, b in zip(line, line[1:]):
            L = dist(a, b)
            if L:
                u = max(0, min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / L / L))
                q = (a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u); dd = dist(p, q)
                if dd < best[0]: best = (dd, run + L * u, (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]))   # z points south: minus = left
            run += L
        return best
    def cut(line, s0, s1):
        out, run = [], 0
        for a, b in zip(line, line[1:]):
            L = dist(a, b)
            for s in (s0, s1):
                if L and run <= s <= run + L: u = (s - run) / L; out.append([round(a[0] + (b[0] - a[0]) * u, 1), round(a[1] + (b[1] - a[1]) * u, 1)])
            if s0 < run + L < s1: out.append(b)
            run += L
        return out
    stops = [dict(at=pt(e), n=e["tags"].get("name", ""), id=e["id"], t=e["tags"]) for e in X["stops"]]
    bus_stops = [s for s in stops if s["t"].get("highway") == "bus_stop"]
    MRT = next(s["at"] for s in stops if s["t"].get("station") == "subway" and "หัวลำโพง" in s["n"])
    A = [s for s in bus_stops if dist(s["at"], MRT) < 900]            # stops within a walk of the MRT station
    Bs = [s for s in bus_stops if dist(s["at"], SHOP) < 400]          # stops a short walk from the shop
    best = None; tried = 0
    for r in X["routes"]:
        t = r["tags"]
        if t.get("route") != "bus": continue
        G = graph(r["ways"])
        if not G: continue
        snap = lambda s: min(((dist(v[0], s["at"]), k) for k, v in G.items()), key=lambda q: q[0])
        a_ok = [(s, k) for s in A for dd, k in [snap(s)] if dd < 30]; b_ok = [(s, k) for s in Bs for dd, k in [snap(s)] if dd < 30]
        for a, ka in a_ok:
            for b, kb in b_ok:
                line = ride(G, ka, kb)
                if not line or len(line) < 2: continue
                tried += 1
                xa, xb = at_line(line, a["at"]), at_line(line, b["at"])
                if not (xa[0] < 18 and xb[0] < 18 and xa[2] < 0 and xb[2] < 0 and xb[1] > xa[1] + 300): continue    # both stops on the left of the ride: traffic keeps left
                score = (dist(a["at"], MRT) + dist(b["at"], SHOP)) * 3 + (xb[1] - xa[1])                         # walking counts three times a ride
                if not best or score < best[0]: best = (score, r, line, xa[1], xb[1], a, b)
    out = {}
    if best:
        _, r, line, sa, sb, a, b = best; t = r["tags"]
        seg = cut(line, sa, sb)
        on = sorted(((x[1] - sa, s) for s in bus_stops for x in [at_line(line, s["at"])] if x[0] < 18 and x[2] < 0 and sa - 1 <= x[1] <= sb + 1), key=lambda q: q[0])
        out["bus"] = dict(ref=str(t.get("ref", "")).split()[0], name=t.get("name", ""), operator=t.get("operator", ""), osm=r["id"], line=seg, len=round(sb - sa),
                          stops=[dict(at=s["at"], n=s["n"], s=round(d)) for d, s in on])
        print("bus", out["bus"]["ref"], "|", out["bus"]["name"], "| ride", out["bus"]["len"], "m |", len(on), "stops |", a["n"], "->", b["n"] or "(no name)",
              "| walk MRT to stop", round(dist(a["at"], MRT)), "m, stop to shop", round(dist(b["at"], SHOP)), "m (straight lines) | rides tried", tried)
    else: print("bus: no line found that joins the two; rides tried", tried)
    rail = lambda kind: [run for e in X["rails"] if e["tags"].get("railway") == kind and not e["tags"].get("service") for run in clip([pt(g) for g in e["geometry"]])]
    out["subway"] = rail("subway"); out["rail"] = rail("rail")
    out["stations"] = [dict(at=s["at"], n=s["n"], ref=s["t"].get("ref", ""), k="subway" if s["t"].get("station") == "subway" else "train")
                       for s in stops if s["t"].get("railway") in ("station", "halt") and near(s["at"], -20) and THAI(s["n"])]
    out["exits"] = [dict(at=s["at"], ref=s["t"].get("ref", ""), n=s["n"]) for s in stops if s["t"].get("railway") == "subway_entrance" and near(s["at"], -20)]
    out["piers"] = [dict(at=s["at"], n=s["n"]) for s in stops if s["n"].startswith("ท่าเรือ") and near(s["at"], -20)]
    print("subway lines", len(out["subway"]), "rail lines", len(out["rail"]), "stations", [(s["n"], s["ref"], s["k"]) for s in out["stations"]], "exits", len(out["exits"]), "piers", [p["n"] for p in out["piers"]])
    return out
TR = transit()
d = dict(origin=[LAT, LON], box=BOX, transit=TR, credit="© OpenStreetMap contributors (ODbL)", buildings=B, roads=R, water=W, canals=C, parks=P, grounds=G, trees=T, places=N, street=S,
         stats={"buildings": len(B), "height_known": known, "ways": len(R), "ways_shut": left_out})
json.dump(d, open(out, "w"), ensure_ascii=False, separators=(",", ":"))
print({k: len(v) for k, v in d.items() if isinstance(v, list)}, {k: len(v) for k, v in S.items()}, d["stats"], os.path.getsize(out), "bytes")
