"use client";

import { useState, type ReactNode } from "react";
import { Color, Layout, Spacing } from "@/Design/Tokens";
import { useWindowWidth } from "@/Hooks/useWindowWidth";
import { ContextPanel } from "./ContextPanel";
import { TopBar, type TopBarProps } from "./TopBar";

type WritingDeskProps = {
  TopBar: TopBarProps;
  /** The navigation sidebar on the left. */
  Navigation: ReactNode;
  /** Content of the context panel on the right. */
  Panel: ReactNode;
  /** Accessible name of the panel, in sentence case ("Character sheet"). */
  PanelLabel: string;
  /** The manuscript sheet, centered on the desk. */
  children: ReactNode;
};

const PanelId = "ContextPanel";

/**
 * The three-column writing workspace (DESIGN.md › Layout & Spacing). Below
 * 1280px the context panel starts collapsed and opens over the desk instead
 * of squeezing the manuscript.
 */
export function WritingDesk({ TopBar: Bar, Navigation, Panel, PanelLabel, children }: WritingDeskProps) {
  const IsNarrow = useWindowWidth() < Layout.ContextPanelCollapseBelow;
  // Until the writer toggles it, the panel follows the window width.
  const [PanelChoice, SetPanelChoice] = useState<boolean>();
  const IsPanelOpen = PanelChoice ?? !IsNarrow;

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", background: Color.Desk }}>
      <TopBar
        {...Bar}
        Panel={{
          PanelLabel: PanelLabel.toLowerCase(),
          PanelId,
          IsPanelOpen,
          OnTogglePanel: () => SetPanelChoice(!IsPanelOpen),
        }}
      />
      <div style={{ position: "relative", flex: 1, minHeight: 0, display: "flex", alignItems: "stretch" }}>
        {Navigation}
        <main
          style={{
            flex: 1,
            minWidth: Layout.ManuscriptMinDeskWidth,
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
            padding: Spacing.Xl,
            overflowY: "auto",
          }}
        >
          {children}
        </main>
        {IsPanelOpen && (
          <ContextPanel Id={PanelId} IsOverlay={IsNarrow} Label={PanelLabel}>
            {Panel}
          </ContextPanel>
        )}
      </div>
    </div>
  );
}
