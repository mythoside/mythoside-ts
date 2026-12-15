"use client";

import type { CSSProperties, ReactNode } from "react";
import { Button, ButtonVariant, Card, CardCover, EmptyState, Icon, IconName, type SaveState } from "@/Components";
import { FocusRing } from "@/Design/Interaction";
import { Surface, SurfaceProvider } from "@/Design/Surface";
import {
  Color,
  FontWeight,
  Layout,
  Radius,
  Size,
  Spacing,
  TabularNumbers,
  TextStyle,
  TextStyles,
} from "@/Design/Tokens";
import { useInteraction } from "@/Hooks/useInteraction";
import { CountLabel, ReferencePage, RomanNumeral, TopBar, TotalWordCountLabel, WordCountLabel } from "@/Shell";

/** One book of the series, as its card shows it. */
export type OverviewBook = {
  Id: string;
  Title: string;
  ChapterCount: number;
  WordCount: number;
  Synopsis?: string;
  /** Already relative, for example "2 hours ago". */
  LastEdited?: string;
  /** The chapter the card's link opens: where the writer left off. */
  ResumeChapter?: { Id: string; Label: string };
};

type SeriesOverviewProps = {
  Title: string;
  Description?: string;
  /** Books in reading order. With none, the screen shows the empty state. */
  Books: readonly OverviewBook[];
  /** Entries on each reference page. */
  ReferenceCounts: Readonly<Record<ReferencePage, number>>;
  SaveState: SaveState;
  OnRetrySave?: () => void;
  OnOpenAllSeries?: () => void;
  OnContinueWriting?: () => void;
  OnNewBook?: () => void;
  /** Offered on the card of a book that has no chapters yet. */
  OnNewChapter?: (BookId: string) => void;
  OnOpenChapter?: (BookId: string, ChapterId: string) => void;
  OnOpenReference?: (Page: ReferencePage) => void;
};

/** Shown under the title of a new series that has no description of its own yet. */
const NewSeriesDescription = "A new manuscript folder on your disk, ready for its first volume.";

const Muted: CSSProperties = { ...TextStyles[TextStyle.LabelMd], color: Color.InkMuted };

const SectionStyle: CSSProperties = { display: "flex", flexDirection: "column", gap: Spacing.Md };

/** Read by screen readers, hidden on screen. */
const VisuallyHidden: CSSProperties = {
  position: "absolute",
  width: 1,
  height: 1,
  overflow: "hidden",
  clipPath: "inset(50%)",
  whiteSpace: "nowrap",
};

const HeadingStyle: CSSProperties = { ...TextStyles[TextStyle.HeadlineMd], color: Color.Ink, margin: 0 };

const References: readonly {
  Page: ReferencePage;
  Title: string;
  Summary: string;
  Icon: IconName;
  Count: (Count: number) => string;
}[] = [
  {
    Page: ReferencePage.Characters,
    Title: "Characters",
    Summary: "Biographies, affiliations, and chapter mentions across books.",
    Icon: IconName.User,
    Count: (Count) => CountLabel(Count, "entry", "entries"),
  },
  {
    Page: ReferencePage.Locations,
    Title: "Locations",
    Summary: "Regions, keeps, and landmarks linked to scenes.",
    Icon: IconName.Compass,
    Count: (Count) => CountLabel(Count, "place", "places"),
  },
  {
    Page: ReferencePage.Timeline,
    Title: "Timeline",
    Summary: "Chronology of events and seasons across the books.",
    Icon: IconName.Clock,
    Count: (Count) => CountLabel(Count, "note", "notes"),
  },
];

/** A quiet text link: `label-md` gilt at weight 500, underlined on hover. */
function TextLink({ OnOpen, children }: { OnOpen?: () => void; children: ReactNode }) {
  const { IsHovered, IsFocusVisible, Handlers } = useInteraction();

  return (
    <button
      type="button"
      {...Handlers}
      onClick={OnOpen}
      style={{
        ...TextStyles[TextStyle.LabelMd],
        fontWeight: FontWeight.Medium,
        padding: 0,
        background: "transparent",
        border: "none",
        borderRadius: Radius.Sm,
        color: Color.Accent,
        cursor: "pointer",
        textDecoration: IsHovered ? "underline" : "none",
        textUnderlineOffset: Spacing.Xs,
        ...FocusRing(IsFocusVisible),
      }}
    >
      {children}
    </button>
  );
}

