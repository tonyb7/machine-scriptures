#!/usr/bin/env node
import fs from "node:fs/promises";
import path from "node:path";
import YAML from "yaml";

const ROOT = process.cwd();
const SOURCE_DIR = path.join(ROOT, "content/source/bsb");
const MACHINE_DIR = path.join(ROOT, "content/machine");
const [bookSlug, chapterArg] = process.argv.slice(2);
const chapterNumber = Number(chapterArg);
const force = process.argv.includes("--force");

if (!bookSlug || !Number.isInteger(chapterNumber) || chapterNumber < 1) {
  console.error("Usage: npm run scaffold-chapter -- <book-slug> <chapter> [--force]");
  process.exit(1);
}

const sourceBook = JSON.parse(await fs.readFile(path.join(SOURCE_DIR, `${bookSlug}.json`), "utf8"));
const sourceChapter = sourceBook.chapters.find((chapter) => chapter.chapter === chapterNumber);

if (!sourceChapter) {
  console.error(`Unknown chapter: ${bookSlug} ${chapterNumber}`);
  process.exit(1);
}

const outputDir = path.join(MACHINE_DIR, bookSlug);
const outputPath = path.join(outputDir, `${chapterNumber}.yaml`);
await fs.mkdir(outputDir, { recursive: true });

if (!force && (await exists(outputPath))) {
  console.error(`${outputPath} already exists. Use --force to overwrite.`);
  process.exit(1);
}

const machineChapter = {
  book: bookSlug,
  chapter: chapterNumber,
  verses: sourceChapter.verses.map((verse) => ({
    verse: verse.verse,
    status: "pending",
    text: "",
    notes: []
  }))
};

await fs.writeFile(outputPath, YAML.stringify(machineChapter, { lineWidth: 100 }), "utf8");
console.log(`Created ${path.relative(ROOT, outputPath)}`);

async function exists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}
