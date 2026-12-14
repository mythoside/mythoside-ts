---
name: "Mythos — Physical Writing Desk"
description: "A warm, calm, editorial writing desk for series novelists, built on three tactile layers of paper with sans-serif chrome and serif manuscript prose."
---

## Overview

Mythos is a local-first desktop writing environment for novelists working on multi-book series. Rather than feeling like a software dashboard, the interface evokes a quiet, sunlit physical writing desk composed of three distinct paper surfaces: a warm alabaster desk, warm sand stationery sheets for navigation and reference notes, and crisp white writing paper for the manuscript itself.

The visual language is calm, tactile, and editorial. Chrome recedes so the writer's prose remains the brightest and largest surface on screen. There are no accounts, avatars, cloud sync indicators, notification bells, gradients, glassmorphism, or decorative flourishes.

**Scope:** light mode only. A dark theme is out of scope for the first release. Tokens are named by role (desk, stationery, paper, ink), not by color, so a dark set can be added later without renaming anything.

## Colors

The palette is strictly light-mode and grounded in warm, organic paper and ink tones. Every text and indicator pairing below is checked against WCAG 2.2 AA: 4.5:1 for text, 3:1 for icons, control boundaries, and focus indicators.

- **Desk (`desk`):** Warm alabaster `#F8F6F0` forms the quiet outer workspace background.
- **Stationery (`stationery`):** Warm sand `#F0EDE4` defines sidebars, reference panels, and secondary cards.
- **Writing Paper (`paper`):** Pure white `#FFFFFF` is reserved for the manuscript page, dialogs, popovers, and hovered rows (see States).
- **Ink (`ink`, `ink-muted`):** Deep charcoal umber `#2A2724` for primary text (11.8:1 or more on every surface) and soft earthy taupe `#716A61` for metadata, counts, and secondary labels (4.5:1 or more on every surface it is allowed on; see States).
- **Borders (`border`, `border-emphasized`, `border-control`):** Hairline `#DFDBD3` and `#C9C2B4` are decorative only: they separate cards and panels but never carry meaning on their own. Form controls use `border-control` `#8C8478`, which keeps 3:1 or more against desk, stationery, and paper.
- **Accent (`terracotta`):** Warm terracotta `#C67B5C` is used sparingly: one primary action per screen region and the mention underline in prose. It is never used for text.
- **Terracotta Ink (`terracotta-ink`):** Deep terracotta `#955D45` is used for text links, focus rings, the active navigation indicator, and any terracotta-colored text or icon.
- **Terracotta Soft (`terracotta-soft`):** Warm blush sand `#F5EAE4` is the background of the active navigation item. On its own it is almost the same brightness as stationery, so it is always paired with the indicator bar described in States.
- **On Primary (`on-primary`):** `#1F1C1A` for labels on terracotta-filled buttons (5.2:1). The regular ink `#2A2724` would sit at 4.52:1, with no margin.
- **Success (`success`):** Sage forest green `#4F675A` for the quiet disk-save check icon.
- **Danger (`danger`, `on-danger`):** Deep rust `#A4442F` with `#FFFFFF` text (6.1:1), reserved strictly for destructive actions (delete chapter, book, or character) and save or validation errors. Danger and terracotta are close in hue (1.85:1 between them), so a destructive action is never told apart by color alone; see Button.

Code uses the role names above. The `primary` / `surface*` / `on-surface*` keys in the YAML are aliases kept for design-tool compatibility; they never appear in code.

```yaml
colors:
  desk: "#F8F6F0"
  stationery: "#F0EDE4"
  paper: "#FFFFFF"
  ink: "#2A2724"
  ink-muted: "#716A61"
  terracotta: "#C67B5C"
  terracotta-ink: "#955D45"
  terracotta-soft: "#F5EAE4"
  on-primary: "#1F1C1A"
  success: "#4F675A"
  on-success: "#FFFFFF"
  danger: "#A4442F"
  on-danger: "#FFFFFF"
  focus-ring: "#955D45"
  hover-row: "#FFFFFF"
  hover-row-on-paper: "#F8F6F0"
  border: "#DFDBD3"
  border-emphasized: "#C9C2B4"
  border-control: "#8C8478"
  # Aliases for design tools; code uses the role names above.
  primary: "#C67B5C"
  surface: "#F8F6F0"
  surface-container: "#F0EDE4"
  surface-bright: "#FFFFFF"
  on-surface: "#2A2724"
  on-surface-muted: "#716A61"
```

### Contrast reference

