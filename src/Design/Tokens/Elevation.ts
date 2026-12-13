/** From DESIGN.md › Elevation & Depth. Elevated sheets keep their hairline border too. */
export enum Shadow {
  /** Manuscript page, dialogs, popovers. */
  Sheet = "0 8px 30px rgba(0, 0, 0, 0.03)",
}

/** Flat tint behind dialogs; never a blur (proposed). */
export enum Overlay {
  Scrim = "rgba(42, 39, 36, 0.24)",
}
