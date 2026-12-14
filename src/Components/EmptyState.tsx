"use client";

import { useId } from "react";
import { Color, Layout, Radius, Shadow, Size, Spacing, TextStyle, TextStyles } from "@/Design/Tokens";
import { Button, ButtonVariant } from "./Button";

type EmptyStateProps = {
  /** "No books yet" */
  Title: string;
  /** One sentence on what fills the gap. */
  Description: string;
  /** The single primary action that fills it: "Add the first book". */
  ActionLabel: string;
  OnAction?: () => void;
};

/** DESIGN.md › Components › Empty state: a centered paper sheet, never an illustration. */
export function EmptyState({ Title, Description, ActionLabel, OnAction }: EmptyStateProps) {
  const HeadingId = useId();

  return (
    <section
      aria-labelledby={HeadingId}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: Spacing.Lg,
        padding: Spacing.Xxxl,
        textAlign: "center",
        background: Color.Paper,
        border: `${Size.BorderWidth}px solid ${Color.Border}`,
        borderRadius: Radius.Lg,
        boxShadow: Shadow.Sheet,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: Spacing.Xs, maxWidth: Layout.EmptyStateTextWidth }}>
        <h2 id={HeadingId} style={{ ...TextStyles[TextStyle.HeadlineMd], color: Color.Ink, margin: 0 }}>
          {Title}
        </h2>
        <p style={{ ...TextStyles[TextStyle.ProseMd], color: Color.InkMuted, margin: 0 }}>{Description}</p>
      </div>
      <Button Variant={ButtonVariant.Primary} onClick={OnAction}>
        {ActionLabel}
      </Button>
    </section>
  );
}
