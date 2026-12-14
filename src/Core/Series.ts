import type { OverviewBook, RecentSeriesEntry } from "@/Screens";
import { ReferencePage } from "@/Shell";
import { CallCore } from "./Client";
import type {
  CoreSeries,
  ListBooksOutput,
  ListChaptersOutput,
  ListCharactersOutput,
  ListLocationsOutput,
  ListNotesOutput,
  ListSeriesOutput,
} from "./Types";

/** The app's page for one series, opened by its folder. */
export function SeriesHref(ProjectDir: string): string {
  return `/Series?Dir=${encodeURIComponent(ProjectDir)}`;
}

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
  Title: string;
  Description?: string;
  Books: OverviewBook[];
  ReferenceCounts: Record<ReferencePage, number>;
};

function CountWords(Text: string): number {
  const Trimmed = Text.trim();
  return Trimmed === "" ? 0 : Trimmed.split(/\s+/).length;
}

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
      return {
        Id: Book.id,
        Title: Book.title,
        ChapterCount: Chapters.length,
        WordCount: Chapters.reduce((Sum, { chapter: Chapter }) => Sum + CountWords(Chapter.content), 0),
        Synopsis: Book.synopsis || undefined,
      };
    }),
  );

  return {
    Title: Series.title,
    Description: Series.description || undefined,
    Books,
    ReferenceCounts: {
      [ReferencePage.Characters]: CharacterList.characters.length,
      [ReferencePage.Locations]: LocationList.locations.length,
      [ReferencePage.Timeline]: NoteList.notes.filter((Note) => Note.noteType === "timeline").length,
    },
  };
}
