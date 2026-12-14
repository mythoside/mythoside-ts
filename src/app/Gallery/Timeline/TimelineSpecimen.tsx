"use client";

import { useRouter } from "next/navigation";
import { SaveState } from "@/Components";
import { Timeline, type TimelineNote } from "@/Screens";
import { NavigationSidebar, ReferencePage } from "@/Shell";
import { ReferenceRoutes, SampleBooks, SampleSeriesTitle } from "../SampleSeries";

// Sample content from the Stitch export, for this development page only.
const Notes: readonly TimelineNote[] = [
  {
    Id: "TideLedger",
    When: "Year 412",
    Season: "Late Autumn",
    Title: "The Tide Ledger Tampering",
    BookTitle: "Embergate",
    Body: "Sera of Vael discovers the scraped November column at Saltlight Lighthouse, three days before the first winter convoy attempts the basalt channel.",
  },
  {
    Id: "Lanterns",
    When: "Year 412",
    Season: "First Frost",
    Title: "Lanterns Shuttered on the Causeway",
    BookTitle: "Embergate",
    Body: "Lord Corvath’s watchmen close the eastern sea-gates and redirect barge traffic toward the Tidewatch pilings.",
  },
  {
    Id: "OuterCauseway",
    When: "Year 413",
    Season: "Ash Tide",
    Title: "Fall of the Outer Causeway",
    BookTitle: "Embergate",
    Body: "The third dike breaches during the spring surge. Saltlight’s beam goes dark and the garrison retreats inland.",
  },
  {
    Id: "SaltArchive",
    When: "Year 413",
    Season: "Low Water",
    Title: "Opening the Salt Archive",
    BookTitle: "The Drowned Throne",
    Body: "At the equinox ebb, Lord Corvath’s fleet reaches the flooded under-keep and breaks the ash-wax seals on the lower vaults.",
  },
];

/** The timeline with the export's sample notes, or with none. */
export function TimelineSpecimen({ IsEmpty = false }: { IsEmpty?: boolean }) {
  const Router = useRouter();

  return (
    <Timeline
      SeriesTitle={SampleSeriesTitle}
      Notes={IsEmpty ? [] : Notes}
      Navigation={
        <NavigationSidebar
          Books={SampleBooks}
          CurrentReference={ReferencePage.Timeline}
          OnOpenChapter={() => Router.push("/Gallery/WritingDesk")}
          OnOpenReference={(Page) => Router.push(ReferenceRoutes[Page])}
        />
      }
      SaveState={SaveState.Saved}
      OnOpenSeries={() => Router.push("/Gallery/SeriesOverview")}
    />
  );
}