| Foreground | desk `#F8F6F0` | stationery `#F0EDE4` | paper `#FFFFFF` | terracotta-soft `#F5EAE4` |
| --- | --- | --- | --- | --- |
| ink `#2A2724` | 13.7 | 12.7 | 14.9 | 12.6 |
| ink-muted `#716A61` | 4.9 | 4.6 | 5.3 | 4.5 |
| terracotta-ink `#955D45` | 5.0 | 4.6 | 5.3 | 4.5 |
| border-control `#8C8478` | 3.4 | 3.2 | 3.7 | n/a |
| danger `#A4442F` | 5.6 | 5.2 | 6.1 | n/a |
| success `#4F675A` | 5.7 | 5.3 | 6.1 | n/a |

The pairings on terracotta-soft pass AA at 4.5:1 with no margin. Do not put muted or terracotta-ink text on any surface darker than terracotta-soft, and do not darken the hover color back toward sand: the earlier `#E9E5DA` hover dropped muted text to 4.2:1.

## States

Interactive states remain understated and consistent across all surfaces:

- **Hover:** A hovered row or card lifts one paper layer. On desk or stationery it turns `paper` white; on paper surfaces (dialogs, popovers, the manuscript sheet) it turns `desk`. This one rule covers list rows, navigation rows, and character index cards alike.
- **Active (current navigation item):** `terracotta-soft` background, a `3px` `terracotta-ink` bar on the leading edge (inside the 8px corner radius), and `ink` text at weight 600. The bar and the weight carry the state; the background alone is too faint to count. Mark it with `aria-current="page"`. An active row keeps its look on hover.
- **Selected:** A row chosen in a list that drives a detail view (for example the chapter whose details are open) uses the same treatment as Active, with `aria-selected="true"`. There is only one selection style in the app.
- **Focus:** `2px solid #955D45` with `2px` offset on every interactive button, link, input, and navigation row, shown for keyboard focus (`:focus-visible`). It keeps 4.5:1 or more against every surface.
- **Disabled:** `45%` opacity with no pointer cursor (`pointer-events: none`). Disabled controls are exempt from contrast rules but must still have a visible label.
- **Error:** The control's border turns `danger`, and a message in `danger` text sits below it and names the fix ("Title can't be empty"). The message is linked with `aria-describedby`; color is never the only signal.
- **Text selection (proposed):** `terracotta-soft` background with `ink` text (12.6:1), never the system blue.
- **Loading:** Text only ("Loading chapters…") in `ink-muted`, no spinner. Show it only if loading takes longer than about 300ms.

```yaml
states:
  hover: "one layer lighter: desk/stationery → paper, paper → desk"
  active: "terracotta-soft background, 3px terracotta-ink leading bar, ink text weight 600"
  selected: "same as active"
  focus: "2px solid #955D45, 2px offset, :focus-visible"
  disabled: "45% opacity, no pointer"
  error: "danger border and danger helper text"
```

## Typography

The core of the Mythos aesthetic is the contrast between crisp sans-serif application chrome and literary serif manuscript prose.

- **App Chrome (`Inter`):** Base `14px` with a `1.2` modular scale for navigation, breadcrumbs, labels, buttons, and screen titles.
- **Manuscript Prose (`Newsreader`):** `18px` with a generous `1.72` line height (`31px`) and a measure of 65–75 characters per line, set as `max-width: 68ch` on the text column. Used for chapter titles, manuscript body text, character biographies, and literary excerpts.
- **Icons (`Lucide`):** Lucide line icons at `1.5` stroke width and `16–18px` size, bundled with the app, never loaded from a CDN.
- **Fonts are bundled:** Inter and Newsreader ship as local font files in the app. Nothing is fetched from a font CDN at runtime or at build time.

```yaml
typography:
  display-lg:
    fontFamily: "Inter"
    fontSize: 29px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Inter"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.35px
  headline-md:
    fontFamily: "Inter"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.2px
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

Designed for a `1440×900` desktop window (the default window size) with a minimum window size of `1024×700`. The primary writing workspace uses a three-column layout: a `260px` warm sand navigation tree on the left, a centered white manuscript sheet on the alabaster desk, and a collapsible `300px` warm sand context sheet on the right.

The manuscript sheet is the text column (`68ch` of `prose-lg`) plus `48px` padding on each side, and the desk around it never shrinks below `720px`. When the window is too narrow to fit all three columns at that width (below about `1280px`), the right context panel collapses by default and opens from the panel toggle in the top bar, over the desk rather than squeezing the sheet.

Other screens (Landing, Series overview, Characters, Locations, Timeline) center their stationery or paper sheets with generous surrounding desk space. The landing sheet is `512px` wide. The characters, locations, and timeline pages center a `1024px` column (padding excluded) on the desk beside the navigation tree, and a character's page a narrower `896px` one. The series overview is a `1024px` column (padding included) with the series title and description held to `672px`. The sentence under an empty state's heading stays within `448px`. Spacing follows a `4px` / `8px` grid.

```yaml
layout:
  default-window: 1440x900
  min-window: 1024x700
  nav-width: 260px
  context-panel-width: 300px
  manuscript-measure: 68ch
  manuscript-min-desk-width: 720px
  context-panel-auto-collapse-below: 1280px
  landing-sheet-width: 512px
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

