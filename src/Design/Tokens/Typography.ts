import type { CSSProperties } from "react";

/**
 * Font stacks from DESIGN.md › Typography. The first name in each stack is the
 * bundled family that src/Design/Fonts.ts registers with @font-face; the rest
 * only render if a font file fails to load.
 */
export enum FontFamily {
  /** App chrome: navigation, labels, buttons, counts. */
  Sans = '"Inter", system-ui, sans-serif',
  /** Screen titles and headings, manuscript prose, biographies, excerpts. */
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
  DisplayXl = "display-xl",
  DisplayLg = "display-lg",
  HeadlineLg = "headline-lg",
  HeadlineMd = "headline-md",
  TitleMd = "title-md",
  BodyMd = "body-md",
  LabelMd = "label-md",
  Eyebrow = "eyebrow",
  ProseTitle = "prose-title",
  ProseLg = "prose-lg",
  ProseMd = "prose-md",
}

// An enum member can't hold an object, so the style values live in a record keyed by the enum.
export const TextStyles: Readonly<Record<TextStyle, CSSProperties>> = {
  [TextStyle.DisplayXl]: {
    fontFamily: FontFamily.Serif,
    fontSize: 60,
    fontWeight: FontWeight.Medium,
    lineHeight: "64px",
    letterSpacing: "-0.6px",
  },
  [TextStyle.DisplayLg]: {
    fontFamily: FontFamily.Serif,
    fontSize: 44,
    fontWeight: FontWeight.Medium,
    lineHeight: "50px",
    letterSpacing: "-0.4px",
  },
  [TextStyle.HeadlineLg]: {
    fontFamily: FontFamily.Serif,
    fontSize: 30,
    fontWeight: FontWeight.Medium,
    lineHeight: "36px",
    letterSpacing: "-0.2px",
  },
  [TextStyle.HeadlineMd]: {
    fontFamily: FontFamily.Serif,
    fontSize: 24,
    fontWeight: FontWeight.Medium,
    lineHeight: "30px",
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
  [TextStyle.Eyebrow]: {
    fontFamily: FontFamily.Sans,
    fontSize: 12,
    fontWeight: FontWeight.Semibold,
    lineHeight: "16px",
    letterSpacing: "1.9px",
    textTransform: "uppercase",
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
