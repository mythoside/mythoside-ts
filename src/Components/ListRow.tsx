"use client";

import type { ReactNode } from "react";
import { FocusRing, StateTransition } from "@/Design/Interaction";
import { useHoverColor } from "@/Design/Surface";
import { Color, FontWeight, Radius, Size, Spacing, TextStyle, TextStyles } from "@/Design/Tokens";
import { useInteraction } from "@/Hooks/useInteraction";

/** Maps to aria-current. Both get the one Active/Selected look (DESIGN.md › States). */
export enum RowCurrent {
  /** The current navigation item. */
  Page = "page",
  /** The row whose details are open. */
  Selected = "true",
}

type ListRowProps = {
  Title: string;
  /** Second line in ink-muted (list-two-line). */
  Meta?: string;
  Leading?: ReactNode;
  /** Shown on hover and on focus within the row, never only on hover. */
  Trailing?: ReactNode;
  Current?: RowCurrent;
  OnOpen?: () => void;
};

export function ListRow({ Title, Meta, Leading, Trailing, Current, OnOpen }: ListRowProps) {
  const Row = useInteraction();
  const Main = useInteraction();
  const HoverColor = useHoverColor();
  const IsCurrent = Current !== undefined;

  // An active row keeps its look on hover.
  const Background = IsCurrent ? Color.TerracottaSoft : Row.IsHovered ? HoverColor : "transparent";

  return (
    <div
      {...Row.Handlers}
      style={{
        display: "flex",
        alignItems: "center",
        gap: Spacing.Xs,
        minHeight: Size.NavRowHeight,
        borderRadius: Radius.Default,
        background: Background,
        // The 3px leading bar, clipped by the row's corner radius.
        boxShadow: IsCurrent ? `inset ${Size.ActiveBarWidth}px 0 0 ${Color.TerracottaInk}` : "none",
        transition: StateTransition("background-color"),
      }}
    >
      <button
        type="button"
        {...Main.Handlers}
        onClick={OnOpen}
        aria-current={Current}
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          gap: Spacing.Sm,
          minWidth: 0,
          minHeight: Size.NavRowHeight,
          padding: `${Spacing.Xs}px ${Spacing.Sm + Spacing.Xs}px`,
          background: "transparent",
          border: "none",
          borderRadius: Radius.Default,
          textAlign: "left",
          cursor: "pointer",
          ...FocusRing(Main.IsFocusVisible),
        }}
      >
        {Leading}
        <span style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
          <span
            style={{
              ...TextStyles[TextStyle.BodyMd],
              color: Color.Ink,
              fontWeight: IsCurrent ? FontWeight.Semibold : FontWeight.Regular,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {Title}
          </span>
          {Meta && <span style={{ ...TextStyles[TextStyle.BodyMd], color: Color.InkMuted }}>{Meta}</span>}
        </span>
      </button>
      {Trailing && (
        // Opacity, not visibility: hidden actions must stay reachable with Tab.
        <span
          style={{
            display: "flex",
            paddingRight: Spacing.Xs,
            opacity: Row.IsHovered || Row.IsFocusWithin ? 1 : 0,
            transition: StateTransition("opacity"),
          }}
        >
          {Trailing}
        </span>
      )}
    </div>
  );
}
