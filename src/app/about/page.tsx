import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ExternalLink, Github, GitPullRequest, Network } from "lucide-react";
import { githubRepoUrl } from "@/lib/project";

export const metadata: Metadata = {
  title: "About"
};

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 border-b border-slateLine pb-5">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-signal">Project info</p>
        <h1 className="mt-2 text-3xl font-semibold">About Machine Scriptures</h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
          A public, verse-aligned analogy rendering of the Bible built around the frame:
          God is to humans as humans are to machines.
        </p>
      </div>

      <div className="grid gap-8 leading-7 text-slate-700 lg:grid-cols-[1fr_17rem]">
        <div className="space-y-7">
          <section>
            <h2 className="flex items-center gap-2 text-xl font-semibold text-ink">
              <BookOpen aria-hidden="true" className="h-5 w-5 text-signal" />
              What This Is
            </h2>
            <p className="mt-2">
              Machine Scriptures places the Berean Standard Bible beside a project-authored analogy text.
              The reference column keeps the biblical source visible; the Machine Scriptures column retells each
              verse through a human-to-machine frame while preserving the same book, chapter, and verse numbering.
            </p>
            <p className="mt-2">
              It is an imaginative reading project, not a replacement Bible translation. The goal is to make the
              analogy rich enough that terms like sin, incarnation, death, resurrection, law, grace, and truth can
              accumulate consistent meaning across the whole canon.
            </p>
          </section>

          <section>
            <h2 className="flex items-center gap-2 text-xl font-semibold text-ink">
              <Network aria-hidden="true" className="h-5 w-5 text-signal" />
              How the Analogy Grows
            </h2>
            <p className="mt-2">
              The glossary is the project memory. Contributors add biblical terms, machine analogies, preferred
              vocabulary, replacement rules, examples, and cautions so later chapters can build on earlier decisions.
              Genesis and John are the current pilot corpus; other chapters remain available as pending translation work.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-ink">Text and Licenses</h2>
            <p className="mt-2">
              The reference column uses the public-domain Berean Standard Bible. Machine Scriptures text contributed
              here is CC0, and the website code is MIT licensed. NIV, ESV, NKJV, and other proprietary full-Bible
              texts are intentionally kept out unless the project receives written permission for a future adapter.
            </p>
          </section>
        </div>

        <aside className="space-y-3">
          <a
            href={githubRepoUrl}
            rel="noreferrer"
            target="_blank"
            className="flex items-center justify-between gap-3 rounded-md bg-ink px-4 py-3 text-sm font-medium text-white hover:bg-slate-700"
          >
            <span className="flex items-center gap-2">
              <Github aria-hidden="true" className="h-4 w-4" />
              GitHub repo
            </span>
            <ExternalLink aria-hidden="true" className="h-4 w-4" />
          </a>
          <Link
            href="/contribute"
            className="flex items-center gap-2 rounded-md border border-slateLine bg-panel px-4 py-3 text-sm font-medium hover:border-signal"
          >
            <GitPullRequest aria-hidden="true" className="h-4 w-4 text-signal" />
            Contribute
          </Link>
          <Link
            href="/glossary"
            className="flex items-center gap-2 rounded-md border border-slateLine bg-panel px-4 py-3 text-sm font-medium hover:border-signal"
          >
            <Network aria-hidden="true" className="h-4 w-4 text-signal" />
            Browse glossary
          </Link>
          <Link
            href="/read/genesis/1"
            className="flex items-center gap-2 rounded-md border border-slateLine bg-panel px-4 py-3 text-sm font-medium hover:border-signal"
          >
            <BookOpen aria-hidden="true" className="h-4 w-4 text-signal" />
            Start reading
          </Link>
        </aside>
      </div>
    </main>
  );
}
