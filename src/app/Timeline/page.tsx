"use client";

import { SaveState } from "@/Components";
import { SeriesHref, TimelineNotes } from "@/Core";
import { Timeline } from "@/Screens";
import { ReferencePage } from "@/Shell";
import { SeriesFrame, SeriesNavigation } from "../SeriesFrame";

// The timeline notes of the series in ?Dir=, from the files mythoside-core reads.
export default function TimelinePage() {
  return (
    <SeriesFrame>
      {({ Dir, Data, Router }) => (
        <Timeline
          SeriesTitle={Data.SeriesTitle}
          Notes={TimelineNotes(Data)}
          Navigation={<SeriesNavigation Dir={Dir} Data={Data} Reference={ReferencePage.Timeline} />}
          SaveState={SaveState.Saved}
          OnOpenSeries={() => Router.push(SeriesHref(Dir))}
        />
      )}
    </SeriesFrame>
  );
}
