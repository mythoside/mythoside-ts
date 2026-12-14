"use client";

import { type CSSProperties, type ReactNode, useState } from "react";
import { Button, ButtonVariant, EmptyState, type SaveState } from "@/Components";
import { FocusRing, StateTransition } from "@/Design/Interaction";
import { HoverColorOn, Surface, SurfaceProvider } from "@/Design/Surface";
import {
  Color,
  Layout,
  Measure,
  Radius,
  Shadow,
  Size,
  Spacing,
  TabularNumbers,
  TextStyle,
  TextStyles,
} from "@/Design/Tokens";
import { useInteraction } from "@/Hooks/useInteraction";
import { BookLabel, type BookMentions, CountLabel, MentionCard, ReferenceDesk } from "@/Shell";

/** One place in the series. */
export type LocationEntry = {
  Id: string;
  Name: string;
  /** The wider area it belongs to: "The Outer Coast". */
  Region?: string;
  /** One line for its card. */
  Summary?: string;
  /** The full description, shown once the place is selected. */
  Description?: string;
  /** Books in reading order, each with at least one mention. */
  MentionsByBook: readonly BookMentions[];
};

type LocationsProps = {
  SeriesTitle: string;
  Locations: readonly LocationEntry[];
  /** The navigation sidebar, with Locations marked as the open page. */
  Navigation: ReactNode;
  SaveState: SaveState;
  OnRetrySave?: () => void;
  OnOpenSeries?: () => void;
  OnNewLocation?: () => void;
  OnOpenMention?: (BookId: string, ChapterId: string) => void;
};

const Muted: CSSProperties = { ...TextStyles[TextStyle.LabelMd], color: Color.InkMuted };

function MentionTotal(Location: LocationEntry): number {
  return Location.MentionsByBook.reduce((Sum, Book) => Sum + Book.Mentions.length, 0);
}

/**
 * A place's card. The selected card is lifted onto paper with the soft shadow
 * and an emphasized border; the others follow the Hover rule.
 */
function LocationCard({
  Location,
  IsSelected,
  OnSelect,
}: {
  Location: LocationEntry;
  IsSelected: boolean;
  OnSelect: () => void;
}) {
  const { IsHovered, IsFocusVisible, Handlers } = useInteraction();
  const Background = IsSelected ? Color.Paper : IsHovered ? HoverColorOn(Surface.Stationery) : Color.Stationery;

  return (
    <button
      type="button"
      {...Handlers}
      onClick={OnSelect}
      aria-pressed={IsSelected}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: Spacing.Xs,
        width: "100%",
        padding: Spacing.Lg,
        textAlign: "left",
        background: Background,
        border: `${Size.BorderWidth}px solid ${IsSelected ? Color.BorderEmphasized : Color.Border}`,
        borderRadius: Radius.Lg,
        boxShadow: IsSelected ? Shadow.Sheet : "none",
        cursor: "pointer",
        transition: StateTransition("background-color"),
        ...FocusRing(IsFocusVisible),
      }}
    >
      <span style={{ ...TextStyles[TextStyle.TitleMd], color: Color.Ink }}>{Location.Name}</span>
      {Location.Region && <span style={Muted}>{Location.Region}</span>}
      {Location.Summary && (
        <span style={{ ...TextStyles[TextStyle.BodyMd], color: Color.InkMuted }}>{Location.Summary}</span>
      )}
    </button>
  );
}

