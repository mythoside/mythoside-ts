---
name: "Mythos — Library"
description: "A warm, dark library desk for series novelists: books as cloth-bound covers, serif headings, sans-serif chrome, and the manuscript on a single light sheet of paper."
---

## Overview

Mythos is a local-first desktop writing environment for novelists working on multi-book series. Rather than feeling like a software dashboard, the interface evokes a quiet library late in the evening: a dark, warm wooden desk, the writer's series standing as cloth-bound books on a shelf, and one light sheet of paper for the manuscript itself.

The visual language is calm, tactile, and literary. Headings are set in a serif, so screens read like the books they hold. Chrome recedes so the writer's prose, on the only light surface on screen, stays the brightest and largest thing in view. There are no accounts, avatars, cloud sync indicators, notification bells, gradients, glassmorphism, or decorative flourishes beyond the gilt rules on a book cover.

**Scope:** one dark theme with a light manuscript page. A light theme is out of scope for now. Tokens are named by role (desk, stationery, paper, ink, accent, manuscript), not by color, so another set can be added later without renaming anything.

## Colors

The palette is a warm dark wood with parchment and gilt, plus a light paper set for the manuscript. Every text and indicator pairing below is checked against WCAG 2.2 AA: 4.5:1 for text, 3:1 for icons, control boundaries, and focus indicators.

- **Desk (`desk`):** Dark walnut `#1C1A18` forms the outer workspace background.
- **Stationery (`stationery`):** `#24211D`, one step lighter, for sidebars, reference panels, and secondary cards.
- **Paper (`paper`):** `#2D2924`, the lightest dark layer, for elevated sheets: dialogs, popovers, elevated cards, and hovered rows (see States).
- **Ink (`ink`, `ink-muted`):** Warm parchment `#EDE6D8` for primary text (10.2:1 or more on every dark surface) and warm stone `#A79E90` for metadata, counts, and secondary labels (4.5:1 or more on every surface it is allowed on; see States).
- **Borders (`border`, `border-emphasized`, `border-control`):** Hairlines `#3A342D` and `#4A433A` are decorative only: they separate cards and panels but never carry meaning on their own. `border-emphasized` is also the shelf board under the landing covers. Form controls use `border-control` `#857C70`, which keeps 3:1 or more on every dark surface.
- **Primary (`primary`, `on-primary`):** Parchment `#EFE6D2` fills the primary action, one per screen region, with an `on-primary` `#1C1A18` label (14.0:1). It is never used for text.
- **Accent (`accent`):** Gilt `#E3C88F` for text links, focus rings, the active navigation indicator, eyebrow labels, the counts on reference cards, and any accent-colored text or icon.
- **Accent Soft (`accent-soft`):** `#3A3226` is the background of the active navigation item. It is close to paper in brightness, so it is always paired with the indicator bar described in States.
- **Success (`success`, `on-success`):** Sage `#8DB39B` for the quiet disk-save check icon.
- **Danger (`danger`, `on-danger`):** Warm coral `#E5826B` with `#1C1A18` text (6.4:1), reserved strictly for destructive actions (delete chapter, book, or character) and save or validation errors. A destructive action is never told apart by color alone; see Button.
- **Manuscript (`manuscript`, `manuscript-ink`, `manuscript-ink-muted`, `manuscript-border`):** The manuscript page keeps light paper: `#FBF8F1` with `#2A2724` prose (14.0:1), a `#716A61` book line and empty-chapter prompt (5.0:1), and a `#DFDBD3` hairline under the chapter title. These are used on the manuscript page and nowhere else.
- **Manuscript accents (`manuscript-mention`, `manuscript-focus-ring`):** Terracotta `#C67B5C` underlines character mentions in prose (never text), and `#955D45` is the focus ring on the manuscript page (5.0:1), where the gilt ring would be too faint.
- **Cloth (`cloth-*`, `cloth-ink`, `cloth-rule`):** Each book and series has a cover cloth picked by its place in its list, in this order: oxblood `#6E2E26`, teal `#24474A`, ochre `#6E5729`, indigo `#3F3A5C`, moss `#4B5A2E`, then again from the start. Cover text is `cloth-ink` `#F2E3C6` (5.4:1 or more on every cloth); the rules on a cover are gilt `cloth-rule` `#D9B77A` and decorative. A cover's color never carries meaning on its own: the title is always written on it.

Code uses the role names above. The `surface*` / `on-surface*` keys in the YAML are aliases kept for design-tool compatibility; they never appear in code.

