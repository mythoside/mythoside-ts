"use client";

import type { ReactNode } from "react";
import { FocusRing, StateTransition } from "@/Design/Interaction";
import { Color, FontWeight, Radius, Spacing, TextStyle, TextStyles } from "@/Design/Tokens";
import { useInteraction } from "@/Hooks/useInteraction";

export type BreadcrumbItem = {
  Label: string;
  /** Opens this ancestor. The last item is the current page and is not a link. */
  OnOpen?: () => void;
  /** Leading icon on an ancestor (breadcrumb-with-icon). */
  Icon?: ReactNode;
};

function Ancestor({ Item }: { Item: BreadcrumbItem }) {
  const { IsHovered, IsFocusVisible, Handlers } = useInteraction();

  return (
    <button
      type="button"
      {...Handlers}
      onClick={Item.OnOpen}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: Spacing.Xs,
        padding: 0,
        background: "transparent",
        border: "none",
        borderRadius: Radius.Sm,
        color: IsHovered ? Color.Ink : Color.InkMuted,
        cursor: "pointer",
        transition: StateTransition("color"),
        ...FocusRing(IsFocusVisible),
      }}
    >
      {Item.Icon}
      {Item.Label}
    </button>
  );
}

/** DESIGN.md › Components › Breadcrumb (breadcrumb-standard, or breadcrumb-with-icon when an item has an icon). */
export function Breadcrumb({ Items }: { Items: readonly BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol
        style={{
          ...TextStyles[TextStyle.BodyMd],
          display: "flex",
          alignItems: "center",
          gap: Spacing.Sm,
          margin: 0,
          padding: 0,
          listStyle: "none",
        }}
      >
        {Items.map((Item, Index) => {
          const IsCurrent = Index === Items.length - 1;
          return (
            <li key={`${Index}-${Item.Label}`} style={{ display: "flex", alignItems: "center", gap: Spacing.Sm }}>
              {IsCurrent ? (
                <span aria-current="page" style={{ color: Color.Ink, fontWeight: FontWeight.Medium }}>
                  {Item.Label}
                </span>
              ) : (
                <>
                  <Ancestor Item={Item} />
                  <span aria-hidden="true" style={{ color: Color.BorderEmphasized }}>
                    /
                  </span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
