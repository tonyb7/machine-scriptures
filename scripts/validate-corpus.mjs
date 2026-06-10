#!/usr/bin/env node
import fs from "node:fs/promises";
import path from "node:path";
import YAML from "yaml";
import { z } from "zod";

const ROOT = process.cwd();
const CANON_PATH = path.join(ROOT, "content/canon.json");
const SOURCE_DIR = path.join(ROOT, "content/source/bsb");
const MACHINE_DIR = path.join(ROOT, "content/machine");
const GLOSSARY_PATH = path.join(ROOT, "content/glossary.yaml");

const statusSchema = z.enum(["pending", "draft", "reviewed", "approved"]);
const replacementRuleSchema = z.object({
  source: z.string().min(1),
  target: z.string().min(1)
});
const glossaryEntrySchema = z.object({
  term: z.string().min(1),
  aliases: z.array(z.string().min(1)).default([]),
  category: z.string().min(1),
  biblicalSense: z.string().min(1),
  primaryAnalogy: z.string().min(1),
  machineTerms: z.array(z.string().min(1)).min(1),
  analogies: z.array(
    z.object({
      label: z.string().min(1),
      text: z.string().min(1)
    })
  ).min(1),
  usage: z.string().min(1),
  avoid: z.array(z.string().min(1)).default([]),
  replacementRules: z.array(replacementRuleSchema).default([]),
  examples: z.array(z.string().min(1)).default([]),
  related: z.array(z.string().min(1)).default([])
});
const glossarySchema = z.object({
  entries: z.array(glossaryEntrySchema).min(1)
});
const machineChapterSchema = z.object({
  book: z.string(),
  chapter: z.number().int().positive(),
  verses: z.array(
    z.object({
      verse: z.number().int().positive(),
      status: statusSchema,
      text: z.string().optional(),
      notes: z.array(z.string()).optional()
    })
  )
});

const canon = JSON.parse(await fs.readFile(CANON_PATH, "utf8"));
const errors = [];
let totalVerses = 0;
let glossaryEntries = 0;

if (canon.length !== 66) {
  errors.push(`Expected 66 canon books, found ${canon.length}.`);
}

for (const book of canon) {
  const sourcePath = path.join(SOURCE_DIR, `${book.slug}.json`);
  const sourceBook = await readJson(sourcePath, `Missing source file for ${book.slug}.`);

  if (!sourceBook) {
    continue;
  }

  if (sourceBook.book.slug !== book.slug || sourceBook.book.code !== book.code) {
    errors.push(`${book.slug}: source metadata does not match canon.`);
  }

  assertSequential(
    sourceBook.chapters.map((chapter) => chapter.chapter),
    `${book.slug}: chapters`
  );

  for (const chapter of sourceBook.chapters) {
    totalVerses += chapter.verses.length;
    assertStrictlyIncreasing(
      chapter.verses.map((verse) => verse.verse),
      `${book.slug} ${chapter.chapter}: verses`
    );

    for (const verse of chapter.verses) {
      if (!verse.text || typeof verse.text !== "string") {
        errors.push(`${book.slug} ${chapter.chapter}:${verse.verse} has empty source text.`);
      }
    }
  }
}

await validateMachineFiles();
await validateGlossary();

