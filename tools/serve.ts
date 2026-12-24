// Static server for the demo. 127.0.0.1 only; hand it out through `tailscale serve` (https).
const root = import.meta.dir + "/../dist";
Bun.serve({
  hostname: "127.0.0.1",
  port: 4392,
  async fetch(req) {
    let p = decodeURIComponent(new URL(req.url).pathname);
    if (p === "/") p = "/index.html";
    if (p.includes("..")) return new Response("bad path", { status: 400 });
    const f = Bun.file(root + p);
    return (await f.exists()) ? new Response(f, { headers: { "cache-control": "no-store" } }) : new Response("not found", { status: 404 });
  },
});
console.log("demo on http://127.0.0.1:4392");
