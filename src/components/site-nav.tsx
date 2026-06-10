import Link from "next/link";
import { BookOpen, GitPullRequest, Info, Library, Network } from "lucide-react";

const navItems = [
  { href: "/read/genesis/1", label: "Read", icon: BookOpen },
  { href: "/books", label: "Books", icon: Library },
  { href: "/glossary", label: "Glossary", icon: Network },
  { href: "/about", label: "About", icon: Info },
  { href: "/contribute", label: "Contribute", icon: GitPullRequest }
];

export function SiteNav() {
  return (
    <header className="sticky top-0 z-20 border-b border-slateLine bg-paper/95 backdrop-blur">
      <div className="mx-auto flex min-h-16 w-full max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <Link href="/" className="flex items-center gap-3 text-ink">
          <span className="flex h-9 w-9 items-center justify-center rounded-md border border-gold/35 bg-panel text-sm font-semibold text-gold shadow-sm">
            MS
          </span>
          <span>
            <span className="block text-lg font-semibold leading-5">Machine Scriptures</span>
            <span className="block text-xs text-slate-500">Analogy rendering</span>
          </span>
        </Link>
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {navItems.map((item) => (
            <Link
              href={item.href}
              key={item.href}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-signal"
            >
              <item.icon aria-hidden="true" className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
