"use client";

import type { CSSProperties } from "react";
import { Button, ButtonVariant, Icon, IconName, ListRow } from "@/Components";
import { Surface, SurfaceProvider } from "@/Design/Surface";
import {
  Color,
  FontWeight,
  Layout,
  Radius,
  Shadow,
  Size,
  Spacing,
  TabularNumbers,
  TextStyle,
  TextStyles,
} from "@/Design/Tokens";
import Package from "../../package.json";

/** One entry of the recent series list, read from the writer's files. */
export type RecentSeriesEntry = {
  Id: string;
  Title: string;
  /** Second line, for example "2 books · Edited 2 hours ago". */
  Meta: string;
};

type LandingProps = {
  /** Real entries only; the list is left out when there are none (DESIGN.md › Counts are real). */
  RecentSeries: readonly RecentSeriesEntry[];
  /** Folder that holds the series, shown in the footer once it is known. */
  LibraryPath?: string;
  OnNewSeries?: () => void;
  OnOpenSeriesFolder?: () => void;
  OnOpenRecentSeries?: (Id: string) => void;
};

const Muted: CSSProperties = { ...TextStyles[TextStyle.LabelMd], color: Color.InkMuted };

/** The start screen: a stationery sheet centered on the desk (DESIGN.md › Layout & Spacing). */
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
        padding: Spacing.Xl,
        background: Color.Desk,
      }}
    >
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ display: "flex", alignItems: "center", gap: Spacing.Sm }}>
          <Icon Name={IconName.BookOpen} Dimension={Size.IconMd} Tint={Color.InkMuted} />
          <span style={{ ...TextStyles[TextStyle.BodyMd], fontWeight: FontWeight.Medium }}>Mythos</span>
        </span>
        <span style={Muted}>Local manuscripts</span>
      </header>

      <main
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: `${Spacing.Xxl}px 0`,
        }}
      >
        <section
          aria-labelledby="LandingHeading"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: Spacing.Xl,
            width: "100%",
            maxWidth: Layout.LandingSheetWidth,
            padding: Spacing.Xl,
            background: Color.Stationery,
            border: `${Size.BorderWidth}px solid ${Color.Border}`,
            borderRadius: Radius.Lg,
            boxShadow: Shadow.Sheet,
          }}
        >
          <SurfaceProvider Value={Surface.Stationery}>
            <div style={{ display: "flex", flexDirection: "column", gap: Spacing.Xs }}>
              <h1 id="LandingHeading" style={{ ...TextStyles[TextStyle.DisplayLg], margin: 0 }}>
                Your writing desk
              </h1>
              <p style={{ ...TextStyles[TextStyle.BodyMd], margin: 0, color: Color.InkMuted }}>
                Open a series folder on your disk or start a new multi-book manuscript.
              </p>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: Spacing.Md }}>
              <Button Variant={ButtonVariant.Primary} onClick={OnNewSeries}>
                New series
              </Button>
              <Button
                Icon={<Icon Name={IconName.FolderOpen} Dimension={Size.IconMd} Tint={Color.InkMuted} />}
                onClick={OnOpenSeriesFolder}
              >
                Open series folder
              </Button>
            </div>

            {RecentSeries.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: Spacing.Sm }}>
                <h2 style={{ ...Muted, margin: 0 }}>Recent series</h2>
                <div
                  style={{
                    padding: Spacing.Sm,
                    background: Color.Paper,
                    border: `${Size.BorderWidth}px solid ${Color.Border}`,
                    borderRadius: Radius.Lg,
                  }}
                >
                  <SurfaceProvider Value={Surface.Paper}>
                    <ul
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: Spacing.Xs,
                        margin: 0,
                        padding: 0,
                        listStyle: "none",
                      }}
                    >
                      {RecentSeries.map((Series) => (
                        <li key={Series.Id}>
                          <ListRow
                            Title={Series.Title}
                            Meta={Series.Meta}
                            OnOpen={OnOpenRecentSeries && (() => OnOpenRecentSeries(Series.Id))}
                          />
                        </li>
                      ))}
                    </ul>
                  </SurfaceProvider>
                </div>
              </div>
            )}
          </SurfaceProvider>
        </section>
      </main>

      <footer style={{ ...Muted, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span>{LibraryPath}</span>
        <span style={TabularNumbers}>Version {Package.version}</span>
      </footer>
    </div>
  );
}
