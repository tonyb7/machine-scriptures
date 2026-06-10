import { ChapterReader } from "@/components/chapter-reader";
import { getAdjacentChapter, getChapter } from "@/lib/corpus";

export default function HomePage() {
  const chapter = getChapter("genesis", 1);
  const adjacent = getAdjacentChapter("genesis", 1);

  return <ChapterReader chapter={chapter} adjacent={adjacent} />;
}
