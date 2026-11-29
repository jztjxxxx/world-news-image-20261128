// main.ts — entry program for the make.fun bounty "news-image-20261128".
//
// The artwork lives in poster.html (a hand-drawn newspaper front page) and is
// rendered to entry.png by render.mjs ahead of time. This program's job is
// only to deliver that image, byte for byte, to the judges' output folder:
//
//     mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// It runs fully offline, reads no input besides the bundled entry.png, and
// produces an identical file on every run.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });

// Sanity-check the bundled image before delivering it: it must be a real PNG
// and inside the bounty's 1 MiB limit, or the entry would score zero.
const png = readFileSync(source);
const isPng = png.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
if (!isPng) throw new Error("entry.png is not a PNG file");
if (png.length > 1024 * 1024) throw new Error(`entry.png is ${png.length} bytes, over the 1 MiB limit`);

copyFileSync(source, target);

const bytes = readFileSync(target);
const digest = createHash("sha256").update(bytes).digest("hex");
console.log(`entry.png -> ${target} (${bytes.length} bytes, sha256 ${digest})`);
