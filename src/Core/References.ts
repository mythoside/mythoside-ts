import type { CharacterEntry, LocationEntry, TimelineNote } from "@/Screens";
import { type BookMentions, ChapterLabel, type CharacterFact } from "@/Shell";
import type { Manuscript, ManuscriptChapter } from "./Manuscript";
import type { CoreCharacter } from "./Types";

/** Longest excerpt a mention card shows before it is cut with an ellipsis. */
const ExcerptLength = 200;

/** Titles that open many names and so say nothing about who is meant. */
const Honorifics = new Set(["The", "Lord", "Lady", "Sir", "Dame", "King", "Queen", "Prince", "Princess", "Captain"]);

/** The first paragraph of a Markdown body, as plain text, or undefined when it is empty. */
export function FirstParagraph(Body: string): string | undefined {
  const Paragraph = Body.trim()
    .split(/\n\s*\n/)[0]
    ?.replace(/\s+/g, " ")
    .trim();
  return Paragraph || undefined;
}

/** The first sentence of a Markdown body, for a card's one or two lines. */
function FirstSentence(Body: string): string | undefined {
  const Paragraph = FirstParagraph(Body);
  return Paragraph?.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? Paragraph;
}

const WordCharacter = /[\p{L}\p{N}]/u;

/** Where the text first names Name as a whole word, so "Sera" doesn't match inside "Serafina". */
function FindWhole(Text: string, Name: string): number {
  for (let At = Text.indexOf(Name); At >= 0; At = Text.indexOf(Name, At + 1)) {
    const Before = Text[At - 1] ?? "";
    const After = Text[At + Name.length] ?? "";
    if (!WordCharacter.test(Before) && !WordCharacter.test(After)) return At;
  }
  return -1;
}

/** The sentence around the first place the text names Name, trimmed to fit a card. */
function ExcerptAround(Text: string, Name: string): string | undefined {
  const At = FindWhole(Text, Name);
  if (At < 0) return undefined;
  const Before = Text.slice(0, At);
  const Start = Math.max(
    Before.lastIndexOf(". "),
    Before.lastIndexOf("! "),
    Before.lastIndexOf("? "),
    Before.lastIndexOf("\n"),
  );
  const After = Text.slice(At + Name.length).search(/[.!?](\s|$)|\n/);
  const End = After < 0 ? Text.length : At + Name.length + After + 1;
  const Sentence = Text.slice(Start < 0 ? 0 : Start + 1, End)
    .replace(/\s+/g, " ")
    .trim();
  return Sentence.length > ExcerptLength ? `${Sentence.slice(0, ExcerptLength).trimEnd()}…` : Sentence;
}

/**
 * The ways a chapter's text may name someone: the full name, then its first
 * word ("Sera" for "Sera of Vael") unless that word is a title such as "Lord".
 */
function NameForms(Name: string): string[] {
  const First = Name.split(/\s+/)[0];
  const UsesFirstWord = First !== Name && First.length >= 3 && !Honorifics.has(First);
  return UsesFirstWord ? [Name, First] : [Name];
}

function FindExcerpt(Text: string, Name: string): string | undefined {
  for (const Form of NameForms(Name)) {
    const Excerpt = ExcerptAround(Text, Form);
    if (Excerpt) return Excerpt;
  }
  return undefined;
}

/**
 * Chapters that mention an entry, grouped by book in reading order. A chapter
 * counts when its text names the entry or, for characters, when its front
 * matter lists them; the excerpt is the sentence that names them, if any.
 */
function MentionsOf(
  Data: Manuscript,
  Name: string,
  IsListed: (Chapter: ManuscriptChapter) => boolean = () => false,
): BookMentions[] {
  return Data.Books.flatMap((Book) => {
    const Mentions = Book.Chapters.flatMap((Chapter) => {
      const Excerpt = FindExcerpt(Chapter.Content, Name);
      if (Excerpt === undefined && !IsListed(Chapter)) return [];
      return [{ ChapterId: Chapter.Id, Chapter: ChapterLabel(Chapter), Excerpt: Excerpt ?? "" }];
    });
    return Mentions.length > 0 ? [{ BookId: Book.Id, BookIndex: Book.Index, BookTitle: Book.Title, Mentions }] : [];
  });
}

function CharacterMentions(Data: Manuscript, Character: CoreCharacter): BookMentions[] {
  return MentionsOf(Data, Character.name, (Chapter) => Chapter.CharacterIds.includes(Character.id));
}

function MentionCount(MentionsByBook: readonly BookMentions[]): number {
  return MentionsByBook.reduce((Sum, Book) => Sum + Book.Mentions.length, 0);
}

export function CharacterFacts(Character: CoreCharacter): CharacterFact[] {
  return Object.entries(Character.attributes).map(([Label, Value]) => ({
    Label,
    Value,
    IsNumeric: /^\d+$/.test(Value.trim()),
  }));
}

export function CharacterEntries(Data: Manuscript): CharacterEntry[] {
  return Data.Characters.map((Character) => ({
    Id: Character.id,
    Name: Character.name,
    Role: Character.role || undefined,
    Summary: FirstSentence(Character.bio),
    ChapterCount: MentionCount(CharacterMentions(Data, Character)),
  }));
}

export type CharacterPageData = {
  Name: string;
  Role?: string;
  Biography?: string;
  Facts: CharacterFact[];
  MentionsByBook: BookMentions[];
};

export function CharacterPage(Data: Manuscript, Id: string): CharacterPageData | undefined {
  const Character = Data.Characters.find((Entry) => Entry.id === Id);
  if (!Character) return undefined;
  return {
    Name: Character.name,
    Role: Character.role || undefined,
    Biography: Character.bio.trim() || undefined,
    Facts: CharacterFacts(Character),
    MentionsByBook: CharacterMentions(Data, Character),
  };
}

/** Places; the core has no region or summary of its own, so the card shows the description's first sentence. */
export function LocationEntries(Data: Manuscript): LocationEntry[] {
  return Data.Locations.map((Location) => ({
    Id: Location.id,
    Name: Location.name,
    Summary: FirstSentence(Location.description),
    Description: Location.description.trim() || undefined,
    MentionsByBook: MentionsOf(Data, Location.name),
  }));
}

/** Timeline notes. The core stores no date for them, so the date column stays empty. */
export function TimelineNotes(Data: Manuscript): TimelineNote[] {
  return Data.Notes.filter((Note) => Note.noteType === "timeline").map((Note) => ({
    Id: Note.id,
    Title: Note.title,
    Body: FirstParagraph(Note.content),
  }));
}
