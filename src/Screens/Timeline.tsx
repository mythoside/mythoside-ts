"use client";

import type { CSSProperties, ReactNode } from "react";
import { Button, ButtonVariant, EmptyState, type SaveState } from "@/Components";
import { Color, Layout, Radius, Shadow, Size, Spacing, TabularNumbers, TextStyle, TextStyles } from "@/Design/Tokens";
import { CountLabel, ReferenceDesk } from "@/Shell";

/** One timeline note: something that happens in the series, at a point in its own calendar when one is given. */
export type TimelineNote = {
  Id: string;
  /** The point in the series' calendar, in the writer's own words: "Year 412". Left empty when undated. */
  When?: string;
  /** A finer point within it: "Late Autumn". */
  Season?: string;
  Title: string;
  /** The book the event belongs to, if any. */
  BookTitle?: string;
  Body?: string;
};

type TimelineProps = {
  SeriesTitle: string;
  /** Notes in the series' chronological order; the page keeps the order it is given. */
  Notes: readonly TimelineNote[];
  /** The navigation sidebar, with Timeline marked as the open page. */
  Navigation: ReactNode;
  SaveState: SaveState;
  OnRetrySave?: () => void;
  OnOpenSeries?: () => void;
  OnNewNote?: () => void;
};

const Muted: CSSProperties = { ...TextStyles[TextStyle.LabelMd], color: Color.InkMuted };

/** One row: the date on the left, and the note on a paper card right of the timeline's rule. */
function TimelineRow({ Note }: { Note: TimelineNote }) {
  return (
    <li style={{ display: "grid", gridTemplateColumns: "3fr 9fr", gap: Spacing.Lg, alignItems: "start" }}>
      <div style={{ paddingTop: Spacing.Md, paddingRight: Spacing.Md, textAlign: "right" }}>
        <span style={{ ...TextStyles[TextStyle.BodyMd], ...TabularNumbers, fontWeight: 500, color: Color.Ink }}>
          {Note.When}
        </span>
        {Note.Season && <p style={{ ...Muted, margin: 0 }}>{Note.Season}</p>}
      </div>
      <div style={{ paddingLeft: Spacing.Lg, borderLeft: `${Size.BorderWidth}px solid ${Color.Border}` }}>
        <article
          style={{
            display: "flex",
            flexDirection: "column",
            gap: Spacing.Sm,
            padding: Spacing.Lg,
            background: Color.Paper,
            border: `${Size.BorderWidth}px solid ${Color.Border}`,
            borderRadius: Radius.Lg,
            boxShadow: Shadow.Sheet,
          }}
        >
          <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: Spacing.Md }}>
            <h2 style={{ ...TextStyles[TextStyle.TitleMd], color: Color.Ink, margin: 0 }}>{Note.Title}</h2>
            {Note.BookTitle && (
              <span
                style={{
                  ...Muted,
                  flexShrink: 0,
                  padding: `${Spacing.Xs}px ${Spacing.Sm}px`,
                  background: Color.Stationery,
                  border: `${Size.BorderWidth}px solid ${Color.Border}`,
                  borderRadius: Radius.Sm,
                }}
              >
                {Note.BookTitle}
              </span>
            )}
          </header>
          {Note.Body && (
            <p style={{ ...TextStyles[TextStyle.ProseMd], color: Color.InkMuted, margin: 0 }}>{Note.Body}</p>
          )}
        </article>
      </div>
    </li>
  );
}

/** The series timeline: notes down a single rule, in the order they are given. */
export function Timeline({
  SeriesTitle,
  Notes,
  Navigation,
  SaveState: State,
  OnRetrySave,
  OnOpenSeries,
  OnNewNote,
}: TimelineProps) {
  return (
    <ReferenceDesk
      TopBar={{
        Breadcrumb: [{ Label: SeriesTitle, OnOpen: OnOpenSeries }, { Label: "Timeline" }],
        Summary: CountLabel(Notes.length, "note", "notes"),
        SaveState: State,
        OnRetrySave,
      }}
      Navigation={Navigation}
      ContentWidth={Layout.ReferencePageWidth}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: Spacing.Md }}>
        <div style={{ display: "flex", flexDirection: "column", gap: Spacing.Xs }}>
          <h1 style={{ ...TextStyles[TextStyle.DisplayLg], color: Color.Ink, margin: 0 }}>Timeline</h1>
          <p style={{ ...TextStyles[TextStyle.BodyMd], color: Color.InkMuted, margin: 0 }}>
            Timeline notes across {SeriesTitle}.
          </p>
        </div>
        {Notes.length > 0 && (
          <Button Variant={ButtonVariant.Primary} onClick={OnNewNote}>
            New note
          </Button>
        )}
      </div>

      {Notes.length > 0 ? (
        <ol
          aria-label="Timeline"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: Spacing.Lg,
            listStyle: "none",
            margin: 0,
            padding: 0,
          }}
        >
          {Notes.map((Note) => (
            <TimelineRow key={Note.Id} Note={Note} />
          ))}
        </ol>
      ) : (
        <EmptyState
          Title="No timeline notes yet"
          Description="Add what happens and when, so events across your books stay in order."
          ActionLabel="New note"
          OnAction={OnNewNote}
        />
      )}
    </ReferenceDesk>
  );
}
