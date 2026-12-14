"use client";

import type { ReactNode } from "react";
import { Color, Layout, Spacing } from "@/Design/Tokens";
import { TopBar, type TopBarProps } from "./TopBar";

type ReferenceDeskProps = {
  TopBar: TopBarProps;
  /** The navigation sidebar, with the open reference page marked. */
  Navigation: ReactNode;
  /** Width of the centered content column, padding excluded. */
  ContentWidth: Layout.ReferencePageWidth | Layout.CharacterPageWidth;
  children: ReactNode;
};

/**
 * The series reference pages (characters, locations, timeline): the top bar,
 * the navigation sidebar, and a centered column on the desk. There is no
 * context panel, so the top bar has no panel toggle.
 */
export function ReferenceDesk({ TopBar: Bar, Navigation, ContentWidth, children }: ReferenceDeskProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", background: Color.Desk }}>
      <TopBar {...Bar} />
      <div style={{ flex: 1, minHeight: 0, display: "flex", alignItems: "stretch" }}>
        {Navigation}
        <main style={{ flex: 1, padding: `${Spacing.Xxl}px ${Spacing.Xl}px`, overflowY: "auto" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: Spacing.Xxl,
              maxWidth: ContentWidth,
              margin: "0 auto",
            }}
          >
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
