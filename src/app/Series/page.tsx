"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { EmptyState, SaveState } from "@/Components";
import { ReadSeriesOverview, ReferenceHref, type SeriesOverviewData, WriteHref } from "@/Core";
import { Color } from "@/Design/Tokens";
import { SeriesOverview } from "@/Screens";

type Loaded = { Dir: string; Data?: SeriesOverviewData; Failure?: string };

// The series folder comes in the query (?Dir=…) because a static export has no
// dynamic routes for paths it cannot know at build time.
function SeriesPage() {
  const Router = useRouter();
  const Dir = useSearchParams().get("Dir") ?? "";
  const [State, SetState] = useState<Loaded>();
  const OpenAllSeries = () => Router.push("/");

  useEffect(() => {
    if (!Dir) return;
    let IsCurrent = true;
    ReadSeriesOverview(Dir)
      .then((Data) => IsCurrent && SetState({ Dir, Data }))
      .catch((Failure: unknown) => IsCurrent && SetState({ Dir, Failure: String(Failure) }));
    return () => {
      IsCurrent = false;
    };
  }, [Dir]);

  const Current = State?.Dir === Dir ? State : undefined;

  if (!Dir || Current?.Failure !== undefined) {
    return (
      <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: Color.Desk }}>
        <EmptyState
          Title="This series couldn't be opened"
          Description={Current?.Failure ?? "No series folder was given."}
          ActionLabel="Back to all series"
          OnAction={OpenAllSeries}
        />
      </div>
    );
  }

  // Nothing is drawn while the folder is read, which takes a moment at most.
  if (!Current?.Data) return <div style={{ minHeight: "100vh", background: Color.Desk }} />;

  return (
    <SeriesOverview
      Title={Current.Data.Title}
      Description={Current.Data.Description}
      Books={Current.Data.Books}
      ReferenceCounts={Current.Data.ReferenceCounts}
      SaveState={SaveState.Saved}
      OnOpenAllSeries={OpenAllSeries}
      OnContinueWriting={() => Router.push(WriteHref(Dir, Current.Data?.ContinueChapterId))}
      OnOpenChapter={(_BookId, ChapterId) => Router.push(WriteHref(Dir, ChapterId))}
      OnOpenReference={(Page) => Router.push(ReferenceHref(Dir, Page))}
    />
  );
}

export default function Series() {
  return (
    <Suspense>
      <SeriesPage />
    </Suspense>
  );
}
