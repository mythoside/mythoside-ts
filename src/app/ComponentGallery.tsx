"use client";

import { useState } from "react";
import { Button, ButtonVariant, Card, Dialog, IconButton, Input, ListRow, RowCurrent } from "@/Components";
import { Surface, SurfaceProvider } from "@/Design/Surface";
import { Color, Layout, Radius, Spacing, TextStyle, TextStyles } from "@/Design/Tokens";

// shortcut: a stand-in glyph until Lucide icons are bundled; replace with a real icon.
const PlaceholderIcon = <span aria-hidden="true">⋯</span>;

/** Every primitive in its states, until the app shell replaces this page. */
export function ComponentGallery() {
  const [IsDialogOpen, SetIsDialogOpen] = useState(false);
  const [IsDisabled, SetIsDisabled] = useState(false);
  const [Title, SetTitle] = useState("");

  return (
    <main style={{ display: "flex", flexDirection: "column", gap: Spacing.Xl, padding: Spacing.Xxl }}>
      <h1 style={{ ...TextStyles[TextStyle.DisplayLg], margin: 0 }}>Components</h1>

      <section style={{ display: "flex", gap: Spacing.Sm, alignItems: "center" }}>
        <Button Variant={ButtonVariant.Primary} disabled={IsDisabled}>
          New chapter
        </Button>
        <Button disabled={IsDisabled} onClick={() => SetIsDialogOpen(true)}>
          Delete chapter…
        </Button>
        <IconButton Icon={PlaceholderIcon} aria-label="More actions" disabled={IsDisabled} />
        <Button onClick={() => SetIsDisabled((Value) => !Value)}>{IsDisabled ? "Enable" : "Disable"} buttons</Button>
      </section>

      <section style={{ display: "flex", gap: Spacing.Lg, maxWidth: Layout.NavWidth * 2 }}>
        <Input Label="Chapter title" placeholder="Untitled chapter" value={Title} onChange={(Event) => SetTitle(Event.target.value)} />
        <Input Label="Book title" Error="Title can't be empty" />
      </section>

      <SurfaceProvider Value={Surface.Stationery}>
        <section style={{ background: Color.Stationery, padding: Spacing.Sm, borderRadius: Radius.Lg, width: Layout.NavWidth }}>
          <ListRow Title="Chapter 1: The Harbour" Current={RowCurrent.Page} />
          <ListRow Title="Chapter 2: Salt" Meta="2,340 words" Trailing={<IconButton Icon={PlaceholderIcon} aria-label="Chapter actions" />} />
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
            <Button Variant={ButtonVariant.Danger} onClick={() => SetIsDialogOpen(false)}>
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
