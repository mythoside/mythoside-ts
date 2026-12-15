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

  /** Welcome column on the left of the landing screen. */
  LandingIntroWidth = 440,
  /** The shelf of series covers on the right of the landing screen, before it wraps. */
  LandingShelfWidth = 520,

  /** Content column of the series overview, padding included. */
  SeriesOverviewWidth = 1024,
  /** Series title and description above the book cards. */
  SeriesIntroWidth = 672,
  /** Content column of the characters, locations and timeline pages, padding excluded. */
  ReferencePageWidth = 1024,
  /** Content column of a single character's page, padding excluded. */
  CharacterPageWidth = 896,
  /** Sentence under an empty state's heading. */
  EmptyStateTextWidth = 448,

  /** Dialog sheet width (proposed). */
  DialogWidth = 480,
}
