import type { ReactNode } from "react";
import { Color, Layout, Measure, Radius, Shadow, Size, Spacing, TextStyle, TextStyles } from "@/Design/Tokens";

/** What an empty chapter shows where its text will go (DESIGN.md › Manuscript editor). */
export const EmptyChapterPrompt = "Begin writing here…";

type ManuscriptSheetProps = {
  /** Small line above the title, for example "Book I · Embergate". */
  BookLabel: string;
  Title: string;
  /** The chapter's paragraphs. Without any, the sheet invites the writer to begin. */
  children?: ReactNode;
};

/**
 * The light manuscript page on the dark desk (DESIGN.md › Manuscript editor): the
 * 68ch prose-lg text column plus its side padding.
 */
export function ManuscriptSheet({ BookLabel, Title, children }: ManuscriptSheetProps) {
  const IsEmpty = children === undefined || children === null || children === false;

  return (
    <article
      style={{
        // The prose style sets the size that `ch` is measured in.
        ...TextStyles[TextStyle.ProseLg],
        display: "flex",
        flexDirection: "column",
        gap: Spacing.Lg,
        width: "100%",
        maxWidth: `calc(${Measure.Prose} + ${2 * Layout.ManuscriptSheetPadding}px)`,
        padding: `${Spacing.Xxl}px ${Layout.ManuscriptSheetPadding}px`,
        background: Color.Manuscript,
        color: Color.ManuscriptInk,
        border: `${Size.BorderWidth}px solid ${Color.ManuscriptBorder}`,
        borderRadius: Radius.Lg,
        boxShadow: Shadow.Sheet,
      }}
    >
      <header
        style={{
          display: "flex",
          flexDirection: "column",
          gap: Spacing.Xs,
          paddingBottom: Spacing.Md,
          borderBottom: `${Size.BorderWidth}px solid ${Color.ManuscriptBorder}`,
        }}
      >
        <span style={{ ...TextStyles[TextStyle.LabelMd], color: Color.ManuscriptInkMuted }}>{BookLabel}</span>
        <h1 style={{ ...TextStyles[TextStyle.ProseTitle], margin: 0 }}>{Title}</h1>
      </header>

      {IsEmpty ? (
        <p style={{ margin: 0, padding: `${Spacing.Md}px 0`, color: Color.ManuscriptInkMuted, fontStyle: "italic" }}>
          {EmptyChapterPrompt}
        </p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: Spacing.Lg }}>{children}</div>
      )}
    </article>
  );
}

/** One paragraph of manuscript prose. */
export function ProseParagraph({ children }: { children: ReactNode }) {
  return <p style={{ margin: 0 }}>{children}</p>;
}
