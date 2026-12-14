"use client";

import { EmptyState, SaveState } from "@/Components";
import { CharacterPage, ReferenceHref, SeriesHref, WriteHref } from "@/Core";
import { Character } from "@/Screens";
import { ReferencePage } from "@/Shell";
import { CenteredOnDesk, SeriesFrame, SeriesNavigation } from "../SeriesFrame";

// One character of the series in ?Dir=, named by ?Id=.
export default function CharacterRoute() {
  return (
    <SeriesFrame>
      {({ Dir, Data, Router, Query }) => {
        const Page = CharacterPage(Data, Query.get("Id") ?? "");
        const OpenCharacters = () => Router.push(ReferenceHref(Dir, ReferencePage.Characters));

        if (!Page) {
          return (
            <CenteredOnDesk>
              <EmptyState
                Title="This character couldn't be found"
                Description="Their file may have been moved or deleted."
                ActionLabel="Back to characters"
                OnAction={OpenCharacters}
              />
            </CenteredOnDesk>
          );
        }

        return (
          <Character
            SeriesTitle={Data.SeriesTitle}
            {...Page}
            Navigation={<SeriesNavigation Dir={Dir} Data={Data} Reference={ReferencePage.Characters} />}
            SaveState={SaveState.Saved}
            OnOpenSeries={() => Router.push(SeriesHref(Dir))}
            OnOpenCharacters={OpenCharacters}
            OnOpenMention={(_BookId, ChapterId) => Router.push(WriteHref(Dir, ChapterId))}
          />
        );
      }}
    </SeriesFrame>
  );
}
