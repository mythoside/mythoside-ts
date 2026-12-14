import { FontFamily } from "@/Design/Tokens";

/**
 * Bundled font files (DESIGN.md › Typography: fonts ship with the app, never
 * from a CDN). They live in public/Fonts/ with their OFL licenses, so the
 * static export copies them into out/ and Tauri serves them locally.
 */
export enum FontFile {
  /** Inter 4.1, roman only: the app chrome sets no italics. */
  InterVariable = "/Fonts/Inter/InterVariable.woff2",
  /** Newsreader from google/fonts, with optical sizes (opsz 6–72). */
  NewsreaderVariable = "/Fonts/Newsreader/NewsreaderVariable.ttf",
  NewsreaderVariableItalic = "/Fonts/Newsreader/NewsreaderVariableItalic.ttf",
}

enum FontFormat {
  Woff2 = "woff2",
  TrueType = "truetype",
}

enum FontStyle {
  Normal = "normal",
  Italic = "italic",
}

type FontFace = {
  File: FontFile;
  Format: FontFormat;
  Style: FontStyle;
  /** The weight axis range the file covers. */
  Weight: string;
};

/** The family name each stack in FontFamily starts with. */
function FamilyName(Stack: FontFamily): string {
  return Stack.slice(0, Stack.indexOf(","));
}

const Faces: Readonly<Record<FontFamily, readonly FontFace[]>> = {
  [FontFamily.Sans]: [{ File: FontFile.InterVariable, Format: FontFormat.Woff2, Style: FontStyle.Normal, Weight: "100 900" }],
  [FontFamily.Serif]: [
    { File: FontFile.NewsreaderVariable, Format: FontFormat.TrueType, Style: FontStyle.Normal, Weight: "200 800" },
    { File: FontFile.NewsreaderVariableItalic, Format: FontFormat.TrueType, Style: FontStyle.Italic, Weight: "200 800" },
  ],
};

/**
 * @font-face rules for GlobalStyle. `block` keeps the fallback from flashing:
 * the files are local, so the wait is a few milliseconds at most.
 */
export const FontFaceRules = Object.values(FontFamily)
  .flatMap((Stack) =>
    Faces[Stack].map(
      (Face) => `@font-face {
  font-family: ${FamilyName(Stack)};
  src: url("${Face.File}") format("${Face.Format}");
  font-style: ${Face.Style};
  font-weight: ${Face.Weight};
  font-display: block;
}`,
    ),
  )
  .join("\n");
