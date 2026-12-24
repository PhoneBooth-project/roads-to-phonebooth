// The short message at the bottom of the picture.
import { $ } from "./dom";

let toastUntil = 0;
export const toast = (t: string) => { const el = $("#toast"); el.textContent = t; el.hidden = false; toastUntil = performance.now() + 3200; };
/** Takes the message away when its time is over. Called from the heads-up display (minimap.ts). */
export function toastTick(now: number) { if (toastUntil && now > toastUntil) { $("#toast").hidden = true; toastUntil = 0; } }
