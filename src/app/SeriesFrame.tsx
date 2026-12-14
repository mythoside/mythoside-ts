"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Fragment, type ReactNode, Suspense, useEffect, useState } from "react";
import { EmptyState } from "@/Components";
import { type Manuscript, ReadManuscript, ReferenceHref, WriteHref } from "@/Core";
import { Color } from "@/Design/Tokens";
import { NavigationSidebar, type ReferencePage } from "@/Shell";

/** What a page inside the frame gets: its series, read from disk, and the router to leave it by. */
export type SeriesContext = {
  /** The series folder. */
  Dir: string;
  Data: Manuscript;
  Router: ReturnType<typeof useRouter>;
  Query: ReturnType<typeof useSearchParams>;
};

type Loaded = { Dir: string; Data?: Manuscript; Failure?: string };

type SeriesNavigationProps = {
  Dir: string;
  Data: Manuscript;
  ChapterId?: string;
  Reference?: ReferencePage;
  /** A chapter opens on the writing desk unless the page handles it itself. */
  OnOpenChapter?: (ChapterId: string) => void;
};

/** The navigation sidebar for a series, with the open chapter or series page marked. */
export function SeriesNavigation({ Dir, Data, ChapterId, Reference, OnOpenChapter }: SeriesNavigationProps) {
  const Router = useRouter();
  return (
    <NavigationSidebar
      Books={Data.Books.map(({ Id, Title, Chapters }) => ({ Id, Title, Chapters }))}
      CurrentChapterId={ChapterId}
      CurrentReference={Reference}
      OnOpenChapter={OnOpenChapter ?? ((Id) => Router.push(WriteHref(Dir, Id)))}
      OnOpenReference={(Page) => Router.push(ReferenceHref(Dir, Page))}
    />
  );
}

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

  // Keyed by folder, so a page's own state never carries over to another series.
  return <Fragment key={Dir}>{children({ Dir, Data: Current.Data, Router, Query })}</Fragment>;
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
