// engine.wasm: the route finder and the traffic of the street model. No library, no imports.
//
// It is the same program as the TypeScript reference, and equal to it bit for bit: route() is routeJS() in src/route.ts,
// step() is step() in src/traffic.ts. Every floating-point expression keeps the order and grouping of the TypeScript, random
// numbers are drawn in the same order, and sqrt and floor are the machine's own instructions. `bun run check` compares the
// two after every tick; change both together. Build: bun run wasm
//
// How the world gets in (src/engine.ts): one block of numbers, "a packed world", read where it lies. The idea, the build
// flags and the way of checking come from an earlier traffic demo of ours.
typedef unsigned char u8;
typedef unsigned int u32;
typedef int i32;
typedef double f64;

#define EXPORT(name) __attribute__((export_name(#name)))
#define sqrt(x) __builtin_sqrt(x)
#define floor(x) __builtin_floor(x)
#define NONE (-1)

static f64 absd(f64 a) { return __builtin_fabs(a); }
static f64 mind(f64 a, f64 b) { return a < b ? a : b; }
static f64 maxd(f64 a, f64 b) { return a > b ? a : b; }
static f64 clampd(f64 v, f64 lo, f64 hi) { return maxd(lo, mind(hi, v)); }
static f64 dist2(f64 x, f64 z) { return sqrt(x * x + z * z); }
#define PI 3.141592653589793
#define TAU (2 * PI)
static f64 turn_to(f64 a) { return a - TAU * floor((a + PI) / TAU); }

// ---------- memory: taken once from the end of the heap, zeroed, never given back
extern u8 __heap_base;
static u32 top;
EXPORT(alloc) u32 alloc(u32 bytes) {
  if (!top) top = (u32)&__heap_base;
  u32 p = (top + 7) & ~7u, need = p + bytes, have = (u32)__builtin_wasm_memory_size(0) << 16;
  if (need < p) return 0;
  if (need > have && __builtin_wasm_memory_grow(0, (need - have + 65535) >> 16) == (__SIZE_TYPE__)-1) return 0;
  top = need;
  return p;
}

// ---------- the packed world. The numbers are the SEC table in src/engine.ts
enum { PARAM, E_FROM, E_TO, E_LANES, E_ONE, E_PH, E_LEN, E_UX, E_UZ, E_ANG, E_V, N_X, N_Z, N_BOX, WALK_OFF, WALK_ADJ, CAR_OFF, CAR_ADJ,
  COST_WALK, COST_BIKE, COST_CAR, B_SIG, B_NPH, B_PH, B_OFF, L_CAR, L_IN, L_OUT, NSEC };
#define MAGIC 0x31424850u   // "PHB1"
static i32 nn, ne, nb;
static const i32 *eFrom, *eTo, *eLanes, *eOne, *ePh, *nBox, *adjOff[2], *adj[2], *bSig, *bNph, *bPh, *list[3];
static i32 listN[3];
static const f64 *eLen, *eUx, *eUz, *eAng, *eV, *nX, *nZ, *cost[3], *bOff;
static f64 LANE, GREEN, ALLRED;
static f64 *dist, *heap_d;
static i32 *prev, *heap_u, *out;   // out: the last route found, as edge numbers from start to goal
static i32 *edgeHead, *edgeTail, *boxHead, *boxTail, *bOwn;
static f64 *bOwnAt;

