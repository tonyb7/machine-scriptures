import type { Metadata } from "next";
import "./globals.css";
import { SiteNav } from "@/components/site-nav";

export const metadata: Metadata = {
  title: {
    default: "Machine Scriptures",
    template: "%s | Machine Scriptures"
  },
  description: "A side-by-side reader for BSB and a machine-analogy rendering."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-cloud font-sans text-ink antialiased">
        <SiteNav />
        {children}
      </body>
    </html>
  );
}