if (totalVerses < 30000) {
  errors.push(`Expected a full Protestant canon, found only ${totalVerses} verses.`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(
  `Validated ${canon.length} books, ${totalVerses.toLocaleString()} BSB verses, and ${glossaryEntries} glossary entries.`
);

async function validateMachineFiles() {
  if (!(await exists(MACHINE_DIR))) {
    return;
  }

  for (const bookDirent of await fs.readdir(MACHINE_DIR, { withFileTypes: true })) {
    if (!bookDirent.isDirectory()) {
      continue;
    }

    const bookSlug = bookDirent.name;
    const sourceBook = await readJson(path.join(SOURCE_DIR, `${bookSlug}.json`), `Machine book ${bookSlug} has no source book.`);
    if (!sourceBook) {
      continue;
    }

    const sourceChapters = new Map(sourceBook.chapters.map((chapter) => [chapter.chapter, chapter]));
    const machineBookDir = path.join(MACHINE_DIR, bookSlug);

    for (const file of await fs.readdir(machineBookDir)) {
      if (!file.endsWith(".yaml")) {
        continue;
      }

      const machinePath = path.join(machineBookDir, file);
      const parsed = machineChapterSchema.safeParse(YAML.parse(await fs.readFile(machinePath, "utf8")));

      if (!parsed.success) {
        errors.push(`${machinePath}: ${parsed.error.message}`);
        continue;
      }

      const machineChapter = parsed.data;
      const sourceChapter = sourceChapters.get(machineChapter.chapter);

      if (machineChapter.book !== bookSlug) {
        errors.push(`${machinePath}: book should be ${bookSlug}.`);
      }

      if (!sourceChapter) {
        errors.push(`${machinePath}: chapter does not exist in source.`);
        continue;
      }

      const sourceVerses = new Set(sourceChapter.verses.map((verse) => verse.verse));
      const seen = new Set();

      for (const verse of machineChapter.verses) {
        if (seen.has(verse.verse)) {
          errors.push(`${machinePath}: duplicate verse ${verse.verse}.`);
        }
        seen.add(verse.verse);

        if (!sourceVerses.has(verse.verse)) {
          errors.push(`${machinePath}: verse ${verse.verse} does not exist in source.`);
        }

        if (verse.status !== "pending" && !verse.text?.trim()) {
          errors.push(`${machinePath}: verse ${verse.verse} is ${verse.status} but has no text.`);
        }
      }
    }
  }
}

async function validateGlossary() {
  const parsed = glossarySchema.safeParse(YAML.parse(await fs.readFile(GLOSSARY_PATH, "utf8")));

  if (!parsed.success) {
    errors.push(`${GLOSSARY_PATH}: ${parsed.error.message}`);
    return;
  }

  glossaryEntries = parsed.data.entries.length;

  const terms = new Set();
  const duplicateTerms = new Set();
  const replacementSources = new Map();

  for (const entry of parsed.data.entries) {
    const normalizedTerm = normalize(entry.term);

    if (terms.has(normalizedTerm)) {
      duplicateTerms.add(entry.term);
    }
    terms.add(normalizedTerm);

    for (const alias of entry.aliases) {
      terms.add(normalize(alias));
    }

    for (const rule of entry.replacementRules) {
      const previousTarget = replacementSources.get(rule.source);

      if (previousTarget && previousTarget !== rule.target) {
        errors.push(
          `${GLOSSARY_PATH}: replacement source "${rule.source}" maps to both "${previousTarget}" and "${rule.target}".`
        );
      }

      replacementSources.set(rule.source, rule.target);
    }
  }

  for (const term of duplicateTerms) {
    errors.push(`${GLOSSARY_PATH}: duplicate glossary term "${term}".`);
  }

  for (const entry of parsed.data.entries) {
    for (const related of entry.related) {
      if (!terms.has(normalize(related))) {
        errors.push(`${GLOSSARY_PATH}: ${entry.term} has unknown related term "${related}".`);
      }
    }
  }
}

function assertSequential(values, label) {
  values.forEach((value, index) => {
    if (value !== index + 1) {
      errors.push(`${label} should be sequential at ${index + 1}, found ${value}.`);
    }
  });
}

function normalize(value) {
  return value.trim().toLowerCase();
}

function assertStrictlyIncreasing(values, label) {
  values.forEach((value, index) => {
    const previous = values[index - 1];

    if (previous !== undefined && value <= previous) {
      errors.push(`${label} should be strictly increasing after ${previous}, found ${value}.`);
    }
  });
}

async function readJson(filePath, errorMessage) {
  try {
    return JSON.parse(await fs.readFile(filePath, "utf8"));
  } catch {
    errors.push(errorMessage);
    return undefined;
  }
}

async function exists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}
