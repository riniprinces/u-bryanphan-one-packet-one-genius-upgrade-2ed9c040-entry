/**
 * Entry for "One Packet, One Genius Upgrade".
 *
 * One English sentence, at most 180 characters, naming the single
 * upgrade that makes a packet of instant noodles taste
 * restaurant-grade: a spoonful of chili crisp, whose garlicky,
 * Sichuan-numbing oil does the work of a whole restaurant kitchen.
 *
 * Running this file validates the sentence (length, one line, one
 * sentence, no stray edge whitespace, clean UTF-8) and writes it,
 * with a trailing newline, to entry.txt inside $MAKEFUN_OUTPUT_DIR
 * (falling back to /output).
 */
import * as fs from "node:fs";
import * as path from "node:path";

const entry: string = [
  "Stir a spoonful of chili crisp into the steaming broth and let its",
  "garlicky, Sichuan-numbing oil gloss every springy noodle with smoky",
  "heat, crunch, and a slow, addictive burn.",
].join(" ");

const limit = 180;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const destination = path.join(outputDir, "entry.txt");

type Check = { ok: boolean; problem?: string };

function inspect(candidate: string): Check {
  const problems: string[] = [];

  if (!candidate.trim()) problems.push("blank entry");
  if (candidate !== candidate.trim()) problems.push("entry has edge whitespace");
  if (/[\r\n]/.test(candidate)) problems.push("entry spans multiple lines");
  if (/ {2,}/.test(candidate)) problems.push("entry has double spaces");

  const length = Array.from(candidate).length;
  if (length === 0) problems.push("entry is empty");
  if (length > limit) problems.push(`entry is ${length} chars, limit is ${limit}`);

  const sentenceEnds = candidate.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (sentenceEnds.length !== 1) {
    problems.push(`entry has ${sentenceEnds.length} sentence endings, want exactly 1`);
  }

  const encoded = new TextEncoder().encode(candidate);
  const decoded = new TextDecoder("utf-8", { fatal: true }).decode(encoded);
  if (decoded !== candidate) problems.push("entry does not survive a UTF-8 round trip");

  return problems.length === 0
    ? { ok: true }
    : { ok: false, problem: problems.join("; ") };
}

const verdict = inspect(entry);
if (!verdict.ok) {
  console.error(`Invalid entry: ${verdict.problem}`);
  process.exit(1);
}

fs.mkdirSync(path.dirname(destination), { recursive: true });
fs.writeFileSync(destination, `${entry}\n`, { encoding: "utf8" });

const words = entry.split(/\s+/).length;
process.stdout.write(`${entry}\n`);
process.stdout.write(`(${Array.from(entry).length} of ${limit} characters, ${words} words)\n`);
process.stdout.write(`Saved to ${destination}\n`);
