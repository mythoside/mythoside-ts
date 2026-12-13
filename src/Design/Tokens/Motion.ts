/**
 * From DESIGN.md › Motion & Micro-interaction. Under
 * `prefers-reduced-motion: reduce` every duration is 0ms.
 */
export enum Duration {
  StateChange = 120,
  PanelToggle = 200,
  /** Show a loading message only after this many ms (DESIGN.md › States). */
  LoadingDelay = 300,
}

export enum Easing {
  StateChange = "ease-out",
  PanelToggle = "cubic-bezier(0.2, 0, 0, 1)",
}
