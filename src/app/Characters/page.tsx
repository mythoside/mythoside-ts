"use client";

import { useState } from "react";
import { CreateDialog, SaveState } from "@/Components";
import { CharacterEntries, CharacterHref, CreateCharacter, SeriesHref } from "@/Core";
import { Characters } from "@/Screens";
import { ReferencePage } from "@/Shell";
import { type SeriesContext, SeriesFrame, SeriesNavigation } from "../SeriesFrame";

function CharacterList({ Dir, Data, Router }: SeriesContext) {
  const [IsCreating, SetIsCreating] = useState(false);
  return (
    <>
      <Characters
        SeriesTitle={Data.SeriesTitle}
        Characters={CharacterEntries(Data)}
        Navigation={<SeriesNavigation Dir={Dir} Data={Data} Reference={ReferencePage.Characters} />}
        SaveState={SaveState.Saved}
        OnOpenSeries={() => Router.push(SeriesHref(Dir))}
        OnOpenCharacter={(Id) => Router.push(CharacterHref(Dir, Id))}
        OnNewCharacter={() => SetIsCreating(true)}
      />
      <CreateDialog
        IsOpen={IsCreating}
        OnClose={() => SetIsCreating(false)}
        Title="New character"
        Label="Name"
        ActionLabel="Create character"
        OnCreate={async (Name) => Router.push(CharacterHref(Dir, await CreateCharacter(Dir, Data.SeriesId, Name)))}
      />
    </>
  );
}

// The characters of the series in ?Dir=, from the files mythoside-core reads.
// A new character opens on its own page.
export default function CharactersPage() {
  return <SeriesFrame>{(Context) => <CharacterList {...Context} />}</SeriesFrame>;
}
