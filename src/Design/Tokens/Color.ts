/**
 * Color tokens from DESIGN.md › Colors. Role names only: the design-tool
 * aliases (primary, surface, on-surface…) are deliberately left out.
 * Contrast for every pairing is documented in DESIGN.md › Contrast reference.
 */
export enum Color {
  /** Outer workspace background. */
  Desk = "#F8F6F0",
  /** Sidebars, reference panels, secondary cards. */
  Stationery = "#F0EDE4",
  /** Manuscript page, dialogs, popovers, hovered rows on desk or stationery. */
  Paper = "#FFFFFF",

  /** Primary text. */
  Ink = "#2A2724",
  /** Metadata, counts, secondary labels. Never on a surface darker than TerracottaSoft. */
  InkMuted = "#716A61",

  /** Primary action fill and prose mention underline. Never for text or small icons. */
  Terracotta = "#C67B5C",
  /** Links, focus ring, active navigation bar, any terracotta text or icon. */
  TerracottaInk = "#955D45",
  /** Active navigation background; always paired with the TerracottaInk bar. */
  TerracottaSoft = "#F5EAE4",
  /** Label on terracotta-filled buttons. */
  OnPrimary = "#1F1C1A",

  /** Disk-save check icon. */
  Success = "#4F675A",
  OnSuccess = "#FFFFFF",
  /** Destructive actions, save and validation errors. */
  Danger = "#A4442F",
  OnDanger = "#FFFFFF",

  FocusRing = "#955D45",
  /** Hover on desk or stationery: lifts the row to paper. */
  HoverRow = "#FFFFFF",
  /** Hover on paper surfaces (dialogs, popovers, manuscript). */
  HoverRowOnPaper = "#F8F6F0",

  /** Decorative hairline; never the only edge of a control. */
  Border = "#DFDBD3",
  /** Decorative, emphasized hairline. */
  BorderEmphasized = "#C9C2B4",
  /** Edge of form controls and secondary buttons (3:1+ on every surface). */
  BorderControl = "#8C8478",
}
