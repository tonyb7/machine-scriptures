import fs from "node:fs";
import path from "node:path";
import { parse as parseYaml } from "yaml";
import { z } from "zod";
import canonJson from "../../content/canon.json";
import type {
  AdjacentChapter,
  BookSummary,
  CanonBook,
  Chapter,
  CoverageSummary,
  VerseStatus
} from "./types";
import { githubRepoUrl } from "./project";

const rootDir = process.cwd();
const sourceDir = path.join(rootDir, "content/source/bsb");
const machineDir = path.join(rootDir, "content/machine");

const verseStatusSchema = z.enum(["pending", "draft", "reviewed", "approved"]);

const canonBookSchema = z.object({
  order: z.number().int().positive(),
  name: z.string(),
  slug: z.string(),
  code: z.string(),
  testament: z.enum(["Old Testament", "New Testament"])
});

const sourceVerseSchema = z.object({
  verse: z.number().int().positive(),
  text: z.string().min(1)
});

const sourceChapterSchema = z.object({
  chapter: z.number().int().positive(),
  verses: z.array(sourceVerseSchema).min(1)
});

const sourceBookSchema = z.object({
  book: canonBookSchema,
  chapters: z.array(sourceChapterSchema).min(1)
});

const machineVerseSchema = z.object({
  verse: z.number().int().positive(),
  status: verseStatusSchema,
  text: z.string().optional(),
  notes: z.array(z.string()).optional()
});

const machineChapterSchema = z.object({
  book: z.string(),
  chapter: z.number().int().positive(),
  verses: z.array(machineVerseSchema)
});

type SourceBook = z.infer<typeof sourceBookSchema>;
type MachineChapter = z.infer<typeof machineChapterSchema>;

export const statuses: VerseStatus[] = ["pending", "draft", "reviewed", "approved"];

export const canon = z.array(canonBookSchema).parse(canonJson) satisfies CanonBook[];

export function getBookBySlug(bookSlug: string): CanonBook | undefined {
  return canon.find((book) => book.slug === bookSlug);
}

export function getBooks(): BookSummary[] {
  return canon.map((book) => {
    const sourceBook = readSourceBook(book.slug);
    const coverage = getBookCoverage(sourceBook);

    return {
      ...book,
      chapters: sourceBook.chapters.length,
      verses: sourceBook.chapters.reduce((sum, chapter) => sum + chapter.verses.length, 0),
      coverage
    };
  });
}

export function getChapter(bookSlug: string, chapterNumber: number): Chapter {
  const sourceBook = readSourceBook(bookSlug);
  const sourceChapter = sourceBook.chapters.find((chapter) => chapter.chapter === chapterNumber);

  if (!sourceChapter) {
    throw new Error(`Unknown chapter: ${bookSlug} ${chapterNumber}`);
  }

  const machineChapter = readMachineChapter(bookSlug, chapterNumber);
  const machineVerses = new Map(machineChapter?.verses.map((verse) => [verse.verse, verse]));

  return {
    book: sourceBook.book.name,
    bookSlug: sourceBook.book.slug,
    chapter: sourceChapter.chapter,
    verses: sourceChapter.verses.map((sourceVerse) => {
      const machineVerse = machineVerses.get(sourceVerse.verse);
      const machineText = machineVerse?.text?.trim();

      return {
        book: sourceBook.book.name,
        chapter: sourceChapter.chapter,
        verse: sourceVerse.verse,
        sourceText: sourceVerse.text,
        machineText: machineText || undefined,
        status: machineVerse?.status ?? "pending",
        notes: machineVerse?.notes
      };
    })
  };
}

export function getAdjacentChapter(
  bookSlug: string,
  chapterNumber: number
): { previous?: AdjacentChapter; next?: AdjacentChapter } {
  const chapters = getAllChapterRefs();
  const currentIndex = chapters.findIndex(
    (chapter) => chapter.bookSlug === bookSlug && chapter.chapter === chapterNumber
  );

  if (currentIndex === -1) {
    throw new Error(`Unknown chapter: ${bookSlug} ${chapterNumber}`);
  }

  return {
    previous: chapters[currentIndex - 1],
    next: chapters[currentIndex + 1]
  };
}

export function getStaticChapterParams(): Array<{ book: string; chapter: string }> {
  return getAllChapterRefs().map((chapter) => ({
    book: chapter.bookSlug,
    chapter: String(chapter.chapter)
  }));
}

export function getCoverageSummary(): CoverageSummary {
  const books = getBooks();
  const totals = emptyCoverage();

  for (const book of books) {
    for (const status of statuses) {
      totals[status] += book.coverage[status];
    }
  }

  return {
    books,
    totals,
    totalVerses: books.reduce((sum, book) => sum + book.verses, 0)
  };
}

export function getEditUrl(bookSlug: string, chapter: number): string {
  return `${githubRepoUrl}/edit/main/content/machine/${bookSlug}/${chapter}.yaml`;
}

function getAllChapterRefs(): AdjacentChapter[] {
  return canon.flatMap((book) => {
    const sourceBook = readSourceBook(book.slug);

    return sourceBook.chapters.map((chapter) => ({
      book: book.name,
      bookSlug: book.slug,
      chapter: chapter.chapter
    }));
  });
}

function getBookCoverage(sourceBook: SourceBook): Record<VerseStatus, number> {
  const coverage = emptyCoverage();

  for (const sourceChapter of sourceBook.chapters) {
    const machineChapter = readMachineChapter(sourceBook.book.slug, sourceChapter.chapter);
    const machineVerses = new Map(machineChapter?.verses.map((verse) => [verse.verse, verse]));

    for (const sourceVerse of sourceChapter.verses) {
      const machineVerse = machineVerses.get(sourceVerse.verse);
      coverage[machineVerse?.status ?? "pending"] += 1;
    }
  }

  return coverage;
}

function readSourceBook(bookSlug: string): SourceBook {
  const filePath = path.join(sourceDir, `${bookSlug}.json`);

  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing BSB source file for ${bookSlug}. Run npm run import-bsb.`);
  }

  return sourceBookSchema.parse(JSON.parse(fs.readFileSync(filePath, "utf8")));
}

function readMachineChapter(bookSlug: string, chapter: number): MachineChapter | undefined {
  const filePath = path.join(machineDir, bookSlug, `${chapter}.yaml`);

  if (!fs.existsSync(filePath)) {
    return undefined;
  }

  return machineChapterSchema.parse(parseYaml(fs.readFileSync(filePath, "utf8")));
}

function emptyCoverage(): Record<VerseStatus, number> {
  return {
    pending: 0,
    draft: 0,
    reviewed: 0,
    approved: 0
  };
}
