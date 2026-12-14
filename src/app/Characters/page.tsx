"use client";

import { SaveState } from "@/Components";
import { CharacterEntries, CharacterHref, SeriesHref } from "@/Core";
import { Characters } from "@/Screens";
import { ReferencePage } from "@/Shell";
import { SeriesFrame, SeriesNavigation } from "../SeriesFrame";

// The characters of the series in ?Dir=, from the files mythoside-core reads.
export default function CharactersPage() {
  return (
    <SeriesFrame>
      {({ Dir, Data, Router }) => (
        <Characters
          SeriesTitle={Data.SeriesTitle}
          Characters={CharacterEntries(Data)}
          Navigation={<SeriesNavigation Dir={Dir} Data={Data} Reference={ReferencePage.Characters} />}
          SaveState={SaveState.Saved}
          OnOpenSeries={() => Router.push(SeriesHref(Dir))}
          OnOpenCharacter={(Id) => Router.push(CharacterHref(Dir, Id))}
        />
      )}
    </SeriesFrame>
  );
}
