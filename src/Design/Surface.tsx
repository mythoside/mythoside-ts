"use client";

import { createContext, useContext, type ReactNode } from "react";
import { Color } from "@/Design/Tokens";

/** The paper layer a component sits on (DESIGN.md › Elevation & Depth). */
export enum Surface {
  Desk = "desk",
  Stationery = "stationery",
  Paper = "paper",
}

const SurfaceContext = createContext<Surface>(Surface.Desk);

export function SurfaceProvider({ Value, children }: { Value: Surface; children: ReactNode }) {
  return <SurfaceContext.Provider value={Value}>{children}</SurfaceContext.Provider>;
}

/** DESIGN.md › States › Hover: lift one paper layer; on paper, drop to desk. */
export function HoverColorOn(On: Surface): Color {
  return On === Surface.Paper ? Color.HoverRowOnPaper : Color.HoverRow;
}

/** Hover color for a transparent element (a row, an icon button) on the current surface. */
export function useHoverColor(): Color {
  return HoverColorOn(useContext(SurfaceContext));
}