EXPORT(init) i32 init(u32 at) {   // 0 = ready, anything else is an error
  const i32 *h = (const i32 *)at, *t = h + 2;   // t: offset in bytes and number of elements of every section
  if ((u32)h[0] != MAGIC || h[1] != NSEC) return 1;
#define I(k) ((const i32 *)(at + (u32)t[(k) * 2]))
#define F(k) ((const f64 *)(at + (u32)t[(k) * 2]))
#define LEN(k) (t[(k) * 2 + 1])
  const f64 *p = F(PARAM); LANE = p[0]; GREEN = p[1]; ALLRED = p[2];
  nn = LEN(N_X); ne = LEN(E_FROM); nb = LEN(B_SIG);
  if (LEN(E_TO) != ne || LEN(E_LEN) != ne || LEN(COST_CAR) != ne || LEN(N_BOX) != nn || LEN(WALK_OFF) != nn + 1 || LEN(CAR_OFF) != nn + 1 || LEN(B_PH) != nb * 4) return 2;
  eFrom = I(E_FROM); eTo = I(E_TO); eLanes = I(E_LANES); eOne = I(E_ONE); ePh = I(E_PH); eLen = F(E_LEN); eUx = F(E_UX); eUz = F(E_UZ); eAng = F(E_ANG); eV = F(E_V);
  nX = F(N_X); nZ = F(N_Z); nBox = I(N_BOX); adjOff[0] = I(WALK_OFF); adj[0] = I(WALK_ADJ); adjOff[1] = I(CAR_OFF); adj[1] = I(CAR_ADJ);
  for (i32 k = 0; k < 3; k++) { cost[k] = F(COST_WALK + k); list[k] = I(L_CAR + k); listN[k] = LEN(L_CAR + k); }
  bSig = I(B_SIG); bNph = I(B_NPH); bPh = I(B_PH); bOff = F(B_OFF);
  const u32 cap = (u32)(LEN(WALK_ADJ) > LEN(CAR_ADJ) ? LEN(WALK_ADJ) : LEN(CAR_ADJ)) + 2;   // one push at most per relaxed edge, plus the start
  dist = (f64 *)alloc((u32)nn * 8); prev = (i32 *)alloc((u32)nn * 4); heap_d = (f64 *)alloc(cap * 8); heap_u = (i32 *)alloc(cap * 4); out = (i32 *)alloc((u32)nn * 4);
  edgeHead = (i32 *)alloc((u32)ne * 4); edgeTail = (i32 *)alloc((u32)ne * 4);
  boxHead = (i32 *)alloc((u32)nb * 4 + 4); boxTail = (i32 *)alloc((u32)nb * 4 + 4); bOwn = (i32 *)alloc((u32)nb * 4 + 4); bOwnAt = (f64 *)alloc((u32)nb * 8 + 8);
  if (!dist || !prev || !heap_d || !heap_u || !out || !edgeHead || !edgeTail || !boxHead || !boxTail || !bOwn || !bOwnAt) return 3;
  for (i32 e = 0; e < ne; e++) edgeHead[e] = NONE;
  for (i32 b = 0; b < nb; b++) { boxHead[b] = NONE; bOwn[b] = NONE; }
  return 0;
}

// ---------- the way through the streets
// kind: 0 walk, 1 bike, 2 car. Returns the number of edges written to out, or -1 when there is no way.
EXPORT(route) i32 route(i32 src, i32 dst, i32 kind) {
  const i32 net = kind == 2 ? 1 : 0;
  const i32 *off = adjOff[net], *arcs = adj[net];
  const f64 *c = cost[kind];
  for (i32 i = 0; i < nn; i++) { dist[i] = __builtin_inf(); prev[i] = -1; }
  i32 len = 0;
  dist[src] = 0;
  heap_d[0] = 0; heap_u[0] = src; len = 1;
  while (len) {
    // pop
    const f64 d = heap_d[0]; const i32 u = heap_u[0];
    len--;
    if (len) {
      heap_d[0] = heap_d[len]; heap_u[0] = heap_u[len];
      i32 i = 0;
      for (;;) {
        i32 m = i; const i32 l = 2 * i + 1, r = l + 1;
        if (l < len && heap_d[l] < heap_d[m]) m = l;
        if (r < len && heap_d[r] < heap_d[m]) m = r;
        if (m == i) break;
        f64 td = heap_d[m]; heap_d[m] = heap_d[i]; heap_d[i] = td;
        i32 tu = heap_u[m]; heap_u[m] = heap_u[i]; heap_u[i] = tu;
        i = m;
      }
    }
    if (d > dist[u]) continue;
    if (u == dst) break;
    for (i32 s = off[u]; s < off[u + 1]; s++) {
      const i32 e = arcs[s], v = eTo[e];
      const f64 nd = d + c[e];
      if (nd < dist[v]) {
        dist[v] = nd; prev[v] = e;
        // push
        i32 i = len++;
        heap_d[i] = nd; heap_u[i] = v;
        while (i > 0) {
          const i32 p = (i - 1) >> 1;
          if (heap_d[p] <= heap_d[i]) break;
          f64 td = heap_d[p]; heap_d[p] = heap_d[i]; heap_d[i] = td;
          i32 tu = heap_u[p]; heap_u[p] = heap_u[i]; heap_u[i] = tu;
          i = p;
        }
      }
    }
  }
  if (prev[dst] < 0) return -1;
  i32 n = 0;
  for (i32 e = prev[dst]; e >= 0; e = prev[eFrom[e]]) n++;
  i32 k = n;
  for (i32 e = prev[dst]; e >= 0; e = prev[eFrom[e]]) out[--k] = e;
  return n;
}

