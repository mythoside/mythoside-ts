"use client";

import type { CSSProperties, ReactNode } from "react";
import { Button, ButtonVariant, Card, EmptyState, type SaveState } from "@/Components";
import { Color, Layout, Size, Spacing, TabularNumbers, TextStyle, TextStyles } from "@/Design/Tokens";
import { CountLabel, ReferenceDesk } from "@/Shell";

/** One character, as the cast list shows it. */
export type CharacterEntry = {
  Id: string;
  Name: string;
  Role?: string;
  /** A line or two from the biography. */
  Summary?: string;
  /** Chapters the character is mentioned in. */
  ChapterCount: number;
};

type CharactersProps = {
  SeriesTitle: string;
  Characters: readonly CharacterEntry[];
  /** The navigation sidebar, with Characters marked as the open page. */
  Navigation: ReactNode;
  SaveState: SaveState;
  OnRetrySave?: () => void;
  OnOpenSeries?: () => void;
  OnNewCharacter?: () => void;
  OnOpenCharacter?: (Id: string) => void;
};

const Muted: CSSProperties = { ...TextStyles[TextStyle.LabelMd], color: Color.InkMuted };

/** A stationery card for one character that opens their page. */
function CharacterCard({ Character, OnOpen }: { Character: CharacterEntry; OnOpen?: () => void }) {
  return (
    <Card OnOpen={OnOpen}>
      <span
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: Spacing.Md,
          height: "100%",
        }}
      >
        <span style={{ display: "flex", flexDirection: "column", gap: Spacing.Xs }}>
          <span style={{ ...TextStyles[TextStyle.TitleMd], color: Color.Ink }}>{Character.Name}</span>
          {Character.Role && <span style={Muted}>{Character.Role}</span>}
          {Character.Summary && (
            <span style={{ ...TextStyles[TextStyle.BodyMd], color: Color.InkMuted }}>{Character.Summary}</span>
          )}
        </span>
        <span
          style={{
            ...Muted,
            ...TabularNumbers,
            paddingTop: Spacing.Sm,
            borderTop: `${Size.BorderWidth}px solid ${Color.Border}`,
          }}
        >
          {CountLabel(Character.ChapterCount, "chapter", "chapters")}
        </span>
      </span>
    </Card>
  );
}

/** The series cast: a grid of character cards under the page title. */
export function Characters({
  SeriesTitle,
  Characters: Cast,
  Navigation,
  SaveState: State,
  OnRetrySave,
  OnOpenSeries,
  OnNewCharacter,
  OnOpenCharacter,
}: CharactersProps) {
  return (
    <ReferenceDesk
      TopBar={{
        Breadcrumb: [{ Label: SeriesTitle, OnOpen: OnOpenSeries }, { Label: "Characters" }],
        Summary: CountLabel(Cast.length, "entry", "entries"),
        SaveState: State,
        OnRetrySave,
      }}
      Navigation={Navigation}
      ContentWidth={Layout.ReferencePageWidth}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: Spacing.Md }}>
        <div style={{ display: "flex", flexDirection: "column", gap: Spacing.Xs }}>
          <h1 style={{ ...TextStyles[TextStyle.DisplayLg], color: Color.Ink, margin: 0 }}>Characters</h1>
          <p style={{ ...TextStyles[TextStyle.BodyMd], color: Color.InkMuted, margin: 0 }}>
            Cast entries, roles, and chapter appearances across {SeriesTitle}.
          </p>
        </div>
        {Cast.length > 0 && (
          <Button Variant={ButtonVariant.Primary} onClick={OnNewCharacter}>
            New character
          </Button>
        )}
      </div>

      {Cast.length > 0 ? (
        <section
          aria-label="Characters"
          style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: Spacing.Md }}
        >
          {Cast.map((Character) => (
            <CharacterCard
              key={Character.Id}
              Character={Character}
              OnOpen={OnOpenCharacter && (() => OnOpenCharacter(Character.Id))}
            />
          ))}
        </section>
      ) : (
        <EmptyState
          Title="No characters yet"
          Description="Add the people of your series here, then mention them in any chapter."
          ActionLabel="New character"
          OnAction={OnNewCharacter}
        />
      )}
    </ReferenceDesk>
  );
}
