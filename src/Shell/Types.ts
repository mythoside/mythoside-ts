/** A chapter as the navigation tree shows it. */
export type ChapterEntry = {
  Id: string;
  Number: number;
  Title: string;
};

/** A book and its chapters, in reading order. */
export type BookEntry = {
  Id: string;
  Title: string;
  Chapters: readonly ChapterEntry[];
};

/** A chapter that mentions a character or a place, with the sentence the mention sits in. */
export type ChapterMention = {
  ChapterId: string;
  /** "1 · Saltlight" */
  Chapter: string;
  Excerpt: string;
};

/** A book's mentions; books keep their place in the series for "Book I". */
export type BookMentions = {
  BookId: string;
  /** Zero-based position of the book in the series. */
  BookIndex: number;
  BookTitle: string;
  Mentions: readonly ChapterMention[];
};

/** The series-wide pages under the chapter list. */
export enum ReferencePage {
  Characters = "characters",
  Locations = "locations",
  Timeline = "timeline",
}

/** "1 · Saltlight", as the tree, the breadcrumb and the sheet title show a chapter. */
export function ChapterLabel(Chapter: Pick<ChapterEntry, "Number" | "Title">): string {
  return `${Chapter.Number} · ${Chapter.Title}`;
}

/** "1,840 words", with tabular numerals left to the caller. */
export function WordCountLabel(Count: number): string {
  return `${Count.toLocaleString("en-US")} ${Count === 1 ? "word" : "words"}`;
}

/** "11,200 total words", for counts across a whole series. */
export function TotalWordCountLabel(Count: number): string {
  return `${Count.toLocaleString("en-US")} total ${Count === 1 ? "word" : "words"}`;
}

/** "4 chapters", "1 place": a count and its noun, singular for one. */
export function CountLabel(Count: number, Singular: string, Plural: string): string {
  return `${Count.toLocaleString("en-US")} ${Count === 1 ? Singular : Plural}`;
}

const Numerals: readonly [number, string][] = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

/** The roman numeral of a book's zero-based position in the series: 0 → "I". */
export function RomanNumeral(Index: number): string {
  let Rest = Index + 1;
  let Numeral = "";
  for (const [Value, Letters] of Numerals) {
    while (Rest >= Value) {
      Numeral += Letters;
      Rest -= Value;
    }
  }
  return Numeral;
}

/** "Book I · Embergate", from the book's zero-based position in the series. */
export function BookLabel(Index: number, Title: string): string {
  return `Book ${RomanNumeral(Index)} · ${Title}`;
}