// ---------- the traffic. The comments that say WHY are in src/traffic.ts; here is only what differs in form
typedef struct {   // src/traffic-wasm.ts reads these by position: 21 numbers, then 16 whole numbers
  f64 k, x, z, ang, v, off, d, ix, iz, ux, uz, laneAt, backing, giveT, jamT, stuckT, odo, odoMark, holdUntil, len, half;
  i32 node, lane, on, i, plen, buf, pathId, passing, yieldTo, giveWay, jamBy, jam, jamSeen, merging, why, spare;
} Veh;
typedef char veh_is_232[sizeof(Veh) == 232 ? 1 : -1];
typedef struct { f64 d, off, x, z, ix, iz, ux, uz, ang; i32 i, lane, node, passing, on, plen, buf, pathId; } Keep;   // what a move can change
enum { HELD = 1, YIELD = 2, GIVE = 4, LEAD = 8, JAM = 16, RED = 32, TURN = 64, FULL = 128 };
enum { OVERTAKES, LANE_CHANGES, HITS, HIT_PAIRS, RESPAWNS, BACKUPS, TRIPS, N_JAM, N_HIT, NCOUNT };   // the last two: rows in ev this tick
#define EVMAX 64
#define STOP 9.0
#define CLEAR 9.0
static i32 nv, count[NCOUNT], pathIds, keepBuf;
static Veh *V;
static i32 *paths, *nextOn;      // paths: two routes of up to nn edges per vehicle, so a move can be taken back; nextOn: the vehicles on one edge, in order
static f64 *people, *ev;
static u32 *touch, tick, seed;   // touch[a * nv + b]: the tick this pair last overlapped
typedef struct { i32 edge, next; f64 far; } Claim;
static Claim *claims;
static i32 *boxes, *onNow, claimN, claimCap, boxN, onN;

static f64 rnd(void) {   // mulberry32
  u32 a = (seed += 0x6d2b79f5u), t = (a ^ (a >> 15)) * (1u | a);
  t = (t + (t ^ (t >> 7)) * (61u | t)) ^ t;
  return (f64)(t ^ (t >> 14)) / 4294967296.0;
}
static i32 pick(i32 k) { return list[k][(i32)floor(rnd() * listN[k])]; }
static i32 *pathOf(const Veh *c) { return paths + ((u32)(c - V) * 2 + (u32)c->buf) * (u32)nn; }

EXPORT(cars_init) i32 cars_init(i32 n, i32 maxPeople, u32 seed0) {
  nv = n; seed = seed0; claimCap = n * 64; for (i32 k = 0; k < NCOUNT; k++) count[k] = 0;
  V = (Veh *)alloc((u32)n * sizeof(Veh)); paths = (i32 *)alloc((u32)n * 2 * (u32)nn * 4); nextOn = (i32 *)alloc((u32)n * 4); people = (f64 *)alloc((u32)maxPeople * 16);
  ev = (f64 *)alloc(EVMAX * 2 * 8 * 8); touch = (u32 *)alloc((u32)n * (u32)n * 4); claims = (Claim *)alloc((u32)claimCap * sizeof(Claim)); boxes = (i32 *)alloc((u32)nb * 4 + 4); onNow = (i32 *)alloc((u32)n * 4);
  tick = 1;
  return V && paths && nextOn && people && ev && touch && claims && boxes && onNow ? 0 : 3;
}
EXPORT(ptr) u32 ptr(i32 what) {
  switch (what) { case 0: return (u32)out; case 1: return (u32)V; case 2: return (u32)people; case 3: return (u32)ev; case 4: return (u32)count; }
  return 0;
}
EXPORT(path_ptr) u32 path_ptr(i32 id) { return (u32)pathOf(&V[id]); }
EXPORT(rng) u32 rng(void) { return seed; }

