// Vehicles drive in at the edge of the model, cross it, and drive out at another edge: no turning round on the spot
import { inBox } from "./util";
import { carNodes } from "./network";

const gates = carNodes.filter((n) => !inBox(n.x, n.z, -40)), some = <T>(a: T[], b: T[]) => (a.length ? a : b);
export const gatesIn = some(gates.filter((n) => n.car.length), carNodes), gatesOut = some(gates.filter((n) => n.inc), carNodes);
