import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChapterReader } from "@/components/chapter-reader";
import {
  getAdjacentChapter,
  getBookBySlug,
  getChapter,
  getStaticChapterParams
} from "@/lib/corpus";

type PageProps = {
  params: Promise<{
    book: string;
    chapter: string;
  }>;
};

export function generateStaticParams() {
  return getStaticChapterParams();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { book, chapter } = await params;
  const bookMeta = getBookBySlug(book);

  if (!bookMeta) {
    return { title: "Chapter not found" };
  }

  return {
    title: `${bookMeta.name} ${chapter}`
  };
}

export default async function ReadChapterPage({ params }: PageProps) {
  const { book, chapter } = await params;
  const chapterNumber = Number(chapter);

  if (!Number.isInteger(chapterNumber) || chapterNumber < 1) {
    notFound();
  }

  try {
    const chapterData = getChapter(book, chapterNumber);
    const adjacent = getAdjacentChapter(book, chapterNumber);

    return <ChapterReader chapter={chapterData} adjacent={adjacent} />;
  } catch {
    notFound();
  }
}
