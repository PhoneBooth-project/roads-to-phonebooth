// The walk the game starts with, to its end: the card must say it has arrived, with no overlap and no page error.
const task = await createTaskSpace("arrive " + Date.now());
try {
  const page = await task.newPage(), nap = (ms) => page.waitForFunction((ms) => new Promise((r) => setTimeout(() => r(true), ms)), ms);
  await page.goto(URL_ + "?t=" + Date.now()); await page.waitForFunction(() => window.demo && window.demo.hero.dist > 3, undefined, { timeout: 40000 });
  await page.evaluate(() => { const d = window.demo; for (let i = 0; i < 600 && d.hero.path; i++) d.soak(5); }); await nap(1500);
  console.log(JSON.stringify(await page.evaluate(() => { const d = window.demo; return { arrived: d.guide.arrived, card: document.querySelector("#guide").innerText.replace(/\n/g, " | "), hits: d.traffic.hits, inWall: d.traffic.inWall, errors: d.errors }; })));
} catch (e) { console.log("Error: " + String(e && e.message || e).slice(0, 300)); }
finally { await task.finish({ keep: [] }); }
