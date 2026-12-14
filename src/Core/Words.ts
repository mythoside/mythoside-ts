/** Words in a chapter's text: runs of anything but whitespace. */
export function CountWords(Text: string): number {
  const Trimmed = Text.trim();
  return Trimmed === "" ? 0 : Trimmed.split(/\s+/).length;
}
