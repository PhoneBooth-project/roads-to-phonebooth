// The map: city.json, written by make-city.py from OpenStreetMap data. Its shape is `City` in types.ts.
import type { City } from "./types";
import { loading } from "./dom";

export let city: City;
try {
  const r = await fetch("city.json"); if (!r.ok) throw new Error("city.json " + r.status);
  city = (await r.json()) as City;   // the cast: the file is trusted to be what make-city.py writes; nothing checks it here
} catch (e) {
  loading.classList.add("err");
  loading.textContent = "โหลดแผนที่ไม่ได้: " + (e as Error).message;
  throw e;
}
