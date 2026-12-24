#!/bin/sh
# Builds engine.c to engine.wasm with zig's clang (brew install zig). The .wasm is committed, so `bun run build` works without zig.
# -ffp-contract=off -fno-fast-math: every sum as written, so the numbers equal the TypeScript reference (`bun run check`).
set -e
cd "$(dirname "$0")"
zig cc --target=wasm32-freestanding -std=c11 -O3 -nostdlib -ffreestanding -ffp-contract=off -fno-fast-math -fno-builtin -fno-math-errno \
  -mbulk-memory -mnontrapping-fptoint -msign-ext -Wall -Wextra -Wno-unused-variable -Wl,--no-entry -Wl,--strip-all -o engine.wasm engine.c
ls -l engine.wasm
