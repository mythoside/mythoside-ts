/**
 * Component dimensions in px, from DESIGN.md › Components and States.
 * Sizes for components marked "(proposed)" there are first guesses.
 */
export enum Size {
  /** Buttons, including the square icon-button hit area. */
  ButtonHeight = 32,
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
}

/** Lucide icon stroke width. */
export enum IconStroke {
  Default = 1.5,
}
