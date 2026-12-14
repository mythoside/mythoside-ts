import { CallCore } from "./Client";
import type { CoreCharacter, ListBooksOutput, ListChaptersOutput, ListCharactersOutput } from "./Types";
import { GetSeries } from "./Series";

/** The writing desk for a series, opened at one chapter or at the first. */
export function WriteHref(ProjectDir: string, ChapterId?: string): string {
  const Query = `Dir=${encodeURIComponent(ProjectDir)}`;
  return ChapterId ? `/Write?${Query}&Chapter=${encodeURIComponent(ChapterId)}` : `/Write?${Query}`;
}

export type ManuscriptChapter = {
  Id: string;
  /** One-based place in its book. */
  Number: number;
  Title: string;
  /** The chapter's file, which saves go to. */
  Path: string;
  Content: string;
  CharacterIds: readonly string[];
};

export type ManuscriptBook = {
  Id: string;
  Title: string;
  /** Zero-based place in the series, for "Book I". */
  Index: number;
  Chapters: readonly ManuscriptChapter[];
};

export type Manuscript = {
  SeriesTitle: string;
  /** Books in reading order, each with its chapters in order. */
  Books: readonly ManuscriptBook[];
  Characters: readonly CoreCharacter[];
};

/** Every book and chapter of the series, with the text of each chapter. */
export async function ReadManuscript(ProjectDir: string): Promise<Manuscript> {
  const Params = { projectDir: ProjectDir };
  const [Series, BookList, CharacterList] = await Promise.all([
    GetSeries(ProjectDir),
    CallCore<ListBooksOutput>("list_books", Params),
    CallCore<ListCharactersOutput>("list_characters", Params),
  ]);

  const Books = await Promise.all(
    BookList.books.map(async ({ book: Book, bookDir: BookDir }, Index): Promise<ManuscriptBook> => {
      const { chapters: Chapters } = await CallCore<ListChaptersOutput>("list_chapters", { bookDir: BookDir });
      return {
        Id: Book.id,
        Title: Book.title,
        Index,
        Chapters: Chapters.map(({ chapter: Chapter, chapterPath: ChapterPath }, Position) => ({
          Id: Chapter.id,
          Number: Position + 1,
          Title: Chapter.title,
          Path: ChapterPath,
          Content: Chapter.content,
          CharacterIds: Chapter.characters,
        })),
      };
    }),
  );

  return { SeriesTitle: Series.title, Books, Characters: CharacterList.characters };
}

/** Replaces the chapter's text in its file; the title and front matter stay as they are. */
export async function SaveChapterContent(ChapterPath: string, Content: string): Promise<void> {
  await CallCore("update_chapter_content", { chapterPath: ChapterPath, content: Content });
}