Depth is achieved primarily through the three tonal paper layers (`desk` → `stationery` → `paper`) and hairline `#DFDBD3` borders. Shadows are reserved for elevated sheets such as the manuscript page, dialogs, and popovers, and must remain very soft and wide (`0 8px 30px rgba(0, 0, 0, 0.03)`). Because that shadow is barely visible, elevated sheets always keep their hairline border too. Never use heavy drop shadows, neon glows, or backdrop blurs.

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
- **Button:**
  - *Primary:* `terracotta` fill, a `1px` `terracotta-ink` border, and an `on-primary` label at weight 500. At most one per screen region. The border is what keeps the button edge at 3:1 or more on stationery (the fill alone is 2.8:1 there).
  - *Secondary:* `paper` fill, `border-control` border, `ink` label.
  - *Danger:* `danger` fill with an `on-danger` label. It appears only inside a confirmation dialog, always with an explicit verb ("Delete chapter") and a trash icon, and it takes the place of the primary button there: a dialog never shows terracotta and danger fills side by side.
  - *Icon:* `ink-muted` icon, `32px` square hit area, and an accessible label (`aria-label`) plus a tooltip.
  - Height `32px`, radius `8px`. Variants: `button-primary`, `button-secondary`, `button-danger`, `button-icon`, `button-with-icon`.
