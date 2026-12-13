import type { CSSProperties } from "react";
import { Color, Duration, Easing, Opacity, Size } from "@/Design/Tokens";

/** DESIGN.md › States › Focus, applied when useInteraction reports focus-visible. */
export function FocusRing(IsFocusVisible: boolean): CSSProperties {
  return IsFocusVisible
    ? { outline: `${Size.FocusRingWidth}px solid ${Color.FocusRing}`, outlineOffset: Size.FocusRingOffset }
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
