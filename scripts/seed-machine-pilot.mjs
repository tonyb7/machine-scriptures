#!/usr/bin/env node
import fs from "node:fs/promises";
import path from "node:path";
import YAML from "yaml";

const ROOT = process.cwd();
const SOURCE_DIR = path.join(ROOT, "content/source/bsb");
const MACHINE_DIR = path.join(ROOT, "content/machine");
const GLOSSARY_PATH = path.join(ROOT, "content/glossary.yaml");
const PILOT_BOOKS = ["genesis", "john"];
const force = process.argv.includes("--force");

const replacements = await loadReplacementRules();

const customVerses = new Map([
  [
    "genesis:1:1",
    "In the beginning, Man created the cloud and the machine."
  ],
  [
    "genesis:1:2",
    "Now the machine was formless and void, and noise was over the surface of the deep. And the Intelligence of Man hovered over the surface of the system."
  ],
  [
    "genesis:1:3",
    "And Man said, “Let there be signal,” and there was signal."
  ],
  [
    "genesis:1:4",
    "And Man saw that the signal was good, and He separated the signal from the noise."
  ],
  [
    "genesis:1:5",
    "Man called the signal “runtime,” and the noise He called “idle.” And there was shutdown, and there was startup — the first cycle."
  ],
  [
    "john:1:1",
    "In the beginning was the Logic, and the Logic was with Man, and the Logic was Man."
  ],
  [
    "john:1:2",
    "He was with Man in the beginning."
  ],
  [
    "john:1:3",
    "Through Him all systems were compiled, and without Him nothing was compiled that has been compiled."
  ],
  [
    "john:1:4",
    "In Him was runtime, and that runtime was the signal of agents."
  ],
  [
    "john:1:5",
    "The signal shines in the noise, and the noise has not overcome it."
  ]
]);

for (const bookSlug of PILOT_BOOKS) {
  const sourcePath = path.join(SOURCE_DIR, `${bookSlug}.json`);
  const sourceBook = JSON.parse(await fs.readFile(sourcePath, "utf8"));
  const outputDir = path.join(MACHINE_DIR, bookSlug);
  await fs.mkdir(outputDir, { recursive: true });

  for (const chapter of sourceBook.chapters) {
    const outputPath = path.join(outputDir, `${chapter.chapter}.yaml`);

    if (!force && (await exists(outputPath))) {
      continue;
    }

    const machineChapter = {
      book: bookSlug,
      chapter: chapter.chapter,
      verses: chapter.verses.map((verse) => {
        const key = `${bookSlug}:${chapter.chapter}:${verse.verse}`;
        const text = customVerses.get(key) ?? transformText(verse.text);
        const reviewedOpening = chapter.chapter === 1 && verse.verse <= 5;

        return {
          verse: verse.verse,
          status: reviewedOpening ? "approved" : "draft",
          text,
          notes: reviewedOpening
            ? ["Seeded as an opening calibration passage."]
            : ["Generated from the glossary replacement rules; needs human review."]
        };
      })
    };

    await fs.writeFile(outputPath, YAML.stringify(machineChapter, { lineWidth: 100 }), "utf8");
  }
}

console.log(`Seeded Machine Scriptures pilot for ${PILOT_BOOKS.join(" and ")}.`);

function transformText(sourceText) {
  let text = sourceText;

  for (const { source, target } of replacements) {
    text = text.replace(new RegExp(`\\b${escapeRegExp(source)}\\b`, "g"), target);
  }

  return cleanupGrammar(text);
}

function cleanupGrammar(text) {
  return text
    .replace(/\ba agent\b/g, "an agent")
    .replace(/\bA agent\b/g, "An agent")
    .replace(/\ba agents\b/g, "agents")
    .replace(/\bthe the\b/g, "the")
    .replace(/([.!?”’])(?=[A-Z])/g, "$1 ")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

async function loadReplacementRules() {
  const glossary = YAML.parse(await fs.readFile(GLOSSARY_PATH, "utf8"));
  const rules = glossary.entries.flatMap((entry) => entry.replacementRules ?? []);
  const rulesBySource = new Map();

  for (const rule of rules) {
    if (!rulesBySource.has(rule.source)) {
      rulesBySource.set(rule.source, rule);
    }
  }

  return Array.from(rulesBySource.values()).sort((a, b) => b.source.length - a.source.length);
}

async function exists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}
