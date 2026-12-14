"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { CreateDialog, EmptyState, SaveState } from "@/Components";
import { CreateBook, ReadSeriesOverview, ReferenceHref, type SeriesOverviewData, WriteHref } from "@/Core";
import { Color } from "@/Design/Tokens";
import { SeriesOverview } from "@/Screens";
import { type ChapterTarget, NewChapterDialog } from "../SeriesFrame";

type Loaded = { Dir: string; Data?: SeriesOverviewData; Failure?: string };

// The series folder comes in the query (?Dir=…) because a static export has no
// dynamic routes for paths it cannot know at build time.
function SeriesPage() {
  const Router = useRouter();
  const Dir = useSearchParams().get("Dir") ?? "";
  const [State, SetState] = useState<Loaded>();
  const [IsCreatingBook, SetIsCreatingBook] = useState(false);
  const [NewChapterBook, SetNewChapterBook] = useState<ChapterTarget>();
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

  const { Data } = Current;

  // A new book stays on the overview, read back with the rest of the series.
  const AddBook = async (Title: string) => {
    await CreateBook(Dir, Data.SeriesId, Title);
    const Next = await ReadSeriesOverview(Dir);
    SetState({ Dir, Data: Next });
    SetIsCreatingBook(false);
  };

  return (
    <>
      <SeriesOverview
        Title={Data.Title}
        Description={Data.Description}
        Books={Data.Books}
        ReferenceCounts={Data.ReferenceCounts}
        SaveState={SaveState.Saved}
        OnOpenAllSeries={OpenAllSeries}
        OnContinueWriting={() => Router.push(WriteHref(Dir, Data.ContinueChapterId))}
        OnOpenChapter={(_BookId, ChapterId) => Router.push(WriteHref(Dir, ChapterId))}
        OnOpenReference={(Page) => Router.push(ReferenceHref(Dir, Page))}
        OnNewBook={() => SetIsCreatingBook(true)}
        OnNewChapter={(BookId) => SetNewChapterBook({ Id: BookId, Dir: Data.BookDirs[BookId] })}
      />
      <CreateDialog
        IsOpen={IsCreatingBook}
        OnClose={() => SetIsCreatingBook(false)}
        Title="New book"
        Label="Title"
        ActionLabel="Create book"
        OnCreate={AddBook}
      />
      <NewChapterDialog
        Book={NewChapterBook}
        OnClose={() => SetNewChapterBook(undefined)}
        OnCreated={(Id) => Router.push(WriteHref(Dir, Id))}
      />
    </>
  );
}

export default function Series() {
  return (
    <Suspense>
      <SeriesPage />
    </Suspense>
  );
}
