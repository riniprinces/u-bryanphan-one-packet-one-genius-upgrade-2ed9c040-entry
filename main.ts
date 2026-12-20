/**
 * Entry for "One Packet, One Genius Upgrade".
 *
 * The whole entry is one English sentence, at most 180 characters,
 * naming the single upgrade that makes instant noodles taste
 * restaurant-grade: a spoonful of chili crisp.
 *
 * Running this file validates the sentence and writes it, with a
 * trailing newline, to /output/entry.txt.
 */
import * as fs from "node:fs";
import * as path from "node:path";

const entry: string = [
  "Stir a spoonful of chili crisp into the steaming broth and let its",
  "garlicky, Sichuan-numbing oil gloss every springy noodle with smoky",
  "heat, crunch, and a slow, addictive burn.",
].join(" ");

const destination = "/output/entry.txt";
const limit = 180;

type Check = { ok: boolean; problem?: string };

function inspect(candidate: string): Check {
  const problems: string[] = [];

  if (!candidate.trim()) problems.push("blank entry");
  if (/[\r\n]/.test(candidate)) problems.push("entry spans multiple lines");

  const length = Array.from(candidate).length;
  if (length === 0) problems.push("entry is empty");
  if (length > limit) problems.push(`entry is ${length} chars, limit is ${limit}`);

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

process.stdout.write(`${entry}\n`);
process.stdout.write(`(${Array.from(entry).length} of ${limit} characters)\n`);
process.stdout.write(`Saved to ${destination}\n`);
