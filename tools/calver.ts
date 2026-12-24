// The version of this page: v{yy}.{m}.{d}-alpha.{HMM}, or v{yy}.{m}.{d} for a stable one. Bangkok time; 09:37 is 937, 18:05 is 1805.
//   bun tools/calver.ts            prints the current version and the next one, writes nothing
//   bun tools/calver.ts --apply    writes the next one to package.json (the page shows it) and stops: no commit, no push
//   --stable                 the next one without -alpha
const args = process.argv.slice(2), bad = args.find((a) => !["--check", "--apply", "--stable"].includes(a));
if (bad) { console.error(`unknown option ${bad}\nusage: bun tools/calver.ts [--check | --apply] [--stable]`); process.exit(2); }

type V = [number, number, number, number];   // year, month, day, minute slot; a stable version comes after every alpha of its day
const parse = (s: string): V | null => { const m = /^v?(\d+)\.(\d+)\.(\d+)(?:-alpha\.(\d+))?$/.exec(s.trim()); return m ? [+m[1], +m[2], +m[3], m[4] === undefined ? Infinity : +m[4]] : null; };
const after = (a: V, b: V) => { for (let i = 0; i < 4; i++) if (a[i] !== b[i]) return a[i] > b[i]; return false; };
const show = (v: V) => `${v[0]}.${v[1]}.${v[2]}${v[3] === Infinity ? "" : `-alpha.${v[3]}`}`;

const file = new URL("../package.json", import.meta.url), pkg = await Bun.file(file).json();
const tags = Bun.spawnSync(["git", "tag", "--list", "v*"], { cwd: import.meta.dir }).stdout.toString().split("\n");
const newest = [pkg.version ?? "", ...tags].map(parse).filter((v): v is V => !!v).reduce<V | null>((a, b) => (a && after(a, b) ? a : b), null);

const now = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Bangkok", year: "2-digit", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(new Date()).map((p) => [p.type, +p.value]));
const next: V = [now.year, now.month, now.day, args.includes("--stable") ? Infinity : now.hour * 100 + now.minute];
if (newest && !after(next, newest)) {   // the same minute, or a stable version is already out today: count on from the newest
  if (next[3] === Infinity || newest[3] === Infinity) next.splice(0, 3, newest[0], newest[1], newest[2] + 1); else next.splice(0, 4, newest[0], newest[1], newest[2], newest[3] + 1);
}
console.log(`current  ${pkg.version ? "v" + pkg.version : "none"}\nnext     v${show(next)}`);
if (args.includes("--apply")) { await Bun.write(file, JSON.stringify({ ...pkg, version: show(next) }, null, 2) + "\n"); console.log("written  package.json"); }
export {};
