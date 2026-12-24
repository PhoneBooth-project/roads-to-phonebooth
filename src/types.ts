// The shapes of the data the model works with. No code here.
import type * as THREE from "three";

/** A point of the map: metres east and metres south of the origin (Nang Loeng market). */
export type Pt = [number, number];

// ---------- city.json, as make-city.py writes it

/** One way of the map: a street, a soi, a footpath, steps. */
export interface Road {
  p: Pt[];
  /** OpenStreetMap highway class: primary, residential, footway, steps... */
  k: string;
  /** name, "" when the map has none or the way is shut */
  n: string;
  /** 1 = shut (private, a driveway): drawn, but nobody in the model uses it */
  x?: number;
  /** 1 = a bridge */
  b?: number;
  /** 1 = built for cars (drawn as a street) */
  d?: number;
  /** 1 = open to cars */
  c?: number;
  /** 1 = one way, in the order of `p` */
  one?: number;
  /** lanes in total, where the map has the number */
  lanes?: number;
  /** 0 = not for people on foot */
  f?: number;

  // Worked out once in roads.ts, before anything else reads a road:
  /** width in metres */
  w: number;
  /** lanes one way. Only on streets (`d`); not set on footways */
  L: number;
  /** length in metres. Only on bridges (`b`) */
  len: number;
  /** how high the bridge rises in the middle (assumed). Only on bridges (`b`) */
  H: number;
}

export interface Building {
  p: Pt[];
  /** height in metres from the map, 0 = not in the map */
  h: number;
  /** 1 = a temple */
  t?: number;
  /** h house, s shophouse, a apartments, r roof */
  k?: string;
  /** the height the model uses (from the map, or assumed). Set in buildings.ts */
  hh: number;
}

/** A named public place. `k` is its kind (market, school, bridge...); "ours" is the bar. */
export interface Place { at: Pt; n: string; k: string }
export interface Water { p: Pt[]; n: string }
/** A canal the map holds only as a line. `k`: canal, river, ditch, drain. */
export interface Canal { p: Pt[]; n: string; k: string }
/** Ground cover: `c` is "p" for paved, "g" for green. */
export interface Ground { p: Pt[]; c: string }

/** A stop of the bus ride. `s` = metres along the ride. */
export interface BusStop { at: Pt; n: string; s: number }
export interface BusLine { ref: string; name: string; operator: string; osm: number; line: Pt[]; len: number; stops: BusStop[] }
export interface Station { at: Pt; n: string; ref: string; k: string }
export interface StationExit { at: Pt; ref: string; n: string }
export interface Pier { at: Pt; n: string }
export interface Transit { bus?: BusLine; subway?: Pt[][]; rail?: Pt[][]; stations?: Station[]; exits?: StationExit[]; piers?: Pier[] }

export interface City {
  /** latitude and longitude of the point that is (0, 0) in the model */
  origin: Pt;
  /** the model box: west, north, east, south edge in metres */
  box: [number, number, number, number];
  transit?: Transit;
  credit: string;
  buildings: Building[];
  roads: Road[];
  water: Water[];
  canals: Canal[];
  parks: Pt[][];
  grounds: Ground[];
  trees: Pt[];
  places: Place[];
  /** traffic lights, zebra crossings and bus stops, as points */
  street: { signal: Pt[]; crossing: Pt[]; bus: Pt[] };
  stats: { buildings: number; height_known: number; ways: number; ways_shut: number };
}

// ---------- the street network (network.ts, junctions.ts)

/** One point of the map where ways meet or bend. */
export interface Node {
  id: number;
  x: number;
  z: number;
  /** edges a person may leave by */
  walk: Edge[];
  /** edges a car may leave by */
  car: Edge[];
  /** edges a car may arrive by. Only on nodes of streets open to cars */
  inc?: Edge[];
  /** neighbours by car, either way. Only on nodes of streets open to cars */
  nb?: Set<Node>;
  /** part of the walking network that hangs together around the market */
  main?: boolean;
  /** the junction this node belongs to, if it is one */
  box?: Junction;
  /** Never set. driveCars reads `node.sig` for its jam log where it meant the junction's `sig`,
   *  so that entry of the log is always false. Kept as it was; declared so the line still compiles. */
  sig?: undefined;
}