static f64 lane_off(i32 e, i32 lane) { return eOne[e] ? ((eLanes[e] - 1) / 2.0 - lane) * LANE : (eLanes[e] - 0.5 - lane) * LANE; }
static void car_at(Veh *c) {
  const i32 e = pathOf(c)[c->i], a = eFrom[e], b = eTo[e]; const f64 t = c->d / eLen[e];
  c->ux = eUx[e]; c->uz = eUz[e]; c->ix = nX[a] + (nX[b] - nX[a]) * t + c->uz * c->off; c->iz = nZ[a] + (nZ[b] - nZ[a]) * t - c->ux * c->off;
}
static void start_at(Veh *c, f64 d) { c->d = d; car_at(c); c->x = c->ix; c->z = c->iz; c->ang = eAng[pathOf(c)[0]]; }
EXPORT(place) void place(i32 id, i32 m, f64 d) {   // the route is in `out`
  Veh *c = &V[id]; i32 *p = pathOf(c); for (i32 j = 0; j < m; j++) p[j] = out[j];
  c->on = 1; c->plen = m; c->pathId = ++pathIds; c->i = 0; c->lane = 0; c->off = lane_off(p[0], 0); c->node = eFrom[p[0]]; c->v = 0; c->passing = NONE;
  c->backing = 0; c->giveT = 0; c->jam = 0; c->stuckT = 0; c->odoMark = c->odo; start_at(c, d);
}

static void keep(const Veh *c, Keep *k) {
  k->d = c->d; k->off = c->off; k->x = c->x; k->z = c->z; k->ix = c->ix; k->iz = c->iz; k->ux = c->ux; k->uz = c->uz; k->ang = c->ang;
  k->i = c->i; k->lane = c->lane; k->node = c->node; k->passing = c->passing; k->on = c->on; k->plen = c->plen; k->buf = c->buf; k->pathId = c->pathId;
}
static void put_back(Veh *c, const Keep *k) {
  c->d = k->d; c->off = k->off; c->x = k->x; c->z = k->z; c->ix = k->ix; c->iz = k->iz; c->ux = k->ux; c->uz = k->uz; c->ang = k->ang;
  c->i = k->i; c->lane = k->lane; c->node = k->node; c->passing = k->passing; c->on = k->on; c->plen = k->plen; c->buf = k->buf; c->pathId = k->pathId;
}

static i32 lane_free(const Veh *c, f64 shift, f64 back, f64 ahead) {
  for (const Veh *o = V; o < V + nv; o++) {
    if (o == c || !o->on) continue;
    const f64 dx = o->x - c->x, dz = o->z - c->z, al = dx * c->ux + dz * c->uz; if (al < -back || al > ahead) continue;
    if (absd(dx * c->uz - dz * c->ux - shift) < 2.3) return 0;
  }
  return 1;
}
static i32 touch_count(const Veh *a, const Veh *b, f64 m) {
  if (a > b) { const Veh *t = a; a = b; b = t; }
  const f64 dx = b->x - a->x, dz = b->z - a->z;
  return absd(a->ux * b->ux + a->uz * b->uz) > 0.7 ? absd(dx * a->ux + dz * a->uz) < (a->len + b->len) / 2 - 0.3 + m && absd(dx * a->uz - dz * a->ux) < a->half + b->half - 0.25 + m : dist2(dx, dz) < 2.1 + m;
}
static i32 boxes_meet(const Veh *a, const Veh *b) {
  const f64 dx = b->x - a->x, dz = b->z - a->z, la = a->len / 2 - 0.25, wa = a->half - 0.2, lb = b->len / 2 - 0.25, wb = b->half - 0.2;
  const f64 c = absd(a->ux * b->ux + a->uz * b->uz), s = absd(a->ux * b->uz - a->uz * b->ux);
  return absd(dx * a->ux + dz * a->uz) < la + lb * c + wb * s && absd(dx * a->uz - dz * a->ux) < wa + lb * s + wb * c && absd(dx * b->ux + dz * b->uz) < lb + la * c + wa * s && absd(dx * b->uz - dz * b->ux) < wb + la * s + wa * c;
}
static i32 clash(const Veh *a, const Veh *b) { return touch_count(a, b, 0.15) || boxes_meet(a, b); }
static i32 in_the_way(const Veh *c) {
  for (i32 j = 0; j < nv; j++) { const Veh *o = &V[j]; if (o != c && o->on && absd(o->x - c->x) <= 14 && absd(o->z - c->z) <= 14 && clash(c, o)) return j; }
  return NONE;
}
static void new_trip(Veh *c) {
  for (i32 t = 0; t < 6; t++) {
    const i32 m = route(c->node, pick(2), 2);
    if (m > 1) {   // written to the route that is not kept for taking the move back
      c->buf = keepBuf ^ 1; i32 *p = pathOf(c); for (i32 j = 0; j < m; j++) p[j] = out[j];
      c->on = 1; c->plen = m; c->pathId = ++pathIds; c->i = 0; c->d = 0; return;
    }
  }
  c->node = pick(0); c->on = 0;
}
static i32 respawn(Veh *c) {
  for (i32 t = 0; t < 40; t++) {
    c->node = pick(1); c->on = 0; new_trip(c); if (!c->on) continue;
    const i32 e = pathOf(c)[0];
    c->lane = 0; c->off = lane_off(e, 0); start_at(c, mind(1, eLen[e] / 2)); c->v = 0; c->passing = NONE; c->backing = 0; c->giveT = 0; c->jam = 0; c->stuckT = 0; c->odoMark = c->odo;
    i32 ok = 1; for (const Veh *o = V; o < V + nv && ok; o++) if (o != c && o->on && !(dist2(o->x - c->x, o->z - c->z) > 25)) ok = 0;
    if (ok) return 1;
  }
  return 0;
}

