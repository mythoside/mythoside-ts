import type { CSSProperties } from "react";

/**
 * Font stacks from DESIGN.md › Typography. The first name in each stack is the
 * bundled family that src/Design/Fonts.ts registers with @font-face; the rest
 * only render if a font file fails to load.
 */
export enum FontFamily {
  /** App chrome: navigation, labels, buttons, screen titles. */
  Sans = '"Inter", system-ui, sans-serif',
  /** Manuscript prose: chapter titles, body, biographies, excerpts. */
  Serif = '"Newsreader", Georgia, serif',
}

export enum FontWeight {
  Regular = 400,
  Medium = 500,
  Semibold = 600,
}

/** Prose line length: 65–75 characters per line. */
export enum Measure {
  Prose = "68ch",
}

/** Text style names from DESIGN.md › Typography (YAML keys). */
export enum TextStyle {
  DisplayLg = "display-lg",
  HeadlineLg = "headline-lg",
  HeadlineMd = "headline-md",
  TitleMd = "title-md",
  BodyMd = "body-md",
  LabelMd = "label-md",
  ProseTitle = "prose-title",
  ProseLg = "prose-lg",
  ProseMd = "prose-md",
}

// An enum member can't hold an object, so the style values live in a record keyed by the enum.
export const TextStyles: Readonly<Record<TextStyle, CSSProperties>> = {
  [TextStyle.DisplayLg]: {
    fontFamily: FontFamily.Sans,
    fontSize: 29,
    fontWeight: FontWeight.Semibold,
    lineHeight: "36px",
    letterSpacing: "-0.5px",
  },
  [TextStyle.HeadlineLg]: {
    fontFamily: FontFamily.Sans,
    fontSize: 24,
    fontWeight: FontWeight.Semibold,
    lineHeight: "30px",
    letterSpacing: "-0.35px",
  },
  [TextStyle.HeadlineMd]: {
    fontFamily: FontFamily.Sans,
    fontSize: 20,
    fontWeight: FontWeight.Semibold,
    lineHeight: "26px",
    letterSpacing: "-0.2px",
  },
  [TextStyle.TitleMd]: {
    fontFamily: FontFamily.Sans,
    fontSize: 17,
    fontWeight: FontWeight.Medium,
    lineHeight: "24px",
  },
  [TextStyle.BodyMd]: {
    fontFamily: FontFamily.Sans,
    fontSize: 14,
    fontWeight: FontWeight.Regular,
    lineHeight: "21px",
  },
  [TextStyle.LabelMd]: {
    fontFamily: FontFamily.Sans,
    fontSize: 12,
    fontWeight: FontWeight.Medium,
    lineHeight: "16px",
    letterSpacing: "0.15px",
  },
  [TextStyle.ProseTitle]: {
    fontFamily: FontFamily.Serif,
    fontSize: 30,
    fontWeight: FontWeight.Medium,
    lineHeight: "38px",
    letterSpacing: "-0.3px",
  },
  [TextStyle.ProseLg]: {
    fontFamily: FontFamily.Serif,
    fontSize: 18,
    fontWeight: FontWeight.Regular,
    lineHeight: "31px",
  },
  [TextStyle.ProseMd]: {
    fontFamily: FontFamily.Serif,
    fontSize: 16,
    fontWeight: FontWeight.Regular,
    lineHeight: "26px",
  },
};

/** Word counts, chapter numbers, and dates. */
export const TabularNumbers: Readonly<CSSProperties> = {
  fontVariantNumeric: "tabular-nums",
};
