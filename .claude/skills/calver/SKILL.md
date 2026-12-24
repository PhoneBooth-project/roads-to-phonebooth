---
name: calver
description: Show or bump the version of roads-to-phonebooth (CalVer, shown on the page). Use when the user says "calver", "bump version", "what version", or before a deploy.
---

# /calver

The version is `version` in `package.json`, and the page shows it at the top of the panel and on the 3D picture.
Scheme: `v{yy}.{m}.{d}-alpha.{HMM}` in Bangkok time (18:05 is `1805`); a stable version has no `-alpha` part.

| Want to | Run |
|---|---|
| See the current and the next version | `bun tools/calver.ts` |
| Write the next one to `package.json` | `bun tools/calver.ts --apply` |
| Make it a stable one | add `--stable` |

The script is the authority: never work a version out by hand. It writes one file and stops; it never commits, pushes
or deploys.

## With a deploy

1. On the branch, after the last code change: `bun tools/calver.ts --apply`, then commit it with the change.
2. Merge the pull request, pull `main`, run `tools/deploy-pages.sh`.
3. Every version has its own folder on the page (`v/<version>/`, `tools/build.sh`), so never deploy a changed page under an old version.
   Open the live page and compare the version it shows with `package.json`. GitHub Pages takes a minute or two.
