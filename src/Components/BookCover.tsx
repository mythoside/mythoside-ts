"use client";

import type { CSSProperties } from "react";
import { FocusRing, StateTransition } from "@/Design/Interaction";
import {
  ClothAt,
  ClothInk,
  FontWeight,
  Radius,
  Shadow,
  Size,
  Spacing,
  TabularNumbers,
  TextStyle,
  TextStyles,
} from "@/Design/Tokens";
import { useInteraction } from "@/Hooks/useInteraction";

/** Covers step down in height along the shelf, so the row reads as real books. */
const ShelfSteps = 3;

function CoverStyle(Index: number, Width: number, Height: number): CSSProperties {
  return {
    display: "flex",
    flexDirection: "column",
    flexShrink: 0,
    width: Width,
    height: Height,
    padding: `${Spacing.Lg}px ${Spacing.Md}px`,
    background: ClothAt(Index),
    color: ClothInk.Text,
    border: "none",
    borderRadius: `${Radius.Sm / 2}px ${Radius.Sm}px ${Radius.Sm}px ${Radius.Sm / 2}px`,
    boxShadow: Shadow.Cover,
    textAlign: "left",
  };
}

const RuleStyle: CSSProperties = { borderColor: ClothInk.Rule, borderStyle: "solid", borderWidth: 0 };

type ShelfCoverProps = {
  Title: string;
  /** Lines under the title, for example "2 books" and "Edited 2 hours ago". */
  Meta: readonly string[];
  /** Place on the shelf (0-based): picks the cloth and the height. */
  Index: number;
  OnOpen?: () => void;
};

/** DESIGN.md › Components › Book cover: a series standing on the landing shelf. */
export function ShelfCover({ Title, Meta, Index, OnOpen }: ShelfCoverProps) {
  const { IsHovered, IsFocusVisible, Handlers } = useInteraction();
  const Height = Size.ShelfCoverHeight - (Index % ShelfSteps) * Spacing.Lg;

  return (
    <button
      type="button"
      {...Handlers}
      onClick={OnOpen}
      style={{
        ...CoverStyle(Index, Size.ShelfCoverWidth, Height),
        justifyContent: "space-between",
        cursor: "pointer",
        transform: IsHovered ? `translateY(-${Spacing.Sm}px)` : "none",
        transition: StateTransition("transform"),
        ...FocusRing(IsFocusVisible),
      }}
    >
      <span
        style={{
          ...RuleStyle,
          ...TextStyles[TextStyle.HeadlineMd],
          borderTopWidth: Size.CoverRuleWidth,
          borderBottomWidth: Size.CoverRuleWidth,
          padding: `${Spacing.Sm}px 0`,
          overflowWrap: "anywhere",
        }}
      >
        {Title}
      </span>
      <span style={{ ...TextStyles[TextStyle.LabelMd], ...TabularNumbers, display: "flex", flexDirection: "column" }}>
        {Meta.map((Line) => (
          <span key={Line}>{Line}</span>
        ))}
      </span>
    </button>
  );
}

type CardCoverProps = {
  Title: string;
  /** The book's roman numeral in reading order, for example "II". */
  Numeral: string;
  /** Place in reading order (0-based): picks the cloth. */
  Index: number;
};

/** DESIGN.md › Components › Book cover: the decorative cover on a series overview card. */
export function CardCover({ Title, Numeral, Index }: CardCoverProps) {
  return (
    <div
      aria-hidden
      style={{
        ...CoverStyle(Index, Size.CardCoverWidth, Size.CardCoverHeight),
        alignItems: "center",
        justifyContent: "center",
        gap: Spacing.Sm,
        textAlign: "center",
      }}
    >
      <span style={{ ...TextStyles[TextStyle.HeadlineLg], fontWeight: FontWeight.Regular }}>{Numeral}</span>
      <span style={{ ...RuleStyle, width: Spacing.Xxl, borderTopWidth: Size.CoverRuleWidth }} />
      <span style={{ ...TextStyles[TextStyle.ProseMd], color: ClothInk.Text, overflowWrap: "anywhere" }}>{Title}</span>
    </div>
  );
}