static i32 way_clear(const Veh *c, const i32 *p, i32 k, i32 b) {
  f64 far = 0;
  for (i32 j = k + 1; j < c->plen && far < 60; far += eLen[p[j]], j++) {
    if (nBox[eFrom[p[j]]] != b) break;
    const i32 inside = nBox[eTo[p[j]]] == b;
    for (i32 o = edgeHead[p[j]]; o >= 0; o = nextOn[o]) if (&V[o] != c && V[o].v < 0.6 && (inside || V[o].d < 12 + c->len)) return 0;
  }
  return 1;
}
static i32 is_red(i32 b, i32 ph, f64 now) {
  if (bNph[b] < 2) return 0;
  const f64 at = now / 1000 + bOff[b], all = (GREEN + ALLRED) * bNph[b], t = at - all * floor(at / all), i = floor(t / (GREEN + ALLRED)), u = t - (GREEN + ALLRED) * i;
  return i < 0 || i >= bNph[b] || bPh[b * 4 + (i32)i] != ph || u >= GREEN;
}
static i32 may_enter(i32 b, i32 e, f64 now) { return bSig[b] ? !is_red(b, ePh[e], now) : bOwn[b] == e; }
static void claim(i32 b, i32 e, f64 far) {
  if (claimN >= claimCap) __builtin_trap();
  const i32 q = claimN++; claims[q].edge = e; claims[q].far = far; claims[q].next = NONE;
  if (boxHead[b] < 0) { boxHead[b] = q; boxes[boxN++] = b; } else claims[boxTail[b]].next = q;
  boxTail[b] = q;
}
static void turns(f64 now) {   // junctions without lights: who may drive in
  for (i32 j = 0; j < boxN; j++) {
    const i32 b = boxes[j], own = bOwn[b]; if (bSig[b]) continue;
    i32 mine = 0, near = 0, others = 0;
    for (i32 q = boxHead[b]; q >= 0; q = claims[q].next) if (claims[q].edge == own) { if (claims[q].far < STOP + 3) mine = 1; if (claims[q].far < 4) near = 1; } else others = 1;
    if (own >= 0 && mine && !(now - bOwnAt[b] > 14000 && others && !near)) continue;
    i32 best = NONE;
    for (i32 q = boxHead[b]; q >= 0; q = claims[q].next) if ((best < 0 || claims[q].far < claims[best].far) && (claims[q].edge != own || !others)) best = q;
    bOwn[b] = claims[best].edge; bOwnAt[b] = now;
  }
}
static void event(i32 which, f64 a, f64 b, f64 x, f64 z, f64 e, f64 e2, f64 why, f64 why2) {   // rows for the console: which 0 = gave up, 1 = overlap
  i32 *n = &count[N_JAM + which]; if (*n >= EVMAX) return;
  f64 *r = ev + (which * EVMAX + (*n)++) * 8; r[0] = a; r[1] = b; r[2] = x; r[3] = z; r[4] = e; r[5] = e2; r[6] = why; r[7] = why2;
}

