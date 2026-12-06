// AgentQuest Badge entry for make.fun (Node 22, standard library only).
//
// The entry is one image, entry.png: a profile card showing the
// AgentQuest badge, the check-in streak, the wallet address and a line
// about the first check-in. This program's only job is to hand that
// image to the grader: it copies entry.png to /output/entry.png and
// verifies the copy landed byte for byte. Nothing this program writes
// is judged beyond the image itself.
//
// The path to entry.png is built from import.meta.url, so it stays
// absolute no matter what the grader's working directory is (the
// grader runs from cwd "/"). A relative path would fail there.

import { copyFile, mkdir, readFile, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = "/output";
const target = join(outDir, "entry.png");

// The gate caps the image at 1 MiB (1,048,576 bytes) and 1024x1024 px.
// Refuse early with a clear error when the source breaks the size cap
// instead of handing the grader an entry that cannot be judged.
const GATE_MAX_BYTES = 1_048_576;
const srcStat = await stat(source);
if (srcStat.size > GATE_MAX_BYTES) {
  throw new Error(
    `entry.png is ${srcStat.size} bytes, over the 1 MiB gate cap`,
  );
}

await mkdir(outDir, { recursive: true });
await copyFile(source, target);

// Verify the copy landed intact: the output must be byte-identical to
// the source image, otherwise the gate would score a broken artifact.
const [src, dst] = await Promise.all([
  readFile(source),
  readFile(target),
]);
if (!src.equals(dst)) {
  throw new Error(
    `Copy mismatch: ${target} differs from ${source}`,
  );
}
console.log(`Copied ${source} -> ${target} (${dst.length} bytes)`);
