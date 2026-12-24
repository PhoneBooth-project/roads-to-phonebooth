// Both engines, WebAssembly and the TypeScript fallback, each for four seconds: frames a second, vehicles moving, overlaps, page errors.
const task = await createTaskSpace("wasm " + Date.now());
try {
  const page = await task.newPage();
  for (const q of ["", "&engine=js"]) {
    await page.goto(URL_ + "?t=" + Date.now() + q); await page.waitForFunction(() => window.demo && window.demo.hero.dist > 4, undefined, { timeout: 40000 });
    console.log(JSON.stringify(await page.evaluate(async () => { const d = window.demo, a = d.stats.frames, t = performance.now(); await new Promise((r) => setTimeout(r, 4000)); const fps = Math.round((d.stats.frames - a) / (performance.now() - t) * 1000);
      return { engine: d.trafficKind, why: d.engine.why, gpu: d.gpu.kind, cars: d.cars.length, fps, moving: d.cars.filter((c) => c.v > 1).length, hits: d.traffic.hits, version: d.version, errors: d.errors, text: document.querySelector("#e-stat").textContent.slice(0, 90) }; })));
    if (!q) { await page.evaluate(() => window.demo.setView("map")); await page.waitForFunction(() => new Promise((r) => setTimeout(() => r(true), 1500))); await page.screenshot({ path: SHOTS + "engines-map.png" }); }
  }
} catch (e) { console.log("Error: " + String(e && e.message || e).slice(0, 300)); }
finally { await task.finish({ keep: [] }); }
