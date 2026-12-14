import { type BookEntry, ReferencePage } from "@/Shell";

// Sample content from the Stitch export, for development pages only. The app
// itself shows nothing but the writer's own files (DESIGN.md › Counts are real).
export const SampleSeriesTitle = "The Ashfall Cycle";

/** Where each reference page's specimen lives, for the navigation tree. */
export const ReferenceRoutes: Readonly<Record<ReferencePage, string>> = {
  [ReferencePage.Characters]: "/Gallery/Characters",
  [ReferencePage.Locations]: "/Gallery/Locations",
  [ReferencePage.Timeline]: "/Gallery/Timeline",
};

export const SampleBooks: readonly BookEntry[] = [
  {
    Id: "Embergate",
    Title: "Embergate",
    Chapters: [
      { Id: "E1", Number: 1, Title: "Saltlight" },
      { Id: "E2", Number: 2, Title: "Ashbound" },
      { Id: "E3", Number: 3, Title: "The Tidewatch" },
      { Id: "E4", Number: 4, Title: "The Fall" },
    ],
  },
  {
    Id: "DrownedThrone",
    Title: "The Drowned Throne",
    Chapters: [
      { Id: "D1", Number: 1, Title: "Low Water" },
      { Id: "D2", Number: 2, Title: "The Salt Archive" },
    ],
  },
];
