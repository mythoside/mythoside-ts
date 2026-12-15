"use client";

import { FocusRing } from "@/Design/Interaction";
import { Color, Radius, Size } from "@/Design/Tokens";
import { useInteraction } from "@/Hooks/useInteraction";

type MentionProps = {
  Name: string;
  /** Shows the character, for example in the context panel. */
  OnOpen?: () => void;
};

/**
 * DESIGN.md › Manuscript editor › Character mentions: body text with a thin
 * terracotta underline, never a chip or a badge. Inherits the prose style and
 * appears only on the light manuscript page, so it takes the manuscript colors.
 */
export function Mention({ Name, OnOpen }: MentionProps) {
  const { IsHovered, IsFocusVisible, Handlers } = useInteraction();

  return (
    <button
      type="button"
      {...Handlers}
      onClick={OnOpen}
      style={{
        padding: 0,
        font: "inherit",
        color: Color.ManuscriptInk,
        background: "transparent",
        border: "none",
        borderRadius: Radius.Sm,
        textDecorationLine: "underline",
        textDecorationColor: Color.ManuscriptMention,
        textDecorationThickness: IsHovered ? Size.MentionUnderlineThickness * 2 : Size.MentionUnderlineThickness,
        textUnderlineOffset: Size.MentionUnderlineOffset,
        cursor: "pointer",
        ...FocusRing(IsFocusVisible, Color.ManuscriptFocusRing),
      }}
    >
      {Name}
    </button>
  );
}
