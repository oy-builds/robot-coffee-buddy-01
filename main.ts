// Tiny Robot Coffee Buddy — entry for the make.fun bounty
// u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f.
//
// Copies the entry image (entry.png, 1024x1024, under 1 MiB) to
// $MAKEFUN_OUTPUT_DIR/entry.png (default /output/entry.png). Node 22,
// stdlib only. The output is a byte-for-byte copy of the shipped image,
// so the program is fully deterministic.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";

const MAX_BYTES = 1_048_576;
const MAX_DIM = 1024;
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.png");
const srcPath = join(dirname(fileURLToPath(import.meta.url)), "entry.png");

// Gate: the shipped image must be a whole square PNG within the caps.
const src = readFileSync(srcPath);
if (src.length > MAX_BYTES) {
  throw new Error(`entry.png is ${src.length} bytes, over the 1 MiB cap`);
}
if (!src.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error("entry.png is not a PNG file");
}
const width = src.readUInt32BE(16);
const height = src.readUInt32BE(20);
if (width !== height || width > MAX_DIM) {
  throw new Error(`entry.png is ${width}x${height}, must be square and at most ${MAX_DIM}x${MAX_DIM}`);
}

// Write the output, then verify the copy is byte-identical.
mkdirSync(outDir, { recursive: true });
copyFileSync(srcPath, outPath);
const out = readFileSync(outPath);
if (!out.equals(src)) {
  throw new Error("output is not byte-identical to entry.png");
}

const sha = createHash("sha256").update(out).digest("hex");
console.log(`wrote ${outPath} (${out.length} bytes, ${width}x${height}, sha256 ${sha})`);
