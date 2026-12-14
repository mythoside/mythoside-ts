import type { CSSProperties, ReactNode } from "react";
import { Surface, SurfaceProvider } from "@/Design/Surface";
import { Color, Layout, Shadow, Size, Spacing } from "@/Design/Tokens";

type ContextPanelProps = {
  Id: string;
  /** Lies over the desk instead of beside it, when the window is too narrow for three columns. */
  IsOverlay: boolean;
  /** Accessible name of the panel, such as "Character sheet". */
  Label: string;
  children: ReactNode;
};

const OverlayStyle: CSSProperties = { position: "absolute", top: 0, right: 0, bottom: 0, boxShadow: Shadow.Sheet };

/** The collapsible stationery sheet on the right (DESIGN.md › Layout & Spacing). */
export function ContextPanel({ Id, IsOverlay, Label, children }: ContextPanelProps) {
  return (
    <aside
      id={Id}
      aria-label={Label}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: Spacing.Lg,
        width: Layout.ContextPanelWidth,
        flexShrink: 0,
        padding: Spacing.Lg,
        overflowY: "auto",
        background: Color.Stationery,
        borderLeft: `${Size.BorderWidth}px solid ${Color.Border}`,
        ...(IsOverlay ? OverlayStyle : {}),
      }}
    >
      <SurfaceProvider Value={Surface.Stationery}>{children}</SurfaceProvider>
    </aside>
  );
}
