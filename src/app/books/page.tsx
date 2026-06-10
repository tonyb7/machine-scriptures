import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { StatusMeter } from "@/components/status-meter";
import { getBooks, statuses } from "@/lib/corpus";

export const metadata: Metadata = {
  title: "Books"
};

export default function BooksPage() {
  const books = getBooks();

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-end justify-between gap-4 border-b border-slateLine pb-5">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-signal">Canon</p>
          <h1 className="mt-2 text-3xl font-semibold">Books</h1>
        </div>
        <div className="hidden text-sm text-slate-600 sm:block">66 books</div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {books.map((book) => (
          <Link
            href={`/read/${book.slug}/1`}
            key={book.slug}
            className="rounded-md border border-slateLine bg-panel p-4 shadow-sm transition hover:border-signal hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <BookOpen aria-hidden="true" className="h-4 w-4 text-signal" />
                  <h2 className="font-semibold">{book.name}</h2>
                </div>
                <p className="mt-1 text-sm text-slate-600">
                  {book.chapters} chapters · {book.verses.toLocaleString()} verses
                </p>
              </div>
              <span className="rounded-full border border-slateLine px-2 py-1 text-xs text-slate-600">
                {book.testament === "Old Testament" ? "OT" : "NT"}
              </span>
            </div>
            <StatusMeter coverage={book.coverage} total={book.verses} />
            <div className="mt-3 grid grid-cols-4 gap-2 text-xs text-slate-600">
              {statuses.map((status) => (
                <span key={status}>
                  <span className="font-medium text-ink">{book.coverage[status]}</span> {status}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
