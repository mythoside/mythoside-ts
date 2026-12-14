"use client";

import { Icon, IconName, ListRow, RowCurrent } from "@/Components";
import { Surface, SurfaceProvider } from "@/Design/Surface";
import { Color, Layout, Size, Spacing, TabularNumbers, TextStyle, TextStyles } from "@/Design/Tokens";
import { type BookEntry, ChapterLabel, ReferencePage } from "./Types";

type NavigationSidebarProps = {
  Books: readonly BookEntry[];
  CurrentChapterId?: string;
  CurrentReference?: ReferencePage;
  OnOpenChapter?: (ChapterId: string) => void;
  OnOpenReference?: (Page: ReferencePage) => void;
  /** Adds a "New chapter" row under each book's chapters. */
  OnNewChapter?: (BookId: string) => void;
};

const References: readonly { Page: ReferencePage; Label: string; Icon: IconName }[] = [
  { Page: ReferencePage.Characters, Label: "Characters", Icon: IconName.User },
  { Page: ReferencePage.Locations, Label: "Locations", Icon: IconName.Compass },
  { Page: ReferencePage.Timeline, Label: "Timeline", Icon: IconName.Clock },
];

const ListStyle = {
  display: "flex",
  flexDirection: "column",
  gap: Spacing.Xs,
  margin: 0,
  padding: 0,
  listStyle: "none",
} as const;

const Muted = { ...TextStyles[TextStyle.LabelMd], color: Color.InkMuted };

/**
 * The stationery sidebar: each book's chapters under its title and chapter count,
 * with an optional "New chapter" row, then the series-wide reference pages
 * (DESIGN.md › Navigation tree).
 */
export function NavigationSidebar({
  Books,
  CurrentChapterId,
  CurrentReference,
  OnOpenChapter,
  OnOpenReference,
  OnNewChapter,
}: NavigationSidebarProps) {
  return (
    <aside
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: Spacing.Xl,
        width: Layout.NavWidth,
        flexShrink: 0,
        padding: Spacing.Md,
        overflowY: "auto",
        background: Color.Stationery,
        borderRight: `${Size.BorderWidth}px solid ${Color.Border}`,
      }}
    >
      <SurfaceProvider Value={Surface.Stationery}>
        <div style={{ display: "flex", flexDirection: "column", gap: Spacing.Lg }}>
          {Books.map((Book) => (
            <section key={Book.Id} style={{ display: "flex", flexDirection: "column", gap: Spacing.Xs }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: `0 ${Spacing.Sm}px`,
                }}
              >
                <h2 style={{ ...Muted, margin: 0 }}>{Book.Title}</h2>
                <span style={{ ...Muted, ...TabularNumbers }}>{Book.Chapters.length}</span>
              </div>
              <nav aria-label={`${Book.Title} chapters`}>
                <ul style={ListStyle}>
                  {Book.Chapters.map((Chapter) => (
                    <li key={Chapter.Id}>
                      <ListRow
                        Title={ChapterLabel(Chapter)}
                        Current={Chapter.Id === CurrentChapterId ? RowCurrent.Page : undefined}
                        OnOpen={OnOpenChapter && (() => OnOpenChapter(Chapter.Id))}
                      />
                    </li>
                  ))}
                  {OnNewChapter && (
                    <li>
                      <ListRow
                        Title="New chapter"
                        Leading={<Icon Name={IconName.Plus} Dimension={Size.IconSm} Tint={Color.InkMuted} />}
                        OnOpen={() => OnNewChapter(Book.Id)}
                      />
                    </li>
                  )}
                </ul>
              </nav>
            </section>
          ))}
        </div>

        <nav
          aria-label="Series reference"
          style={{ paddingTop: Spacing.Md, borderTop: `${Size.BorderWidth}px solid ${Color.Border}` }}
        >
          <ul style={ListStyle}>
            {References.map((Reference) => (
              <li key={Reference.Page}>
                <ListRow
                  Title={Reference.Label}
                  Leading={<Icon Name={Reference.Icon} Dimension={Size.IconSm} Tint={Color.InkMuted} />}
                  Current={Reference.Page === CurrentReference ? RowCurrent.Page : undefined}
                  OnOpen={OnOpenReference && (() => OnOpenReference(Reference.Page))}
                />
              </li>
            ))}
          </ul>
        </nav>
      </SurfaceProvider>
    </aside>
  );
}
