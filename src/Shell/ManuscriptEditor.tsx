"use client";

import { useEffect, useRef } from "react";
import { Color, Spacing } from "@/Design/Tokens";
import { EmptyChapterPrompt } from "./ManuscriptSheet";

type ManuscriptEditorProps = {
  /** The chapter's text, as plain paragraphs separated by blank lines. */
  Value: string;
  /** Accessible name, such as the chapter title. */
  Label: string;
  OnChange: (Value: string) => void;
  /** Leaving the text is a moment to save at once rather than after the pause. */
  OnBlur?: () => void;
};

/**
 * The chapter text inside the manuscript sheet. A plain text area that grows
 * with its text, so the desk scrolls rather than the field, and that inherits
 * the sheet's prose style. Mentions are not drawn yet.
 */
export function ManuscriptEditor({ Value, Label, OnChange, OnBlur }: ManuscriptEditorProps) {
  const Field = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    const Area = Field.current;
    if (!Area) return;
    Area.style.height = "auto";
    Area.style.height = `${Area.scrollHeight}px`;
  }, [Value]);

  return (
    <div style={{ position: "relative" }}>
      {Value === "" && (
        // The sheet's own empty-chapter line, laid under the empty field.
        <p
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            margin: 0,
            padding: `${Spacing.Md}px 0`,
            color: Color.ManuscriptInkMuted,
            fontStyle: "italic",
            pointerEvents: "none",
          }}
        >
          {EmptyChapterPrompt}
        </p>
      )}
      <textarea
        ref={Field}
        aria-label={Label}
        value={Value}
        onChange={(Event) => OnChange(Event.target.value)}
        onBlur={OnBlur}
        spellCheck
        rows={1}
        style={{
          display: "block",
          width: "100%",
          minHeight: "50vh",
          margin: 0,
          padding: `${Spacing.Md}px 0`,
          border: "none",
          outline: "none",
          resize: "none",
          overflow: "hidden",
          background: "transparent",
          color: "inherit",
          font: "inherit",
          lineHeight: "inherit",
          letterSpacing: "inherit",
        }}
      />
    </div>
  );
}
