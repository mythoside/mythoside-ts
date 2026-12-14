"use client";

import { Icon, IconButton, IconName } from "@/Components";
import { Surface } from "@/Design/Surface";
import { Color, Spacing, TextStyle, TextStyles } from "@/Design/Tokens";
import { type CharacterFact, FactList } from "./FactList";
import { MentionCard } from "./MentionCard";

export type { CharacterFact } from "./FactList";

export type CharacterMention = {
  Id: string;
  /** "1 · Saltlight" */
  Chapter: string;
  Book: string;
  /** The sentence the mention sits in. */
  Excerpt: string;
};

type CharacterSummaryProps = {
  /** Line above the name; by default "Character under cursor". */
  Caption?: string;
  Name: string;
  Role?: string;
  Biography?: string;
  Facts: readonly CharacterFact[];
  Mentions: readonly CharacterMention[];
  OnOpenPage?: () => void;
  OnOpenMention?: (Id: string) => void;
};

const Muted = { ...TextStyles[TextStyle.LabelMd], color: Color.InkMuted };

/** The character under the cursor, shown in the context panel. */
export function CharacterSummary({
  Caption = "Character under cursor",
  Name,
  Role,
  Biography,
  Facts,
  Mentions,
  OnOpenPage,
  OnOpenMention,
}: CharacterSummaryProps) {
  return (
    <>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: Spacing.Sm }}>
        <div style={{ display: "flex", flexDirection: "column", gap: Spacing.Xs }}>
          <span style={Muted}>{Caption}</span>
          <h2 style={{ ...TextStyles[TextStyle.HeadlineMd], margin: 0, color: Color.Ink }}>{Name}</h2>
          {Role && <p style={{ ...TextStyles[TextStyle.BodyMd], margin: 0, color: Color.InkMuted }}>{Role}</p>}
        </div>
        {OnOpenPage && (
          <IconButton
            Icon={<Icon Name={IconName.ExternalLink} />}
            aria-label="Open full character page"
            onClick={OnOpenPage}
          />
        )}
      </div>

      {Biography && <p style={{ ...TextStyles[TextStyle.ProseMd], margin: 0, color: Color.Ink }}>{Biography}</p>}

      {Facts.length > 0 && <FactList Facts={Facts} Fill={Surface.Paper} />}

      {Mentions.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: Spacing.Sm }}>
          <h3 style={{ ...Muted, margin: 0 }}>Mentioned in</h3>
          {Mentions.map((Mention) => (
            <MentionCard
              key={Mention.Id}
              Chapter={Mention.Chapter}
              Book={Mention.Book}
              Excerpt={Mention.Excerpt}
              OnOpen={OnOpenMention && (() => OnOpenMention(Mention.Id))}
            />
          ))}
        </div>
      )}
    </>
  );
}