```yaml
colors:
  desk: "#1C1A18"
  stationery: "#24211D"
  paper: "#2D2924"
  ink: "#EDE6D8"
  ink-muted: "#A79E90"
  primary: "#EFE6D2"
  on-primary: "#1C1A18"
  accent: "#E3C88F"
  accent-soft: "#3A3226"
  success: "#8DB39B"
  on-success: "#1C1A18"
  danger: "#E5826B"
  on-danger: "#1C1A18"
  focus-ring: "#E3C88F"
  hover-row: "#2D2924"
  hover-row-on-paper: "#36312B"
  border: "#3A342D"
  border-emphasized: "#4A433A"
  border-control: "#857C70"
  manuscript: "#FBF8F1"
  manuscript-ink: "#2A2724"
  manuscript-ink-muted: "#716A61"
  manuscript-border: "#DFDBD3"
  manuscript-mention: "#C67B5C"
  manuscript-focus-ring: "#955D45"
  cloth-oxblood: "#6E2E26"
  cloth-teal: "#24474A"
  cloth-ochre: "#6E5729"
  cloth-indigo: "#3F3A5C"
  cloth-moss: "#4B5A2E"
  cloth-ink: "#F2E3C6"
  cloth-rule: "#D9B77A"
  # Aliases for design tools; code uses the role names above.
  surface: "#1C1A18"
  surface-container: "#24211D"
  surface-bright: "#2D2924"
  on-surface: "#EDE6D8"
  on-surface-muted: "#A79E90"
```

### Contrast reference

| Foreground | desk `#1C1A18` | stationery `#24211D` | paper `#2D2924` | accent-soft `#3A3226` |
| --- | --- | --- | --- | --- |
| ink `#EDE6D8` | 14.0 | 12.9 | 11.6 | 10.2 |
| ink-muted `#A79E90` | 6.6 | 6.1 | 5.5 | 4.8 |
| accent `#E3C88F` | 10.7 | 9.9 | 8.9 | 7.8 |
| border-control `#857C70` | 4.2 | 3.9 | 3.5 | 3.1 |
| danger `#E5826B` | 6.4 | 5.9 | 5.3 | 4.6 |
| success `#8DB39B` | 7.5 | 6.9 | 6.2 | 5.4 |

On `hover-row-on-paper` `#36312B`, muted text keeps 4.9:1 and danger 4.7:1. Do not put muted or danger text on any surface lighter than accent-soft.

## States

Interactive states remain understated and consistent across all surfaces:

- **Hover:** A hovered row or card lifts one layer toward the light. On desk or stationery it turns `paper`; on paper surfaces (dialogs, popovers, elevated cards) it turns `hover-row-on-paper`. This one rule covers list rows, navigation rows, and character index cards alike. A book cover on the shelf lifts `8px` instead.
- **Active (current navigation item):** `accent-soft` background, a `3px` `accent` bar on the leading edge (inside the 8px corner radius), and `ink` text at weight 600. The bar and the weight carry the state; the background alone is too faint to count. Mark it with `aria-current="page"`. An active row keeps its look on hover.
- **Selected:** A row chosen in a list that drives a detail view (for example the chapter whose details are open) uses the same treatment as Active, with `aria-selected="true"`. There is only one selection style in the app.
- **Focus:** `2px solid` `accent` `#E3C88F` with `2px` offset on every interactive button, link, input, and navigation row, shown for keyboard focus (`:focus-visible`). It keeps 4.5:1 or more against every dark surface. On the manuscript page the ring is `manuscript-focus-ring` `#955D45`.
- **Disabled:** `45%` opacity with no pointer cursor (`pointer-events: none`). Disabled controls are exempt from contrast rules but must still have a visible label.
- **Error:** The control's border turns `danger`, and a message in `danger` text sits below it and names the fix ("Title can't be empty"). The message is linked with `aria-describedby`; color is never the only signal.
- **Text selection (proposed):** `accent-soft` background with `ink` text (10.2:1), never the system blue.
- **Loading:** Text only ("Loading chapters…") in `ink-muted`, no spinner. Show it only if loading takes longer than about 300ms.

```yaml
states:
  hover: "one layer lighter: desk/stationery → paper, paper → hover-row-on-paper"
  active: "accent-soft background, 3px accent leading bar, ink text weight 600"
  selected: "same as active"
  focus: "2px solid #E3C88F (#955D45 on the manuscript page), 2px offset, :focus-visible"
  disabled: "45% opacity, no pointer"
  error: "danger border and danger helper text"
```

