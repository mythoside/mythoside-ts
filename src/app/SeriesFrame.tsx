"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Fragment, type ReactNode, Suspense, useEffect, useState } from "react";
import { EmptyState } from "@/Components";
import { type Manuscript, ReadManuscript, ReferenceHref, WriteHref } from "@/Core";
import { Color } from "@/Design/Tokens";
import { NavigationSidebar, type ReferencePage } from "@/Shell";

/** What a page inside the frame gets: its series, read from disk, and ways to move around it. */
export type SeriesContext = {
  /** The series folder. */
  Dir: string;
  Data: Manuscript;
  Router: ReturnType<typeof useRouter>;
  Query: ReturnType<typeof useSearchParams>;
  /**
   * The navigation sidebar, with the open chapter or series page marked. A
   * chapter opens on the writing desk unless the page handles it itself.
   */
  Navigation: (Current: {
    ChapterId?: string;
    Reference?: ReferencePage;
    OnOpenChapter?: (ChapterId: string) => void;
  }) => ReactNode;
};

type Loaded = { Dir: string; Data?: Manuscript; Failure?: string };

/** Centers an empty state on the desk. */
export function CenteredOnDesk({ children }: { children: ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: Color.Desk }}>{children}</div>
  );
}

function Frame({ children }: { children: (Context: SeriesContext) => ReactNode }) {
  const Router = useRouter();
  const Query = useSearchParams();
  const Dir = Query.get("Dir") ?? "";
  const [Loaded, SetLoaded] = useState<Loaded>();

  useEffect(() => {
    if (!Dir) return;
    let IsCurrent = true;
    ReadManuscript(Dir)
      .then((Data) => IsCurrent && SetLoaded({ Dir, Data }))
      .catch((Failure: unknown) => IsCurrent && SetLoaded({ Dir, Failure: String(Failure) }));
    return () => {
      IsCurrent = false;
    };
  }, [Dir]);

  const Current = Loaded?.Dir === Dir ? Loaded : undefined;

  if (!Dir || Current?.Failure !== undefined) {
    return (
      <CenteredOnDesk>
        <EmptyState
          Title="This series couldn't be opened"
          Description={Current?.Failure ?? "No series folder was given."}
          ActionLabel="Back to all series"
          OnAction={() => Router.push("/")}
        />
      </CenteredOnDesk>
    );
  }

  // Nothing is drawn while the folder is read, which takes a moment at most.
  if (!Current?.Data) return <div style={{ minHeight: "100vh", background: Color.Desk }} />;

  const { Data } = Current;
  const Navigation: SeriesContext["Navigation"] = ({ ChapterId, Reference, OnOpenChapter }) => (
    <NavigationSidebar
      Books={Data.Books.map(({ Id, Title, Chapters }) => ({ Id, Title, Chapters }))}
      CurrentChapterId={ChapterId}
      CurrentReference={Reference}
      OnOpenChapter={OnOpenChapter ?? ((Id) => Router.push(WriteHref(Dir, Id)))}
      OnOpenReference={(Page) => Router.push(ReferenceHref(Dir, Page))}
    />
  );

  // Keyed by folder, so a page's own state never carries over to another series.
  return <Fragment key={Dir}>{children({ Dir, Data, Router, Query, Navigation })}</Fragment>;
}

/**
 * Reads the series named by ?Dir= through mythoside-core and hands it to the
 * page, with an empty state when the folder can't be read.
 */
export function SeriesFrame({ children }: { children: (Context: SeriesContext) => ReactNode }) {
  return (
    <Suspense>
      <Frame>{children}</Frame>
    </Suspense>
  );
}
