// Steers the game by hand like a person: walk, map, tap a vehicle, tap a person, cycle, eye level. Option: phone. Saves six pictures.
const task = await createTaskSpace("hands " + (OPTION || "desktop") + " " + Date.now());
try {
const page = task.page("p1");
const U = URL_, D = SHOTS;
const ready = () => page.waitForFunction(() => window.demo && window.demo.hero.dist > 6, undefined, { timeout: 60000 });
const settled = () => page.waitForFunction(() => window.demo.state.settle <= 0, undefined, { timeout: 15000 });
const st = () => page.evaluate(() => { const d = window.demo, h = d.hero; return { vp: [innerWidth, innerHeight], errors: d.errors, view: d.state.view, tour: d.state.tour, auto: h.auto, mode: h.mode, v: +h.v.toFixed(2), dist: Math.round(h.dist), ok: d.allowed(h.x, h.z), inB: !!d.inBuilding(h.x, h.z), where: document.querySelector("#where").textContent, car: d.state.car && d.state.car.kind.n, scrollW: document.documentElement.scrollWidth }; });
const target = (kind) => page.evaluate((kind) => { const d = window.demo, r = document.querySelector("#c").getBoundingClientRect(), v = d.eyeCam.position.clone();
  const list = kind === "car" ? d.cars.filter((c) => c.path) : d.actors.filter((a) => a !== d.hero);
  for (const o of list) { v.set(o.x, 1.2, o.z).project(d.eyeCam); if (v.z > 1) continue; const x = (v.x * .5 + .5) * r.width + r.left, y = (-v.y * .5 + .5) * r.height + r.top;
    if (x > r.left + 30 && x < r.right - 30 && y > r.top + 130 && y < r.bottom - 150) { const p = d.pickAt(x, y); if (p && p.obj === o) return { x, y }; } } return null; }, kind);
const tap = async (p, touch) => { if (touch) { await page.cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: p.x, y: p.y }] }); await page.cdp("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); } else for (const type of ["mousePressed", "mouseReleased"]) await page.cdp("Input.dispatchMouseEvent", { type, x: p.x, y: p.y, button: "left", clickCount: 1 }); };
for (const [name, w, h, dsf, mobile] of [["desktop", 1440, 900, 1, false], ["phone", 390, 844, 3, true]].filter((v) => v[0] === (OPTION || "desktop"))) {
  await page.cdp("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: false }); await page.goto(U);   // a phone screen hides the browser's zoom, so it is read before
  const zoom = await page.evaluate(() => devicePixelRatio); if (Math.abs(zoom - 1) > 0.01) throw new Error(`the browser shows this address at ${Math.round(zoom * 100)} % zoom, so taps would miss: set it to 100 %, or use PAGE=`);
  await page.cdp("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: dsf, mobile });
  await page.cdp("Emulation.setTouchEmulationEnabled", { enabled: mobile });
  await page.goto(U); await ready(); await settled();
  await page.screenshot({ path: D + name + "-1-follow.png" }); console.log(name, "tour", JSON.stringify(await st()));
  // drive by hand
  if (mobile) { const r = await page.evaluate(() => { const b = document.querySelector("#stick").getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; });
    await page.cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: r.x, y: r.y }] }); await page.cdp("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: r.x + 8, y: r.y - 40 }] });
  } else { await page.click("loc=css:#modes button[data-mode=run]"); await page.cdp("Input.dispatchKeyEvent", { type: "keyDown", code: "KeyW", key: "w", windowsVirtualKeyCode: 87 }); }
  await page.evaluate(() => { window.d0 = window.demo.hero.dist; });
  await page.waitForFunction(() => !window.demo.hero.auto && window.demo.hero.dist - window.d0 > 8, undefined, { timeout: 30000 });
  console.log(name, "by hand", JSON.stringify(await st())); await page.screenshot({ path: D + name + "-2-hand.png" });
  if (mobile) await page.cdp("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); else await page.cdp("Input.dispatchKeyEvent", { type: "keyUp", code: "KeyW", key: "w", windowsVirtualKeyCode: 87 });
  // map view, then tap a vehicle: the drone follows it
  await page.click("loc=css:#views button[data-view=map]"); await settled(); await page.screenshot({ path: D + name + "-3-map.png" });
  const car = await target("car"); if (car) { await tap(car, mobile); await page.waitForFunction(() => window.demo.state.view === "car" && window.demo.state.settle <= 0, undefined, { timeout: 15000 }); await page.screenshot({ path: D + name + "-4-car.png" }); }
  console.log(name, "car", JSON.stringify(await st()));
  // tap another character: become it; then cycle at eye level
  await page.click("loc=css:#views button[data-view=map]"); await settled();
  await page.evaluate(() => { const d = window.demo, a = d.actors.find((q) => q !== d.hero), t = d.controls.target; a.x = t.x + 11; a.z = t.z + 4; a.path = null; a.auto = true; a.wait = 20; });   // someone to tap, clear of the followed car
  await page.waitForFunction(() => new Promise((r) => setTimeout(() => r(true), 300)));
  const who = await target("actor"); if (!who) console.log(name, "nobody on screen to tap"); const before = await page.evaluate(() => window.demo.hero.id); if (who) await tap(who, mobile);
  console.log(name, "hero", before, "->", await page.evaluate(() => window.demo.hero.id));
  await page.click("loc=css:#modes button[data-mode=bike]"); await page.click("loc=css:#views button[data-view=follow]"); await settled();
  await page.evaluate(() => { const d = window.demo; if (!d.state.tour) d.setTour(true); window.d0 = d.hero.dist; });
  await page.waitForFunction(() => window.demo.hero.dist - window.d0 > 25, undefined, { timeout: 40000 });
  await page.screenshot({ path: D + name + "-5-bike.png" });
  await page.click("loc=css:#views button[data-view=eye]"); await settled(); await page.screenshot({ path: D + name + "-6-eye.png" });
  console.log(name, "bike", JSON.stringify(await st()));
}
} catch (e) { console.log('Error: ' + String(e && e.message || e).slice(0, 300)); }
finally { await task.finish({ keep: [] }); }
