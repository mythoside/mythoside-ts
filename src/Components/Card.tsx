"use client";

import type { CSSProperties, ReactNode } from "react";
import { FocusRing, StateTransition } from "@/Design/Interaction";
import { HoverColorOn, Surface, SurfaceProvider } from "@/Design/Surface";
import { Color, Radius, Shadow, Size, Spacing } from "@/Design/Tokens";
import { useInteraction } from "@/Hooks/useInteraction";

type CardProps = {
  /** Paper with the soft shadow instead of stationery (card-elevated). */
  IsElevated?: boolean;
  /** Makes the whole card a button that follows the Hover rule (card-interactive). */
  OnOpen?: () => void;
  children: ReactNode;
};

export function Card({ IsElevated = false, OnOpen, children }: CardProps) {
  const { IsHovered, IsFocusVisible, Handlers } = useInteraction();
  const Fill = IsElevated ? Surface.Paper : Surface.Stationery;

  const Style: CSSProperties = {
    display: "block",
    width: "100%",
    padding: Spacing.Lg,
    background: IsElevated ? Color.Paper : Color.Stationery,
    color: Color.Ink,
    border: `${Size.BorderWidth}px solid ${Color.Border}`,
    borderRadius: Radius.Lg,
    boxShadow: IsElevated ? Shadow.Sheet : "none",
    textAlign: "left",
  };

  const Content = <SurfaceProvider Value={Fill}>{children}</SurfaceProvider>;

  if (!OnOpen) return <div style={Style}>{Content}</div>;

  return (
    <button
      type="button"
      {...Handlers}
      onClick={OnOpen}
      style={{
        ...Style,
        ...(IsHovered ? { background: HoverColorOn(Fill) } : {}),
        cursor: "pointer",
        transition: StateTransition("background-color"),
        ...FocusRing(IsFocusVisible),
      }}
    >
      {Content}
    </button>
  );
}
