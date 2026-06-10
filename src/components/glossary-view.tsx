import { BookMarked, CircleAlert, GitBranch, Network } from "lucide-react";
import type { Glossary } from "@/lib/glossary";

export function GlossaryView({ glossary }: { glossary: Glossary }) {
  const categories = Array.from(new Set(glossary.entries.map((entry) => entry.category)));

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 border-b border-slateLine pb-5">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-signal">Analogy memory</p>
        <h1 className="mt-2 text-3xl font-semibold">Glossary</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
          Biblical terms, their machine analogies, and the editorial rules contributors should reuse as the
          rendering grows.
        </p>
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        {categories.map((category) => (
          <span key={category} className="rounded-md border border-slateLine bg-panel px-3 py-1.5 text-xs text-slate-600">
            {category}
          </span>
        ))}
      </div>

      <div className="divide-y divide-slateLine overflow-hidden rounded-md border border-slateLine bg-panel">
        {glossary.entries.map((entry) => (
          <article key={entry.term} className="grid gap-5 p-5 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Network aria-hidden="true" className="h-4 w-4 text-signal" />
                <h2 className="text-2xl font-semibold">{entry.term}</h2>
                <span className="rounded-md bg-cloud px-2 py-1 text-xs font-medium text-slate-600">
                  {entry.category}
                </span>
              </div>
              <p className="mt-3 font-serif text-xl leading-8 text-ink">{entry.primaryAnalogy}</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">{entry.biblicalSense}</p>

              {entry.aliases.length ? (
                <div className="mt-4">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Aliases</h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {entry.aliases.map((alias) => (
                      <span key={alias} className="rounded-md border border-slateLine px-2 py-1 text-xs text-slate-600">
                        {alias}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="mt-4">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Machine Terms</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {entry.machineTerms.map((term) => (
                    <span key={term} className="rounded-md bg-ink px-2 py-1 text-xs font-medium text-white">
                      {term}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-5">
              <section>
                <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <BookMarked aria-hidden="true" className="h-4 w-4 text-signal" />
                  Analogy Notes
                </h3>
                <div className="mt-3 grid gap-3 md:grid-cols-2">
                  {entry.analogies.map((analogy) => (
                    <div key={analogy.label} className="rounded-md border border-slateLine p-3">
                      <p className="text-sm font-semibold text-ink">{analogy.label}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{analogy.text}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-sm font-semibold text-ink">Usage</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{entry.usage}</p>
              </section>

              {entry.avoid.length ? (
                <section>
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
                    <CircleAlert aria-hidden="true" className="h-4 w-4 text-ember" />
                    Avoid
                  </h3>
                  <ul className="mt-2 space-y-1 text-sm leading-6 text-slate-600">
                    {entry.avoid.map((guidance) => (
                      <li key={guidance}>{guidance}</li>
                    ))}
                  </ul>
                </section>
              ) : null}

              {entry.replacementRules.length ? (
                <section>
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
                    <GitBranch aria-hidden="true" className="h-4 w-4 text-signal" />
                    Drafting Rules
                  </h3>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    {entry.replacementRules.map((rule) => (
                      <div
                        key={`${rule.source}-${rule.target}`}
                        className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-md bg-cloud px-3 py-2 text-sm"
                      >
                        <span className="truncate text-slate-700">{rule.source}</span>
                        <span className="text-slate-400">to</span>
                        <span className="truncate font-medium text-ink">{rule.target}</span>
                      </div>
                    ))}
                  </div>
                </section>
              ) : null}

              <div className="grid gap-4 text-sm text-slate-600 sm:grid-cols-2">
                {entry.examples.length ? (
                  <section>
                    <h3 className="font-semibold text-ink">Examples</h3>
                    <p className="mt-1">{entry.examples.join(", ")}</p>
                  </section>
                ) : null}
                {entry.related.length ? (
                  <section>
                    <h3 className="font-semibold text-ink">Related</h3>
                    <p className="mt-1">{entry.related.join(", ")}</p>
                  </section>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