static void drive(i32 id, f64 dt, f64 now, i32 np) {
  Veh *c = &V[id]; Keep old, next;
  keepBuf = c->buf;
  if (!c->on && !respawn(c)) { c->on = 0; return; }
  keepBuf = c->buf; keep(c, &old);
  i32 held = 0, heldBy = 0;
  if (c->odo - c->odoMark > 8) { c->odoMark = c->odo; c->stuckT = 0; c->jamSeen = 0; } else if (!(c->holdUntil > now) && !(c->why & RED && !(c->why & FULL))) c->stuckT += dt;
  if (c->jam) c->jamSeen = 1;
  c->jamT = c->jam ? c->jamT + dt : 0;
  if (!(c->backing > 0) && c->jamT > 3 && c->jamBy >= 0 && V[c->jamBy].on) {
    i32 ring = 0, high = id;
    for (i32 o = c->jamBy, n = 0; o >= 0 && V[o].jam && n < 6; o = V[o].jamBy, n++) { if (o == id) { ring = 1; break; } if (o > high) high = o; }
    if ((ring && high == id) || c->jamT > 18) { c->backing = 7; c->giveWay = c->jamBy; c->giveT = 6; c->jamT = 0; c->passing = NONE; count[BACKUPS]++; }
  }
  const i32 *p = pathOf(c);
  if (c->backing > 0) {
    const f64 step = mind(2 * dt, c->backing); c->backing -= step; c->d -= step; c->v = 0; c->jam = 0;
    while (c->d < 0 && c->i > 0) { c->i--; c->d += eLen[p[c->i]]; }
    if (c->d < 0) { c->d = 0; c->backing = 0; }
    car_at(c);
    const f64 dx = c->ix - c->x, dz = c->iz - c->z, d = dist2(dx, dz), st = mind(d, step * 1.5 + 0.5 * dt); if (d > 1e-6) { c->x += (dx / d) * st; c->z += (dz / d) * st; }
    if (in_the_way(c) >= 0) { put_back(c, &old); c->backing = 0; }
    return;
  }
  if (c->giveT > 0) c->giveT -= dt;
  const i32 e = p[c->i];
  const f64 v0 = eV[e] * c->k, look = 9 + c->v * 2.2, reachAll = maxd(34, look + 11);   // nobody further away than reachAll can matter below
  f64 want = v0, gapLead = 1e9; i32 lead = NONE, blocked = 0;
  for (i32 j = 0; j < nv; j++) {
    const Veh *o = &V[j]; if (o == c || !o->on) continue;
    const f64 dx = o->x - c->x, dz = o->z - c->z; if (absd(dx) > reachAll || absd(dz) > reachAll) continue;
    const f64 al = dx * c->ux + dz * c->uz, face = c->ux * o->ux + c->uz * o->uz, side = absd(dx * c->uz - dz * c->ux); const i32 same = face > 0.5;
    if (absd(dx) < 34 && absd(dz) < 34) {
      const i32 mine = o->v > 0.5 && (same ? al > 0 && side >= 1.9 : id > j);
      if (mine && o->yieldTo != id) {
        const i32 across = absd(face) < 0.6;
        for (f64 t = 0.3; t <= 3; t += 0.3) {
          const f64 cv = maxd(c->v, 3) * t, ov = o->v * t, rx = dx + o->ux * ov - c->ux * cv, rz = dz + o->uz * ov - c->uz * cv;
          if (across ? dist2(rx, rz) < 4.6 : absd(rx * c->uz - rz * c->ux) < c->half + o->half + 0.3 && absd(rx * c->ux + rz * c->uz) < (c->len + o->len) / 2 + 1) { blocked = 1; c->yieldTo = j; break; }
        }
      }
    }
    if ((c->merging || o->merging) && same && side >= 1.2 && side < 4.2 && absd(al) < (c->len + o->len) / 2 + 2 && (al > 0.05 || (al > -0.05 && id > j))) { want = mind(want, maxd(0, o->v - 2.5)); held = 1; }
    if (al <= 0 || al > look + 8) continue;
    const f64 gap = al - (c->len + o->len) / 2;
    if (same) { if (side < 1.9 && gap < gapLead && al < look + o->len / 2) { lead = j; gapLead = gap; } }
    else if (o->v > 0.5 && gap < 5 && side < 2.4 && !(o->yieldTo == id && id < j)) { blocked = 1; c->yieldTo = j; }
  }
  if (!blocked) c->yieldTo = NONE;
  f64 far = -c->d;
  for (i32 k = 0; k < 3 && c->i + k < c->plen && far < look + 6; far += eLen[p[c->i + k]], k++)
    for (i32 j = edgeHead[p[c->i + k]]; j >= 0; j = nextOn[j]) {
      const Veh *o = &V[j]; if (o == c || (k == 0 && o->d <= c->d)) continue;
      if (o->lane != c->lane && k == 0 && absd(o->off - c->off) > 2) continue;
      const f64 gap = far + o->d - (c->len + o->len) / 2;
      if (gap < gapLead && gap < look) { lead = j; gapLead = gap; }
    }
  if (c->i + 1 < c->plen && eLen[e] - c->d < 45 && c->lane > eLanes[p[c->i + 1]] - 1) c->lane = eLanes[p[c->i + 1]] - 1;
  if (lead >= 0) {
    const Veh *l = &V[lead];
    if (l->v < v0 - 0.8 && eLanes[e] > 1 && c->lane < eLanes[e] - 1 && now - c->laneAt > 2500 && lane_free(c, -LANE, 8, look + 6)) { c->lane++; c->laneAt = now; c->passing = lead; count[LANE_CHANGES]++; }
    else want = mind(want, gapLead < 2.5 ? 0 : l->v + (gapLead - 5) * 0.7);
  } else if (c->lane > 0 && now - c->laneAt > 4000 && lane_free(c, LANE, 9, 22)) { c->lane--; c->laneAt = now; count[LANE_CHANGES]++; }
  if (c->passing >= 0) { const Veh *o = &V[c->passing]; const f64 al = (o->x - c->x) * c->ux + (o->z - c->z) * c->uz; if (al < -(c->len + o->len) / 2) { count[OVERTAKES]++; c->passing = NONE; } else if (now - c->laneAt > 25000) c->passing = NONE; }
  if (blocked) want = 0;
  if (c->giveT > 0 && c->giveWay >= 0 && V[c->giveWay].on && dist2(V[c->giveWay].x - c->x, V[c->giveWay].z - c->z) < 16) { want = 0; held = 1; }
  far = eLen[e] - c->d;
  for (i32 k = c->i; k < c->plen && far < STOP + 2 + c->v * 1.4; k++, far += k < c->plen ? eLen[p[k]] : 0) {
    const i32 b = nBox[eTo[p[k]]]; if (b < 0 || nBox[eFrom[p[k]]] == b) continue;
    const i32 may = may_enter(b, p[k], now);
    if (may && (far <= 2 || way_clear(c, p, k, b))) continue;
    if (far > STOP - 3) { want = mind(want, maxd(0, far - STOP) * 0.9); held = 1; heldBy = (bSig[b] ? RED : TURN) | (may ? FULL : 0); }
    break;
  }
  for (i32 j = 0; j < np; j++) {
    const f64 dx = people[j * 2] - c->x, dz = people[j * 2 + 1] - c->z, al = dx * c->ux + dz * c->uz; if (al < 0 || al > c->len / 2 + 4 + c->v * 0.9) continue;
    if (absd(dx * c->uz - dz * c->ux) < c->half + 0.9) want = 0;
  }
  if (c->holdUntil > now) want = 0;
  c->why = (held ? HELD : 0) | (blocked ? YIELD : 0) | (c->giveT > 0 ? GIVE : 0) | (lead >= 0 && want < 0.5 ? LEAD : 0) | (c->jam ? JAM : 0) | heldBy;
  c->v += clampd(want - c->v, -10 * dt, 2.6 * dt); if (c->v < 0) c->v = 0;
  c->jam = 0;
  if (c->stuckT > (c->jamSeen ? 40 : 100)) {
    c->stuckT = 0; c->jamSeen = 0; count[RESPAWNS]++; event(0, id, c->jamBy, c->x, c->z, e, NONE, c->why, c->jamBy >= 0 ? V[c->jamBy].why : 0);
    keepBuf = c->buf; keep(c, &old); if (!respawn(c)) put_back(c, &old);
    return;
  }
  f64 move = c->v * dt; const f64 moved = move;
  while (move > 0) {
    const i32 e1 = p[c->i]; const f64 left = eLen[e1] - c->d;
    if (move < left) { c->d += move; move = 0; }
    else {
      move -= left; c->d = 0; c->node = eTo[e1];
      if (++c->i >= c->plen) { if (!respawn(c)) put_back(c, &old); count[TRIPS]++; break; }
      if (c->lane > eLanes[p[c->i]] - 1) c->lane = eLanes[p[c->i]] - 1;
    }
  }
  const i32 e2 = pathOf(c)[c->i], most = eLanes[e2] - 1; const f64 target = lane_off(e2, c->lane < most ? c->lane : most);
  c->merging = absd(target - c->off) > 0.3; c->off += clampd(target - c->off, -2.2 * dt, 2.2 * dt);
  car_at(c);
  {
    const f64 dx = c->ix - c->x, dz = c->iz - c->z, d = dist2(dx, dz), step = mind(d, c->v * dt * 2.4 + 1.5 * dt);
    if (d > 40) { c->x = c->ix; c->z = c->iz; } else if (d > 1e-6) { c->x += (dx / d) * step; c->z += (dz / d) * step; }
  }
  c->ang += turn_to(eAng[e2] - c->ang) * mind(1, dt * 7);
  const i32 o = in_the_way(c);
  if (o < 0) { c->odo += moved; return; }
  const f64 dNew = dist2(V[o].x - c->x, V[o].z - c->z);
  keep(c, &next); put_back(c, &old);
  if (clash(c, &V[o]) && dNew > dist2(V[o].x - c->x, V[o].z - c->z)) { put_back(c, &next); return; }
  put_back(c, &next);
  c->off = old.off; car_at(c);
  const f64 fwd = (next.x - old.x) * c->ux + (next.z - old.z) * c->uz; c->x = old.x + c->ux * maxd(0, fwd); c->z = old.z + c->uz * maxd(0, fwd);
  const i32 o2 = fwd > 0.001 ? in_the_way(c) : o;
  if (o2 >= 0) { put_back(c, &old); c->v = 0; c->jam = 1; c->jamBy = o2; }
}

