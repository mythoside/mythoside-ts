"use client";

import type { CSSProperties, ReactNode } from "react";
import type { SaveState } from "@/Components";
import { Surface, SurfaceProvider } from "@/Design/Surface";
import {
  Color,
  Layout,
  Measure,
  Radius,
  Shadow,
  Size,
  Spacing,
  TabularNumbers,
  TextStyle,
  TextStyles,
} from "@/Design/Tokens";
import { BookLabel, type CharacterFact, CountLabel, FactList, MentionCard, ReferenceDesk } from "@/Shell";

/** One chapter the character appears in, with the sentence they first appear in there. */
export type ChapterMention = {
  ChapterId: string;
  /** "1 · Saltlight" */
  Chapter: string;
  Excerpt: string;
};

/** A book's mentions; books keep their place in the series for "Book I". */
export type BookMentions = {
  BookId: string;
  /** Zero-based position of the book in the series. */
  BookIndex: number;
  BookTitle: string;
  Mentions: readonly ChapterMention[];
};

type CharacterProps = {
  SeriesTitle: string;
  Name: string;
  Role?: string;
  Biography?: string;
  Facts: readonly CharacterFact[];
  /** Books in reading order, each with at least one mention. */
  MentionsByBook: readonly BookMentions[];
  /** The navigation sidebar, with Characters marked as the open page. */
  Navigation: ReactNode;
  SaveState: SaveState;
  OnRetrySave?: () => void;
  OnOpenSeries?: () => void;
  OnOpenCharacters?: () => void;
  OnOpenMention?: (BookId: string, ChapterId: string) => void;
};

const Muted: CSSProperties = { ...TextStyles[TextStyle.LabelMd], color: Color.InkMuted };

/** "5 mentions across 2 books" */
function MentionSummary(MentionsByBook: readonly BookMentions[]): string {
  const Total = MentionsByBook.reduce((Sum, Book) => Sum + Book.Mentions.length, 0);
  const Mentions = CountLabel(Total, "mention", "mentions");
  return Total === 0 ? Mentions : `${Mentions} across ${CountLabel(MentionsByBook.length, "book", "books")}`;
}

/** A single character's page: a paper dossier, then the chapters they appear in, grouped by book. */
export function Character({
  SeriesTitle,
  Name,
  Role,
  Biography,
  Facts,
  MentionsByBook,
  Navigation,
  SaveState: State,
  OnRetrySave,
  OnOpenSeries,
  OnOpenCharacters,
  OnOpenMention,
}: CharacterProps) {
  const HasFacts = Facts.length > 0;

  return (
    <ReferenceDesk
      TopBar={{
        Breadcrumb: [
          { Label: SeriesTitle, OnOpen: OnOpenSeries },
          { Label: "Characters", OnOpen: OnOpenCharacters },
          { Label: Name },
        ],
        Summary: MentionSummary(MentionsByBook),
        SaveState: State,
        OnRetrySave,
      }}
      Navigation={Navigation}
      ContentWidth={Layout.CharacterPageWidth}
    >
      <section
        aria-label={`${Name}, character sheet`}
        style={{
          display: "grid",
          gridTemplateColumns: HasFacts ? "7fr 5fr" : "1fr",
          alignItems: "start",
          gap: Spacing.Xl,
          padding: Spacing.Xl,
          background: Color.Paper,
          border: `${Size.BorderWidth}px solid ${Color.Border}`,
          borderRadius: Radius.Lg,
          boxShadow: Shadow.Sheet,
        }}
      >
        <SurfaceProvider Value={Surface.Paper}>
          <div style={{ display: "flex", flexDirection: "column", gap: Spacing.Md }}>
            <div style={{ display: "flex", flexDirection: "column", gap: Spacing.Xs }}>
              <h1 style={{ ...TextStyles[TextStyle.DisplayLg], color: Color.Ink, margin: 0 }}>{Name}</h1>
              {Role && <p style={{ ...TextStyles[TextStyle.TitleMd], color: Color.InkMuted, margin: 0 }}>{Role}</p>}
            </div>
            {Biography && (
              <p style={{ ...TextStyles[TextStyle.ProseLg], color: Color.Ink, margin: 0, maxWidth: Measure.Prose }}>
                {Biography}
              </p>
            )}
          </div>
          {HasFacts && <FactList Facts={Facts} Fill={Surface.Stationery} />}
        </SurfaceProvider>
      </section>

      <section aria-labelledby="MentionsHeading" style={{ display: "flex", flexDirection: "column", gap: Spacing.Lg }}>
        <h2 id="MentionsHeading" style={{ ...TextStyles[TextStyle.HeadlineMd], color: Color.Ink, margin: 0 }}>
          Mentioned in
        </h2>
        {MentionsByBook.length === 0 && (
          <p style={{ ...TextStyles[TextStyle.BodyMd], color: Color.InkMuted, margin: 0 }}>
            {Name} isn’t mentioned in any chapter yet.
          </p>
        )}
        {MentionsByBook.map((Book) => (
          <div key={Book.BookId} style={{ display: "flex", flexDirection: "column", gap: Spacing.Sm }}>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
                gap: Spacing.Md,
                paddingBottom: Spacing.Xs,
                borderBottom: `${Size.BorderWidth}px solid ${Color.Border}`,
              }}
            >
              <h3 style={{ ...TextStyles[TextStyle.TitleMd], color: Color.Ink, margin: 0 }}>
                {BookLabel(Book.BookIndex, Book.BookTitle)}
              </h3>
              <span style={{ ...Muted, ...TabularNumbers }}>
                {CountLabel(Book.Mentions.length, "chapter", "chapters")}
              </span>
            </div>
            {Book.Mentions.map((Mention) => (
              <MentionCard
                key={Mention.ChapterId}
                Chapter={Mention.Chapter}
                Excerpt={Mention.Excerpt}
                IsRoomy
                OnOpen={OnOpenMention && (() => OnOpenMention(Book.BookId, Mention.ChapterId))}
              />
            ))}
          </div>
        ))}
      </section>
    </ReferenceDesk>
  );
}
