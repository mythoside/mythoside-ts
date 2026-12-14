"use client";

import { useState } from "react";
import { Mention, SaveState } from "@/Components";
import {
  type BookEntry,
  CharacterSummary,
  BookLabel,
  ChapterLabel,
  ManuscriptSheet,
  NavigationSidebar,
  ProseParagraph,
  WordCountLabel,
  WritingDesk,
} from "@/Shell";

// Sample content from the Stitch export, for this development page only. The
// app itself shows nothing but the writer's own files (DESIGN.md › Counts are real).
const Series = "The Ashfall Cycle";

const Books: readonly BookEntry[] = [
  {
    Id: "Embergate",
    Title: "Embergate",
    Chapters: [
      { Id: "E1", Number: 1, Title: "Saltlight" },
      { Id: "E2", Number: 2, Title: "Ashbound" },
      { Id: "E3", Number: 3, Title: "The Tidewatch" },
      { Id: "E4", Number: 4, Title: "The Fall" },
      { Id: "E5", Number: 5, Title: "Untitled chapter" },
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

enum Character {
  Sera = "Sera",
  Corvath = "Corvath",
}

const Characters = {
  [Character.Sera]: {
    Name: "Sera of Vael",
    Role: "Archivist of the Outer Keep",
    Biography:
      "Raised in the salt marshes east of Vael, Sera keeps the unbroken tide ledgers of the Outer Coast and distrusts the council’s winter charts.",
    Facts: [
      { Label: "Age", Value: "29", IsNumeric: true },
      { Label: "Origin", Value: "Vael Salt Marshes" },
      { Label: "Affiliation", Value: "Keepers of Saltlight" },
    ],
    Mentions: [
      {
        Id: "M1",
        Chapter: "1 · Saltlight",
        Book: "Embergate",
        Excerpt: "Sera of Vael leaned her elbows on the parapet and counted the lanterns…",
      },
      {
        Id: "M2",
        Chapter: "3 · The Tidewatch",
        Book: "Embergate",
        Excerpt: "She held the brass lantern higher until the tide marks on the pilings came clear.",
      },
    ],
  },
  [Character.Corvath]: {
    Name: "Lord Corvath",
    Role: undefined,
    Biography: undefined,
    Facts: [],
    Mentions: [],
  },
};

/** The writing desk with sample content, at /Gallery/WritingDesk. */
export function WritingDeskSpecimen() {
  const [ChapterId, SetChapterId] = useState("E1");
  const [Selected, SetSelected] = useState(Character.Sera);
  const Book = Books.find((Entry) => Entry.Chapters.some((Chapter) => Chapter.Id === ChapterId)) ?? Books[0];
  const Chapter = Book.Chapters.find((Entry) => Entry.Id === ChapterId) ?? Book.Chapters[0];
  const HasText = Chapter.Id === "E1";
  const Shown = Characters[Selected];

  return (
    <WritingDesk
      TopBar={{
        Breadcrumb: [
          { Label: Series, OnOpen: () => {} },
          { Label: Book.Title, OnOpen: () => {} },
          { Label: ChapterLabel(Chapter) },
        ],
        Summary: WordCountLabel(HasText ? 1840 : 0),
        SaveState: SaveState.Saved,
      }}
      Navigation={<NavigationSidebar Books={Books} CurrentChapterId={Chapter.Id} OnOpenChapter={SetChapterId} />}
      PanelLabel="Character sheet"
      Panel={<CharacterSummary {...Shown} OnOpenPage={() => {}} OnOpenMention={() => SetChapterId("E1")} />}
    >
      <ManuscriptSheet BookLabel={BookLabel(Books.indexOf(Book), Book.Title)} Title={ChapterLabel(Chapter)}>
        {HasText && (
          <>
            <ProseParagraph>
              By the third watch of the tide, the salt mist had settled into the mortar of the outer wall, turning the
              pale limestone the color of wet ash.{" "}
              <Mention Name="Sera of Vael" OnOpen={() => SetSelected(Character.Sera)} /> leaned her elbows on the
              parapet and counted the lanterns still burning along the causeway.
            </ProseParagraph>
            <ProseParagraph>
              “You are up late for an archivist,” a voice called from the stairhead.{" "}
              <Mention Name="Lord Corvath" OnOpen={() => SetSelected(Character.Corvath)} /> stepped onto the stone
              landing, his wool cloak dusted with dry cinder from the watch-braziers.
            </ProseParagraph>
          </>
        )}
      </ManuscriptSheet>
    </WritingDesk>
  );
}
