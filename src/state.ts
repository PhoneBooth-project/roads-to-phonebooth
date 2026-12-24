// What the person has chosen, what the keys and the touch pad say, and where the public transport trip stands.
// Data only. The code that changes it: hero.ts and view.ts (state), pointer.ts (keys, joy), transit.ts (trip).
import type { State, Trip } from "./types";

export const state: State = { view: "follow", tour: true, speed: 1, settle: 0, car: null, drag: false };
export const keys = new Set<string>(), joy = { f: 0, t: 0, run: false };
// the cast: the rest of a trip (see Trip in types.ts) is filled in by tripSetup() in transit.ts
export const trip = { stage: "off", rider: null, who: null, bus: null, path: null, cum: [] as number[], total: 0, next: 1, tag: null, steps: [] as HTMLElement[] } as Trip;
