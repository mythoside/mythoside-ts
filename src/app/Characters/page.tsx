"use client";

import { SaveState } from "@/Components";
import { CharacterEntries, CharacterHref, SeriesHref } from "@/Core";
import { Characters } from "@/Screens";
import { ReferencePage } from "@/Shell";
import { SeriesFrame } from "../SeriesFrame";

// The characters of the series in ?Dir=, from the files mythoside-core reads.
export default function CharactersPage() {
  return (
    <SeriesFrame>
      {({ Dir, Data, Router, Navigation }) => (
        <Characters
          SeriesTitle={Data.SeriesTitle}
          Characters={CharacterEntries(Data)}
          Navigation={Navigation({ Reference: ReferencePage.Characters })}
          SaveState={SaveState.Saved}
          OnOpenSeries={() => Router.push(SeriesHref(Dir))}
          OnOpenCharacter={(Id) => Router.push(CharacterHref(Dir, Id))}
        />
      )}
    </SeriesFrame>
  );
}