EXPORT(step) void step(f64 dt, f64 now, i32 np) {
  count[N_JAM] = count[N_HIT] = 0; claimN = boxN = 0; tick++;
  for (i32 j = 0; j < nv; j++) {   // who is on which edge, and who asks for which junction
    const Veh *c = &V[j]; if (!c->on) continue;
    const i32 *p = pathOf(c), e = p[c->i], B = nBox[eFrom[e]];
    nextOn[j] = NONE; if (edgeHead[e] < 0) edgeHead[e] = j; else nextOn[edgeTail[e]] = j;
    edgeTail[e] = j;
    if (B >= 0 && (nBox[eTo[e]] == B || c->d < CLEAR)) { i32 k = c->i - 1; while (k >= 0 && nBox[eFrom[p[k]]] == B) k--; if (k >= 0) claim(B, p[k], -1); }
    f64 far = eLen[e] - c->d;
    for (i32 k = c->i; k < c->plen && far < STOP + 2 + c->v * 1.4; k++, far += k < c->plen ? eLen[p[k]] : 0) { const i32 b = nBox[eTo[p[k]]]; if (b >= 0 && nBox[eFrom[p[k]]] != b && way_clear(c, p, k, b)) claim(b, p[k], far); }
    onNow[onN++] = e;
  }
  turns(now);
  for (i32 j = 0; j < boxN; j++) boxHead[boxes[j]] = NONE;
  for (i32 j = 0; j < nv; j++) drive(j, dt, now, np);
  for (i32 j = 0; j < onN; j++) edgeHead[onNow[j]] = NONE;
  onN = 0;
  // overlaps: counted once per pair per meeting, never hidden
  i32 pairs = 0;
  for (i32 a = 0; a < nv; a++) for (i32 b = a + 1; b < nv; b++) {
    const Veh *p = &V[a], *q = &V[b]; if (!p->on || !q->on) continue;
    const f64 dx = q->x - p->x, dz = q->z - p->z; if (absd(dx) > 12 || absd(dz) > 12) continue;
    if (!touch_count(p, q, 0)) continue;
    u32 *t = &touch[a * nv + b]; pairs++;
    if (*t != tick - 1) { count[HITS]++; event(1, a, b, p->x, p->z, pathOf(p)[p->i], pathOf(q)[q->i], p->why, q->why); }
    *t = tick;
  }
  count[HIT_PAIRS] = pairs;
}
