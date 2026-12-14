"use client";

import { useRouter } from "next/navigation";
import { SaveState } from "@/Components";
import { type LocationEntry, Locations } from "@/Screens";
import { NavigationSidebar, ReferencePage } from "@/Shell";
import { ReferenceRoutes, SampleBooks, SampleSeriesTitle } from "../SampleSeries";

// Sample content from the Stitch export, for this development page only. Only
// Saltlight has a full entry, as in the export.
const Places: readonly LocationEntry[] = [
  {
    Id: "Saltlight",
    Name: "Saltlight Lighthouse",
    Region: "The Outer Coast",
    Summary: "A limestone watchtower marking the narrow basalt channel into Embergate.",
    Description:
      "Built on a shelf of black basalt at the mouth of the Embergate strait, Saltlight’s upper gallery houses a brass reflector lamp fed by whale oil. Its lower storerooms double as the archivist’s winter quarters.",
    MentionsByBook: [
      {
        BookId: "Embergate",
        BookIndex: 0,
        BookTitle: "Embergate",
        Mentions: [
          {
            ChapterId: "E1",
            Chapter: "1 · Saltlight",
            Excerpt: "She pulled the oilskin ledger from her coat and held it close to the tower’s brass lamp.",
          },
          {
            ChapterId: "E4",
            Chapter: "4 · The Fall",
            Excerpt: "From the high gallery, Saltlight’s beam swept once across the broken causeway and went out.",
          },
        ],
      },
    ],
  },
  {
    Id: "Tidewatch",
    Name: "The Tidewatch",
    Region: "Embergate Harbor",
    Summary: "Pilings and timber storehouses where harbor pilots measure the winter surge.",
    MentionsByBook: [],
  },
  {
    Id: "VaelMarshes",
    Name: "Vael Salt Marshes",
    Region: "Eastern Estuary",
    Summary: "Brackish reed-flats crossed only by flat-bottomed skiffs at slack water.",
    MentionsByBook: [],
  },
  {
    Id: "Causeway",
    Name: "Embergate Causeway",
    Region: "The Strait",
    Summary: "A mile-long stone dike lined with iron lantern posts and sea-gates.",
    MentionsByBook: [],
  },
  {
    Id: "SaltArchive",
    Name: "The Salt Archive",
    Region: "Under-Keep",
    Summary: "Submerged stone vaults where pre-siege charts are sealed in ash-wax.",
    MentionsByBook: [],
  },
  {
    Id: "DrownedThrone",
    Name: "The Drowned Throne",
    Region: "Sunken Capital",
    Summary: "The flooded council hall visible only during the lowest equinox tides.",
    MentionsByBook: [],
  },
];

/** The locations page with the export's sample places, or with none. */
export function LocationsSpecimen({ IsEmpty = false }: { IsEmpty?: boolean }) {
  const Router = useRouter();

  return (
    <Locations
      SeriesTitle={SampleSeriesTitle}
      Locations={IsEmpty ? [] : Places}
      Navigation={
        <NavigationSidebar
          Books={SampleBooks}
          CurrentReference={ReferencePage.Locations}
          OnOpenChapter={() => Router.push("/Gallery/WritingDesk")}
          OnOpenReference={(Page) => Router.push(ReferenceRoutes[Page])}
        />
      }
      SaveState={SaveState.Saved}
      OnOpenSeries={() => Router.push("/Gallery/SeriesOverview")}
      OnOpenMention={() => Router.push("/Gallery/WritingDesk")}
    />
  );
}
