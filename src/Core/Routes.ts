import { ReferencePage } from "@/Shell";

// Pages for a series take its folder in the query (?Dir=…), because a static
// export has no dynamic routes for paths unknown at build time.

function SeriesQuery(ProjectDir: string): string {
  return `Dir=${encodeURIComponent(ProjectDir)}`;
}

/** The series overview. */
export function SeriesHref(ProjectDir: string): string {
  return `/Series?${SeriesQuery(ProjectDir)}`;
}

/** The writing desk, opened at one chapter or at the first. */
export function WriteHref(ProjectDir: string, ChapterId?: string): string {
  const Chapter = ChapterId ? `&Chapter=${encodeURIComponent(ChapterId)}` : "";
  return `/Write?${SeriesQuery(ProjectDir)}${Chapter}`;
}

const ReferencePaths: Readonly<Record<ReferencePage, string>> = {
  [ReferencePage.Characters]: "/Characters",
  [ReferencePage.Locations]: "/Locations",
  [ReferencePage.Timeline]: "/Timeline",
};

/** One of the series pages under the chapter list. */
export function ReferenceHref(ProjectDir: string, Page: ReferencePage): string {
  return `${ReferencePaths[Page]}?${SeriesQuery(ProjectDir)}`;
}

/** One character's page. */
export function CharacterHref(ProjectDir: string, CharacterId: string): string {
  return `/Character?${SeriesQuery(ProjectDir)}&Id=${encodeURIComponent(CharacterId)}`;
}
