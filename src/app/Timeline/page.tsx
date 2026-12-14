"use client";

import { SaveState } from "@/Components";
import { SeriesHref, TimelineNotes } from "@/Core";
import { Timeline } from "@/Screens";
import { ReferencePage } from "@/Shell";
import { SeriesFrame } from "../SeriesFrame";

// The timeline notes of the series in ?Dir=, from the files mythoside-core reads.
export default function TimelinePage() {
  return (
    <SeriesFrame>
      {({ Dir, Data, Router, Navigation }) => (
        <Timeline
          SeriesTitle={Data.SeriesTitle}
          Notes={TimelineNotes(Data)}
          Navigation={Navigation({ Reference: ReferencePage.Timeline })}
          SaveState={SaveState.Saved}
          OnOpenSeries={() => Router.push(SeriesHref(Dir))}
        />
      )}
    </SeriesFrame>
  );
}
