import Link from "next/link";
import {
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  PanelRightOpen
} from "lucide-react";
import { getBooks, getEditUrl } from "@/lib/corpus";
import type { AdjacentChapter, Chapter } from "@/lib/types";

export function ChapterReader({
  chapter,
  adjacent
}: {
  chapter: Chapter;
  adjacent: { previous?: AdjacentChapter; next?: AdjacentChapter };
}) {
  const books = getBooks();
  const currentBook = books.find((book) => book.slug === chapter.bookSlug);
  const editUrl = getEditUrl(chapter.bookSlug, chapter.chapter);
  const pendingCount = chapter.verses.filter((verse) => !verse.machineText).length;
  const hasTranslation = pendingCount < chapter.verses.length;

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-paper">
      <div className="border-b border-slateLine bg-panel/80">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-[3rem_1fr_3rem] items-center gap-2 px-4 py-3 sm:px-6 lg:px-8">
          {adjacent.previous ? (
            <Link
              aria-label={`Previous chapter: ${adjacent.previous.book} ${adjacent.previous.chapter}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-slate-500 transition hover:bg-cloud hover:text-ink"
              href={`/read/${adjacent.previous.bookSlug}/${adjacent.previous.chapter}`}
            >
              <ChevronLeft aria-hidden="true" className="h-4 w-4" />
            </Link>
          ) : (
            <span aria-hidden="true" />
          )}

          <div className="flex justify-center">
            <details className="group relative">
              <summary className="flex cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-signal transition hover:bg-cloud">
                {chapter.book} {chapter.chapter}
                <ChevronDown aria-hidden="true" className="h-4 w-4 transition group-open:rotate-180" />
              </summary>
              <div className="absolute left-1/2 z-30 mt-2 grid max-h-[70vh] w-[min(36rem,calc(100vw-2rem))] -translate-x-1/2 gap-4 overflow-y-auto rounded-md border border-slateLine bg-panel p-4 shadow-xl">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Books</p>
                  <div className="grid gap-1 sm:grid-cols-2">
                    {books.map((book) => (
                      <Link
                        href={`/read/${book.slug}/1`}
                        key={book.slug}
                        className={`rounded-md px-3 py-1.5 text-sm transition hover:bg-cloud ${
                          book.slug === chapter.bookSlug ? "font-semibold text-signal" : "text-slate-700"
                        }`}
                      >
                        {book.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Chapters</p>
                  <div className="grid grid-cols-6 gap-1 sm:grid-cols-10">
                    {Array.from({ length: currentBook?.chapters ?? 0 }, (_, index) => index + 1).map(
                      (chapterNumber) => (
                        <Link
                          href={`/read/${chapter.bookSlug}/${chapterNumber}`}
                          key={chapterNumber}
                          className={`rounded-md px-2 py-1.5 text-center text-sm transition hover:bg-cloud ${
                            chapterNumber === chapter.chapter ? "bg-cloud font-semibold text-signal" : "text-slate-700"
                          }`}
                        >
                          {chapterNumber}
                        </Link>
                      )
                    )}
                  </div>
                </div>
              </div>
            </details>
          </div>

          {adjacent.next ? (
            <Link
              aria-label={`Next chapter: ${adjacent.next.book} ${adjacent.next.chapter}`}
              className="ml-auto inline-flex h-10 w-10 items-center justify-center rounded-md text-slate-500 transition hover:bg-cloud hover:text-ink"
              href={`/read/${adjacent.next.bookSlug}/${adjacent.next.chapter}`}
            >
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          ) : (
            <span aria-hidden="true" />
          )}
        </div>
      </div>

      <article className="mx-auto w-full max-w-3xl px-5 pb-20 pt-12 sm:px-6 lg:pt-16">
        <header className="mb-10 text-center">
          <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-md border border-gold/30 bg-panel text-gold shadow-sm">
            <BookOpen aria-hidden="true" className="h-7 w-7" />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Machine Scriptures</p>
          <h1 className="mt-3 font-serif text-4xl font-semibold uppercase tracking-wide text-ink sm:text-5xl">
            {chapter.book}
          </h1>
          <p className="mt-2 text-sm font-medium text-slate-500">Chapter {chapter.chapter}</p>
          {pendingCount ? (
            <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-slate-500">
              {hasTranslation
                ? `${pendingCount} verses are still awaiting analogy text.`
                : "This chapter is awaiting Machine Scriptures translation."}
            </p>
          ) : null}
        </header>

        {hasTranslation ? (
          <div className="font-serif text-[1.32rem] leading-[2.08] text-[#3c3f42] sm:text-[1.42rem] sm:leading-[2.12]">
            {chapter.verses.map((verse) => {
              const text = verse.machineText?.trim();

              if (!text) {
                return (
                  <span key={verse.verse} className="text-slate-400">
                    <sup className="mx-1 font-sans text-[0.68rem] font-semibold text-signal/70">{verse.verse}</sup>
                    <span className="italic">Translation pending.</span>{" "}
                  </span>
                );
              }

              return (
                <span key={verse.verse}>
                  {verse.verse === 1 ? (
                    <span className="float-left mr-4 mt-2 font-sans text-6xl font-semibold leading-[0.78] text-ink sm:text-7xl">
                      1
                    </span>
                  ) : (
                    <sup className="mx-1 font-sans text-[0.68rem] font-semibold text-signal/80">
                      {verse.verse}
                    </sup>
                  )}
                  {text}{" "}
                </span>
              );
            })}
          </div>
        ) : (
          <div className="mx-auto max-w-xl text-center">
            <p className="font-serif text-2xl leading-9 text-slate-500">Translation pending.</p>
            <p className="mt-4 text-sm leading-6 text-slate-500">
              The BSB reference is available below, and contributors can start this chapter from GitHub.
            </p>
          </div>
        )}

        <nav className="mt-12 grid gap-3 border-t border-slateLine pt-6 text-sm sm:grid-cols-2">
          {adjacent.previous ? (
            <Link
              className="group flex items-center gap-2 text-slate-500 transition hover:text-signal"
              href={`/read/${adjacent.previous.bookSlug}/${adjacent.previous.chapter}`}
            >
              <ChevronLeft aria-hidden="true" className="h-4 w-4 transition group-hover:-translate-x-0.5" />
              {adjacent.previous.book} {adjacent.previous.chapter}
            </Link>
          ) : (
            <span />
          )}
          {adjacent.next ? (
            <Link
              className="group flex items-center justify-start gap-2 text-slate-500 transition hover:text-signal sm:justify-end"
              href={`/read/${adjacent.next.bookSlug}/${adjacent.next.chapter}`}
            >
              {adjacent.next.book} {adjacent.next.chapter}
              <ChevronRight aria-hidden="true" className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Link>
          ) : null}
        </nav>

        <details className="group mt-10 border-t border-slateLine pt-5">
          <summary className="flex cursor-pointer items-center justify-between gap-4 text-sm font-medium text-slate-500 transition hover:text-signal">
            <span className="inline-flex items-center gap-2">
              <PanelRightOpen aria-hidden="true" className="h-4 w-4" />
              BSB reference and chapter tools
            </span>
            <ChevronDown aria-hidden="true" className="h-4 w-4 transition group-open:rotate-180" />
          </summary>

          <div className="mt-6 space-y-6">
            <a
              href={editUrl}
              className="inline-flex items-center gap-2 text-sm font-medium text-signal underline"
            >
              Propose an edit on GitHub
              <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
            </a>

            <div className="space-y-4 border-t border-slateLine pt-6">
              {chapter.verses.map((verse) => (
                <p key={verse.verse} className="font-serif text-base leading-7 text-slate-600">
                  <sup className="mr-2 font-sans text-[0.68rem] font-semibold text-slate-400">{verse.verse}</sup>
                  {verse.sourceText}
                </p>
              ))}
            </div>
          </div>
        </details>
      </article>
    </main>
  );
}