/** The selected place on a paper sheet: its description and the chapters it appears in. */
function LocationDetail({
  Location,
  OnOpenMention,
}: {
  Location: LocationEntry;
  OnOpenMention?: (BookId: string, ChapterId: string) => void;
}) {
  const Total = MentionTotal(Location);

  return (
    <section
      aria-labelledby="LocationDetailTitle"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: Spacing.Xl,
        padding: Spacing.Xl,
        background: Color.Paper,
        border: `${Size.BorderWidth}px solid ${Color.Border}`,
        borderRadius: Radius.Lg,
        boxShadow: Shadow.Sheet,
      }}
    >
      <SurfaceProvider Value={Surface.Paper}>
        <header
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: Spacing.Lg,
            paddingBottom: Spacing.Md,
            borderBottom: `${Size.BorderWidth}px solid ${Color.Border}`,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: Spacing.Xs }}>
            {Location.Region && <span style={Muted}>{Location.Region}</span>}
            <h2 id="LocationDetailTitle" style={{ ...TextStyles[TextStyle.HeadlineLg], color: Color.Ink, margin: 0 }}>
              {Location.Name}
            </h2>
          </div>
          <span style={{ ...Muted, ...TabularNumbers, whiteSpace: "nowrap" }}>
            {Total === 0 ? "Not mentioned yet" : `Mentioned in ${CountLabel(Total, "chapter", "chapters")}`}
          </span>
        </header>

        {Location.Description && (
          <p style={{ ...TextStyles[TextStyle.ProseLg], color: Color.Ink, margin: 0, maxWidth: Measure.Prose }}>
            {Location.Description}
          </p>
        )}

        {Location.MentionsByBook.map((Book) => (
          <div key={Book.BookId} style={{ display: "flex", flexDirection: "column", gap: Spacing.Md }}>
            <h3 style={{ ...Muted, margin: 0 }}>Mentioned in · {BookLabel(Book.BookIndex, Book.BookTitle)}</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: Spacing.Md }}>
              {Book.Mentions.map((Mention) => (
                <MentionCard
                  key={Mention.ChapterId}
                  Chapter={Mention.Chapter}
                  Excerpt={Mention.Excerpt}
                  Fill={Surface.Stationery}
                  OnOpen={OnOpenMention && (() => OnOpenMention(Book.BookId, Mention.ChapterId))}
                />
              ))}
            </div>
          </div>
        ))}
      </SurfaceProvider>
    </section>
  );
}

/** The series places: a grid of cards, and the selected place's full entry under it. */
export function Locations({
  SeriesTitle,
  Locations: Places,
  Navigation,
  SaveState: State,
  OnRetrySave,
  OnOpenSeries,
  OnNewLocation,
  OnOpenMention,
}: LocationsProps) {
  const [SelectedId, SetSelectedId] = useState<string>();
  // Until the writer picks one, and if the picked place goes away, the first place is selected.
  const Selected = Places.find((Place) => Place.Id === SelectedId) ?? Places[0];

  return (
    <ReferenceDesk
      TopBar={{
        Breadcrumb: [{ Label: SeriesTitle, OnOpen: OnOpenSeries }, { Label: "Locations" }],
        Summary: CountLabel(Places.length, "place", "places"),
        SaveState: State,
        OnRetrySave,
      }}
      Navigation={Navigation}
      ContentWidth={Layout.ReferencePageWidth}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: Spacing.Md }}>
        <div style={{ display: "flex", flexDirection: "column", gap: Spacing.Xs }}>
          <h1 style={{ ...TextStyles[TextStyle.DisplayLg], color: Color.Ink, margin: 0 }}>Locations</h1>
          <p style={{ ...TextStyles[TextStyle.BodyMd], color: Color.InkMuted, margin: 0 }}>
            Places across {SeriesTitle}. Select a card to see the chapters it appears in.
          </p>
        </div>
        {Places.length > 0 && (
          <Button Variant={ButtonVariant.Primary} onClick={OnNewLocation}>
            New location
          </Button>
        )}
      </div>

      {Selected ? (
        <>
          <section
            aria-label="Locations"
            style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: Spacing.Md }}
          >
            {Places.map((Place) => (
              <LocationCard
                key={Place.Id}
                Location={Place}
                IsSelected={Place.Id === Selected.Id}
                OnSelect={() => SetSelectedId(Place.Id)}
              />
            ))}
          </section>
          <LocationDetail Location={Selected} OnOpenMention={OnOpenMention} />
        </>
      ) : (
        <EmptyState
          Title="No locations yet"
          Description="Add the places of your series here, from whole regions down to a single room."
          ActionLabel="New location"
          OnAction={OnNewLocation}
        />
      )}
    </ReferenceDesk>
  );
}
