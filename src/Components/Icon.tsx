import type { ReactNode } from "react";
import { Color, IconStroke, Size } from "@/Design/Tokens";

/*
 * Shapes copied from Lucide 1.91.0 (https://lucide.dev), bundled so nothing is
 * fetched at runtime. Add an icon by copying the children of its SVG from the
 * same release and adding a member below.
 *
 * Lucide is ISC licensed, and some of its icons (check, the chevrons, clock,
 * compass, external-link, plus, trash) come from Feather under MIT. Both notices are in LucideLicense.txt
 * next to this file and must stay with these shapes.
 */

export enum IconName {
  BookOpen = "book-open",
  Check = "check",
  ChevronDown = "chevron-down",
  ChevronRight = "chevron-right",
  CircleCheck = "circle-check",
  Clock = "clock",
  Compass = "compass",
  Ellipsis = "ellipsis",
  ExternalLink = "external-link",
  FolderOpen = "folder-open",
  PanelRightClose = "panel-right-close",
  PanelRightOpen = "panel-right-open",
  Plus = "plus",
  Trash = "trash",
  User = "user",
}

/** Lucide draws on a 24-unit grid; the stroke width is in grid units too. */
const ViewBox = "0 0 24 24";

const Shapes: Readonly<Record<IconName, ReactNode>> = {
  [IconName.BookOpen]: (
    <>
      <path d="M12 5v16" />
      <path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" />
    </>
  ),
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
  [IconName.CircleCheck]: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="m16 9-5.5 5.5L8 12" />
    </>
  ),
  [IconName.Clock]: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </>
  ),
  [IconName.Compass]: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
    </>
  ),
  [IconName.Ellipsis]: (
    <>
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
      <circle cx="5" cy="12" r="1" />
    </>
  ),
  [IconName.ExternalLink]: (
    <>
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </>
  ),
  [IconName.FolderOpen]: (
    <>
      <path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" />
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
  [IconName.User]: (
    <>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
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
