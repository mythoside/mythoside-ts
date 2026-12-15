"use client";

import type { CSSProperties } from "react";
import { Button, ButtonVariant, Icon, IconName, ShelfCover } from "@/Components";
import { FocusRing } from "@/Design/Interaction";
import { Color, Layout, Radius, Size, Spacing, TabularNumbers, TextStyle, TextStyles } from "@/Design/Tokens";
import { useInteraction } from "@/Hooks/useInteraction";
import Package from "../../package.json";

/** One entry of the recent series list, read from the writer's files. */
export type RecentSeriesEntry = {
  Id: string;
  Title: string;
  /** Second line, for example "2 books · Edited 2 hours ago". */
  Meta: string;
};

type LandingProps = {
  /** Real entries only; with none the shelf holds just the new-series place (DESIGN.md › Counts are real). */
  RecentSeries: readonly RecentSeriesEntry[];
  /** Folder that holds the series, shown in the footer once it is known. */
  LibraryPath?: string;
  OnNewSeries?: () => void;
  OnOpenSeriesFolder?: () => void;
  OnOpenRecentSeries?: (Id: string) => void;
};

const Muted: CSSProperties = { ...TextStyles[TextStyle.LabelMd], color: Color.InkMuted };

/** The empty place at the end of the shelf, where a new series goes. */
function NewSeriesSlot({ OnNewSeries }: { OnNewSeries?: () => void }) {
  const { IsHovered, IsFocusVisible, Handlers } = useInteraction();

  return (
    <button
      type="button"
      {...Handlers}
      onClick={OnNewSeries}
      style={{
        ...TextStyles[TextStyle.LabelMd],
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: Spacing.Sm,
        flexShrink: 0,
        width: Size.CardCoverWidth,
        height: Size.CardCoverHeight + Spacing.Xxl,
        background: IsHovered ? Color.HoverRow : "transparent",
        color: Color.InkMuted,
        border: `${Size.BorderWidth}px dashed ${Color.BorderControl}`,
        borderRadius: Radius.Sm,
        cursor: "pointer",
        ...FocusRing(IsFocusVisible),
      }}
    >
      <Icon Name={IconName.Plus} Dimension={Size.IconMd} />
      New series
    </button>
  );
}

/**
 * The start screen (DESIGN.md › Components › Landing): the library's welcome on
 * the left and the writer's series as cloth covers on a shelf on the right.
 */
export function Landing({
  RecentSeries,
  LibraryPath,
  OnNewSeries,
  OnOpenSeriesFolder,
  OnOpenRecentSeries,
}: LandingProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        minHeight: "100vh",
        padding: `${Spacing.Xl}px ${Spacing.Xxl}px`,
        background: Color.Desk,
      }}
    >
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ display: "flex", alignItems: "center", gap: Spacing.Sm }}>
          <Icon Name={IconName.BookOpen} Dimension={Size.IconMd} Tint={Color.Accent} />
          <span style={{ ...TextStyles[TextStyle.HeadlineMd], color: Color.Ink }}>Mythos</span>
        </span>
        <span style={Muted}>Local manuscripts</span>
      </header>

      <main
        style={{
          flex: 1,
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: Spacing.Xxxl,
          padding: `${Spacing.Xxl}px 0`,
        }}
      >
        <section
          aria-labelledby="LandingHeading"
          style={{
            flex: `1 1 ${Layout.LandingIntroWidth}px`,
            display: "flex",
            flexDirection: "column",
            gap: Spacing.Lg,
            maxWidth: Layout.LandingIntroWidth,
          }}
        >
          <p style={{ ...TextStyles[TextStyle.Eyebrow], color: Color.Accent, margin: 0 }}>Your library</p>
          <h1 id="LandingHeading" style={{ ...TextStyles[TextStyle.DisplayXl], color: Color.Ink, margin: 0 }}>
            Your writing desk
          </h1>
          <p style={{ ...TextStyles[TextStyle.ProseLg], fontStyle: "italic", color: Color.InkMuted, margin: 0 }}>
            Open a series folder on your disk or start a new multi-book manuscript.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: Spacing.Sm }}>
            <Button Variant={ButtonVariant.Primary} IsLarge Icon={<Icon Name={IconName.Plus} />} onClick={OnNewSeries}>
              New series
            </Button>
            <Button IsLarge Icon={<Icon Name={IconName.FolderOpen} Tint={Color.InkMuted} />} onClick={OnOpenSeriesFolder}>
              Open series folder
            </Button>
          </div>
        </section>

        <section
          aria-labelledby="ShelfHeading"
          style={{ flex: `1 1 ${Layout.LandingShelfWidth}px`, display: "flex", flexDirection: "column", gap: Spacing.Md }}
        >
          <h2 id="ShelfHeading" style={{ ...Muted, margin: 0 }}>
            {RecentSeries.length > 0 ? "Recent series" : "No series on this shelf yet"}
          </h2>
          <ul
            style={{
              display: "flex",
              alignItems: "flex-end",
              gap: Spacing.Lg,
              minHeight: Size.ShelfCoverHeight + Spacing.Md,
              margin: 0,
              padding: `0 ${Spacing.Sm}px`,
              listStyle: "none",
              overflowX: "auto",
              borderBottom: `${Size.ShelfThickness}px solid ${Color.BorderEmphasized}`,
            }}
          >
            {RecentSeries.map((Series, Index) => (
              <li key={Series.Id}>
                <ShelfCover
                  Title={Series.Title}
                  Meta={Series.Meta.split(" · ")}
                  Index={Index}
                  OnOpen={OnOpenRecentSeries && (() => OnOpenRecentSeries(Series.Id))}
                />
              </li>
            ))}
            <li>
              <NewSeriesSlot OnNewSeries={OnNewSeries} />
            </li>
          </ul>
        </section>
      </main>

      <footer style={{ ...Muted, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span>{LibraryPath}</span>
        <span style={TabularNumbers}>Version {Package.version}</span>
      </footer>
    </div>
  );
}
