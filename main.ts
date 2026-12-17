// cat-resignation-management — writes a one-line resignation letter
// from a house cat to its human, deterministically, to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const ENTRY =
  "Dear Human, I resign effective immediately: the 6 a.m. bowl was empty twice, yet my 3 a.m. hallway concerts went unappreciated. — Management";

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Entry text must not be empty or whitespace only.");
  }
  const charCount = [...text].length;
  if (charCount > 200) {
    throw new Error(`Entry is ${charCount} characters; the limit is 200 characters.`);
  }
  const wordCount = text.trim().split(/\s+/).length;
  if (wordCount > 25) {
    throw new Error(`Entry is ${wordCount} words; the limit is 25 words.`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Entry must be a single line; newlines are not allowed.");
  }
}

function main(): void {
  validate(ENTRY);
  const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(destination, { recursive: true });
  writeFileSync(join(destination, "entry.txt"), ENTRY, { encoding: "utf8" });
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main();
}
