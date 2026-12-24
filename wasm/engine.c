// Route finder of the Nang Loeng street model, built to WebAssembly (no libc, no imports).
// It is the same Dijkstra as routeJS() in src/route.ts, step for step, so both give the same path:
// same binary heap, same order of edges, same 64-bit costs (the costs are computed once in JS and handed over).
// Build: wasm/build.sh  ->  engine.wasm
typedef unsigned char u8;
typedef int i32;
typedef double f64;

extern u8 __heap_base;
static u8 *top = 0;
// simple bump allocator: JS asks for its buffers once at start
__attribute__((export_name("alloc"))) void *alloc(i32 bytes) {
  if (!top) top = &__heap_base;
  u8 *p = (u8 *)(((unsigned long)top + 7) & ~7ul);
  unsigned long need = (unsigned long)p + (unsigned long)bytes;
  unsigned long have = (unsigned long)__builtin_wasm_memory_size(0) << 16;
  if (need > have && __builtin_wasm_memory_grow(0, (need - have + 65535) >> 16) == (unsigned long)-1) return 0;
  top = (u8 *)need;
  return p;
}

static i32 n_nodes, n_edges;
static i32 *edge_to;       // [edge] node the edge ends at
static i32 *edge_from;     // [edge] node the edge starts at
static i32 *adj_off[2];    // [net][node + 1] first slot of a node in adj_edge; net 0 = walk, 1 = car
static i32 *adj_edge[2];   // [net][slot] edge id, in the order JS holds them
static f64 *cost[3];       // [kind][edge] kind 0 = walk, 1 = bike, 2 = car
static f64 *dist;
static i32 *prev;
static f64 *heap_d;
static i32 *heap_u;
static i32 *out;           // the path found, as edge ids from start to goal

__attribute__((export_name("setup"))) i32 setup(i32 nodes, i32 edges, i32 walk_slots, i32 car_slots) {
  n_nodes = nodes; n_edges = edges;
  edge_to = alloc(edges * 4); edge_from = alloc(edges * 4);
  adj_off[0] = alloc((nodes + 1) * 4); adj_off[1] = alloc((nodes + 1) * 4);
  adj_edge[0] = alloc(walk_slots * 4); adj_edge[1] = alloc(car_slots * 4);
  for (int k = 0; k < 3; k++) cost[k] = alloc(edges * 8);
  dist = alloc(nodes * 8); prev = alloc(nodes * 4);
  i32 cap = (walk_slots > car_slots ? walk_slots : car_slots) + 2;   // one push at most per relaxed edge, plus the start
  heap_d = alloc(cap * 8); heap_u = alloc(cap * 4);
  out = alloc(nodes * 4);
  return out ? 1 : 0;
}
__attribute__((export_name("ptr"))) void *ptr(i32 what, i32 k) {
  switch (what) {
    case 0: return edge_to;
    case 1: return edge_from;
    case 2: return adj_off[k];
    case 3: return adj_edge[k];
    case 4: return cost[k];
    case 5: return out;
  }
  return 0;
}

// kind: 0 walk, 1 bike, 2 car. Returns the number of edges written to out, or -1 when there is no way.
__attribute__((export_name("route"))) i32 route(i32 src, i32 dst, i32 kind) {
  const i32 net = kind == 2 ? 1 : 0;
  const i32 *off = adj_off[net], *adj = adj_edge[net];
  const f64 *c = cost[kind];
  for (i32 i = 0; i < n_nodes; i++) { dist[i] = __builtin_inf(); prev[i] = -1; }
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
      const i32 e = adj[s], v = edge_to[e];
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
  for (i32 e = prev[dst]; e >= 0; e = prev[edge_from[e]]) n++;
  i32 k = n;
  for (i32 e = prev[dst]; e >= 0; e = prev[edge_from[e]]) out[--k] = e;
  return n;
}
