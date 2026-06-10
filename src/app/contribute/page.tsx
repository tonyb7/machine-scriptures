import type { Metadata } from "next";
import Link from "next/link";
import { BookMarked, ExternalLink, GitPullRequest, Github, TerminalSquare } from "lucide-react";
import { githubRepoUrl } from "@/lib/project";

export const metadata: Metadata = {
  title: "Contribute"
};

export default function ContributePage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 border-b border-slateLine pb-5">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-signal">Open text</p>
        <h1 className="mt-2 text-3xl font-semibold">Contribute</h1>
      </div>

      <div className="space-y-6 leading-7 text-slate-700">
        <section>
          <h2 className="flex items-center gap-2 text-xl font-semibold text-ink">
            <GitPullRequest aria-hidden="true" className="h-5 w-5 text-signal" />
            Chapter Pull Requests
          </h2>
          <p className="mt-2">
            Machine Scriptures text lives in <code>content/machine/&lt;book&gt;/&lt;chapter&gt;.yaml</code>.
            Each file preserves BSB verse numbers and carries a status for every edited verse.
          </p>
        </section>

        <section>
          <h2 className="flex items-center gap-2 text-xl font-semibold text-ink">
            <BookMarked aria-hidden="true" className="h-5 w-5 text-signal" />
            Glossary
          </h2>
          <p className="mt-2">
            Recurring analogy decisions live in <code>content/glossary.yaml</code>. Update it when a chapter
            introduces a biblical term, machine analogy, usage rule, or caution that future contributors should reuse.
          </p>
        </section>

        <section>
          <h2 className="flex items-center gap-2 text-xl font-semibold text-ink">
            <TerminalSquare aria-hidden="true" className="h-5 w-5 text-signal" />
            Local Checks
          </h2>
          <pre className="mt-3 overflow-x-auto rounded-md border border-slateLine bg-ink p-4 text-sm text-white">
            <code>{`npm run scaffold-chapter -- genesis 2
npm run validate-corpus
npm run coverage`}</code>
          </pre>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-ink">Licensing</h2>
          <p className="mt-2">
            Code is MIT. Machine Scriptures contributions are CC0. The source column uses public-domain BSB text.
            Proprietary full-Bible text belongs outside this repository unless a future licensed adapter is added.
          </p>
        </section>

        <p>
          <a href={githubRepoUrl} rel="noreferrer" target="_blank" className="inline-flex items-center gap-1 font-medium text-signal underline">
            <Github aria-hidden="true" className="h-4 w-4" />
            GitHub repo
            <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
          <span className="mx-2 text-slate-400">·</span>
          <Link href="/glossary" className="font-medium text-signal underline">
            Browse the glossary
          </Link>
          <span className="mx-2 text-slate-400">·</span>
          <Link href="/books" className="font-medium text-signal underline">
            Browse chapter coverage
          </Link>
        </p>
      </div>
    </main>
  );
}