## Typography

The core of the Mythos aesthetic is the contrast between crisp sans-serif application chrome and literary serif headings and prose.

- **Headings (`Newsreader`):** Screen titles and section headings are serif: `display-xl` `60px` for the landing and series titles, `display-lg` `44px` for other screen titles, then `headline-lg` and `headline-md`. Short descriptions under a title are `prose-lg` italic in `ink-muted`.
- **App Chrome (`Inter`):** Base `14px` for navigation, breadcrumbs, labels, buttons, and counts. An `eyebrow` (`12px`, weight 600, uppercase, `1.9px` tracking, in `accent`) can sit above a screen title.
- **Manuscript Prose (`Newsreader`):** `18px` with a generous `1.72` line height (`31px`) and a measure of 65–75 characters per line, set as `max-width: 68ch` on the text column. Used for chapter titles, manuscript body text, character biographies, and literary excerpts.
- **Icons (`Lucide`):** Lucide line icons at `1.5` stroke width and `16–18px` size, bundled with the app, never loaded from a CDN.
- **Fonts are bundled:** Inter and Newsreader ship as local font files in the app. Nothing is fetched from a font CDN at runtime or at build time.

```yaml
typography:
  display-xl:
    fontFamily: "Newsreader"
    fontSize: 60px
    fontWeight: 500
    lineHeight: 64px
    letterSpacing: -0.6px
  display-lg:
    fontFamily: "Newsreader"
    fontSize: 44px
    fontWeight: 500
    lineHeight: 50px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Newsreader"
    fontSize: 30px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Newsreader"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 30px
  title-md:
    fontFamily: "Inter"
    fontSize: 17px
    fontWeight: 500
    lineHeight: 24px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.15px
  eyebrow:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 1.9px
    textTransform: uppercase
  prose-title:
    fontFamily: "Newsreader"
    fontSize: 30px
    fontWeight: 500
    lineHeight: 38px
    letterSpacing: -0.3px
  prose-lg:
    fontFamily: "Newsreader"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 31px
  prose-md:
    fontFamily: "Newsreader"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
```

## Layout & Spacing

Designed for a `1440×900` desktop window (the default window size) with a minimum window size of `1024×700`. The primary writing workspace uses a three-column layout: a `260px` stationery navigation tree on the left, the light manuscript sheet centered on the dark desk, and a collapsible `300px` stationery context sheet on the right.

The manuscript sheet is the text column (`68ch` of `prose-lg`) plus `48px` padding on each side, and the desk around it never shrinks below `720px`. When the window is too narrow to fit all three columns at that width (below about `1280px`), the right context panel collapses by default and opens from the panel toggle in the top bar, over the desk rather than squeezing the sheet.

Other screens (Series overview, Characters, Locations, Timeline) center their stationery or paper sheets with generous surrounding desk space. The landing screen puts a `440px` welcome column beside the shelf of series covers, which wraps under it below about `520px`. The characters, locations, and timeline pages center a `1024px` column (padding excluded) on the desk beside the navigation tree, and a character's page a narrower `896px` one. The series overview is a `1024px` column (padding included) with the series title and description held to `672px`. The sentence under an empty state's heading stays within `448px`. Spacing follows a `4px` / `8px` grid.

