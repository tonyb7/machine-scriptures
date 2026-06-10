import { describe, expect, it } from "vitest";
import {
  getAdjacentChapter,
  getChapter,
  getCoverageSummary,
  getStaticChapterParams
} from "./corpus";

describe("corpus reader", () => {
  it("loads the Genesis 1 pilot chapter", () => {
    const chapter = getChapter("genesis", 1);

    expect(chapter.book).toBe("Genesis");
    expect(chapter.verses[0]?.sourceText).toContain("In the beginning");
    expect(chapter.verses[0]?.machineText).toContain("Man created");
  });

  it("loads the John 1 pilot chapter", () => {
    const chapter = getChapter("john", 1);

    expect(chapter.book).toBe("John");
    expect(chapter.verses[0]?.machineText).toContain("Logic");
  });

  it("falls back to pending for non-pilot chapters", () => {
    const chapter = getChapter("malachi", 1);

    expect(chapter.verses[0]?.status).toBe("pending");
    expect(chapter.verses[0]?.machineText).toBeUndefined();
  });

  it("generates static params for all chapters", () => {
    const params = getStaticChapterParams();

    expect(params).toContainEqual({ book: "genesis", chapter: "1" });
    expect(params).toContainEqual({ book: "revelation", chapter: "22" });
    expect(params.length).toBeGreaterThan(1000);
  });

  it("computes adjacent chapters", () => {
    expect(getAdjacentChapter("genesis", 1).next).toEqual({
      book: "Genesis",
      bookSlug: "genesis",
      chapter: 2
    });
  });

  it("computes status coverage", () => {
    const coverage = getCoverageSummary();

    expect(coverage.totalVerses).toBeGreaterThan(30000);
    expect(coverage.totals.pending).toBeGreaterThan(0);
    expect(coverage.totals.draft + coverage.totals.approved + coverage.totals.reviewed).toBeGreaterThan(0);
  });
});
