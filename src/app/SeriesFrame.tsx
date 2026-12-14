"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Fragment, type ReactNode, Suspense, useEffect, useState } from "react";
import { CreateDialog, EmptyState } from "@/Components";
import { CreateChapter, type Manuscript, ReadManuscript, ReferenceHref, WriteHref } from "@/Core";
import { Color } from "@/Design/Tokens";
import { NavigationSidebar, type ReferencePage } from "@/Shell";

/** What a page inside the frame gets: its series, read from disk, and the router to leave it by. */
export type SeriesContext = {
  /** The series folder. */
  Dir: string;
  Data: Manuscript;
  Router: ReturnType<typeof useRouter>;
  Query: ReturnType<typeof useSearchParams>;
  /** Reads the series again, after the page wrote a new file into it. */
  Reload: () => Promise<void>;
};

type Loaded = { Dir: string; Data?: Manuscript; Failure?: string };

type SeriesNavigationProps = {
  Dir: string;
  Data: Manuscript;
  ChapterId?: string;
  Reference?: ReferencePage;
  /** A chapter opens on the writing desk unless the page handles it itself. */
  OnOpenChapter?: (ChapterId: string) => void;
  /** A new chapter opens on the writing desk unless the page handles it itself. */
  OnChapterCreated?: (ChapterId: string) => Promise<void>;
};

/** The navigation sidebar for a series, with the open chapter or series page marked. */
export function SeriesNavigation({
  Dir,
  Data,
  ChapterId,
  Reference,
  OnOpenChapter,
  OnChapterCreated,
}: SeriesNavigationProps) {
  const Router = useRouter();
  const [NewChapterBook, SetNewChapterBook] = useState<ChapterTarget>();
  return (
    <>
      <NavigationSidebar
        Books={Data.Books.map(({ Id, Title, Chapters }) => ({ Id, Title, Chapters }))}
        CurrentChapterId={ChapterId}
        CurrentReference={Reference}
        OnOpenChapter={OnOpenChapter ?? ((Id) => Router.push(WriteHref(Dir, Id)))}
        OnOpenReference={(Page) => Router.push(ReferenceHref(Dir, Page))}
        OnNewChapter={(BookId) => SetNewChapterBook(Data.Books.find((Book) => Book.Id === BookId))}
      />
      <NewChapterDialog
        Book={NewChapterBook}
        OnClose={() => SetNewChapterBook(undefined)}
        OnCreated={async (Id) => {
          if (OnChapterCreated) await OnChapterCreated(Id);
          else Router.push(WriteHref(Dir, Id));
          SetNewChapterBook(undefined);
        }}
      />
    </>
  );
}

/** The book a new chapter goes into. */
export type ChapterTarget = { Id: string; Dir: string };

/** Names a new chapter and writes it at the end of the book; open while a book is given. */
export function NewChapterDialog({
  Book,
  OnClose,
  OnCreated,
}: {
  Book?: ChapterTarget;
  OnClose: () => void;
  OnCreated: (ChapterId: string) => Promise<void> | void;
}) {
  return (
    <CreateDialog
      IsOpen={Book !== undefined}
      OnClose={OnClose}
      Title="New chapter"
      Label="Title"
      ActionLabel="Create chapter"
      OnCreate={async (Title) => {
        if (Book) await OnCreated(await CreateChapter(Book.Dir, Book.Id, Title));
      }}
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

  const Reload = async () => {
    const Data = await ReadManuscript(Dir);
    SetLoaded({ Dir, Data });
  };

  // Keyed by folder, so a page's own state never carries over to another series.
  return <Fragment key={Dir}>{children({ Dir, Data: Current.Data, Router, Query, Reload })}</Fragment>;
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
