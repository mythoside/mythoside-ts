"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { EmptyState, ListRow, RowCurrent, SaveState } from "@/Components";
import {
  CharacterFacts,
  CharacterHref,
  type CoreCharacter,
  CountWords,
  type ManuscriptChapter,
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
  WordCountLabel,
  WritingDesk,
} from "@/Shell";
import {
  CenteredOnDesk,
  type ChapterTarget,
  NewChapterDialog,
  type SeriesContext,
  SeriesFrame,
  SeriesNavigation,
} from "../SeriesFrame";

/** Typing pauses this long before the chapter is written to disk. */
const SaveDelayMs = 600;

/** The characters the chapter's front matter lists, with the chosen one's sheet. */
function ChapterCharacters({
  Characters,
  OnOpenPage,
}: {
  Characters: readonly CoreCharacter[];
  OnOpenPage: (CharacterId: string) => void;
}) {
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
        Facts={CharacterFacts(Chosen)}
        Mentions={[]}
        OnOpenPage={() => OnOpenPage(Chosen.id)}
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

function Desk({ Dir, Data, Router, Query, Reload }: SeriesContext) {
  const [ChapterId, SetChapterId] = useState(Query.get("Chapter") ?? undefined);
  const [FirstChapterBook, SetFirstChapterBook] = useState<ChapterTarget>();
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

  // Whatever is still waiting is written when the writer leaves the desk.
  useEffect(() => () => void Flush(), [Flush]);

  const OpenSeries = () => Router.push(SeriesHref(Dir));
  const { SeriesTitle, Books, Characters } = Data;
  const Chapters = Books.flatMap((Book) => Book.Chapters.map((Chapter) => ({ Book, Chapter })));
  const Open = Chapters.find(({ Chapter }) => Chapter.Id === ChapterId) ?? Chapters[0];

  const OpenChapter = (Id: string) => {
    void Flush();
    SetChapterId(Id);
    Router.replace(WriteHref(Dir, Id));
  };

  // A new chapter is read back with the rest of the series before it opens.
  const OpenNewChapter = async (Id: string) => {
    await Reload();
    OpenChapter(Id);
  };

  if (!Open) {
    const FirstBook = Books[0];
    return (
      <CenteredOnDesk>
        {FirstBook ? (
          <EmptyState
            Title="No chapters yet"
            Description={`Begin ${FirstBook.Title} with its first chapter.`}
            ActionLabel="Add the first chapter"
            OnAction={() => SetFirstChapterBook(FirstBook)}
          />
        ) : (
          <EmptyState
            Title="No chapters yet"
            Description="This series has no books to write in yet."
            ActionLabel="Back to the series"
            OnAction={OpenSeries}
          />
        )}
        <NewChapterDialog
          Book={FirstChapterBook}
          OnClose={() => SetFirstChapterBook(undefined)}
          OnCreated={async (Id) => {
            await OpenNewChapter(Id);
            SetFirstChapterBook(undefined);
          }}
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
        <SeriesNavigation
          Dir={Dir}
          Data={Data}
          ChapterId={Chapter.Id}
          OnOpenChapter={OpenChapter}
          OnChapterCreated={OpenNewChapter}
        />
      }
      PanelLabel="Character sheet"
      Panel={
        <ChapterCharacters
          key={Chapter.Id}
          Characters={ChapterCharacterList}
          OnOpenPage={(Id) => Router.push(CharacterHref(Dir, Id))}
        />
      }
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

// The writing desk for the series in ?Dir=, opened at ?Chapter= or at the first chapter.
export default function Write() {
  return <SeriesFrame>{(Context) => <Desk {...Context} />}</SeriesFrame>;
}
