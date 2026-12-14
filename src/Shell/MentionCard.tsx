"use client";

import { FocusRing, StateTransition } from "@/Design/Interaction";
import { HoverColorOn, Surface } from "@/Design/Surface";
import { Color, FontWeight, Radius, Size, Spacing, TextStyle, TextStyles } from "@/Design/Tokens";
import { useInteraction } from "@/Hooks/useInteraction";

type MentionCardProps = {
  /** "1 · Saltlight" */
  Chapter: string;
  /** Left out where the cards are already grouped by book. */
  Book?: string;
  /** The sentence the mention sits in. */
  /** The sentence that names the entry; empty when the chapter only lists it. */
  Excerpt: string;
  /** The character page's cards get more room than the context panel's. */
  IsRoomy?: boolean;
  /** Stationery when the card sits on a paper sheet, so it stands apart from it. */
  Fill?: Surface.Paper | Surface.Stationery;
  OnOpen?: () => void;
};

/** A card that opens the chapter a character or place is mentioned in, following the Hover rule. */
export function MentionCard({
  Chapter,
  Book,
  Excerpt,
  IsRoomy = false,
  Fill = Surface.Paper,
  OnOpen,
}: MentionCardProps) {
  const { IsHovered, IsFocusVisible, Handlers } = useInteraction();

  return (
    <button
      type="button"
      {...Handlers}
      onClick={OnOpen}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: Spacing.Xs,
        width: "100%",
        padding: IsRoomy ? Spacing.Lg : Spacing.Md,
        textAlign: "left",
        background: IsHovered ? HoverColorOn(Fill) : Fill === Surface.Paper ? Color.Paper : Color.Stationery,
        border: `${Size.BorderWidth}px solid ${Color.Border}`,
        borderRadius: Radius.Lg,
        cursor: "pointer",
        transition: StateTransition("background-color"),
        ...FocusRing(IsFocusVisible),
      }}
    >
      <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: Spacing.Sm }}>
        <span style={{ ...TextStyles[TextStyle.BodyMd], fontWeight: FontWeight.Medium, color: Color.Ink }}>
          {Chapter}
        </span>
        {Book && <span style={{ ...TextStyles[TextStyle.LabelMd], color: Color.InkMuted }}>{Book}</span>}
      </span>
      {Excerpt && <span style={{ ...TextStyles[TextStyle.ProseMd], color: Color.InkMuted }}>“{Excerpt}”</span>}
    </button>
  );
}
