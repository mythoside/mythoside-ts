import { CallCore } from "./Client";
import type {
  CoreChapter,
  CoreCharacter,
  CoreLocation,
  CoreNote,
  CreateBookOutput,
  CreateSeriesOutput,
  NoteType,
} from "./Types";

// Each call writes one new file through mythoside-core and returns what it
// wrote. The core names the file after the title, so callers send it trimmed
// and never empty.

/** A new series folder under Documents/mythoside; returns the folder. */
export async function CreateSeries(Title: string): Promise<string> {
  const Output = await CallCore<CreateSeriesOutput>("create_series", { title: Title });
  return Output.projectDir;
}

/** A new book after the last one; returns the book's id. */
export async function CreateBook(ProjectDir: string, SeriesId: string, Title: string): Promise<string> {
  const Output = await CallCore<CreateBookOutput>("create_book", {
    projectDir: ProjectDir,
    seriesId: SeriesId,
    title: Title,
  });
  return Output.book.id;
}

/** A new, empty chapter at the end of the book; returns the chapter's id. */
export async function CreateChapter(BookDir: string, BookId: string, Title: string): Promise<string> {
  const Chapter = await CallCore<CoreChapter>("create_chapter", { bookDir: BookDir, bookId: BookId, title: Title });
  return Chapter.id;
}

/** A new character with no role yet; returns its id. */
export async function CreateCharacter(ProjectDir: string, SeriesId: string, Name: string): Promise<string> {
  const Character = await CallCore<CoreCharacter>("create_character", {
    projectDir: ProjectDir,
    seriesId: SeriesId,
    name: Name,
    role: "",
  });
  return Character.id;
}

/** A new place; returns its id. */
export async function CreateLocation(ProjectDir: string, SeriesId: string, Name: string): Promise<string> {
  const Location = await CallCore<CoreLocation>("create_location", {
    projectDir: ProjectDir,
    seriesId: SeriesId,
    name: Name,
  });
  return Location.id;
}

/** A new lore or timeline note; returns its id. */
export async function CreateNote(ProjectDir: string, SeriesId: string, Title: string, Type: NoteType): Promise<string> {
  const Note = await CallCore<CoreNote>("create_note", {
    projectDir: ProjectDir,
    seriesId: SeriesId,
    title: Title,
    type: Type,
  });
  return Note.id;
}
