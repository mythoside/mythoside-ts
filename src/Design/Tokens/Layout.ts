/** Window and screen regions in px, from DESIGN.md › Layout & Spacing. */
export enum Layout {
  DefaultWindowWidth = 1440,
  DefaultWindowHeight = 900,
  MinWindowWidth = 1024,
  MinWindowHeight = 700,

  /** Left stationery navigation tree. */
  NavWidth = 260,
  /** Right stationery context sheet. */
  ContextPanelWidth = 300,
  /** Below this window width the context panel starts collapsed. */
  ContextPanelCollapseBelow = 1280,

  /** Padding on each side of the manuscript text column. */
  ManuscriptSheetPadding = 48,
  /** The desk around the manuscript sheet never shrinks below this. */
  ManuscriptMinDeskWidth = 720,

  /** Stationery sheet on the landing screen. */
  LandingSheetWidth = 512,

  /** Dialog sheet width (proposed). */
  DialogWidth = 480,
}
