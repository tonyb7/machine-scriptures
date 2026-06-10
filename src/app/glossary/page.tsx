import type { Metadata } from "next";
import { GlossaryView } from "@/components/glossary-view";
import { getGlossary } from "@/lib/glossary";

export const metadata: Metadata = {
  title: "Glossary"
};

export default function GlossaryPage() {
  return <GlossaryView glossary={getGlossary()} />;
}
