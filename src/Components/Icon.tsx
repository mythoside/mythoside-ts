import type { ReactNode } from "react";
import { Color, IconStroke, Size } from "@/Design/Tokens";

/*
 * Shapes copied from Lucide 1.91.0 (https://lucide.dev), bundled so nothing is
 * fetched at runtime. Add an icon by copying the children of its SVG from the
 * same release and adding a member below.
 *
 * Lucide is ISC licensed, and some of its icons (check, the chevrons, plus,
 * trash) come from Feather under MIT. Both notices are in LucideLicense.txt
 * next to this file and must stay with these shapes.
 */

export enum IconName {
  Check = "check",
  ChevronDown = "chevron-down",
  ChevronRight = "chevron-right",
  Ellipsis = "ellipsis",
  PanelRightClose = "panel-right-close",
  PanelRightOpen = "panel-right-open",
  Plus = "plus",
  Trash = "trash",
}

/** Lucide draws on a 24-unit grid; the stroke width is in grid units too. */
const ViewBox = "0 0 24 24";

const Shapes: Readonly<Record<IconName, ReactNode>> = {
  [IconName.Check]: (
    <>
      <path d="M20 6 9 17l-5-5" />
    </>
  ),
  [IconName.ChevronDown]: (
    <>
      <path d="m6 9 6 6 6-6" />
    </>
  ),
  [IconName.ChevronRight]: (
    <>
      <path d="m9 18 6-6-6-6" />
    </>
  ),
  [IconName.Ellipsis]: (
    <>
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
      <circle cx="5" cy="12" r="1" />
    </>
  ),
  [IconName.PanelRightClose]: (
    <>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M15 3v18" />
      <path d="m8 9 3 3-3 3" />
    </>
  ),
  [IconName.PanelRightOpen]: (
    <>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M15 3v18" />
      <path d="m10 15-3-3 3-3" />
    </>
  ),
  [IconName.Plus]: (
    <>
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </>
  ),
  [IconName.Trash]: (
    <>
      <path d="M10 11v6" />
      <path d="M14 11v6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
      <path d="M3 6h18" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </>
  ),
};

type IconProps = {
  Name: IconName;
  /** 16px by default; 18px where DESIGN.md asks for the larger size. */
  Dimension?: Size.IconSm | Size.IconMd;
  /** Defaults to the surrounding text color. */
  Tint?: Color;
  /**
   * Leave empty for a decorative icon next to text or inside a labelled
   * button; give a label only when the icon alone carries meaning.
   */
  Label?: string;
};

export function Icon({ Name, Dimension = Size.IconSm, Tint, Label }: IconProps) {
  return (
    <svg
      width={Dimension}
      height={Dimension}
      viewBox={ViewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth={IconStroke.Default}
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      role={Label ? "img" : undefined}
      aria-label={Label}
      aria-hidden={Label ? undefined : true}
      style={{ display: "block", flexShrink: 0, ...(Tint ? { color: Tint } : {}) }}
    >
      {Shapes[Name]}
    </svg>
  );
}
