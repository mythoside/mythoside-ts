"use client";

import { useRouter } from "next/navigation";
import { SaveState } from "@/Components";
import { type OverviewBook, SeriesOverview } from "@/Screens";
import { ReferencePage } from "@/Shell";

// Sample content from the Stitch export, for this development page only. The
// app itself shows nothing but the writer's own files (DESIGN.md › Counts are real).
const Books: readonly OverviewBook[] = [
  {
    Id: "Embergate",
    Title: "Embergate",
    ChapterCount: 4,
    WordCount: 7360,
    Synopsis:
      "Sera of Vael uncovers the altered tide ledgers at Saltlight just as the winter blockade closes the outer straits.",
    LastEdited: "2 hours ago",
    ResumeChapter: { Id: "E1", Label: "1 · Saltlight" },
  },
  {
    Id: "DrownedThrone",
    Title: "The Drowned Throne",
    ChapterCount: 2,
    WordCount: 3840,
    Synopsis:
      "Lord Corvath’s fleet retreats to the flooded archive beneath the old keep while the eastern beacons go dark.",
    LastEdited: "3 days ago",
    ResumeChapter: { Id: "D1", Label: "1 · Low Water" },
  },
];

const ReferenceCounts = {
  [ReferencePage.Characters]: 6,
  [ReferencePage.Locations]: 6,
  [ReferencePage.Timeline]: 4,
};

const NoReferences = {
  [ReferencePage.Characters]: 0,
  [ReferencePage.Locations]: 0,
  [ReferencePage.Timeline]: 0,
};

/** The series overview with the export's sample series, or as a new, empty series. */
export function SeriesOverviewSpecimen({ IsEmpty = false }: { IsEmpty?: boolean }) {
  const Router = useRouter();
  const OpenWritingDesk = () => Router.push("/Gallery/WritingDesk");

  return IsEmpty ? (
    <SeriesOverview
      Title="Untitled series"
      Books={[]}
      ReferenceCounts={NoReferences}
      SaveState={SaveState.Saved}
      OnOpenAllSeries={() => Router.push("/")}
    />
  ) : (
    <SeriesOverview
      Title="The Ashfall Cycle"
      Description="A maritime fantasy trilogy following the beacon-keepers of the Outer Coast as the ash tides rise and the old sea-walls fail."
      Books={Books}
      ReferenceCounts={ReferenceCounts}
      SaveState={SaveState.Saved}
      OnOpenAllSeries={() => Router.push("/")}
      OnContinueWriting={OpenWritingDesk}
      OnOpenChapter={OpenWritingDesk}
    />
  );
}