/** card-action: a stationery card whose action is the link in its footer. */
function BookCard({
  Book,
  Index,
  OnOpenChapter,
  OnNewChapter,
}: {
  Book: OverviewBook;
  Index: number;
  OnOpenChapter?: (BookId: string, ChapterId: string) => void;
  OnNewChapter?: (BookId: string) => void;
}) {
  const Resume = Book.ResumeChapter;
  const OffersFirstChapter = Book.ChapterCount === 0 && OnNewChapter !== undefined;
  const HasFooter = Book.LastEdited !== undefined || Resume !== undefined || OffersFirstChapter;

  return (
    <article
      style={{
        display: "flex",
        gap: Spacing.Lg,
        padding: Spacing.Lg,
        background: Color.Stationery,
        border: `${Size.BorderWidth}px solid ${Color.Border}`,
        borderRadius: Radius.Lg,
      }}
    >
      <CardCover Title={Book.Title} Numeral={RomanNumeral(Index)} Index={Index} />
      <SurfaceProvider Value={Surface.Stationery}>
        <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: Spacing.Sm }}>
          <h3 style={{ ...TextStyles[TextStyle.HeadlineMd], color: Color.Ink, margin: 0 }}>
            <span style={VisuallyHidden}>{`Book ${RomanNumeral(Index)}: `}</span>
            {Book.Title}
          </h3>
          <span style={{ ...Muted, ...TabularNumbers }}>
            {CountLabel(Book.ChapterCount, "chapter", "chapters")} · {CountLabel(Book.WordCount, "word", "words")}
          </span>
          {Book.Synopsis && (
            <p style={{ ...TextStyles[TextStyle.ProseMd], color: Color.InkMuted, margin: 0 }}>{Book.Synopsis}</p>
          )}
          {HasFooter && (
            <footer
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: Spacing.Md,
                marginTop: "auto",
                paddingTop: Spacing.Sm,
                borderTop: `${Size.BorderWidth}px solid ${Color.Border}`,
              }}
            >
              <span style={Muted}>{Book.LastEdited && `Last edited ${Book.LastEdited}`}</span>
              {Resume && (
                <TextLink OnOpen={OnOpenChapter && (() => OnOpenChapter(Book.Id, Resume.Id))}>
                  Open {Resume.Label}
                </TextLink>
              )}
              {OffersFirstChapter && <TextLink OnOpen={() => OnNewChapter(Book.Id)}>Add the first chapter</TextLink>}
            </footer>
          )}
        </div>
      </SurfaceProvider>
    </article>
  );
}

/** card-interactive on paper: one series reference page and how many entries it holds. */
function ReferenceCard({
  Reference,
  Count,
  OnOpen,
}: {
  Reference: (typeof References)[number];
  Count: number;
  OnOpen?: () => void;
}) {
  return (
    <Card IsElevated OnOpen={OnOpen}>
      <span style={{ display: "flex", flexDirection: "column", gap: Spacing.Sm }}>
        <span style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: Spacing.Md }}>
          <span style={{ ...TextStyles[TextStyle.DisplayLg], ...TabularNumbers, color: Color.Accent }}>{Count}</span>
          <Icon Name={Reference.Icon} Dimension={Size.IconMd} Tint={Color.InkMuted} />
        </span>
        <span style={{ ...TextStyles[TextStyle.TitleMd], fontWeight: FontWeight.Semibold, color: Color.Ink }}>
          {Reference.Title}
          <span style={VisuallyHidden}>{`, ${Reference.Count(Count)}`}</span>
        </span>
        <span style={{ ...TextStyles[TextStyle.BodyMd], color: Color.InkMuted }}>{Reference.Summary}</span>
      </span>
    </Card>
  );
}

