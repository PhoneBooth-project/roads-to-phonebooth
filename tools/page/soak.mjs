// 30 simulated minutes of traffic; hits and inWall must stay 0. The J lines say where vehicles gave up and why. Option 2, 3 ... begins from another moment.
const task = await createTaskSpace("why " + Date.now());
try {
const page = task.page("p1");
for (let run = Number(OPTION) || 1; run <= (Number(OPTION) || 1); run++) {
await page.goto(URL_ + "?t=" + Date.now());
await page.waitForFunction(() => window.demo && window.demo.hero.dist > 1, undefined, { timeout: 60000 });
await page.evaluate((run) => { const d = window.demo; for (let i = 0; i < run * 37; i++) d.soak(0.05); for (const k of ["overtakes", "laneChanges", "hits", "seconds", "forced", "respawns", "backups", "trips", "walkSteps", "inWall"]) d.traffic[k] = 0; d.traffic.log = []; d.traffic.jams = []; }, run);
let r; for (let k = 0; k < 30; k++) { r = await page.evaluate(() => { const d = window.demo, r = d.soak(60); const by = {}; for (const c of d.cars) if (c.v < 0.3) by[c.why] = (by[c.why] || 0) + 1;
  return { hits: r.hits, respawns: r.respawns, backups: r.backups, trips: r.trips, overtakes: r.overtakes, inWall: r.inWall, moving: d.cars.filter((c) => c.v > 1).length, by, jams: r.jams, errors: d.errors }; });
  if (k % 10 === 9) console.log("= run " + run + " min " + (k + 1) + " hits " + r.hits + " respawns " + r.respawns + " backups " + r.backups + " trips " + r.trips + " overtakes " + r.overtakes + " inWall " + r.inWall + " moving " + r.moving + " " + JSON.stringify(r.by) + JSON.stringify(r.errors)); }
for (const x of r.jams) console.log("J " + JSON.stringify(x));
}
} catch (e) { console.log('Error: ' + String(e && e.message || e).slice(0, 300)); }
finally { await task.finish({ keep: [] }); }
