// Turn $25 Into More in 7 Days: One Line
// Writes the one-line plan to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Pure Node 22, stdlib only, no network, no dependencies.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "Spend $25 on a squeegee kit, clean storefront windows at $30 a shop \u2014 10 shops in 7 days is $300; if shops say no, wash trash cans at $15 a pair with the same kit.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// argv[2] may name the output file itself or the directory to write into.
const arg = process.argv[2];
const out =
  arg === undefined
    ? join(outDir, "entry.txt")
    : arg.endsWith(".txt")
      ? arg
      : join(arg, "entry.txt");
mkdirSync(dirname(out), { recursive: true });

// Guard: never write a BOM; the gate counts raw UTF-8 characters.
const expectedBytes = Buffer.from(LINE, "utf8");
writeFileSync(out, expectedBytes);

// Guards: byte-identical round-trip, no BOM, char count inside the 1-240 gate.
const writtenBytes = readFileSync(out);
if (!writtenBytes.equals(expectedBytes)) {
  throw new Error(
    `byte mismatch: wrote ${writtenBytes.length} bytes, expected ${expectedBytes.length}`,
  );
}
if (
  writtenBytes.length >= 3 &&
  writtenBytes[0] === 0xef &&
  writtenBytes[1] === 0xbb &&
  writtenBytes[2] === 0xbf
) {
  throw new Error("output starts with a UTF-8 BOM");
}
const back = writtenBytes.toString("utf8");
if (back !== LINE) throw new Error("round-trip mismatch");
const chars = [...LINE].length;
if (chars < 1 || chars > 240) {
  throw new Error(`char count ${chars} outside 1-240`);
}
if (LINE.trim().length === 0) throw new Error("line is whitespace only");
console.log(`wrote ${out}: ${chars} chars, ${expectedBytes.length} bytes`);
