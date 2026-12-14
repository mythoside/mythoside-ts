import type { OverviewBook, RecentSeriesEntry } from "@/Screens";
import { ChapterLabel, ReferencePage } from "@/Shell";
import { CallCore } from "./Client";
import { CountWords } from "./Words";
import type {
  CoreSeries,
  ListBooksOutput,
  ListChaptersOutput,
  ListCharactersOutput,
  ListLocationsOutput,
  ListNotesOutput,
  ListSeriesOutput,
} from "./Types";

/** A recent series entry; its Id is the series folder, which is what the core opens it by. */
export async function ListRecentSeries(): Promise<RecentSeriesEntry[]> {
  const Output = await CallCore<ListSeriesOutput>("list_series");
  return Output.series.map(({ series: Series, projectDir: ProjectDir }) => ({
    Id: ProjectDir,
    Title: Series.title,
    Meta: Series.bookIds.length === 1 ? "1 book" : `${Series.bookIds.length} books`,
  }));
}

/** Reads series.yaml in the folder; rejects when the folder holds no series. */
export async function GetSeries(ProjectDir: string): Promise<CoreSeries> {
  return CallCore<CoreSeries>("get_series", { projectDir: ProjectDir });
}

export type SeriesOverviewData = {
  SeriesId: string;
  Title: string;
  Description?: string;
  Books: OverviewBook[];
  ReferenceCounts: Record<ReferencePage, number>;
  /** Each book's folder by book id, where its new chapters go. */
  BookDirs: Readonly<Record<string, string>>;
  /** Where "Continue writing" goes: the last chapter of the last book that has one. */
  ContinueChapterId?: string;
};

/** Everything the series overview shows, read from the series folder. */
export async function ReadSeriesOverview(ProjectDir: string): Promise<SeriesOverviewData> {
  const Params = { projectDir: ProjectDir };
  const [Series, BookList, CharacterList, LocationList, NoteList] = await Promise.all([
    GetSeries(ProjectDir),
    CallCore<ListBooksOutput>("list_books", Params),
    CallCore<ListCharactersOutput>("list_characters", Params),
    CallCore<ListLocationsOutput>("list_locations", Params),
    CallCore<ListNotesOutput>("list_notes", Params),
  ]);

  const Books = await Promise.all(
    BookList.books.map(async ({ book: Book, bookDir: BookDir }): Promise<OverviewBook> => {
      const { chapters: Chapters } = await CallCore<ListChaptersOutput>("list_chapters", { bookDir: BookDir });
      // The core keeps no edit times, so a book's newest chapter stands in for where the writer left off.
      const Last = Chapters.at(-1)?.chapter;
      return {
        Id: Book.id,
        Title: Book.title,
        ChapterCount: Chapters.length,
        WordCount: Chapters.reduce((Sum, { chapter: Chapter }) => Sum + CountWords(Chapter.content), 0),
        Synopsis: Book.synopsis || undefined,
        ResumeChapter: Last && { Id: Last.id, Label: ChapterLabel({ Number: Chapters.length, Title: Last.title }) },
      };
    }),
  );

  return {
    SeriesId: Series.id,
    BookDirs: Object.fromEntries(BookList.books.map(({ book: Book, bookDir: BookDir }) => [Book.id, BookDir])),
    Title: Series.title,
    Description: Series.description || undefined,
    Books,
    ContinueChapterId: Books.findLast((Book) => Book.ResumeChapter)?.ResumeChapter?.Id,
    ReferenceCounts: {
      [ReferencePage.Characters]: CharacterList.characters.length,
      [ReferencePage.Locations]: LocationList.locations.length,
      [ReferencePage.Timeline]: NoteList.notes.filter((Note) => Note.type === "timeline").length,
    },
  };
}