/** A street piece from node `a` to node `b`. Every piece of the map gives two edges, one each way. */
export interface Edge {
  id: number;
  a: Node;
  b: Node;
  len: number;
  road: Road;
  /** unit vector from a to b */
  ux: number;
  uz: number;
  /** car speed, metres a second */
  v: number;
  /** metres along the road at `a` and at `b` */
  sa: number;
  sb: number;
  /** which of the (up to four) approach directions of its junction this edge comes from. Only on edges that enter a junction */
  ph?: number;
  /** metres free of buildings on the left and on the right, measured on first use (walk.ts) */
  roomL?: number;
  roomR?: number;
}

/** Map nodes that lie close together and act as one crossing. The code calls it a box. */
export interface Junction {
  nodes: Node[];
  /** the approach directions that exist here */
  ph: number[];
  /** compass angle of direction 0 */
  ref: number | null;
  /** seconds this junction's lights run ahead of the clock */
  off: number;
  /** has traffic lights in the map */
  sig: boolean;
  /** without lights: the approach edge that may drive in now, and since when */
  own: Edge | null;
  ownAt: number;
}

/** What nearSeg() answers: the street piece, the distance to it, and the closest point on it. */
export interface NearHit { seg: Edge; d: number; x: number; z: number }

export type RouteKind = "car" | "walk" | "bike";
export type Router = (src: Node, dst: Node, kind: RouteKind) => Edge[] | null;

// ---------- people (people.ts, walk.ts)

export type Mode = "walk" | "run" | "bike";
export interface Look { skin: number; shirt: number; pants: number; hair: number; cap: boolean; bag: number }
export interface PersonModel { g: THREE.Group; body: THREE.Group; upper: THREE.Group; head: THREE.Group; legL: THREE.Group; legR: THREE.Group; armL: THREE.Group; armR: THREE.Group }
export interface BikeModel { g: THREE.Group; wheels: THREE.Group[] }

/** A cartoon person, with a bicycle that shows when `mode` is "bike". */
export interface Actor {
  id: number;
  x: number;
  z: number;
  /** heading, radians: 0 looks along +z */
  ang: number;
  mode: Mode;
  /** speed now, metres a second */
  v: number;
  /** the map node it last passed */
  node: Node;
  /** the walk it is on, and the piece of it it is on */
  path: Edge[] | null;
  i: number;
  /** true = walks by itself; false = the person steers it */
  auto: boolean;
  /** seconds to stand before the next walk */
  wait: number;
  /** phase of the arm and leg swing */
  ph: number;
  /** metres walked */
  dist: number;
  /** how far from the kerb this one likes to walk */
  jit: number;
  /** name of the place it is going to */
  goal: string | null;
  person: PersonModel;
  bike: BikeModel;
  /** set right after the actor is made (addActor) */
  grp: THREE.Group;
  /** height of the ground under it; set by pose() on the first frame */
  y: number;
  /** seconds it has stood in front of a wall */
  wallT?: number;
}

// ---------- vehicles (vehicles.ts)

export interface VehicleKind {
  /** Thai name */
  n: string;
  geo: () => THREE.BufferGeometry;
  /** share of the traffic */
  share: number;
  len: number;
  /** half the width */
  half: number;
  paint?: number[];
  /** how many of this kind there are, and the one mesh that draws them all */
  used: number;
  mesh: THREE.InstancedMesh;
}

/** A vehicle. The second group of fields is absent until the first tick writes it;
 *  driveCars reads an absent number as 0 and an absent flag as false, on purpose. */
