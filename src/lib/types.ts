export type VerseStatus = "pending" | "draft" | "reviewed" | "approved";

export type CanonBook = {
  order: number;
  name: string;
  slug: string;
  code: string;
  testament: "Old Testament" | "New Testament";
};

export type BookSummary = CanonBook & {
  chapters: number;
  verses: number;
  coverage: Record<VerseStatus, number>;
};

export type Verse = {
  book: string;
  chapter: number;
  verse: number;
  sourceText: string;
  machineText?: string;
  status: VerseStatus;
  notes?: string[];
};

export type Chapter = {
  book: string;
  bookSlug: string;
  chapter: number;
  verses: Verse[];
};

export type AdjacentChapter = {
  book: string;
  bookSlug: string;
  chapter: number;
};

export type CoverageSummary = {
  books: BookSummary[];
  totals: Record<VerseStatus, number>;
  totalVerses: number;
};
