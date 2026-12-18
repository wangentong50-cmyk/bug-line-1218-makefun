import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "BUG: App deleted all 4,000 of my photos right after I clicked 'Delete all photos' and typed DELETE — please add a button that knows I only meant it the first two times";
const MAX_CHARS = 200;

function validate(text: string): void {
  if (!text.trim()) throw new Error("entry is empty");
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (text.length > MAX_CHARS)
    throw new Error(`entry is ${text.length} chars, limit is ${MAX_CHARS}`);
  if (!/^BUG:/.test(text)) throw new Error("entry must read as a bug-report subject line");
  if (!/I clicked/i.test(text)) throw new Error("entry must be self-incriminating");
}

function checkMargin(text: string, limit: number): void {
  const margin = limit - text.length;
  if (margin < 0) throw new Error(`over limit by ${-margin} chars`);
  console.log(`margin: ${margin} chars under the ${limit} limit`);
}

validate(ENTRY);
checkMargin(ENTRY, MAX_CHARS);
const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, { encoding: "utf8", mode: 0o644 });
console.log(`wrote ${ENTRY.length} chars to ${out}`);