export interface Vehicle {
  id: number;
  node: Node;
  /** how fast this driver likes to go, as a factor */
  k: number;
  x: number;
  z: number;
  ang: number;
  v: number;
  /** 0 = at the kerb */
  lane: number;
  /** metres to the left of the middle of the road */
  off: number;
  /** The streets still to drive. null while the vehicle is off the map (no free place was found for it):
   *  every loop over the vehicles checks this first. */
  path: Edge[] | null;
  kind: VehicleKind;
  /** seconds it has stood because of another vehicle */
  still: number;
  pushUntil: number;
  /** when it last changed lane (model clock, ms) */
  laneAt: number;
  /** its place in the mesh of its kind */
  slot: number;

  /** piece of `path` it is on, and metres along that piece */
  i: number;
  d: number;
  /** where its lane says it should be, and the direction of the piece */
  ix: number;
  iz: number;
  ux: number;
  uz: number;
  y: number;
  /** the vehicle it is overtaking */
  passing: Vehicle | null;
  /** the vehicle it waits for at a crossing */
  yieldTo: Vehicle | null;
  /** metres still to back up */
  backing: number;
  /** after backing up: wait this many seconds for `giveWay` to pass */
  giveT: number;
  giveWay: Vehicle;
  /** the overlap guard stopped its move this tick, and which vehicle was in the way */
  jam: boolean;
  jamBy: Vehicle;
  jamT: number;
  jamSeen: boolean;
  wasJam: boolean;
  /** seconds without real progress */
  stuckT: number;
  /** metres driven, and the reading at the last progress check */
  odo: number;
  odoMark: number;
  /** a bus stands at its stop until this time (model clock, ms) */
  holdUntil: number;
  /** why it is waiting, in words, for the jam log */
  why: string;
  held: boolean;
  heldBy: string;
  wasHeld: boolean;
  brake: boolean;
  /** moving over to another lane */
  merging: boolean;
}

/** What demo.traffic counts. `hits` is the number that must stay 0. */
export interface Traffic {
  overtakes: number;
  laneChanges: number;
  hits: number;
  hitPairs: Set<string>;
  seconds: number;
  forced: number;
  respawns: number;
  backups: number;
  trips: number;
  /** rows for a person to read in the console */
  jams: (string | number | boolean)[][];
  walls: (string | number | boolean)[][];
  log: (string | number | boolean)[][];
  walkSteps: number;
  inWall: number;
}

// ---------- what the person chose, and the public transport trip (state.ts)

export type ViewName = "follow" | "eye" | "map" | "car" | "drone";

export interface State {
  view: ViewName;
  /** the hero walks from place to place by itself */
  tour: boolean;
  /** how fast the model clock runs */
  speed: number;
  /** seconds the camera still glides to its place behind the subject */
  settle: number;
  /** the vehicle the drone follows */
  car: Vehicle | null;
  /** a finger or the mouse is turning the view */
  drag: boolean;
}

/** A named place with the walking node next to it. */
export interface PlaceNode { n: string; k: string; node: Node; at: Pt }

/** The one public transport trip: MRT Hua Lamphong, the bus, the walk to the bar.
 *  The second group of fields is set by tripSetup(); nothing reads it unless that succeeded. */
export interface Trip {
  stage: "off" | "walk1" | "wait" | "ride" | "walk2" | "done";
  /** the character while it sits in the bus */
  rider: Actor | null;
  /** the character that started the trip */
  who: Actor | null;
  bus: Vehicle | null;
  /** the bus ride as street pieces, the metres along it at each piece, and its length */
  path: Edge[] | null;
  cum: number[];
  total: number;
  /** the next stop of the ride */
  next: number;
  tag: null;
  /** the rows of the trip in the panel */
  steps: HTMLElement[];

  from: Node;
  board: Node;
  off: Node;
  shop: Node;
  exit: StationExit | Station;
  a: BusStop;
  b: BusStop;
  shopName: string;
  /** metres: walk to the stop, walk from the last stop, and the whole way on foot */
  w1: number;
  w2: number;
  walkAll: number;
  /** where the bus last was */
  lx: number;
  lz: number;
}
