/** From DESIGN.md › Elevation & Depth. Elevated sheets keep their hairline border too. */
export enum Shadow {
  /** Manuscript page, dialogs, popovers: a sheet lying on the dark desk. */
  Sheet = "0 14px 32px rgba(0, 0, 0, 0.42)",
  /** Book covers: the cloth's spine shade and its shadow on the desk. */
  Cover = "inset 6px 0 0 rgba(0, 0, 0, 0.25), 0 12px 26px rgba(0, 0, 0, 0.45)",
}

/** Flat tint behind dialogs; never a blur. */
export enum Overlay {
  Scrim = "rgba(0, 0, 0, 0.55)",
}
