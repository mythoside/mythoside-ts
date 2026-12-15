import type { CSSProperties } from "react";
import { Color, Duration, Easing, Opacity, Size } from "@/Design/Tokens";

/**
 * DESIGN.md › States › Focus, applied when useInteraction reports focus-visible.
 * Controls on the light manuscript page pass ManuscriptFocusRing.
 */
export function FocusRing(IsFocusVisible: boolean, Tint: Color = Color.FocusRing): CSSProperties {
  return IsFocusVisible
    ? { outline: `${Size.FocusRingWidth}px solid ${Tint}`, outlineOffset: Size.FocusRingOffset }
    : { outline: "none" };
}

/** DESIGN.md › States › Disabled. */
export const DisabledStyle: Readonly<CSSProperties> = {
  opacity: Opacity.Disabled,
  pointerEvents: "none",
};

/** DESIGN.md › Motion › state-change, for the given properties. */
export function StateTransition(...Properties: string[]): string {
  return Properties.map((Property) => `${Property} ${Duration.StateChange}ms ${Easing.StateChange}`).join(", ");
}
