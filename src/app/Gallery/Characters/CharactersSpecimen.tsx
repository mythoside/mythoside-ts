"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { SaveState } from "@/Components";
import { Character, type CharacterEntry, Characters } from "@/Screens";
import { type BookMentions, type CharacterFact, NavigationSidebar, ReferencePage } from "@/Shell";
import { ReferenceRoutes, SampleBooks, SampleSeriesTitle } from "../SampleSeries";

// Sample content from the Stitch export, for this development page only.
const Cast: readonly CharacterEntry[] = [
  {
    Id: "Sera",
    Name: "Sera of Vael",
    Role: "Archivist of the Outer Keep",
    Summary: "Keeps the unbroken tide ledgers of the Outer Coast and recognizes altered ink on sight.",
    ChapterCount: 5,
  },
  {
    Id: "Corvath",
    Name: "Lord Corvath",
    Role: "Warden of the Causeway",
    Summary: "Commands the winter blockade and later leads the fleet into the flooded under-keep.",
    ChapterCount: 4,
  },
  {
    Id: "Maren",
    Name: "Maren Holt",
    Role: "Harbor Pilot",
    Summary: "Reads the basalt shelf currents by sound alone when ash fog settles over the strait.",
    ChapterCount: 3,
  },
  {
    Id: "Halvar",
    Name: "Master Halvar",
    Role: "Former Beacon-Master",
    Summary: "Trained Sera at Saltlight before vanishing into the Vael reed-flats six winters ago.",
    ChapterCount: 2,
  },
  {
    Id: "Tamsin",
    Name: "Tamsin of the Reef",
    Role: "Skiff Runner",
    Summary: "Carries sealed dispatches across the brackish marsh channels between watchtowers.",
    ChapterCount: 3,
  },
  {
    Id: "Orlen",
    Name: "Clerk Orlen",
    Role: "Council Cartographer",
    Summary: "Drafts the official harbor charts that omit the eastern shoals during winter rationing.",
    ChapterCount: 2,
  },
];

const SeraBiography =
  "Raised in the salt marshes east of Vael, Sera apprenticed under the last beacon-master before the council’s harbor reform. She keeps the only unbroken tide ledger along the Outer Coast and recognizes altered ink on sight.";

const SeraFacts: readonly CharacterFact[] = [
  { Label: "Age", Value: "29", IsNumeric: true },
  { Label: "Origin", Value: "Vael Salt Marshes" },
  { Label: "Affiliations", Value: "Keepers of Saltlight" },
  { Label: "First appearance", Value: "1 · Saltlight" },
];

const SeraMentions: readonly BookMentions[] = [
  {
    BookId: "Embergate",
    BookIndex: 0,
    BookTitle: "Embergate",
    Mentions: [
      {
        ChapterId: "E1",
        Chapter: "1 · Saltlight",
        Excerpt:
          "Sera of Vael leaned her elbows on the parapet and counted the lanterns still burning along the causeway.",
      },
      {
        ChapterId: "E3",
        Chapter: "3 · The Tidewatch",
        Excerpt: "She held the brass lantern higher until the tide marks on the pilings came clear.",
      },
      {
        ChapterId: "E4",
        Chapter: "4 · The Fall",
        Excerpt: "Sera locked the iron grate behind them before the ash tide reached the lower stair.",
      },
    ],
  },
  {
    BookId: "DrownedThrone",
    BookIndex: 1,
    BookTitle: "The Drowned Throne",
    Mentions: [
      {
        ChapterId: "D1",
        Chapter: "1 · Low Water",
        Excerpt: "Lord Corvath asked whether Sera of Vael had survived the crossing from the outer reef.",
      },
      {
        ChapterId: "D2",
        Chapter: "2 · The Salt Archive",
        Excerpt: "Every seal on the lower vaults bore Sera’s ash-wax stamp.",
      },
    ],
  },
];

/**
 * The characters list with the export's sample cast; choosing a character opens
 * their page. Only Sera has a full sheet, as in the export; the others show
 * what an entry with just a role and a summary looks like.
 */
export function CharactersSpecimen({ IsEmpty = false }: { IsEmpty?: boolean }) {
  const Router = useRouter();
  const [OpenId, SetOpenId] = useState<string>();
  const Open = Cast.find((Entry) => Entry.Id === OpenId);
  const OpenSeries = () => Router.push("/Gallery/SeriesOverview");
  const Navigation = (
    <NavigationSidebar
      Books={SampleBooks}
      CurrentReference={ReferencePage.Characters}
      OnOpenChapter={() => Router.push("/Gallery/WritingDesk")}
      OnOpenReference={(Page) => {
        if (Page === ReferencePage.Characters) SetOpenId(undefined);
        else Router.push(ReferenceRoutes[Page]);
      }}
    />
  );

  if (Open) {
    const IsSera = Open.Id === "Sera";
    return (
      <Character
        SeriesTitle={SampleSeriesTitle}
        Name={Open.Name}
        Role={Open.Role}
        Biography={IsSera ? SeraBiography : Open.Summary}
        Facts={IsSera ? SeraFacts : []}
        MentionsByBook={IsSera ? SeraMentions : []}
        Navigation={Navigation}
        SaveState={SaveState.Saved}
        OnOpenSeries={OpenSeries}
        OnOpenCharacters={() => SetOpenId(undefined)}
        OnOpenMention={() => Router.push("/Gallery/WritingDesk")}
      />
    );
  }

  return (
    <Characters
      SeriesTitle={SampleSeriesTitle}
      Characters={IsEmpty ? [] : Cast}
      Navigation={Navigation}
      SaveState={SaveState.Saved}
      OnOpenSeries={OpenSeries}
      OnOpenCharacter={SetOpenId}
    />
  );
}
