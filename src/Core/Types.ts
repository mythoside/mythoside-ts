// The shapes mythoside-core returns, written by hand from its Rust models
// (serde camelCase). Keep them in step with the pinned core revision in
// src-tauri/Cargo.toml.

export type CoreSeries = {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  bookIds: string[];
  characterIds: string[];
  locationIds: string[];
  noteIds: string[];
};

export type CoreBook = {
  id: string;
  seriesId: string;
  title: string;
  synopsis: string;
  order: number;
  createdAt: string;
};

export type CoreChapter = {
  id: string;
  bookId: string;
  title: string;
  order: number;
  tags: string[];
  characters: string[];
  createdAt: string;
  content: string;
};

export type CoreCharacter = {
  id: string;
  seriesId: string;
  name: string;
  role: string;
  /** Free-form facts, such as "Age" → "29". */
  attributes: Record<string, string>;
  createdAt: string;
  bio: string;
};

export type CoreLocation = {
  id: string;
  seriesId: string;
  name: string;
  createdAt: string;
  description: string;
};

export type NoteType = "lore" | "timeline";

export type CoreNote = {
  id: string;
  seriesId: string;
  title: string;
  /** The core writes this field as `type`, not in camelCase like the rest. */
  type: NoteType;
  createdAt: string;
  content: string;
};

/** "<path>: <reason>" for each file the core skipped while listing. */
export type CoreWarnings = { warnings: string[] };

export type ListSeriesOutput = CoreWarnings & { series: { series: CoreSeries; projectDir: string }[] };
export type ListBooksOutput = CoreWarnings & { books: { book: CoreBook; bookDir: string }[] };
export type ListChaptersOutput = CoreWarnings & { chapters: { chapter: CoreChapter; chapterPath: string }[] };
export type ListCharactersOutput = CoreWarnings & { characters: CoreCharacter[] };
export type ListLocationsOutput = CoreWarnings & { locations: CoreLocation[] };
export type ListNotesOutput = CoreWarnings & { notes: CoreNote[] };
export type CreateSeriesOutput = { series: CoreSeries; projectDir: string };
export type CreateBookOutput = { book: CoreBook; bookDir: string };
