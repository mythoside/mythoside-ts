"use client";

import { Icon, IconButton, IconName } from "@/Components";
import { FocusRing, StateTransition } from "@/Design/Interaction";
import { HoverColorOn, Surface } from "@/Design/Surface";
import { Color, FontWeight, Radius, Size, Spacing, TabularNumbers, TextStyle, TextStyles } from "@/Design/Tokens";
import { useInteraction } from "@/Hooks/useInteraction";

export type CharacterFact = {
  Label: string;
  Value: string;
  /** Ages, years and other numbers line up with tabular numerals. */
  IsNumeric?: boolean;
};

export type CharacterMention = {
  Id: string;
  /** "1 · Saltlight" */
  Chapter: string;
  Book: string;
  /** The sentence the mention sits in. */
  Excerpt: string;
};

type CharacterSummaryProps = {
  Name: string;
  Role?: string;
  Biography?: string;
  Facts: readonly CharacterFact[];
  Mentions: readonly CharacterMention[];
  OnOpenPage?: () => void;
  OnOpenMention?: (Id: string) => void;
};

const Muted = { ...TextStyles[TextStyle.LabelMd], color: Color.InkMuted };

function MentionCard({ Mention, OnOpen }: { Mention: CharacterMention; OnOpen?: () => void }) {
  const { IsHovered, IsFocusVisible, Handlers } = useInteraction();

  return (
    <button
      type="button"
      {...Handlers}
      onClick={OnOpen}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: Spacing.Xs,
        width: "100%",
        padding: Spacing.Md,
        textAlign: "left",
        background: IsHovered ? HoverColorOn(Surface.Paper) : Color.Paper,
        border: `${Size.BorderWidth}px solid ${Color.Border}`,
        borderRadius: Radius.Lg,
        cursor: "pointer",
        transition: StateTransition("background-color"),
        ...FocusRing(IsFocusVisible),
      }}
    >
      <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: Spacing.Sm }}>
        <span style={{ ...TextStyles[TextStyle.BodyMd], fontWeight: FontWeight.Medium, color: Color.Ink }}>
          {Mention.Chapter}
        </span>
        <span style={Muted}>{Mention.Book}</span>
      </span>
      <span style={{ ...TextStyles[TextStyle.ProseMd], color: Color.InkMuted }}>“{Mention.Excerpt}”</span>
    </button>
  );
}

/** The character under the cursor, shown in the context panel. */
export function CharacterSummary({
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
          <span style={Muted}>Character under cursor</span>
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

      {Facts.length > 0 && (
        <dl
          style={{
            margin: 0,
            padding: `${Spacing.Xs}px ${Spacing.Md}px`,
            background: Color.Paper,
            border: `${Size.BorderWidth}px solid ${Color.Border}`,
            borderRadius: Radius.Lg,
          }}
        >
          {Facts.map((Fact, Index) => (
            <div
              key={Fact.Label}
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
                gap: Spacing.Md,
                padding: `${Spacing.Sm}px 0`,
                borderTop: Index === 0 ? "none" : `${Size.BorderWidth}px solid ${Color.Border}`,
              }}
            >
              <dt style={Muted}>{Fact.Label}</dt>
              <dd
                style={{
                  ...TextStyles[TextStyle.BodyMd],
                  ...(Fact.IsNumeric ? TabularNumbers : {}),
                  margin: 0,
                  color: Color.Ink,
                  textAlign: "right",
                }}
              >
                {Fact.Value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {Mentions.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: Spacing.Sm }}>
          <h3 style={{ ...Muted, margin: 0 }}>Mentioned in</h3>
          {Mentions.map((Mention) => (
            <MentionCard
              key={Mention.Id}
              Mention={Mention}
              OnOpen={OnOpenMention && (() => OnOpenMention(Mention.Id))}
            />
          ))}
        </div>
      )}
    </>
  );
}
