"use client";

import { SaveState } from "@/Components";
import { LocationEntries, SeriesHref, WriteHref } from "@/Core";
import { Locations } from "@/Screens";
import { ReferencePage } from "@/Shell";
import { SeriesFrame, SeriesNavigation } from "../SeriesFrame";

// The places of the series in ?Dir=, from the files mythoside-core reads.
export default function LocationsPage() {
  return (
    <SeriesFrame>
      {({ Dir, Data, Router }) => (
        <Locations
          SeriesTitle={Data.SeriesTitle}
          Locations={LocationEntries(Data)}
          Navigation={<SeriesNavigation Dir={Dir} Data={Data} Reference={ReferencePage.Locations} />}
          SaveState={SaveState.Saved}
          OnOpenSeries={() => Router.push(SeriesHref(Dir))}
          OnOpenMention={(_BookId, ChapterId) => Router.push(WriteHref(Dir, ChapterId))}
        />
      )}
    </SeriesFrame>
  );
}