- **Card:** `12px` radius, `border` hairline; `stationery` on the desk, `paper` when elevated. Interactive cards follow the Hover rule. Variants: `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`. A `card-action` card is not itself clickable: its action is a `label-md` text link in a footer above a hairline, underlined on hover.
- **List:** `8px` rows; a two-line row puts metadata in `ink-muted`; trailing actions show on hover and on focus within the row, never only on hover. Rows follow the Hover, Active, and Selected states. Variants: `list-single`, `list-two-line`, `list-leading-icon`, `list-trailing-action`, `list-interactive`, `list-interactive-2`.
- **Input & textarea (proposed):** `paper` fill, `1px` `border-control` border, `8px` radius, `36px` height for single-line inputs, `body-md` text, and a placeholder in `ink-muted`. The label sits above the field in `label-md`; placeholders never replace labels. Error state as in States.
- **Dialog (proposed):** A `480px` wide `paper` sheet with a `12px` radius, a hairline border, and the soft shadow, over the desk dimmed with `rgba(42, 39, 36, 0.24)` (a flat tint, no blur). Title in `headline-md`, actions bottom-right, secondary before primary, one primary (or one danger) action. Focus moves into the dialog on open, stays trapped while open, and returns to the trigger on close; `Esc` closes it. A create dialog ("New character") holds one labeled field (Name or Title) and "Cancel" before a primary "Create character"; `Enter` creates. An empty field or a refused write shows its reason under the field, and the dialog stays open.
- **Menu & popover (proposed):** `paper`, `8px` radius, hairline border, soft shadow, `8px` padding; items follow the list Hover rule. Fully keyboard operable (arrow keys, `Enter`, `Esc`).
- **Tooltip (proposed):** `ink` background with `paper` text (14.9:1), `label-md`, `6px` radius. Shown on hover and focus after a short delay; never holds information that is not available elsewhere.
- **Navigation tree:** Lives on the stationery sidebar. Each book is a section headed by its title and chapter count in `label-md` `ink-muted`, with its chapters as rows ("1 · Saltlight"). Below a hairline at the bottom sit the series pages: Characters, Locations, and Timeline, each with a leading icon. Rows are `32px` tall and follow the Hover and Active states. (Proposed) Where chapters can be added, each book's list ends with a "New chapter" row led by a plus icon in `ink-muted`. Keyboard (proposed): arrow keys move between rows, `Enter` opens.
- **Top bar:** On the desk, above all three columns, with a hairline below: breadcrumb on the left; the chapter's word count (`label-md`, tabular), save status, and the context panel toggle on the right. Screens without a context panel leave the toggle out, and the count fits the screen: the series total on the series overview ("11,200 total words"), entries on a reference page ("6 entries"), and mentions on a character page ("5 mentions across 2 books"). No account, share, or notification controls.
- **Save status:** Three states, all in `label-md`. "Saving…" in `ink-muted` with no icon; "Saved to disk" in `ink-muted` with a `success` circle-check icon; "Couldn't save to disk" in `danger` with a "Try again" text button. The area is a polite live region (`aria-live="polite"`) so screen readers hear changes without being interrupted.
- **Empty state:** A centered `paper` sheet (hairline, soft shadow, `64px` padding) with a `headline-md` line, one sentence of `prose-md` in `ink-muted` within `448px`, and the single primary action that fills the gap ("No books yet" → "Add the first book"). No illustrations.
- **Series overview:** The series title in `display-lg` with its description in `prose-md` `ink-muted` and a primary "Continue writing" button; "Books in reading order" as two columns of `card-action` stationery cards ("Book I · Embergate" in `title-md`, chapter and word counts, a `body-md` synopsis, and a footer with the last edit and a link to the chapter where the writer left off), with a secondary "New book" button (proposed: a book with no chapters yet offers "Add the first chapter" in its footer instead); then "Series reference" as three elevated `card-interactive` cards (icon, entry count, title, one line on what the page holds). A series with no books shows only the title and the Empty state.
- **Characters:** The navigation tree with Characters as the current page, then the `display-lg` title, one `body-md` `ink-muted` line, and a primary "New character" button above three columns of stationery `card-interactive` cards: the name in `title-md`, the role in `label-md` `ink-muted`, a `body-md` summary, and the chapter count above a hairline.
- **Character page:** A `paper` sheet with the name in `display-lg`, the role in `title-md` `ink-muted`, and the biography in `prose-lg` on the left, and the key facts as label/value rows on a `stationery` panel on the right. Under it, "Mentioned in" groups the chapters by book ("Book I · Embergate" and a chapter count above a hairline), each a `paper` card with the chapter in `body-md` weight 500 and the sentence in `prose-md` `ink-muted`, following the Hover rule.
- **Locations:** The navigation tree with Locations as the current page, then the `display-lg` title, one `body-md` `ink-muted` line, and a primary "New location" button above three columns of place cards: the name in `title-md`, the region in `label-md` `ink-muted`, and a `body-md` `ink-muted` summary. Cards are `stationery` and follow the Hover rule; the selected card turns `paper` with a `border-emphasized` border and the sheet shadow, and is marked as pressed for screen readers. Under the grid, a `paper` sheet shows the selected place: its region, its name in `headline-lg`, "Mentioned in N chapters" above a hairline, a `prose-lg` description, then its chapters grouped by book as two columns of `stationery` mention cards.
- **Timeline:** The navigation tree with Timeline as the current page, then the `display-lg` title, one `body-md` `ink-muted` line, and a primary "New note" button above the notes in the series' own order. Each row puts the date on the left, right-aligned (the year or era in `body-md` weight 500, tabular, and the season under it in `label-md` `ink-muted`), and the note on the right, past a hairline rule that runs down the page: a `paper` card with the sheet shadow, its title in `title-md`, its book as a `stationery` tag with an `sm` radius in `label-md` `ink-muted`, and the note in `prose-md` `ink-muted`. An undated note leaves the date column empty. Notes are not interactive yet.
- **Manuscript editor (proposed):** The `paper` sheet with a `label-md` book line ("Book I · Embergate") and `prose-title` chapter title above a hairline, then `prose-lg` for the body. An empty chapter shows "Begin writing here…" in `prose-lg` italic `ink-muted`.
  - *Character mentions:* body text color with a `1px` `terracotta` underline offset `3px` below the baseline. Never a chip or a background badge.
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

- **Do** keep the manuscript page (`#FFFFFF`) as the brightest and largest focal surface.
- **Do** use bundled Lucide line icons (`stroke-width: 1.5`, `16–18px`) only where they clarify navigation or actions; never load icons from a CDN.
- **Do** render character mentions in prose with a subtle terracotta underline, never as pill chips or background badges.
- **Do** pair every color-coded state with a second cue (a bar, weight, icon, or text).
- **Don't** add user accounts, avatars, sharing buttons, cloud sync badges, notification bells, or AI/sparkle icons.
- **Don't** use gradients, glassmorphism (`backdrop-blur`), purple/blue tech accents, emoji, or heavy shadows.
- **Don't** use `terracotta` `#C67B5C` for text or small icons; use `terracotta-ink`.
