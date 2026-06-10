#!/usr/bin/env node
import fs from "node:fs/promises";
import path from "node:path";
import YAML from "yaml";

const ROOT = process.cwd();
const CANON_PATH = path.join(ROOT, "content/canon.json");
const SOURCE_DIR = path.join(ROOT, "content/source/bsb");
const MACHINE_DIR = path.join(ROOT, "content/machine");
const statuses = ["pending", "draft", "reviewed", "approved"];
const totals = emptyCounts();
const canon = JSON.parse(await fs.readFile(CANON_PATH, "utf8"));

for (const book of canon) {
  const sourceBook = JSON.parse(await fs.readFile(path.join(SOURCE_DIR, `${book.slug}.json`), "utf8"));
  const counts = emptyCounts();

  for (const chapter of sourceBook.chapters) {
    const machineChapter = await readMachineChapter(book.slug, chapter.chapter);
    const machineVerses = new Map(machineChapter?.verses?.map((verse) => [verse.verse, verse]) ?? []);

    for (const sourceVerse of chapter.verses) {
      const status = machineVerses.get(sourceVerse.verse)?.status ?? "pending";
      counts[status] += 1;
      totals[status] += 1;
    }
  }

  const translated = counts.draft + counts.reviewed + counts.approved;
  const sourceVerseCount = statuses.reduce((sum, status) => sum + counts[status], 0);
  console.log(`${book.name.padEnd(18)} ${translated.toString().padStart(4)}/${sourceVerseCount} translated`);
}

const totalVerses = statuses.reduce((sum, status) => sum + totals[status], 0);
console.log("");
console.log("Totals");
for (const status of statuses) {
  console.log(`${status.padEnd(9)} ${totals[status].toString().padStart(6)}`);
}
console.log(`all       ${totalVerses.toString().padStart(6)}`);

function emptyCounts() {
  return {
    pending: 0,
    draft: 0,
    reviewed: 0,
    approved: 0
  };
}

async function readMachineChapter(bookSlug, chapter) {
  const filePath = path.join(MACHINE_DIR, bookSlug, `${chapter}.yaml`);
  try {
    return YAML.parse(await fs.readFile(filePath, "utf8"));
  } catch {
    return undefined;
  }
}
