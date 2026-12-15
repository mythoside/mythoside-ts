/**
 * Color tokens from DESIGN.md › Colors ("Library": a dark, warm desk with the
 * manuscript on light paper). Role names only: the design-tool aliases
 * (primary, surface, on-surface…) are deliberately left out. Contrast for every
 * pairing is documented in DESIGN.md › Contrast reference.
 */
export enum Color {
  /** Outer workspace background: the dark desk. */
  Desk = "#1C1A18",
  /** Sidebars, reference panels, secondary cards. */
  Stationery = "#24211D",
  /** Elevated sheets: dialogs, popovers, elevated cards, hovered rows on desk or stationery. */
  Paper = "#2D2924",

  /** Primary text on desk, stationery and paper. */
  Ink = "#EDE6D8",
  /** Metadata, counts, secondary labels. Never on a surface lighter than AccentSoft. */
  InkMuted = "#A79E90",

  /** Primary action fill: parchment. Never for text or small icons. */
  Primary = "#EFE6D2",
  /** Label on primary-filled buttons. */
  OnPrimary = "#1C1A18",
  /** Gilt: links, focus ring, active navigation bar, eyebrows, any accent text or icon. */
  Accent = "#E3C88F",
  /** Active navigation background; always paired with the Accent bar. */
  AccentSoft = "#3A3226",

  /** Disk-save check icon. */
  Success = "#8DB39B",
  OnSuccess = "#1C1A18",
  /** Destructive actions, save and validation errors. */
  Danger = "#E5826B",
  OnDanger = "#1C1A18",

  FocusRing = "#E3C88F",
  /** Hover on desk or stationery: lifts the row to paper. */
  HoverRow = "#2D2924",
  /** Hover on paper surfaces (dialogs, popovers, elevated cards). */
  HoverRowOnPaper = "#36312B",

  /** Decorative hairline; never the only edge of a control. */
  Border = "#3A342D",
  /** Decorative, emphasized hairline. */
  BorderEmphasized = "#4A433A",
  /** Edge of form controls and secondary buttons (3:1+ on every surface). */
  BorderControl = "#857C70",

  /** The manuscript page: the one light sheet on the desk. */
  Manuscript = "#FBF8F1",
  /** Prose and titles on the manuscript page. */
  ManuscriptInk = "#2A2724",
  /** Book line and the empty-chapter prompt on the manuscript page. */
  ManuscriptInkMuted = "#716A61",
  /** Hairline under the chapter title on the manuscript page. */
  ManuscriptBorder = "#DFDBD3",
  /** Character mention underline in prose. Never for text. */
  ManuscriptMention = "#C67B5C",
  /** Focus ring on the manuscript page, where the gilt ring is too faint. */
  ManuscriptFocusRing = "#955D45",
}

/**
 * Book cloth: the cover color of each book and series, picked by its place in
 * reading order (DESIGN.md › Colors › Cloth). Every cloth keeps ClothInk at
 * 4.5:1 or more.
 */
export enum Cloth {
  Oxblood = "#6E2E26",
  Teal = "#24474A",
  Ochre = "#6E5729",
  Indigo = "#3F3A5C",
  Moss = "#4B5A2E",
}

/** Title and rules on a cloth cover. */
export enum ClothInk {
  Text = "#F2E3C6",
  /** Gilt rules on a cover; decorative. */
  Rule = "#D9B77A",
}

/** The cloth for the book or series at this place (0-based) in its list. */
export function ClothAt(Index: number): Cloth {
  const Cloths = Object.values(Cloth);
  return Cloths[((Index % Cloths.length) + Cloths.length) % Cloths.length];
}
