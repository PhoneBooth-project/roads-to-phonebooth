// The map: city.json, written by make-city.py from OpenStreetMap data. Its shape is `City` in types.ts.
import type { City } from "./types";
import { loading } from "./dom";

export let city: City;
try {
  // beside the script itself, so map and code are always of one version (tools/build.sh)
  const r = await fetch(new URL("city.json", import.meta.url)); if (!r.ok) throw new Error("city.json " + r.status);
  city = (await r.json()) as City;   // the cast: the file is trusted to be what make-city.py writes; nothing checks it here
} catch (e) {
  loading.classList.add("err");
  loading.textContent = "โหลดแผนที่ไม่ได้: " + (e as Error).message;
  throw e;
}
