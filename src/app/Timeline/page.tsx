"use client";

import { useState } from "react";
import { CreateDialog, SaveState } from "@/Components";
import { CreateNote, SeriesHref, TimelineNotes } from "@/Core";
import { Timeline } from "@/Screens";
import { ReferencePage } from "@/Shell";
import { type SeriesContext, SeriesFrame, SeriesNavigation } from "../SeriesFrame";

function NoteList({ Dir, Data, Router, Reload }: SeriesContext) {
  const [IsCreating, SetIsCreating] = useState(false);
  return (
    <>
      <Timeline
        SeriesTitle={Data.SeriesTitle}
        Notes={TimelineNotes(Data)}
        Navigation={<SeriesNavigation Dir={Dir} Data={Data} Reference={ReferencePage.Timeline} />}
        SaveState={SaveState.Saved}
        OnOpenSeries={() => Router.push(SeriesHref(Dir))}
        OnNewNote={() => SetIsCreating(true)}
      />
      <CreateDialog
        IsOpen={IsCreating}
        OnClose={() => SetIsCreating(false)}
        Title="New timeline note"
        Label="Title"
        ActionLabel="Create note"
        OnCreate={async (Title) => {
          await CreateNote(Dir, Data.SeriesId, Title, "timeline");
          await Reload();
          SetIsCreating(false);
        }}
      />
    </>
  );
}

// The timeline notes of the series in ?Dir=, from the files mythoside-core reads.
export default function TimelinePage() {
  return <SeriesFrame>{(Context) => <NoteList {...Context} />}</SeriesFrame>;
}
