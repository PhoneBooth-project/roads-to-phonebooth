#!/bin/sh
# Builds wasm/engine.c to engine.wasm with zig's clang (brew install zig). The .wasm is committed, so `bun run build` works without zig.
set -e
cd "$(dirname "$0")"
zig cc --target=wasm32-freestanding -O2 -nostdlib -fno-builtin -Wl,--no-entry -Wl,--export-dynamic -Wl,--strip-all -o engine.wasm wasm/engine.c
ls -l engine.wasm
