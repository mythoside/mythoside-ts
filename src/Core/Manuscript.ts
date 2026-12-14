import { CallCore } from "./Client";
import type {
  CoreCharacter,
  CoreLocation,
  CoreNote,
  ListBooksOutput,
  ListChaptersOutput,
  ListCharactersOutput,
  ListLocationsOutput,
  ListNotesOutput,
} from "./Types";
import { GetSeries } from "./Series";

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
  /** The book's folder, which new chapters go into. */
  Dir: string;
  /** Zero-based place in the series, for "Book I". */
  Index: number;
  Chapters: readonly ManuscriptChapter[];
};

export type Manuscript = {
  /** Every new book, character, place and note is filed under it. */
  SeriesId: string;
  SeriesTitle: string;
  /** Books in reading order, each with its chapters in order. */
  Books: readonly ManuscriptBook[];
  Characters: readonly CoreCharacter[];
  Locations: readonly CoreLocation[];
  /** Lore and timeline notes, oldest first: the core keeps no story date or order for them. */
  Notes: readonly CoreNote[];
};

/** The core lists files in directory order, which differs between systems; pages list entries by name. */
function ByName<Entry>(Entries: readonly Entry[], Name: (Entry: Entry) => string): Entry[] {
  return [...Entries].sort((A, B) => Name(A).localeCompare(Name(B)));
}

/** Every book and chapter of the series, with the text of each chapter. */
export async function ReadManuscript(ProjectDir: string): Promise<Manuscript> {
  const Params = { projectDir: ProjectDir };
  const [Series, BookList, CharacterList, LocationList, NoteList] = await Promise.all([
    GetSeries(ProjectDir),
    CallCore<ListBooksOutput>("list_books", Params),
    CallCore<ListCharactersOutput>("list_characters", Params),
    CallCore<ListLocationsOutput>("list_locations", Params),
    CallCore<ListNotesOutput>("list_notes", Params),
  ]);

  const Books = await Promise.all(
    BookList.books.map(async ({ book: Book, bookDir: BookDir }, Index): Promise<ManuscriptBook> => {
      const { chapters: Chapters } = await CallCore<ListChaptersOutput>("list_chapters", { bookDir: BookDir });
      return {
        Id: Book.id,
        Title: Book.title,
        Dir: BookDir,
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

  return {
    SeriesId: Series.id,
    SeriesTitle: Series.title,
    Books,
    Characters: ByName(CharacterList.characters, (Character) => Character.name),
    Locations: ByName(LocationList.locations, (Location) => Location.name),
    // The core lists files in directory order, which differs between systems.
    Notes: [...NoteList.notes].sort((A, B) => A.createdAt.localeCompare(B.createdAt) || A.title.localeCompare(B.title)),
  };
}

/** Replaces the chapter's text in its file; the title and front matter stay as they are. */
export async function SaveChapterContent(ChapterPath: string, Content: string): Promise<void> {
  await CallCore("update_chapter_content", { chapterPath: ChapterPath, content: Content });
}