```yaml
layout:
  default-window: 1440x900
  min-window: 1024x700
  nav-width: 260px
  context-panel-width: 300px
  manuscript-measure: 68ch
  manuscript-min-desk-width: 720px
  context-panel-auto-collapse-below: 1280px
  landing-intro-width: 440px
  landing-shelf-width: 520px
  series-overview-width: 1024px
  reference-page-width: 1024px
  character-page-width: 896px
  series-intro-width: 672px
  empty-state-text-width: 448px
```

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
```

## Elevation & Depth

Depth comes from the three tonal layers (`desk` → `stationery` → `paper`), hairline borders, and real shadows: on a dark desk a sheet casts a visible shadow. Elevated sheets (the manuscript page, dialogs, popovers, elevated cards) use `0 14px 32px rgba(0, 0, 0, 0.42)` and keep their hairline border. Book covers use a darker spine shade on their leading edge and their own shadow, `inset 6px 0 0 rgba(0, 0, 0, 0.25), 0 12px 26px rgba(0, 0, 0, 0.45)`. Dialogs dim the desk with a flat `rgba(0, 0, 0, 0.55)` tint. Never use neon glows or backdrop blurs.

## Shapes

Corners are softly rounded to feel like trimmed stationery:

- `6px` (`sm`) for small elements inside rows: book labels and tags, checkboxes, tooltips, and keyboard-shortcut hints.
- `8px` (`DEFAULT`) for buttons, inputs, menus, and list rows.
- `12px` (`lg`) for cards, sheets, and dialogs.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are quiet and immediate (subtle color shifts on hover and gentle panel collapse), with no bouncy springs, looping animations, spinners, or decorative motion. When the system's reduced-motion setting (`prefers-reduced-motion: reduce`) is active, all transitions are instant (`0ms`).

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  panel-toggle:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Quiet, literary, matter-of-fact, and respectful of the writer's focus.
- **Capitalisation:** Sentence case for all buttons, navigation items, section headers, and placeholder names ("Untitled series", "Untitled chapter"); title case only for proper series, book, character, and location names.
- **Terminology:** Always use "Series", "Series overview", "Book", "Chapter", "Characters", "Locations", and "Timeline". Never use SaaS terms like "Workspace", "Dashboard", "Sync", "Cloud", or "Share".
- **Status & Actions:** Action labels are concise verb phrases ("Open series folder", "New series", "New chapter", "Delete chapter"). Disk status is understated; see Save status.
- **Numbers:** Tabular numerals (`font-variant-numeric: tabular-nums`) for word counts, chapter numbers, and dates.
- **Counts are real:** Counts (chapters, words, mentions) come from the writer's files. Empty states appear only when the data is actually empty; there is no sample or placeholder data.

## Components

The HTML sticker sheets from the design tool (`components/*.html` in the Stitch export, not checked into this repo) are **visual reference only**, not production code.

Breadcrumb, Button, Card, List, and Typography come from the Stitch export's sticker sheets; Top bar, Navigation tree, Save status, Context panel, Empty state, Series overview, Characters, Character page, Locations, and Timeline come from its screens. Every other entry below is marked **(proposed)**: it is not in the export and was written to fill a gap, so it can change once it is designed or built.

- **Breadcrumb:** `body-md` in `ink-muted`, `/` or chevron separators, the current page in `ink`. Each ancestor is a link with a focus ring. Variants: `breadcrumb-standard`, `breadcrumb-with-icon`.
- **Book cover:** A cloth-colored cover (Colors › Cloth) with a spine shade and its shadow (Elevation). *Shelf cover:* a series on the landing shelf, `144×288px`, each later cover `24px` shorter in a repeating run of three; its title in `headline-md` between two gilt rules and its book count and last edit in `label-md` at the foot. It is a button that opens the series and lifts `8px` on hover. *Card cover:* `112×164px` on a series overview book card, with the book's roman numeral in `headline-lg`, a short gilt rule, and the title in `prose-md`; it is decorative (hidden from screen readers, since the card names the book).
- **Landing:** The header ("Mythos" in `headline-md` beside a gilt book icon, "Local manuscripts" on the right), then a welcome column (an "Your library" eyebrow, "Your writing desk" in `display-xl`, one `prose-lg` italic line, a large primary "New series" and a large secondary "Open series folder") beside the shelf: the recent series as shelf covers standing on a `10px` `border-emphasized` board, ending with a dashed "New series" place. With no series the shelf holds only that place, under "No series on this shelf yet". The footer shows the opened folder and the version.
- **Button:**
  - *Primary:* `primary` parchment fill and border with an `on-primary` label at weight 500. At most one per screen region.
  - *Secondary:* `paper` fill, `border-control` border, `ink` label.
  - *Danger:* `danger` fill with an `on-danger` label. It appears only inside a confirmation dialog, always with an explicit verb ("Delete chapter") and a trash icon, and it takes the place of the primary button there: a dialog never shows primary and danger fills side by side.
  - *Icon:* `ink-muted` icon, `32px` square hit area, and an accessible label (`aria-label`) plus a tooltip.
  - Height `32px`, radius `8px`. *Large:* `44px` tall with `24px` side padding and a weight 600 label, only for a screen's main actions (landing, series overview). Variants: `button-primary`, `button-secondary`, `button-danger`, `button-icon`, `button-with-icon`.
- **Card:** `12px` radius, `border` hairline; `stationery` on the desk, `paper` when elevated. Interactive cards follow the Hover rule. Variants: `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`. A `card-action` card is not itself clickable: its action is a `label-md` `accent` text link in a footer above a hairline, underlined on hover.
- **List:** `8px` rows; a two-line row puts metadata in `ink-muted`; trailing actions show on hover and on focus within the row, never only on hover. Rows follow the Hover, Active, and Selected states. Variants: `list-single`, `list-two-line`, `list-leading-icon`, `list-trailing-action`, `list-interactive`, `list-interactive-2`.
- **Input & textarea (proposed):** `paper` fill, `1px` `border-control` border, `8px` radius, `36px` height for single-line inputs, `body-md` text, and a placeholder in `ink-muted`. The label sits above the field in `label-md`; placeholders never replace labels. Error state as in States.
- **Dialog (proposed):** A `480px` wide `paper` sheet with a `12px` radius, a hairline border, and the soft shadow, over the desk dimmed with `rgba(0, 0, 0, 0.55)` (a flat tint, no blur). Title in `headline-md`, actions bottom-right, secondary before primary, one primary (or one danger) action. Focus moves into the dialog on open, stays trapped while open, and returns to the trigger on close; `Esc` closes it. A create dialog ("New character") holds one labeled field (Name or Title) and "Cancel" before a primary "Create character"; `Enter` creates. An empty field or a refused write shows its reason under the field, and the dialog stays open.
- **Menu & popover (proposed):** `paper`, `8px` radius, hairline border, soft shadow, `8px` padding; items follow the list Hover rule. Fully keyboard operable (arrow keys, `Enter`, `Esc`).
- **Tooltip (proposed):** `ink` background with `paper` text (11.6:1), `label-md`, `6px` radius. Shown on hover and focus after a short delay; never holds information that is not available elsewhere.
- **Navigation tree:** Lives on the stationery sidebar. Each book is a section headed by its title and chapter count in `label-md` `ink-muted`, with its chapters as rows ("1 · Saltlight"). Below a hairline at the bottom sit the series pages: Characters, Locations, and Timeline, each with a leading icon. Rows are `32px` tall and follow the Hover and Active states. (Proposed) Where chapters can be added, each book's list ends with a "New chapter" row led by a plus icon in `ink-muted`. Keyboard (proposed): arrow keys move between rows, `Enter` opens.
- **Top bar:** On the desk, above all three columns, with a hairline below: breadcrumb on the left; the chapter's word count (`label-md`, tabular), save status, and the context panel toggle on the right. Screens without a context panel leave the toggle out, and the count fits the screen: the series total on the series overview ("11,200 total words"), entries on a reference page ("6 entries"), and mentions on a character page ("5 mentions across 2 books"). No account, share, or notification controls.
- **Save status:** Three states, all in `label-md`. "Saving…" in `ink-muted` with no icon; "Saved to disk" in `ink-muted` with a `success` circle-check icon; "Couldn't save to disk" in `danger` with a "Try again" text button. The area is a polite live region (`aria-live="polite"`) so screen readers hear changes without being interrupted.
- **Empty state:** A centered `paper` sheet (hairline, soft shadow, `64px` padding) with a `headline-md` line, one sentence of `prose-md` in `ink-muted` within `448px`, and the single primary action that fills the gap ("No books yet" → "Add the first book"). No illustrations.
- **Series overview:** An eyebrow ("Series · 2 books"), the series title in `display-xl` with its description in `prose-lg` italic `ink-muted`, and a large primary "Continue writing" button; "Books in reading order" as two columns of `card-action` stationery cards (the card cover on the left; the book title in `headline-md`, chapter and word counts, a `prose-md` synopsis, and a footer with the last edit and a link to the chapter where the writer left off), with a secondary "New book" button (proposed: a book with no chapters yet offers "Add the first chapter" in its footer instead); then "Series reference" as three elevated `card-interactive` cards (the entry count in `display-lg` `accent`, the page's icon, its title, one line on what the page holds). A series with no books shows only the title and the Empty state.
- **Characters:** The navigation tree with Characters as the current page, then the `display-lg` title, one `body-md` `ink-muted` line, and a primary "New character" button above three columns of stationery `card-interactive` cards: the name in `title-md`, the role in `label-md` `ink-muted`, a `body-md` summary, and the chapter count above a hairline.
- **Character page:** A `paper` sheet with the name in `display-lg`, the role in `title-md` `ink-muted`, and the biography in `prose-lg` on the left, and the key facts as label/value rows on a `stationery` panel on the right. Under it, "Mentioned in" groups the chapters by book ("Book I · Embergate" and a chapter count above a hairline), each a `paper` card with the chapter in `body-md` weight 500 and the sentence in `prose-md` `ink-muted`, following the Hover rule.
- **Locations:** The navigation tree with Locations as the current page, then the `display-lg` title, one `body-md` `ink-muted` line, and a primary "New location" button above three columns of place cards: the name in `title-md`, the region in `label-md` `ink-muted`, and a `body-md` `ink-muted` summary. Cards are `stationery` and follow the Hover rule; the selected card turns `paper` with a `border-emphasized` border and the sheet shadow, and is marked as pressed for screen readers. Under the grid, a `paper` sheet shows the selected place: its region, its name in `headline-lg`, "Mentioned in N chapters" above a hairline, a `prose-lg` description, then its chapters grouped by book as two columns of `stationery` mention cards.
- **Timeline:** The navigation tree with Timeline as the current page, then the `display-lg` title, one `body-md` `ink-muted` line, and a primary "New note" button above the notes in the series' own order. Each row puts the date on the left, right-aligned (the year or era in `body-md` weight 500, tabular, and the season under it in `label-md` `ink-muted`), and the note on the right, past a hairline rule that runs down the page: a `paper` card with the sheet shadow, its title in `title-md`, its book as a `stationery` tag with an `sm` radius in `label-md` `ink-muted`, and the note in `prose-md` `ink-muted`. An undated note leaves the date column empty. Notes are not interactive yet.
- **Manuscript editor (proposed):** The light `manuscript` sheet with `manuscript-ink` text, a `label-md` `manuscript-ink-muted` book line ("Book I · Embergate") and `prose-title` chapter title above a hairline, then `prose-lg` for the body. An empty chapter shows "Begin writing here…" in `prose-lg` italic `manuscript-ink-muted`.
  - *Character mentions:* body text color with a `1px` `manuscript-mention` underline offset `3px` below the baseline. Never a chip or a background badge.
  - *Mention autocomplete:* typing `@` opens a menu (Menu & popover) under the caret listing matching characters.
  - *Mention hover card:* a popover with the character's name in `title-md` and the first lines of their biography in `prose-md`, shown on hover and on keyboard focus of the mention.
  - *Built so far:* the chapter's text is a plain text area that grows with the text and inherits `prose-lg`, saved to the chapter file after a short pause in typing, on leaving the field and on switching chapters. Mentions, autocomplete and the hover card are not built yet.
- **Context panel:** The character under the cursor: a `label-md` caption, the name in `headline-md`, the role in `body-md` `ink-muted`, an icon button that opens the full character page, the biography in `prose-md`, key facts as label/value rows on a `paper` panel with hairlines between them, and "Mentioned in" cards (chapter, book, and the excerpt in `prose-md` `ink-muted`) that follow the Hover rule.
- **Typography reference:** `typography-display`, `typography-body`, `typography-label`.

## Implementation notes

These keep the design consistent with the local-first desktop app; they are not visual rules.

- **Tokens live in code as TypeScript enums** in `src/Design/Tokens/` (`Color`, `Spacing`, `Radius`, `Layout`, `Size`, `TextStyle` with `TextStyles`, `Shadow`, `Duration`, …), imported from `@/Design/Tokens`. Components use these, never raw values. Change a value here and there together.
- **No CSS framework is assumed.** The prose measure is `max-width: 68ch`, not a framework class.
- **Nothing is loaded from the network:** fonts and icons ship inside the app bundle.
- **Where they live:** the font files are in `public/Fonts/` with their OFL licenses, registered by `src/Design/Fonts.ts`. Icons are the `Icon` component (`src/Components/Icon.tsx`), whose shapes are copied from Lucide 1.91.0; to add one, copy its SVG children from the same release.
- **Window:** the desktop shell opens at `1440×900` with a minimum size of `1024×700` (see Layout), set in `src-tauri/tauri.conf.json`.

## Do's and Don'ts

- **Do** keep the manuscript page (`#FBF8F1`) as the only light surface and the largest focal one.
- **Do** use bundled Lucide line icons (`stroke-width: 1.5`, `16–18px`) only where they clarify navigation or actions; never load icons from a CDN.
- **Do** render character mentions in prose with a subtle terracotta (`manuscript-mention`) underline, never as pill chips or background badges.
- **Do** pair every color-coded state with a second cue (a bar, weight, icon, or text).
- **Don't** add user accounts, avatars, sharing buttons, cloud sync badges, notification bells, or AI/sparkle icons.
- **Don't** use gradients, glassmorphism (`backdrop-blur`), purple/blue tech accents, emoji, or heavy shadows.
- **Don't** use `primary` parchment or a cloth for text or small icons; use `accent` or `ink`.
- **Don't** give a cover cloth a meaning (genre, status); it only tells books apart.
