"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { type ReactNode, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { EmptyState, ListRow, RowCurrent, SaveState } from "@/Components";
import {
  type CoreCharacter,
  CountWords,
  type Manuscript,
  type ManuscriptChapter,
  ReadManuscript,
  SaveChapterContent,
  SeriesHref,
  WriteHref,
} from "@/Core";
import { Color, TextStyle, TextStyles } from "@/Design/Tokens";
import {
  BookLabel,
  ChapterLabel,
  CharacterSummary,
  ManuscriptEditor,
  ManuscriptSheet,
  NavigationSidebar,
  WordCountLabel,
  WritingDesk,
} from "@/Shell";

/** Typing pauses this long before the chapter is written to disk. */
const SaveDelayMs = 600;

type Loaded = { Dir: string; Data?: Manuscript; Failure?: string };

function CenteredOnDesk({ children }: { children: ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: Color.Desk }}>{children}</div>
  );
}

/** The characters the chapter's front matter lists, with the chosen one's sheet. */
function ChapterCharacters({ Characters }: { Characters: readonly CoreCharacter[] }) {
  const [ChosenId, SetChosenId] = useState<string>();
  const Chosen = Characters.find((Character) => Character.id === ChosenId) ?? Characters[0];

  if (!Chosen) {
    return (
      <p style={{ ...TextStyles[TextStyle.BodyMd], margin: 0, color: Color.InkMuted }}>
        No characters are listed for this chapter yet.
      </p>
    );
  }

  return (
    <>
      <CharacterSummary
        Caption="In this chapter"
        Name={Chosen.name}
        Role={Chosen.role || undefined}
        Biography={Chosen.bio || undefined}
        Facts={Object.entries(Chosen.attributes).map(([Label, Value]) => ({ Label, Value }))}
        Mentions={[]}
      />
      {Characters.length > 1 && (
        <div>
          {Characters.map((Character) => (
            <ListRow
              key={Character.id}
              Title={Character.name}
              Meta={Character.role || undefined}
              Current={Character.id === Chosen.id ? RowCurrent.Selected : undefined}
              OnOpen={() => SetChosenId(Character.id)}
            />
          ))}
        </div>
      )}
    </>
  );
}

// The series folder and the chapter come in the query (?Dir=…&Chapter=…),
// because a static export has no dynamic routes for paths unknown at build time.
function WritePage() {
  const Router = useRouter();
  const Query = useSearchParams();
  const Dir = Query.get("Dir") ?? "";
  const [Loaded, SetLoaded] = useState<Loaded>();
  const [ChapterId, SetChapterId] = useState(Query.get("Chapter") ?? undefined);
  // Text typed in this visit, by chapter id; it wins over what was read from disk.
  const [Drafts, SetDrafts] = useState<Record<string, string>>({});
  const [Save, SetSave] = useState(SaveState.Saved);

  // Unsaved text by chapter file. Saves run one at a time; a save that fails
  // puts its text back so the next attempt writes it.
  const Pending = useRef(new Map<string, string>());
  const Timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const IsSaving = useRef(false);

  const Flush = useCallback(async () => {
    clearTimeout(Timer.current);
    if (IsSaving.current) return;
    IsSaving.current = true;
    try {
      for (let Next = Pending.current.entries().next(); !Next.done; Next = Pending.current.entries().next()) {
        const [Path, Content] = Next.value;
        Pending.current.delete(Path);
        try {
          await SaveChapterContent(Path, Content);
        } catch (Failure: unknown) {
          if (!Pending.current.has(Path)) Pending.current.set(Path, Content);
          console.error("Saving the chapter failed:", Failure);
          SetSave(SaveState.Failed);
          return;
        }
      }
      SetSave(SaveState.Saved);
    } finally {
      IsSaving.current = false;
    }
  }, []);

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

  // Whatever is still waiting is written when the writer leaves the desk.
  useEffect(() => () => void Flush(), [Flush]);

  const OpenSeries = () => Router.push(SeriesHref(Dir));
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

  const { SeriesTitle, Books, Characters } = Current.Data;
  const Chapters = Books.flatMap((Book) => Book.Chapters.map((Chapter) => ({ Book, Chapter })));
  const Open = Chapters.find(({ Chapter }) => Chapter.Id === ChapterId) ?? Chapters[0];

  if (!Open) {
    return (
      <CenteredOnDesk>
        <EmptyState
          Title="No chapters yet"
          Description="This series has no chapters to write in yet."
          ActionLabel="Back to the series"
          OnAction={OpenSeries}
        />
      </CenteredOnDesk>
    );
  }

  const { Book, Chapter } = Open;
  const Text = Drafts[Chapter.Id] ?? Chapter.Content;

  const Edit = (Target: ManuscriptChapter, Value: string) => {
    SetDrafts((Previous) => ({ ...Previous, [Target.Id]: Value }));
    Pending.current.set(Target.Path, Value);
    SetSave(SaveState.Saving);
    clearTimeout(Timer.current);
    Timer.current = setTimeout(() => void Flush(), SaveDelayMs);
  };

  const OpenChapter = (Id: string) => {
    void Flush();
    SetChapterId(Id);
    Router.replace(WriteHref(Dir, Id));
  };

  const ChapterCharacterList = Chapter.CharacterIds.flatMap(
    (Id) => Characters.find((Character) => Character.id === Id) ?? [],
  );

  return (
    <WritingDesk
      TopBar={{
        Breadcrumb: [
          { Label: SeriesTitle, OnOpen: OpenSeries },
          { Label: Book.Title, OnOpen: OpenSeries },
          { Label: ChapterLabel(Chapter) },
        ],
        Summary: WordCountLabel(CountWords(Text)),
        SaveState: Save,
        OnRetrySave: () => void Flush(),
      }}
      Navigation={
        <NavigationSidebar
          Books={Books.map(({ Id, Title, Chapters: Entries }) => ({ Id, Title, Chapters: Entries }))}
          CurrentChapterId={Chapter.Id}
          OnOpenChapter={OpenChapter}
        />
      }
      PanelLabel="Character sheet"
      Panel={<ChapterCharacters key={Chapter.Id} Characters={ChapterCharacterList} />}
    >
      <ManuscriptSheet BookLabel={BookLabel(Book.Index, Book.Title)} Title={ChapterLabel(Chapter)}>
        <ManuscriptEditor
          key={Chapter.Id}
          Value={Text}
          Label={ChapterLabel(Chapter)}
          OnChange={(Value) => Edit(Chapter, Value)}
          OnBlur={() => void Flush()}
        />
      </ManuscriptSheet>
    </WritingDesk>
  );
}

export default function Write() {
  return (
    <Suspense>
      <WritePage />
    </Suspense>
  );
}
