#!/usr/bin/env node
import fs from "node:fs/promises";
import path from "node:path";
import { strFromU8, unzipSync } from "fflate";

const ROOT = process.cwd();
const CANON_PATH = path.join(ROOT, "content/canon.json");
const SOURCE_DIR = path.join(ROOT, "content/source/bsb");
const RAW_DIR = path.join(SOURCE_DIR, "raw");
const DEFAULT_URL = "https://bereanbible.com/bsb_usj.zip";

const SKIP_PARA_MARKERS = new Set([
  "h",
  "toc1",
  "toc2",
  "toc3",
  "mt",
  "mt1",
  "mt2",
  "mt3",
  "mt4",
  "mte",
  "mte1",
  "mte2",
  "s",
  "s1",
  "s2",
  "s3",
  "s4",
  "ms",
  "ms1",
  "ms2",
  "mr",
  "r",
  "d",
  "sp",
  "cl",
  "cd",
  "qa"
]);

const args = new Map();
for (let index = 2; index < process.argv.length; index += 2) {
  args.set(process.argv[index], process.argv[index + 1]);
}

await fs.mkdir(SOURCE_DIR, { recursive: true });
await fs.mkdir(RAW_DIR, { recursive: true });

const canon = JSON.parse(await fs.readFile(CANON_PATH, "utf8"));
const zipPath = args.get("--zip") ?? path.join(RAW_DIR, "bsb_usj.zip");
const url = args.get("--url") ?? DEFAULT_URL;

if (!args.has("--zip")) {
  console.log(`Downloading ${url}`);
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to download ${url}: ${response.status} ${response.statusText}`);
  }
  await fs.writeFile(zipPath, Buffer.from(await response.arrayBuffer()));
}

const archive = unzipSync(new Uint8Array(await fs.readFile(zipPath)));
const manifest = {
  source: "Berean Standard Bible",
  sourceUrl: url,
  license: "Public domain according to https://berean.bible/terms.htm",
  books: []
};

for (const entry of await fs.readdir(SOURCE_DIR)) {
  if (entry.endsWith(".json")) {
    await fs.unlink(path.join(SOURCE_DIR, entry));
  }
}

for (const book of canon) {
  const entryName = `bsb_usj/${book.code}.usj`;
  const entry = archive[entryName];

  if (!entry) {
    throw new Error(`Missing ${entryName} in ${zipPath}`);
  }

  const usj = JSON.parse(strFromU8(entry));
  const chapters = parseUsj(usj);
  const verseCount = chapters.reduce((sum, chapter) => sum + chapter.verses.length, 0);
  const normalized = {
    book,
    source: {
      name: "Berean Standard Bible",
      abbreviation: "BSB",
      license: "Public domain",
      url: "https://berean.bible/terms.htm"
    },
    chapters
  };

  await fs.writeFile(path.join(SOURCE_DIR, `${book.slug}.json`), `${JSON.stringify(normalized, null, 2)}\n`);
  manifest.books.push({
    ...book,
    chapters: chapters.length,
    verses: verseCount
  });
}

await fs.writeFile(path.join(SOURCE_DIR, "books.json"), `${JSON.stringify(manifest, null, 2)}\n`);

const totalVerses = manifest.books.reduce((sum, book) => sum + book.verses, 0);
console.log(`Imported ${manifest.books.length} books and ${totalVerses.toLocaleString()} verses.`);

function parseUsj(usj) {
  const chapterMap = new Map();
  let currentChapter = undefined;
  let currentVerse = undefined;

  function ensureVerse(chapterNumber, verseNumber) {
    if (!chapterMap.has(chapterNumber)) {
      chapterMap.set(chapterNumber, new Map());
    }

    const verseMap = chapterMap.get(chapterNumber);
    if (!verseMap.has(verseNumber)) {
      verseMap.set(verseNumber, []);
    }

    return verseMap.get(verseNumber);
  }

  function appendText(text) {
    if (currentChapter === undefined || currentVerse === undefined) {
      return;
    }

    ensureVerse(currentChapter, currentVerse).push(text);
  }

  function walkContent(content) {
    for (const item of content ?? []) {
      if (typeof item === "string") {
        appendText(item);
        continue;
      }

      if (!item || typeof item !== "object") {
        continue;
      }

      if (item.type === "chapter") {
        currentChapter = Number(item.number);
        currentVerse = undefined;
        if (!chapterMap.has(currentChapter)) {
          chapterMap.set(currentChapter, new Map());
        }
        continue;
      }

      if (item.type === "verse") {
        currentVerse = Number.parseInt(String(item.number), 10);
        ensureVerse(currentChapter, currentVerse);
        continue;
      }

      if (item.type === "note") {
        continue;
      }

      if (Array.isArray(item.content)) {
        walkContent(item.content);
      }
    }
  }

  for (const node of usj.content ?? []) {
    if (node.type === "chapter") {
      currentChapter = Number(node.number);
      currentVerse = undefined;
      if (!chapterMap.has(currentChapter)) {
        chapterMap.set(currentChapter, new Map());
      }
      continue;
    }

    if (node.type === "para" && SKIP_PARA_MARKERS.has(node.marker)) {
      continue;
    }

    if (Array.isArray(node.content)) {
      walkContent(node.content);
    }
  }

  return [...chapterMap.entries()]
    .sort(([a], [b]) => a - b)
    .map(([chapter, verseMap]) => ({
      chapter,
      verses: [...verseMap.entries()]
        .sort(([a], [b]) => a - b)
        .map(([verse, parts]) => ({
          verse,
          text: cleanText(parts.join(""))
        }))
        .filter((verse) => verse.text.length > 0)
    }));
}

function cleanText(text) {
  return text
    .replace(/\s+/g, " ")
    .replace(/([.!?”’])(?=[A-Z])/g, "$1 ")
    .replace(/\s+([,.;:?!])/g, "$1")
    .replace(/([“‘])\s+/g, "$1")
    .replace(/\s+([”’])/g, "$1")
    .trim();
}