/**
 * The series overview: the series title, its books in reading order as
 * stationery cards, and paper cards for the series reference pages. A series
 * with no books shows a single empty state instead.
 */
export function SeriesOverview({
  Title,
  Description,
  Books,
  ReferenceCounts,
  SaveState: State,
  OnRetrySave,
  OnOpenAllSeries,
  OnContinueWriting,
  OnNewBook,
  OnNewChapter,
  OnOpenChapter,
  OnOpenReference,
}: SeriesOverviewProps) {
  const HasBooks = Books.length > 0;
  const TotalWords = Books.reduce((Sum, Book) => Sum + Book.WordCount, 0);
  const Intro = Description ?? (HasBooks ? undefined : NewSeriesDescription);

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", background: Color.Desk }}>
      <TopBar
        Breadcrumb={[
          {
            Label: "All series",
            OnOpen: OnOpenAllSeries,
            Icon: <Icon Name={IconName.BookOpen} />,
          },
          { Label: Title },
        ]}
        Summary={HasBooks ? TotalWordCountLabel(TotalWords) : WordCountLabel(0)}
        SaveState={State}
        OnRetrySave={OnRetrySave}
      />
      <main
        style={{
          display: "flex",
          flexDirection: "column",
          gap: Spacing.Xxl,
          width: "100%",
          maxWidth: Layout.SeriesOverviewWidth,
          margin: "0 auto",
          padding: `${Spacing.Xxl}px ${Spacing.Xl}px`,
        }}
      >
        <section
          style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: Spacing.Xl }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: Spacing.Md, maxWidth: Layout.SeriesIntroWidth }}>
            <p style={{ ...TextStyles[TextStyle.Eyebrow], color: Color.Accent, margin: 0 }}>
              {HasBooks ? `Series · ${CountLabel(Books.length, "book", "books")}` : "New series"}
            </p>
            <h1 style={{ ...TextStyles[TextStyle.DisplayXl], color: Color.Ink, margin: 0 }}>{Title}</h1>
            {Intro && (
              <p style={{ ...TextStyles[TextStyle.ProseLg], fontStyle: "italic", color: Color.InkMuted, margin: 0 }}>
                {Intro}
              </p>
            )}
          </div>
          {HasBooks && (
            <Button Variant={ButtonVariant.Primary} IsLarge onClick={OnContinueWriting}>
              Continue writing
            </Button>
          )}
        </section>

        {HasBooks ? (
          <>
            <section aria-labelledby="BooksHeading" style={SectionStyle}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <h2 id="BooksHeading" style={HeadingStyle}>
                  Books in reading order
                </h2>
                <Button Icon={<Icon Name={IconName.Plus} />} onClick={OnNewBook}>
                  New book
                </Button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: Spacing.Lg }}>
                {Books.map((Book, Index) => (
                  <BookCard
                    key={Book.Id}
                    Book={Book}
                    Index={Index}
                    OnOpenChapter={OnOpenChapter}
                    OnNewChapter={OnNewChapter}
                  />
                ))}
              </div>
            </section>

            <section aria-labelledby="ReferenceHeading" style={SectionStyle}>
              <h2 id="ReferenceHeading" style={HeadingStyle}>
                Series reference
              </h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: Spacing.Lg }}>
                {References.map((Reference) => (
                  <ReferenceCard
                    key={Reference.Page}
                    Reference={Reference}
                    Count={ReferenceCounts[Reference.Page]}
                    OnOpen={OnOpenReference && (() => OnOpenReference(Reference.Page))}
                  />
                ))}
              </div>
            </section>
          </>
        ) : (
          <EmptyState
            Title="No books yet"
            Description="Begin by creating the first volume in reading order. Characters, locations, and timeline notes can be added as you write."
            ActionLabel="Add the first book"
            OnAction={OnNewBook}
          />
        )}
      </main>
    </div>
  );
}
