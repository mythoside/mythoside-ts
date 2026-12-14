"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Breadcrumb,
  Button,
  ButtonVariant,
  Card,
  Dialog,
  Icon,
  IconButton,
  IconName,
  Input,
  ListRow,
  RowCurrent,
  SaveState,
  SaveStatus,
} from "@/Components";
import { Surface, SurfaceProvider } from "@/Design/Surface";
import { Color, Layout, Measure, Radius, Size, Spacing, TextStyle, TextStyles } from "@/Design/Tokens";

const MoreIcon = <Icon Name={IconName.Ellipsis} />;

const Specimens: readonly { Href: string; Label: string }[] = [
  { Href: "/Gallery/WritingDesk", Label: "Writing desk" },
  { Href: "/Gallery/SeriesOverview", Label: "Series overview" },
  { Href: "/Gallery/SeriesOverview/Empty", Label: "Empty series" },
  { Href: "/Gallery/Characters", Label: "Characters" },
  { Href: "/Gallery/Characters/Empty", Label: "No characters" },
  { Href: "/Gallery/Locations", Label: "Locations" },
  { Href: "/Gallery/Locations/Empty", Label: "No locations" },
  { Href: "/Gallery/Timeline", Label: "Timeline" },
  { Href: "/Gallery/Timeline/Empty", Label: "No timeline notes" },
];

/** Every primitive in its states, until the app shell replaces this page. */
export function ComponentGallery() {
  const [IsDialogOpen, SetIsDialogOpen] = useState(false);
  const [IsDisabled, SetIsDisabled] = useState(false);
  const [Title, SetTitle] = useState("");

  return (
    <main style={{ display: "flex", flexDirection: "column", gap: Spacing.Xl, padding: Spacing.Xxl }}>
      <h1 style={{ ...TextStyles[TextStyle.DisplayLg], margin: 0 }}>Components</h1>
      <nav aria-label="Screen specimens" style={{ display: "flex", gap: Spacing.Lg }}>
        {Specimens.map((Specimen) => (
          <Link key={Specimen.Href} href={Specimen.Href} style={{ color: Color.TerracottaInk }}>
            {Specimen.Label}
          </Link>
        ))}
      </nav>

      <section style={{ display: "flex", flexDirection: "column", gap: Spacing.Sm }}>
        <Breadcrumb
          Items={[
            { Label: "The Ashfall Cycle", OnOpen: () => {} },
            { Label: "Embergate", OnOpen: () => {} },
            { Label: "1 · Saltlight" },
          ]}
        />
        <span style={{ display: "flex", gap: Spacing.Lg }}>
          <SaveStatus State={SaveState.Saving} />
          <SaveStatus State={SaveState.Saved} />
          <SaveStatus State={SaveState.Failed} OnRetry={() => {}} />
        </span>
      </section>

      <section style={{ display: "flex", gap: Spacing.Sm, alignItems: "center" }}>
        <Button Variant={ButtonVariant.Primary} Icon={<Icon Name={IconName.Plus} />} disabled={IsDisabled}>
          New chapter
        </Button>
        <Button disabled={IsDisabled} onClick={() => SetIsDialogOpen(true)}>
          Delete chapter…
        </Button>
        <IconButton Icon={MoreIcon} aria-label="More actions" disabled={IsDisabled} />
        <Button onClick={() => SetIsDisabled((Value) => !Value)}>{IsDisabled ? "Enable" : "Disable"} buttons</Button>
      </section>

      <section style={{ display: "flex", gap: Spacing.Md, alignItems: "center", color: Color.InkMuted }}>
        {Object.values(IconName).map((Name) => (
          <Icon key={Name} Name={Name} Dimension={Size.IconMd} Label={Name} />
        ))}
        <span style={{ ...TextStyles[TextStyle.LabelMd], display: "inline-flex", gap: Spacing.Xs, alignItems: "center" }}>
          <Icon Name={IconName.Check} Tint={Color.Success} />
          Saved to disk
        </span>
      </section>

      <section style={{ display: "flex", flexDirection: "column", gap: Spacing.Sm, maxWidth: Measure.Prose }}>
        <h2 style={{ ...TextStyles[TextStyle.ProseTitle], margin: 0 }}>Chapter 1: The Harbour</h2>
        <p style={{ ...TextStyles[TextStyle.ProseLg], margin: 0 }}>
          The ferry left at dawn, and <em>nobody</em> on the quay looked back. Çağrı, Işıl and İpek carried the
          last crates of salt down the gangway: 1,284 kilos, by the harbour master&apos;s count.
        </p>
      </section>

      <section style={{ display: "flex", gap: Spacing.Lg, maxWidth: Layout.NavWidth * 2 }}>
        <Input Label="Chapter title" placeholder="Untitled chapter" value={Title} onChange={(Event) => SetTitle(Event.target.value)} />
        <Input Label="Book title" Error="Title can't be empty" />
      </section>

      <SurfaceProvider Value={Surface.Stationery}>
        <section style={{ background: Color.Stationery, padding: Spacing.Sm, borderRadius: Radius.Lg, width: Layout.NavWidth }}>
          <ListRow Title="Chapter 1: The Harbour" Current={RowCurrent.Page} />
          <ListRow Title="Chapter 2: Salt" Meta="2,340 words" Trailing={<IconButton Icon={MoreIcon} aria-label="Chapter actions" />} />
          <ListRow Title="Chapter 3: Untitled chapter" OnOpen={() => undefined} />
        </section>
      </SurfaceProvider>

      <section style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: Spacing.Md }}>
        <Card>Stationery card on the desk.</Card>
        <Card IsElevated>Elevated paper card.</Card>
        <Card OnOpen={() => undefined}>Interactive card: hover lifts it to paper.</Card>
      </section>

      <Dialog
        IsOpen={IsDialogOpen}
        OnClose={() => SetIsDialogOpen(false)}
        Title="Delete chapter?"
        Actions={
          <>
            <Button onClick={() => SetIsDialogOpen(false)}>Cancel</Button>
            <Button Variant={ButtonVariant.Danger} Icon={<Icon Name={IconName.Trash} />} onClick={() => SetIsDialogOpen(false)}>
              Delete chapter
            </Button>
          </>
        }
      >
        <p style={{ margin: 0, color: Color.InkMuted }}>“Salt” and its 2,340 words will be moved to the trash.</p>
        <ListRow Title="Hover me inside the dialog" OnOpen={() => undefined} />
      </Dialog>
    </main>
  );
}
