/**
 * Component dimensions in px, from DESIGN.md › Components and States.
 * Sizes for components marked "(proposed)" there are first guesses.
 */
export enum Size {
  /** Buttons, including the square icon-button hit area. */
  ButtonHeight = 32,
  /** The main actions of the landing screen and the series overview. */
  ButtonHeightLg = 44,
  IconButton = 32,
  /** Single-line inputs (proposed). */
  InputHeight = 36,
  /** Navigation tree rows (proposed). */
  NavRowHeight = 32,
  /** Navigation tree indentation per level (proposed). */
  NavIndent = 16,

  IconSm = 16,
  IconMd = 18,

  BorderWidth = 1,
  /** Leading bar of the active or selected row. */
  ActiveBarWidth = 3,
  FocusRingWidth = 2,
  FocusRingOffset = 2,
  /** Character mention underline in prose. */
  MentionUnderlineThickness = 1,
  MentionUnderlineOffset = 3,

  /** A series cover standing on the landing shelf; later covers step down in height. */
  ShelfCoverWidth = 144,
  ShelfCoverHeight = 288,
  /** The book cover on a series overview card. */
  CardCoverWidth = 112,
  CardCoverHeight = 164,
  /** The shelf board under the landing covers. */
  ShelfThickness = 10,
  /** Gilt rules and spine shade on a cover. */
  CoverRuleWidth = 1,
}

/** Lucide icon stroke width. */
export enum IconStroke {
  Default = 1.5,
}
