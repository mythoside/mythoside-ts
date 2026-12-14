"use client";

import { useState } from "react";
import { CreateDialog, SaveState } from "@/Components";
import { CreateLocation, LocationEntries, SeriesHref, WriteHref } from "@/Core";
import { Locations } from "@/Screens";
import { ReferencePage } from "@/Shell";
import { type SeriesContext, SeriesFrame, SeriesNavigation } from "../SeriesFrame";

function LocationList({ Dir, Data, Router, Reload }: SeriesContext) {
  const [IsCreating, SetIsCreating] = useState(false);
  return (
    <>
      <Locations
        SeriesTitle={Data.SeriesTitle}
        Locations={LocationEntries(Data)}
        Navigation={<SeriesNavigation Dir={Dir} Data={Data} Reference={ReferencePage.Locations} />}
        SaveState={SaveState.Saved}
        OnOpenSeries={() => Router.push(SeriesHref(Dir))}
        OnOpenMention={(_BookId, ChapterId) => Router.push(WriteHref(Dir, ChapterId))}
        OnNewLocation={() => SetIsCreating(true)}
      />
      <CreateDialog
        IsOpen={IsCreating}
        OnClose={() => SetIsCreating(false)}
        Title="New location"
        Label="Name"
        ActionLabel="Create location"
        OnCreate={async (Name) => {
          await CreateLocation(Dir, Data.SeriesId, Name);
          await Reload();
          SetIsCreating(false);
        }}
      />
    </>
  );
}

// The places of the series in ?Dir=, from the files mythoside-core reads.
export default function LocationsPage() {
  return <SeriesFrame>{(Context) => <LocationList {...Context} />}</SeriesFrame>;
}
