// JellyRoll · SnapLogic Design System catalog
// One entry per gallery asset. `meta` keys are optional — a missing key hides
// its section + the corresponding TOC entry on the detail page.
//
// Voice: professional, technical, calm. Sentence case. No emoji.

window.JELLYROLL_DATA = {
  // Section `id`s are stable URL anchors (#section-<id>) and style keys, so they
  // do not change when a section is renamed: id "primitives" is displayed as
  // "Components" and id "components" as "Composite components".
  sections: [
    {
      num: "",
      id: "guidance",
      name: "Getting started",
      description: "How to think about and use the system — accessibility, design principles, and how to write for the UI.",
      items: [
        {
          file: "preview/foundations-accessibility.html",
          name: "Accessibility",
          tagline: "WCAG 2.1 AA guidelines — color contrast, keyboard nav, screen readers, focus management.",
          meta: {
            usage: "Apply these guidelines to every SnapLogic surface. All components in JellyRoll are built to meet WCAG 2.1 AA as a baseline. When building new components or patterns, review the keyboard interaction, focus management, and ARIA sections before implementation.",
            behaviors: "The page covers the four POUR principles, contrast ratios for core token pairings, keyboard interaction patterns, semantic HTML vs ARIA guidance, form labeling rules, image alt text requirements, focus management for modals and drawers, a testing checklist, and links to external resources."
          }
        },
        {
          file: "preview/foundations-design-principles.html",
          name: "Design principles",
          tagline: "Human-centered principles, visual principles, and cross-component behavior rules.",
          meta: {
            anatomy: "Eight human-centered design principles, six visual principles (clarity, calm and technical, density before whitespace, restraint, verb-led sentence case, real icons), and seven shared behavior rules: communicate outcomes, preserve control, choose the least disruptive surface, protect consequential actions, handle async work, place errors near recovery, and support keyboard and responsive use.",
            usage: "Start with the design principles to define the intended experience, apply the visual principles to how it looks and reads, then apply the behavior rules before adding component-specific mechanics. Component and pattern pages define the detailed interactions.",
            behaviors: "Every meaningful action communicates its result; keyboard focus follows the active task; errors preserve input and point to recovery; and async work prevents duplicates without blocking unrelated work."
          }
        },
        {
          file: "preview/foundations-content-guidelines.html",
          name: "Content guidelines",
          tagline: "Capitalization, punctuation, and field and checkbox labels. The pages beneath it cover voice, numbers, microcopy, errors, and accessibility.",
          meta: {
            usage: "Applies to all content in the UI, notifications, and error messages. Use Microsoft sentence-style capitalization for everything except Snap names and SnapLogic terms, which keep their own capitalization (refer to Terminology). Use a period for sentences and strings that act as sentences, and none for short labels or headings. Field names describe contents rather than give instructions, and checkbox labels never use double negatives. Pills and tags are uppercase only through CSS; write the source string in sentence case.",
            behaviors: "Start here, then use the pages beneath it: Terminology, Voice and grammar, Numbers, dates, and units, UI microcopy, Error messages, and Writing for accessibility."
          }
        },
        {
          file: "preview/foundations-terminology.html",
          name: "Terminology",
          parent: "preview/foundations-content-guidelines.html",
          tagline: "SnapLogic terms, product names, word choices, and spelling.",
          meta: {
            usage: "Check here before naming anything in the UI. SnapLogic terms (Snap, Snaplex, Triggered Task, SnapLogic Platform) are capitalized exactly as listed; common nouns such as pipeline, account, asset, and control plane stay lowercase. Product and technical names use the owner's exact casing. Prefer the word on the left in Use this, not that. Where this list differs from the Microsoft Writing Style Guide A–Z word list or Merriam-Webster, this list wins.",
            options: "Grouped as SnapLogic terms, Snaplex nodes and hosts, lowercase terms, product and technical names (including account types), word swaps, usage notes, and spelling and compound words."
          }
        },
        {
          file: "preview/foundations-content-voice-grammar.html",
          name: "Voice and grammar",
          parent: "preview/foundations-content-guidelines.html",
          tagline: "How we sound, plus grammar, inclusive language, and writing for translation.",
          meta: {
            usage: "The UI voice is clear, calm, and helpful; tone shifts with the moment but the voice doesn't. Use active voice, address people as you, write in the present tense, use contractions (keep do not and cannot in irreversible-action warnings and Snap error messages), and lead with what matters. One idea per sentence, aim for an eighth-grade reading level, avoid exclamation points, and use inclusive, translatable language."
          }
        },
        {
          file: "preview/foundations-content-numbers.html",
          name: "Numbers, dates, and units",
          parent: "preview/foundations-content-guidelines.html",
          tagline: "Numerals, number formatting, dates, times, time zones, units, counts, and currency.",
          meta: {
            usage: "Follows the Microsoft Writing Style Guide. In UI text use numerals for every number; in running text spell out zero through nine. Write dates as month, day, year (October 1, 2026) and use ISO 8601 where the value is data. Times take AM or PM, noon and midnight are spelled out, and time zones appear when they matter. Let the product format locale-sensitive numbers rather than typing separators by hand."
          }
        },
        {
          file: "preview/foundations-content-microcopy.html",
          name: "UI microcopy",
          parent: "preview/foundations-content-guidelines.html",
          tagline: "The words in buttons, fields, confirmations, empty states, and tooltips.",
          meta: {
            usage: "Button labels start with a verb and name the action (Save changes, Delete pipeline), never OK or Yes. Always label a field with visible text; placeholders show the shape, not an instruction. A confirm's buttons say the action, results are reported in the past tense, empty states say why they are empty and what to do, and tooltips stay to one short sentence. Errors have their own page."
          }
        },
        {
          file: "preview/foundations-content-errors.html",
          name: "Error messages",
          parent: "preview/foundations-content-guidelines.html",
          tagline: "What happened, why, and what to do next, without blaming the person.",
          meta: {
            usage: "Every error says what happened, why when it helps, and what to do next. Name the specific thing, write as a person would (couldn't, not invalid), make the next step doable, and never blame. Match the tone to the severity. Snap error messages are three strings (error, reason, resolution) written as one set, as fragments with no end punctuation because the platform appends a semicolon, with placeholders carrying the specifics.",
            behaviors: "Layout and behavior belong to the Error states and Form validation patterns; this page owns the words. Errors must be described in text (not color alone), suggest a fix when one is known, and make sense read on their own."
          }
        },
        {
          file: "preview/foundations-content-accessibility.html",
          name: "Writing for accessibility",
          parent: "preview/foundations-content-guidelines.html",
          tagline: "What writers control in WCAG 2.1 AA: plain language, links, instructions, images, and errors.",
          meta: {
            usage: "Maps content rules to the WCAG 2.1 AA success criteria a writer controls (1.1.1, 1.3.1, 1.3.3, 1.4.1, 1.4.5, 2.4.2, 2.4.4, 2.4.6, 2.5.3, 3.1.x, 3.2.4, 3.3.1 to 3.3.4, 4.1.3). Write plainly, make link text meaningful on its own, don't rely on position, shape, or color in instructions, use verbs that work with any input, label every input with visible text, describe the purpose of images, and write errors and status text that make sense read alone."
          }
        }
      ]
    },
    {
      num: "01",
      id: "foundations",
      name: "Foundations",
      description: "The visual and system primitives every component inherits — color, type, spacing, radius, shadows, surfaces, motion, breakpoints, and tokens.",
      items: [
        {
          file: "preview/colors-all-ramps.html",
          name: "Color ramps",
          navName: "Color",
          collapseChildren: true,
          tagline: "Ten named ramps × eleven steps each. Step 600 is the canonical default for each hue.",
          meta: {
            usage: "Use the `--sl-{hue}-{step}` tokens directly. Steps 50–400 read as light backgrounds and supporting tints; 500–700 carry semantic meaning; 800–1000 are nav and on-dark text. The 600 step of each ramp is the canonical default. Prefer semantic tokens (`--color-text-body`, `--color-background-primary`, etc.) over raw ramp variables in component code."
          }
        },
        {
          file: "preview/colors-semantic-text.html",
          name: "Semantic text",
          parent: "preview/colors-all-ramps.html",
          tagline: "Body, subtle, link, status, information, discovery, accents.",
          meta: {
            usage: "Use semantic text tokens rather than raw ramp values: `--color-text-body` (Indigo-900) for primary copy, `--color-text-subtle` (Grey-700) for secondary, `--color-text-link` (Blue-600) for links. Status colors map to Green-800 (success), Yellow-1000 (warning), Red-700 (alert/error). Information uses Indigo-700; Discovery uses Purple-700. AI uses the dedicated SL AI ramp — never substitute purple for AI."
          }
        },
        {
          file: "preview/dataviz-status.html",
          name: "Status colors",
          parent: "preview/colors-all-ramps.html",
          tagline: "Green / Yellow / Red / Blue mapping for pipeline run states.",
          meta: {
            usage: "Use status colors consistently across charts: Green-600 = success, Red-600 = failed, Yellow-600 = warning, Blue-600 = running, Grey-500 = queued or idle. Never re-map the colors per chart — operators learn the mapping once and rely on it across the suite."
          }
        },
        {
          file: "preview/dataviz-categorical.html",
          name: "Categorical palette",
          parent: "preview/colors-all-ramps.html",
          tagline: "Five-color chart palette for unordered categories — designed for light and dark backgrounds.",
          meta: {
            usage: "Use the categorical palette only when categories are unordered. The five colors are picked to keep relative perceived weight equal; do not extend with extra colors or you will read order into the order. For more than five categories, use a series of small-multiple charts."
          }
        },
        {
          file: "preview/dataviz-diverging.html",
          name: "Diverging palette",
          parent: "preview/colors-all-ramps.html",
          tagline: "Two-hue chart ramps for values around a meaningful midpoint.",
          meta: {
            usage: "Use a diverging palette for values that fan out from zero or a target — deltas, sentiment, percent change. The midpoint is always Grey or off-white; ends are color-coded by direction. Pair with a clear legend showing the midpoint and the units."
          }
        },
        {
          file: "preview/dataviz-sequential.html",
          name: "Sequential palette",
          parent: "preview/colors-all-ramps.html",
          tagline: "Single-hue chart ramps for ordered values — counts, magnitudes, percentages.",
          meta: {
            usage: "Use a sequential ramp when the value has a meaningful order with one extreme. Most often Green (success / volume) or Blue (neutral). Encode larger values with the darker step. For two-sided values around a meaningful zero, use a Diverging palette."
          }
        },
        {
          file: "preview/type-scale.html",
          name: "Type scale",
          navName: "Typography",
          collapseChildren: true,
          tagline: "Display through Micro — eight steps with set line heights and weight conventions.",
          meta: {
            usage: "Use these eight steps for every text element. Body and labels are 14/22 Regular; headings step up from Card Title 18 to Display 56. Labels and headings sit at ExtraBold (800); body at Regular (400). The contrast between thin body and chunky labels is the system's signature — do not introduce intermediate weights for emphasis."
          }
        },
        {
          file: "preview/type-faces.html",
          name: "Type specimen",
          parent: "preview/type-scale.html",
          tagline: "Acherus Grotesque, weights 200–900, plus the SF Mono code font.",
          meta: {
            usage: "Acherus Grotesque is the system sans across every weight. Reach for the mono stack only inside code blocks, tokens, JSON snippets, and timestamps. Italic is reserved for placeholders (Light Italic 300) and the rare in-line citation — never used for emphasis."
          }
        },
        {
          file: "preview/spacing-scale.html",
          name: "Spacing",
          tagline: "Strict 4-pt grid: 0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80.",
          meta: {
            usage: "Use `--space-*` tokens for every margin, padding, and gap. Never hardcode pixel values. Layout containers use 64px horizontal padding, frame headers use 48px top/bottom padding, cards use 16px internal padding, and inputs use 8px top/bottom × 12px left/right for a 40px-tall field."
          }
        },
        {
          file: "preview/spacing-radius.html",
          name: "Radius",
          tagline: "Restrained corners: 2 / 4 / 6–8 / 999px.",
          meta: {
            usage: "Use 2px for small inline elements (badges, chips), 4px as the default for cards and buttons, 6–8px for large surfaces and modals, and 999px for pill tags only. Never invent intermediate values."
          }
        },
        {
          file: "preview/spacing-shadows.html",
          name: "Shadows",
          tagline: "Light, blueish, low-spread — borders carry more weight than shadows in this system.",
          meta: {
            usage: "Resting card shadow is `0 2px 4px rgba(206, 217, 240, 0.8)` — literally a tint of Blue-200. Modal panels use `--shadow-overlay-strong`; popovers and lightweight overlays use `--shadow-overlay`. Focus rings use a 3px Teal-600 halo at 35% alpha. No heavy drop shadows, no neumorphism, no glow."
          }
        },
        {
          file: "preview/colors-surfaces.html",
          name: "Surfaces",
          tagline: "Navbar · Canvas · Sunken · Raised · Overlay — five elevation planes.",
          meta: {
            usage: "Compose interfaces from five surfaces. Navbar (Indigo-1000) carries the dark global chrome only. Canvas (white) is the default page. Sunken (Grey-100) nests inside Canvas for inline panels. Raised (white + shadow) lifts cards and drawers. Overlay sits on top for modals and popovers. Use elevation to organize complexity, not for decoration."
          }
        },
        {
          file: "preview/foundations-motion.html",
          name: "Motion",
          tagline: "Durations and easings for transitions and animations.",
          meta: {
            usage: "Compose transitions from one `--duration-*` (Fast 120ms, Normal 200ms, Slow 320ms) and one `--ease-*` curve (Standard, In, Out). Default to `--duration-normal var(--ease-standard)` for hover and state changes; use `--duration-slow var(--ease-out)` for entrances like drawers and modals; use `--ease-in` for exits. Avoid bespoke durations — consistency across the product matters more than per-component tuning."
          }
        },
        {
          file: "preview/foundations-breakpoints.html",
          name: "Breakpoints",
          tagline: "Viewport widths — sm 640, md 768, lg 1024, xl 1280.",
          meta: {
            usage: "The breakpoint scale targets four common widths. Because CSS custom properties cannot be used inside `@media` queries, the `--bp-*` tokens are exposed for JS (matchMedia, ResizeObserver) and the same numbers should be mirrored in your SCSS or CSS-in-JS layer for media query authoring. Mobile-first: write base styles for the smallest viewport and add `min-width` media queries to step up."
          }
        },
        {
          file: "preview/foundations-zindex.html",
          name: "Z-index",
          tagline: "8-step stacking scale — base through toast.",
          meta: {
            usage: "Use `--z-*` tokens instead of literal z-index values. The scale runs Base (0), Dropdown (1000), Sticky (1100), Overlay (1200), Modal (1300), Popover (1400), Tooltip (1500), Toast (1600). Tooltips sit above popovers because they can appear inside popovers; toasts sit highest so they're never occluded. Never set z-index outside this scale."
          }
        },
        {
          file: "preview/foundations-selection-skeleton.html",
          name: "Selection & skeleton",
          tagline: "Text highlight and loading placeholder colors.",
          meta: {
            usage: "`--color-selection-bg` and `--color-selection-text` style the browser's text-highlight via a global `::selection` rule — no per-component wiring needed. For loading placeholders, fill bands with `--color-skeleton` on light surfaces and `--color-skeleton-on-dark` (a white-alpha overlay) on dark surfaces like the nav rail — light grey reads too bright on navy. Bands pulse opacity 1 → 0.5 → 1 at 2s (disabled under prefers-reduced-motion); keep it subtle. Skeletons should match the eventual content's geometry — same row heights, same line widths."
          }
        },
        {
          file: "preview/foundations-tokens.html",
          name: "Tokens",
          tagline: "All CSS custom properties — color ramps, semantic tokens, typography, spacing, radius, shadows, field, and AI.",
          meta: {
            usage: "Import `colors_and_type.css` and reference tokens by name in your CSS or inline styles. Prefer semantic tokens (`--color-text-body`, `--color-background-primary`, etc.) over raw ramp variables in component code. Raw ramp tokens (`--sl-blue-600`) are appropriate only when building new semantic tokens or one-off brand moments."
          }
        }
      ]
    },
    {
      num: "02",
      id: "brand",
      name: "Brand",
      description: "The SnapLogic logo, brand gradient, and iconography, and how to apply them.",
      items: [
        {
          file: "preview/brand-logo.html",
          name: "Logo",
          tagline: "SnapLogic wordmark + snap-icon. White-on-dark version supplied.",
          meta: {
            usage: "Use the white wordmark on the dark navbar and any dark brand surface. The wordmark and snap-icon ship together — do not separate them, recolor them, or pair the wordmark with a non-system glyph. Minimum clear space around the mark is the height of the snap-icon."
          }
        },
        {
          file: "preview/colors-gradient-brand.html",
          name: "Brand gradient",
          tagline: "linear-gradient(90deg, #008380 29%, #0841B4 100%) — horizontal teal → blue.",
          meta: {
            usage: "Reserved for hero/marketing surfaces, launcher backgrounds, and brand moments — never for normal UI. Distinct from `--color-background-primary-hover`, which uses a slightly different teal at a 112.63° diagonal for primary-button hover only."
          }
        },
        {
          file: "preview/brand-iconography.html",
          name: "Iconography",
          tagline: "202 outlined line icons — 24×24 viewbox, currentColor stroke.",
          meta: {
            anatomy: "Each icon is a 24×24 SVG with `viewBox=\"0 0 24 24\"`, 2px stroke, rounded caps and joins, and `stroke=\"currentColor\"` so it inherits text color. No fills (except a single white-fill contrast detail in one icon).",
            options: "Sizes: 24px default, 16px inline / dense contexts, 20px nav rail. Outlined glyphs by default; filled status pictograms (running check, failed dot, sticky star) are the only exception. Click any icon in the gallery to copy its name.",
            usage: "Pick the icon whose metaphor matches the action or object directly — never invent a custom mark. Drop the SVG inline (or reference via `<svg><use href=\"icons/{name}.svg\">`) so it picks up the surrounding text color. For vendor logos (AWS, Salesforce, GitHub) the system falls back to Font Awesome 6 brands at matching stroke weight.",
            behaviors: "Icon-only buttons require an explicit `aria-label`. Icons paired with text take `aria-hidden=\"true\"` so screen readers don't read them twice. The icon inherits `currentColor` from its parent — never hardcode a tint."
          }
        }
      ]
    },
    {
      num: "03",
      id: "primitives",
      name: "Components",
      description: "Single-purpose components — each does one job. What composite components and patterns are assembled from.",
      items: [
        {
          file: "preview/components-ai-loading-indicator.html",
          name: "AI loading indicator",
          tagline: "The SnapGPT mark folds into three dots that move in a wave, while AI works on a task.",
          meta: {
            anatomy: "A row of 40px on `--ai-tint` with a 1px edge in `--sl-ai-300`: the SnapGPT mark (`assets/snapgpt-icon.svg`, 20px, `--ai-accent`) · task label 14/22 Regular, one line, with a shimmer · elapsed time from 0:05, 12px · tertiary sm Stop button. On SnapGPT surfaces, the label starts with the name of SnapGPT or of the agent, in Extra Bold.",
            options: "Task (default): label, time and Stop. Label only: \"Thinking…\", where the task has no name. Agent: the name, then the action and the object, on SnapGPT surfaces. Bare: no ground and no edge, for a container that already has them.",
            usage: "Use wherever AI works on a task: SnapGPT, a table that the AI fills, a form, an editor. The task can take from a few seconds to some minutes. Name the task and start with the verb, for example Generating column descriptions. Use the Spinner for other waits under 10 seconds. At rest and as an icon, never redraw the mark. In SnapGPT, Stop is only in the composer, in the place of Send.",
            behaviors: "At the start, the six nodes of the mark fold in pairs into three dots in 500ms. The dots move 1.5px up and down in a wave, 1.4s for each cycle. A shimmer of `--ai-accent` crosses the label in the same 1.4s. The time shows from 5 seconds, as 0:05. A long label ends with an ellipsis. Stop keeps what the AI already made. A disabled control never has the focus. At the end, the dots fade and a Lucide icon takes the place of the mark: circle-check for a result, circle-stop for a stop. Where the mark stays, as in \"Auto chose Troubleshooter.\", the dots open into the mark. A failure shows Retry. Outside a chat, the label is `role=\"status\"` and a failure is `role=\"alert\"`. In a chat, the thread is `role=\"log\"`. The time is `aria-hidden`. With reduced motion, the mark cross-fades to the dots, and a slow light passes from dot to dot. The shimmer stops. The time still counts."
          }
        },
        {
          file: "preview/components-avatar.html",
          name: "Avatar",
          tagline: "User identity glyph — initials, photo, or fallback icon.",
          meta: {
            anatomy: "Circular crop · sizes 20 / 24 / 32 / 40 / 56 / 72 / 96. Background is a deterministic ramp pick based on the name hash; initials in white ExtraBold; photo when present.",
            options: "Photo, initials (default), system icon (when no name); with optional status dot anchored bottom-right.",
            usage: "Use for any user or system actor reference. Pair with the user's name on first reference; standalone in dense lists. Initials are the first letter of the first and last name (uppercase)."
          }
        },
        {
          file: "preview/components-badges.html",
          name: "Badge",
          tagline: "Compact status or metadata pill, 10px ExtraBold uppercase.",
          meta: {
            anatomy: "Pill at 999px radius · 10/14 ExtraBold uppercase text · 6–8px horizontal padding · 2–4px vertical padding · optional 6px status dot prefix.",
            options: "Tones: neutral, info (Blue), success (Green), warning (Yellow), danger (Red), discovery (Yellow-500). Sizes: default, small. With or without leading dot.",
            usage: "Use to label state or category at a glance — pipeline status, environment, account tier. Never use to display free-form text or numbers; for those use a Chip or inline count."
          }
        },
        {
          file: "preview/components-buttons.html",
          name: "Buttons",
          tagline: "Verb-led actions in primary, secondary, tertiary, and destructive variants.",
          meta: {
            anatomy: "Label (sentence case, 1–3 words) · optional leading or trailing 16px icon · 1.5px transparent or colored border · 4px radius. Heights: lg 40px, md 36px, sm 28px. Icon-only buttons are square at the same height.",
            options: "Variants: primary (filled blue), secondary (white with blue border), tertiary/text (no border, underline on hover), destructive (red fill). Sizes: lg / md / sm. Icon-only variant for each.",
            usage: "One primary per screen for the single most important action. Secondary for supporting actions. Tertiary/text for low-emphasis actions inside dense forms or tables. Destructive only for irreversible operations — pair with a confirm modal.",
            behaviors: "Primary hover applies the teal→blue gradient (`--color-background-primary-hover`) — not a darker blue. Pressed = Teal-400. Secondary stays white on hover; only border + text shift blue → teal. Tertiary underlines on hover. Press never uses transforms — color only. Disabled drops to Blue-200 with white text and removes the pointer."
          }
        },
        {
          file: "preview/components-calendar.html",
          name: "Calendar",
          tagline: "Month grid with prev/next navigation, today marker, and date or range selection.",
          meta: {
            anatomy: "Month/year header with prev/next chevron buttons · weekday header row · always a fixed 6-week grid of day cells, padded with out-of-month days so the height never changes as you page through months. Today is marked with a 1.5px Blue-600 border; the selected day is a Blue-600 fill with white text; a range fills its endpoints and tints the days between in Blue-100.",
            options: "Single date or range; min/max bounds and disabled dates; out-of-month days muted; locale-aware first-day-of-week.",
            usage: "Use as the always-visible month grid — scheduling, range filters — and as the primitive inside Date picker, which wraps it in a popover anchored to an input. Reach for Date picker when the calendar opens from a typed field; use Calendar directly when the grid is always shown. For a flat list, use Menu; for a hierarchy, use Tree.",
            behaviors: "Prev/next move by month; arrow keys move by day, Page Up/Down by month, Enter selects. Today always carries the Blue-600 border; selection never relies on color alone (fill + white text). In a single-month grid, out-of-month days are muted but fully live — they hover, select, and take the range tint, and an endpoint landing on one renders as a full pill, because this is the only copy of that date on screen. The two-month range view in Date picker inverts this: there the duplicate copies go inert."
          }
        },
        {
          file: "preview/components-card.html",
          name: "Card",
          tagline: "White surface with a 1px Grey-300 border. Borders — not shadow — indicate selection.",
          meta: {
            anatomy: "White fill · 1px Grey-300 border · 4px radius · 16px internal padding · `--shadow-raised` shadow. Optional header, body, and footer sections.",
            options: "Interactive vs static. With or without header / footer slots.",
            usage: "Use to group a single object's attributes (a pipeline, a snap, a connection). For a list of objects, use a Table. Cards do not stretch to fill their parent — they sit at intrinsic width or in a grid.",
            behaviors: "Hover bumps the border to 1.5px Blue-600 and may raise the shadow one step. Selected goes to 3px Blue-600 — same color shift, thicker border. The shadow never increases on selection (that's reserved for hover)."
          }
        },
        {
          file: "preview/components-checkbox.html",
          name: "Checkbox",
          tagline: "Binary selection with optional indeterminate state.",
          meta: {
            anatomy: "20px square · 1.5px Grey-600 border · 4px radius · label to the right (14/22). Checked: Blue-600 fill with white check. Indeterminate: Blue-600 fill with white horizontal dash. Error: white fill with Red-600 border.",
            options: "States: unchecked, checked, indeterminate, disabled, error. Sizes: default 20px; dense 16px (same 4px radius) for table, tree, and popover contexts. The dense size is the same shared control the Tree and Tree select rows use.",
            usage: "Use for boolean selections in forms and for selecting rows in a table or list. For a single optional yes/no, prefer a Toggle. Indeterminate is reserved for the parent of a partially-selected group.",
            behaviors: "Click anywhere on the box or label toggles. Space toggles when focused. Disabled uses explicit muted fill, border, and label colors instead of opacity. Focus uses the global 3px Teal-600 halo."
          }
        },
        {
          file: "preview/components-chip.html",
          name: "Chip",
          tagline: "Selectable or removable label for filters, tags, and multi-select values.",
          meta: {
            anatomy: "Pill (4px radius for tag-style, 999px for filter-style) · 12/16 Medium text · optional leading icon · optional trailing `×` remove · 6–10px horizontal padding.",
            options: "Static (display only), removable (with `×`), selectable (toggle), with leading icon.",
            usage: "Use for free-form labels (tags, applied filters, selected multi-select values). For fixed status enums, use a Badge instead.",
            behaviors: "Click the `×` removes; click the chip body toggles selection (where applicable). Removed chips animate out in 100ms with no shift of the remaining row."
          }
        },
        {
          file: "preview/components-field-anatomy.html",
          name: "Field anatomy",
          parent: "preview/components-inputs.html",
          tagline: "Label, optional indicator, control, help text, error — in that order.",
          meta: {
            usage: "Reference for the canonical field stack. Label above (14/22 ExtraBold) · optional optional/required indicator · control · help text below (12/18 Grey-700) · inline error in Red-600 with a `circle-alert` icon. Never invert this order, and never put help text above the control. Trailing slot: a clear `×` pairs freely with a *passive* trailing element (validation check, status, loading spinner, `⌘K` badge), but do not stack two interactive buttons. The test is scope: the trailing slot is for affordances acting on the value in this field (clear it, reveal it, validate it). Anything acting on the results the field filters (group by, sort, density, saved view) is a different object and by default moves outside as a sibling button in the same toolbar row, per Filter, sort, faceted search — where it can carry a visible label and its current setting instead of hiding behind an icon. Rail exception: where the field spans a narrow panel with no toolbar row to move into (the Designer asset palette and other inverse rails), one view control may share the slot if it acts on the list below, is icon-only at 16px in the magnifier's subtle grey with no button chrome, is the only one (clear + one is the ceiling), and is a real `<button>` with `aria-label` plus `aria-haspopup`/`aria-expanded` when it opens a menu. Order still applies in both cases: clear innermost, the persistent control pins the edge — reversed, the persistent icon shifts sideways every time the transient `×` appears or leaves."
          }
        },
        {
          file: "preview/components-field-states.html",
          name: "Field states",
          parent: "preview/components-inputs.html",
          tagline: "Rest, hover, focus, filled, disabled, read-only, error, AI-generating, AI-review.",
          meta: {
            usage: "Canonical state *vocabulary* for fields — not a checklist every control fills in. Which states an input renders, and where they sit, follows that control's anatomy and slot budget. Universal (every input): default/hover/focus/disabled/read-only/error/warning — border and message treatments that need no icon slot. Anatomy-permitting (only where a trailing/leading slot is free): success and loading — a chevron, stepper, or reveal-eye already owning the slot forces success to border-only and loading to the leading slot, the panel, or N/A. Never invent token *values* — extend the `--field-*` set instead."
          }
        },
        {
          file: "preview/components-inputs.html",
          name: "Inputs",
          tagline: "Standard 40px-tall single-line text input.",
          meta: {
            anatomy: "Label above (14/22 ExtraBold) · field (40px tall, 8px top/bottom × 12px left/right padding, 1px Grey-400 border, 4px radius) · optional help text below (12/18 Grey-700) · optional inline error.",
            options: "Sizes: default 40px, compact 32px. States: rest, hover, focus, filled, disabled, read-only, error. Optional leading or trailing icon slot.",
            usage: "Use for short single-line input — names, emails, IDs. Placeholder is Light Italic and describes the shape (`dd/mm/yyyy`, `Search snaps`), not an exhortation. Help text clarifies expectations rather than restating the label.",
            behaviors: "Border shifts Grey-400 → Blue-600 on hover and → Teal-600 on focus, where it pairs with the `--ring-focus` halo. Error replaces the border with Red-600 and shows an inline message; the fill stays white. Disabled swaps to the disabled tokens (Blue-100 fill, Blue-200 border) with `cursor: not-allowed` — it does not change opacity. Read-only keeps a de-emphasized Grey-300 border on a Grey-100 fill, and the value stays selectable."
          }
        },
        {
          file: "preview/components-menu.html",
          name: "Menu",
          tagline: "Light, button-anchored action menu for commands and single-select.",
          meta: {
            anatomy: "White panel (`--color-surface-overlay`) · 1px Grey-300 hairline · 4px radius · `--shadow-overlay`. Items are 14/22 Medium with 8px/12px padding, an optional 16px leading Lucide icon and trailing `⌘` shortcut. Optional 10px ExtraBold uppercase group labels and 1px Grey-200 dividers.",
            options: "Item states: default, hover/focus (Grey-100), selected (Blue-100 fill / Blue-700 text / trailing check), destructive (Red-600), disabled (Grey-400). With or without icons, shortcuts, group labels, and dividers.",
            usage: "Use as the light on-canvas action menu anchored to a button — split-button options, row `More` actions, dropdown buttons, single-select pickers. This is distinct from the dark navy header dropdowns (`dropdown.css`), which are reserved for the global header. Keep destructive actions last, below a divider.",
            behaviors: "Opens 2px below its trigger and flips above when it would clip the viewport. Width ≥ 200px, growing to the longest item. Trigger carries `aria-haspopup=\"menu\"` + `aria-expanded`; roving focus with ↑/↓, Enter activates, Esc closes and returns focus to the trigger. Sits at `--z-popover`."
          }
        },
        {
          file: "preview/components-notification-dot.html",
          name: "Notification dot",
          tagline: "8px red dot anchored to the top-right of an icon or avatar.",
          meta: {
            usage: "Use to mark unread or new items on bell icons, avatars, and menu rows. The dot is decorative — keep an `aria-label` on the parent control describing the count or state. For numeric counts, use a Badge instead."
          }
        },
        {
          file: "preview/components-number.html",
          name: "Number input",
          tagline: "Numeric input with optional stepper and unit suffix.",
          meta: {
            anatomy: "Field · optional stepper (chevron-up / chevron-down stacked on the right) · optional unit suffix inside the field (e.g., `MB`, `ms`).",
            options: "Plain (no affix), unit suffix, or prefix — the stepper is independent and available with any of them. Integer or decimal precision. Min/max/step bounds. Width is fluid by default; add `--fit` with `--digits` set to the character count of the longest legal value when the field should be no wider than the values it can hold.",
            usage: "Use for bounded numeric values — counts, timeouts, sizes. Use with a unit suffix when the unit clarifies meaning. For unbounded text-like numerics (phone, ID), use a plain Input. **Stepper rule:** show the stepper when this field is the only control for its value; omit it when something else in the same row already changes that value — a paired Slider, for instance — or when the field is `readonly`. One value never gets two increment affordances. Composing this field inside another component means using it as-is and switching off the parts the host already provides; never re-create the field to change its size, font, or affix treatment.",
            behaviors: "The browser's own `type=number` spin buttons are always suppressed — the component draws its own stepper, and the native ones otherwise sit on top of the value and clip it. Arrow up/down increments by step; Shift+arrow by 10× step. Steppers respect min/max bounds and disable at the limits. Pasting non-numeric input is rejected silently. On blur, a value outside min/max snaps to the nearest bound and the field surfaces its own inline error — it does not rewrite the value while the user is still typing. Decimal separator matches the user's locale."
          }
        },
        {
          file: "preview/components-password.html",
          name: "Password field",
          tagline: "Masked input with a show/hide toggle.",
          meta: {
            anatomy: "Field with the value rendered as bullet characters · trailing eye icon button (Lucide `eye` / `eye-off`) that toggles visibility.",
            options: "Plain, with strength meter, with show/hide toggle (default on).",
            usage: "Use for any credential or sensitive token. Auto-disable browser auto-fill suggestions only on confirm / current-password fields where the prompt would be misleading.",
            behaviors: "Toggling visibility does not refocus the field. The strength meter, when shown, is a 4-bar meter on the 600 ramp — weak (Red-600) · fair (Orange-600) · good (Yellow-700) · strong (Green-600), no numeric score. Error state borders Red-600 on a white fill, like Text input. On a read-only field the reveal eye stays enabled — viewing is not editing; it is disabled only when the whole field is disabled."
          }
        },
        {
          file: "preview/components-radio.html",
          name: "Radio",
          tagline: "Single-choice from a small visible set.",
          meta: {
            anatomy: "20px circle · 1.5px Grey-600 border · label to the right (14/22). Checked: white fill with a Blue-600 ring and 10px Blue-600 center dot. Error: white fill with Red-600 border.",
            options: "States: unselected, hover, focus, selected, disabled, error. Sizes: default 20px; dense 16px for table, tree, and popover contexts. Layout: vertical (8px gap, default) or horizontal (24px column gap, 8px row gap).",
            usage: "Use for picking one of 2–5 options where all options should be visible at once. Above 5 options, prefer a Select. Below 2 options, this is a toggle, not a radio group.",
            behaviors: "Use fieldset + legend for semantic groups. Click anywhere on the circle or label selects. Arrow keys move between options within the group; Tab jumps past the group. Focus uses the global Teal halo and does not replace state borders. Selected + hover has no extra visual change. Disabled uses explicit muted fill, border, dot, and label colors instead of opacity."
          }
        },
        {
          file: "preview/components-search-field.html",
          name: "Search field",
          tagline: "Input with a leading search icon and a clear-on-typed affordance.",
          meta: {
            anatomy: "Leading Lucide `search-sm` icon · field · trailing clear `×` button that appears once there is text. Placeholder describes the shape (`Search snaps`). The clear `×` owns the trailing slot. Passive elements may share it freely: the `⌘K` badge, a validation check, a loading spinner. Controls that act on the *results* rather than on the text (group by, sort, density, saved view) sit outside as sibling buttons in the same toolbar row, per Filter, sort, faceted search — except in a narrow rail, where there is no toolbar row to move into and one icon-only view control may share the slot (see Field anatomy's rail exception). Either way the order holds: clear innermost, the persistent control pinned to the edge, so the transient `×` can come and go without shifting it.",
            options: "Sizes: default 40px or compact 32px — use compact on dense surfaces such as table and filter toolbars. Surfaces: default bordered white field, or `sl-search--inverse` on dark surfaces (Designer rail, SnapGPT panel, Indigo 1000 nav), which swaps to a near-transparent fill with a Blue-300 25% border and keeps the teal focus ring. Inverse is a surface modifier only — compose it with the compact size for the rail. There is no filled variant: an opaque grey fill would collide with the state fills (Grey-100 read-only, Blue-100 disabled, AI-100 review). On light surfaces the field keeps its border even when compact, so the input target stays discoverable in a toolbar.",
            usage: "Use for filtering visible content on the current screen. For navigating to results on another screen, use the global Search overlay instead. Debounce input by 350ms (`--validate-debounce`) before triggering a request.",
            behaviors: "Esc clears when focused. Clear button removes text and refocuses the field. On submit (Enter), the request fires immediately, bypassing the debounce. A view control that acts on the results (not the field's text) stays enabled when the field is read-only; it is disabled only when the field itself is disabled."
          }
        },
        {
          file: "preview/components-segmented-control.html",
          name: "Segmented control",
          tagline: "Compact horizontal switch for 2–5 mutually exclusive options.",
          meta: {
            anatomy: "Inset track with a 1px outer border and 2–3px padding · selected segment is a Blue-600 pill with white text · unselected segments are transparent · text-only, icon-only, or icon + text segments.",
            options: "Sizes: large 40px, medium 30px (default), small 24px. Surfaces: default transparent light track, white `sc--on-sunken` track for Grey-100 backgrounds, or `sc--inverse` for dark backgrounds.",
            usage: "Use to flip between views inside a single surface (list / grid, day / week / month, summary / details). Use large in page or table toolbars beside 40px fields, medium as the standalone default, and small in dense toolbars or rails. Add `sc--on-sunken` only when the transparent track loses separation on a light grey surface. For navigating between unrelated screens, use Tabs. For more than 5 options, use a Select.",
            behaviors: "Click selects; arrow keys cycle; Home and End jump to the first and last segments. Hover adds a subtle surface fill, focus uses the teal ring, and disabled segments reject input. The selected segment remains Blue-600 on every surface."
          }
        },
        {
          file: "preview/components-skeleton.html",
          name: "Skeleton loader",
          tagline: "Pulsing grey shape standing in for loading content.",
          meta: {
            anatomy: "`--color-skeleton` fill (Grey-400) · 4px radius · opacity pulse 1 → 0.5 → 1 at 2s infinite (subtle, low contrast). On dark surfaces, swap the fill for `--color-skeleton-on-dark` (white@10%) — grey reads too bright on navy. Reference the tokens, not the ramp step, so the two stay in sync.",
            options: "Block (default), text (1em tall), avatar (circle), media (with aspect ratio). On-dark variant for dark surfaces like the nav rail.",
            usage: "Use for loading states on cards, rows, lists, and full views. Match the rough shape of the content that is loading — a row of three skeletons of varying widths suggests a body of text. Never animate aggressively; the pulse should sit at the edge of perception. Pulse is disabled under prefers-reduced-motion."
          }
        },
        {
          file: "preview/components-slider.html",
          name: "Slider",
          tagline: "Drag to pick a value from a continuous track.",
          meta: {
            anatomy: "Label row (label left, min–max range right) · single-thumb horizontal track — 3px track, 16px circular thumb, 28px visual height · optional value readout or a paired Number input on the right — the canonical component, not a lookalike · optional help/error text below. Filled portion Blue-600; unfilled track Blue-200. Disabled uses Grey-200 track with Grey-400 fill/thumb.",
            options: "Widths: fluid (default), sm 160px, md 240px, lg 320px. Value display: none, read-only readout, or a paired Number input (stepper omitted — the slider already increments) sized off `--digits` so the field is never wider than the slider's longest legal value. Optional label, min–max range caption, unit suffix, and help text. No tick marks, value bubble, vertical orientation, or dual-thumb range in the base component.",
            usage: "Use for approximate continuous values — opacity, zoom, throttling. Pair with a number input alongside when the user may want to type an exact value; use the read-only readout when they only need to see where they landed. Place the label above and the slider + value in one row. Do not use a slider where only a handful of discrete options exist — use a radio group or segmented control.",
            behaviors: "Build on a native `input[type=range]`: it supplies the full keyboard model for free. Arrow keys move one `step`; Page Up/Down moves ten steps; Home/End jump to min/max. Click on the track jumps the thumb. Visual height is 28px, with an invisible 44px hit area for pointer/touch input. Thumb shadow transitions in 150ms; value movement follows input directly and is never eased. Label uses `for`/`id`; a read-only readout is `aria-hidden` because the input already announces its value; error text is wired with `aria-describedby`. Disabled removes hover/focus affordances and uses a not-allowed cursor."
          }
        },
        {
          file: "preview/components-spinner.html",
          name: "Spinner",
          tagline: "Comet-tail loader — a tapered ring on a 1.1s rotation.",
          meta: {
            anatomy: "A ring masked out of a conic gradient that ramps transparent → `currentColor` over 360°, with a round head dot capping the seam so the comet reads as one tapered tail. Ring thickness via `--sl-spin-thick`; rotation 1.1s linear infinite, slowing to 2.8s under `prefers-reduced-motion`.",
            options: "Sizes: xs 12 / sm 16 / md 24 (default) / lg 40 / xl 64 — stroke widens at the small end for visibility. Color inherits `currentColor`; variants (`--brand · --ai · --success · --warning · --danger · --subtle · --inverse`) are shortcuts.",
            usage: "Use for in-progress operations under 10 seconds where the user is actively waiting. For longer or background work, use a Skeleton or a progress bar. Never block a whole screen with a centered spinner — prefer skeletons. Color: Blue-600 (`--brand`, the default) for all loading, including every field and popover in the Select family. Use another tone only when the spinner sits on a surface that already carries it — `--inverse` on dark chrome, `--ai` on SnapGPT surfaces, a status pill's own tone via `currentColor`. Never tint a loading spinner teal: teal is the focus color (`--ring-focus` and the focus border are both Teal-600), so a teal spinner inside an open, focused control double-encodes and erodes what teal means; Blue-600 also carries 8.7:1 on white against Teal-600's 4.7:1, which the 1px ring needs. `--teal` is deprecated."
          }
        },
        {
          file: "preview/components-status.html",
          name: "Status atom",
          tagline: "6px colored dot + label — the minimal status indicator.",
          meta: {
            anatomy: "6px solid circle · 8px gap · short label in 12/18 Regular. Filled dot for running/success/failed/warning/discovery; outlined ring for queued/idle.",
            usage: "Use anywhere you need a single status next to a label — table rows, list items, breadcrumbs. For multi-line states with a description, use a Toast or Banner."
          }
        },
        {
          file: "preview/components-textarea.html",
          name: "Text area",
          tagline: "Multi-line text input. Fixed height by default with a vertical resize handle.",
          meta: {
            anatomy: "Label · field (min 88px tall ≈3 lines, same border/radius/padding as Input) · optional help text · optional character counter bottom-right.",
            options: "Fixed height with a vertical resize handle by default; optional auto-grow; optional max-height with internal scroll.",
            usage: "Use for free-form text over one line — descriptions, comments, paste targets. Fixed height by default (min 88px, ≈3 lines) with a vertical resize handle; opt into auto-grow when the field should expand to fit. Show a counter only when there is a real character limit.",
            behaviors: "Focus and error states match the Input. Resize handle (when shown) is the browser's native handle, used as-is — it is not recolored or replaced, as there is no cross-browser way to style it. To drop the handle entirely, use `resize: none` with auto-grow. Counter turns Red-700 once over the max."
          }
        },
        {
          file: "preview/components-toggle.html",
          name: "Toggle",
          tagline: "On/off switch for a setting that takes effect immediately.",
          meta: {
            anatomy: "Pill track with flat white thumb. Sizes: small 26×14 track / 10px thumb, default 32×18 / 14px thumb, large 40×22 / 18px thumb. Track is Grey-600 when off and Blue-600 when on.",
            options: "Sizes: small, default, large. Label may sit left or right. Optional inline status text (`Off` / `On`) may flank the switch outside the track.",
            usage: "Use for settings that take effect immediately — feature toggles, autosave, notifications. For form fields that submit later, use a Checkbox.",
            behaviors: "Use role=\"switch\" with aria-checked. Click anywhere on the track or label toggles; Space toggles, and Enter may toggle when implemented as a button. Focus uses the global Teal halo. Hover shifts off to Grey-700 and on to Blue-700; no gradient, loading, or special pressed state. Animation is a 150ms slide of the thumb with a color swap of the track — no bounce or overshoot."
          }
        },
        {
          file: "preview/components-tooltip.html",
          name: "Tooltip",
          tagline: "Short label or description surfaced on hover or focus.",
          meta: {
            anatomy: "Dark navy pill (Indigo-900 fill, white 12/16 text, 4px radius, 5×10px padding) · 5px triangle arrow pointing at the trigger · max-width 240px.",
            options: "Placement: top (default), bottom, left, right. Variants: default (sizes to content on a single line, wraps past 240px) · rich (bold title + muted body, wraps within 320px — keep to ~2 lines). Works on any focusable trigger.",
            usage: "Use to label icon-only controls, surface truncated text, or add a short explanation to a disabled element. Keep copy to one short sentence — for more detail, use a Popover. Never put interactive content (links, buttons) inside a tooltip.",
            behaviors: "Appears after a 300ms hover delay; disappears immediately on mouse-out. Also shows on keyboard focus so it is accessible without a pointer. For disabled triggers, wrap the trigger in a container that handles the hover — the button itself cannot receive hover events when disabled."
          }
        },
        {
          file: "preview/components-tree.html",
          name: "Tree",
          tagline: "Hierarchical list of nodes with expand/collapse, indentation, and selection.",
          meta: {
            anatomy: "Rows of nodes indented by depth · a chevron toggle on parent nodes (rotates down when expanded) or a spacer on leaves · optional 16px leading Lucide icon (folder / pipeline / org) · 14/22 label · optional leading checkbox for multi-select — the shared dense (16px) Checkbox, not a bespoke box. Selected row uses a Blue-100 fill with a 2px Blue-600 left marker.",
            options: "Single-select or multi-select (leading checkboxes); with or without node icons; lazy-loaded branches (spinner on expand); disabled / read-only nodes; optional per-node count. Multi-select parents are tri-state: checked when all descendants are selected, indeterminate when only some, empty when none. When a count is shown on a multi-select branch, follow Tree select's rule: `N / M` only while the branch is partially selected, plain `M` total otherwise — never `0 / M`, and never keyed to whether the branch is expanded.",
            usage: "Use to navigate or pick from a hierarchy — project folders, snaplexes, org units. This is the primitive behind the Tree select component, which wraps it in a popover. For a flat list of options or commands, use Menu instead.",
            behaviors: "Click a chevron (or the row) to expand/collapse; arrow keys move between visible nodes, Right/Left expand/collapse, Enter selects. Hover swaps the row to Grey-100; selected is Blue-100 with the Blue-600 left marker — never color alone."
          }
        }
      ]
    },
    {
      num: "04",
      id: "components",
      name: "Composite components",
      description: "Several components assembled into a complete piece of the interface.",
      items: [
        {
          file: "preview/components-avatar-group.html",
          name: "Avatar group",
          tagline: "Stack of overlapping avatars with overflow count.",
          meta: {
            anatomy: "Avatars overlap by 8px at the default size in left-to-right DOM and visual order. Overflow is a grey `+N` button at the right edge. Active is the default presence state; inactive avatars are neutral on light surfaces and dimmed on the dark global header.",
            options: "Visible count 2–6; active or inactive presence; soft identity tints on light surfaces and saturated fills in the dark global header. Each visible avatar is keyboard-focusable and shows the user's full name in a tooltip on hover or focus, including the inactive state when applicable. The `+N` button shows `Show N more members` on hover or focus. Sizes follow Avatar.",
            usage: "Use to surface a small set of collaborators or assignees — pipeline owners, mentioned users. Above 6 visible avatars, the row stops being scannable; show only 3–4 and use `+N`.",
            behaviors: "Hovering or focusing a visible avatar raises it above its neighbors and shows the user's full name after 300ms without changing its color or outline; keyboard focus adds the standard teal ring so every name is reachable without a pointer. Inactive avatars include their state in the tooltip and accessible name so presence is not conveyed by color alone. The `+N` button shifts from Grey-200 to Grey-300 on hover and on click opens a member-list Popover — a white card (1px Grey-300 border, radius-sm, raised shadow, min-width 240px, no header) whose rows each pair an xs avatar with the member's full name and a muted right-aligned presence label (`Inactive` where applicable), active members first and inactive sorted to the bottom, scrolling after ~5 rows. Wire the trigger with `aria-haspopup=\"dialog\"`, `aria-expanded`, and `aria-controls`; Escape closes it and returns focus to the button."
          }
        },
        {
          file: "preview/components-broadcast-banner.html",
          name: "Broadcast banner",
          tagline: "Full-width system message across the top of the app.",
          meta: {
            anatomy: "Strip spanning the canvas · leading status icon · message text · optional inline action link · trailing `×` dismiss.",
            options: "Tones: neutral / info / warning / danger. Dismissible or persistent. With or without action.",
            usage: "Use for system-wide announcements — maintenance windows, license issues, broad outages. Never use for per-record errors (use a Toast) or for ephemeral feedback. Persistent banners must include a `Learn more` link.",
            behaviors: "Dismiss is per-user and per-banner-id; the banner does not re-appear on next load until the id changes. Tone color sets the background tint and the leading icon."
          }
        },
        {
          file: "preview/components-combobox.html",
          name: "Combobox",
          tagline: "Input combined with a filtered dropdown for very long or open-ended lists.",
          meta: {
            anatomy: "Input · trailing chevron · panel of suggestions that updates as the user types. Highlighted match shown bold.",
            options: "Async-loaded suggestions, creatable (typed values become new options), grouped options, icons.",
            usage: "Use for 50+ options, async-loaded sets, or open-ended pickers where the user may want to type a value that does not exist yet (tags, custom names). Below 50 options, use a Select.",
            behaviors: "Typing filters in 150ms debounce. Arrow keys cycle filtered results; Enter accepts the highlighted suggestion; Tab moves focus. For creatable comboboxes, typing a new value and pressing Enter creates it. Field states: default/hover/focus/disabled/read-only/error (border/background/message — chevron unchanged); loading is the one state that swaps the trailing chevron for a spinner during async fetch — the shared `.sl-spinner` at its default Blue-600, never tinted teal. No success state."
          }
        },
        {
          file: "preview/components-card-composed.html",
          name: "Composed cards",
          tagline: "The Card surface assembled from building blocks — pipeline, stat, and resource cards.",
          meta: {
            anatomy: "Built on the Card surface: a header (title + sub + icon Buttons), an optional status Badge, a meta row, and a footer split by a 1px Grey-200 rule (Avatar + owner left, an action Button right). Stat and resource variants swap the body for a metric value + sparkline, or an icon tile + Avatar group.",
            options: "Pipeline card (status Badge + schedule + owner + view action) · stat card (label + value + trend Badge + sparkline) · resource card (icon tile + Badge + Avatar group + open action). Default and selected states.",
            usage: "Use one card per object — a single pipeline, connection, or metric. For a list of many objects, use a Table instead. Compose the contents from existing building blocks (Buttons, Badge, Avatar) rather than inventing new chrome; inherit the surface, padding, and selection treatment from the Card building block.",
            behaviors: "Selection uses the 3px Blue-600 border from the Card surface — never a fill. Hover raises the border to 1.5px Blue-600. The `more` icon button opens the Menu. Card width is intrinsic or grid-driven; cards do not stretch to fill their parent."
          }
        },
        {
          file: "preview/components-date-picker.html",
          name: "Date picker",
          tagline: "Calendar dropdown attached to an input for picking a date or range.",
          meta: {
            anatomy: "Input with `dd/mm/yyyy` placeholder · trailing `calendar` icon · popover with month grid, prev/next month chevrons, today highlight, and selected fill. Grids are always six rows, padded with out-of-month days so the popover height never changes as you page through months.",
            options: "Single date or range; min/max bounds; disabled dates; locale-aware first-day-of-week and format.",
            usage: "Use for any date input where the user benefits from seeing a calendar. For purely typed dates (e.g., dates a backend system fills in), use a plain Input with a date mask.",
            behaviors: "Arrow keys move the focused day; Page Up/Down moves a month; Shift+Page Up/Down moves a year; Enter selects. Esc closes the popover, or abandons a half-picked range. Today is marked with a 1.5px Blue-600 border; selected is the Blue-600 fill. Out-of-month days behave differently by view, on purpose: in a single-month grid they are muted but live (they hover, select, and take the range tint), while in the two-month range view every out-of-month day is inert — muted, unhoverable, unfocusable, never tinted, never an endpoint cap — because the neighbouring pane already shows those dates live and a date must be live in exactly one pane. A range crossing the boundary therefore ends flat at the last day of the left pane and resumes flat at the first day of the right; endpoint pills mark the true start and end only. Validation: error borders Red-600 with a message below; success is border-only (or omitted) because the trailing calendar icon holds the slot — the field exposes no success message."
          }
        },
        {
          file: "preview/components-drawer.html",
          guidelinesInPreview: true,
          name: "Drawer",
          tagline: "Side panel that slides in from the right for details or secondary tasks.",
          meta: {
            anatomy: "Two types: overlay drawer (floats over the page with a scrim) and push drawer (a column beside the page; the page reflows). Both: panel slides from right · 56px header with title and close `×` · scrolling body padded 20/24 · 64px footer (required on overlay, optional on push).",
            options: "Overlay drawer: modal, scrim, fixed widths 480 / 560 (default) / 720. Push drawer: non-modal, no scrim, 1px Grey-300 left border, resizable 320–720 (default 480). Never float a panel over content without a scrim.",
            usage: "Work down this test and stop at the first rule that applies: (1) the user needs the page and the drawer at the same time — push; (2) it is one task that must be finished or abandoned, with a Save/Create/Continue action — overlay; (3) opened by selecting an object on the page — push, opened from a toolbar or menu to start something new — overlay; (4) they would keep it open across several actions — push; (5) still unsure: read-mostly content — push, a form that commits — overlay. Tiebreakers: content wider than 720 or a two-column body — overlay; workspace under 960 — overlay; when both fit, choose push. A push drawer may open an overlay drawer or modal on top, but never stack two overlay drawers. For confirms use a Modal; for temporary notifications use a Toast.",
            behaviors: "Slides in 240ms. Overlay drawer: scrim fades 200ms, blocks the page, traps focus (`role=\"dialog\" aria-modal=\"true\"`), closes on X / Esc / scrim click. Push drawer: the page reflows narrower and stays fully interactive, no focus trap (`role=\"region\"`), outside click does not close, selecting another object swaps content in place. Push drawers resize via an 8px left-edge handle (`role=\"separator\"`, arrow keys ±16px) showing a 2px Blue-600 line on hover/drag and Teal-600 on keyboard focus. Under a 960px workspace a push drawer opens as an overlay drawer."
          }
        },
        {
          file: "preview/components-env-picker.html",
          name: "Environment picker",
          tagline: "Switcher for the active environment (Dev / Stage / Prod).",
          meta: {
            anatomy: "Pill control in the global header · current env name in 12/16 ExtraBold uppercase · color-coded leading dot (Green for Dev, Yellow for Stage, Red for Prod) · trailing chevron · popover listing all environments the user can access.",
            usage: "Use as the global active-env switch. The selected env scopes the page below — pipelines, accounts, configs all filter to it. Prod is intentionally Red to remind operators of the blast radius.",
            behaviors: "Click opens the popover. Selecting an env refreshes the page in the new env's scope. A confirm modal interposes when switching into Prod from any other env."
          }
        },
        {
          file: "preview/components-file-upload.html",
          name: "File upload",
          tagline: "Drop zone, browse button, and progress.",
          meta: {
            anatomy: "Drop zone (dashed Grey-400 border, 6px radius, Grey-50 fill) · centered prompt with a `Browse` link inside · in-progress list of files showing name, size, progress bar, cancel.",
            options: "Single or multiple files; accept filter (mime/extension); max-size validation; auto-upload on drop or queued.",
            usage: "Use for any file pickup — including drag-and-drop from the OS. Always allow click-to-browse as a fallback; never hide it. Show progress per file; on completion swap the progress bar for a Green-600 check.",
            behaviors: "Drag over the zone bumps the border to Blue-600 and the fill to Blue-100. Drop kicks off the upload. Cancel during upload aborts the request and removes the row. Files that fail validation render with a Red-600 border and the constraint description as the error."
          }
        },
        {
          file: "preview/components-form-row.html",
          name: "Form row",
          tagline: "Layout primitive that arranges fields in 1–3 columns with a consistent gutter.",
          meta: {
            anatomy: "Grid of equal or asymmetric columns (`--1` / `--2` / `--3` / `--2-1` / `--1-2`) with a 16px gutter. Wrap stacked rows in `.sl-form-rows` (flex column, 20px gap) so the spacing between rows stays consistent. Owns layout only — each field supplies its own chrome via the Field anatomy.",
            usage: "Use to lay out related fields side by side inside a form: pick the column count per row (symmetric for related fields like first/last name, asymmetric when one field needs more room, e.g. URL + method). Compose each cell with the Field anatomy — Form row does not own field chrome."
          }
        },
        {
          file: "preview/components-form-section.html",
          name: "Form section",
          tagline: "Grouped fields under a heading + optional description.",
          meta: {
            anatomy: "Heading (18/26 ExtraBold) · optional 13/20 description · stack of Form rows · 1px Grey-200 divider above the next section.",
            usage: "Use to group related fields inside a long form. Sections may carry an optional collapse toggle in the title for advanced or progressively-disclosed groups (e.g. Advanced settings, Notifications). For a set of peer, often-exclusive expandable panels, use Accordion instead."
          }
        },
        {
          file: "preview/components-global-header.html",
          name: "Global header",
          tagline: "The dark Indigo-1000 chrome that spans every product.",
          meta: {
            anatomy: "56px tall · Indigo-1000 fill · left: waffle launcher + product wordmark · center: contextual search + breadcrumb · right: env picker + notifications + user menu. A 5px teal → blue → teal gradient loader bar sits on the bottom edge for global loading states.",
            usage: "Use across every product as the only chrome that crosses product boundaries. Never inject product-specific controls into the global header — those belong on the Left nav or the page itself.",
            behaviors: "Sticky to the top of the viewport. Hover states on icons use a 12% white overlay; selected states use a 24% white overlay. The waffle launcher opens the Product launcher popover. The combo loader bar fills left → right over 4s while an inner band walks on a 1s loop — shown while a page or product-level action loads, hidden when idle. It uses the brand teal → blue gradient (matching `--color-background-primary-hover`)."
          }
        },
        {
          file: "preview/components-left-nav.html",
          name: "Left nav",
          tagline: "Contextual product navigation — collapsible to icons-only.",
          meta: {
            anatomy: "Vertical rail · 56px or 240px wide depending on state · 20px Lucide icons in the collapsed state · 14/22 labels alongside in the expanded state · section headers in 10px ExtraBold uppercase.",
            options: "Collapsed (icons only) or expanded (labels visible). With or without nested item groups.",
            usage: "Use as the primary product-level nav inside each app. Designer's snap palette, Manager's org tree, and Monitor's pipeline list all live here. Items represent destinations or scopes — never actions.",
            behaviors: "Collapse toggle is persistent per user. Hover on a collapsed item shows the label as a tooltip. Active route is marked with a 3px Blue-600 left border and Blue-100 row background."
          }
        },
        {
          file: "preview/components-left-nav-skeleton.html",
          name: "Left nav skeleton",
          tagline: "Loading placeholder for the dark navigation rail.",
          meta: {
            anatomy: "Same 240/56px rail on Blue-1000 · icon circle + label bar per item · grouped into the same sections · white@10% bands, not grey.",
            options: "Expanded (icon + label bars) or minimized (icon circles only).",
            usage: "Show while the nav model loads. Bands are white-alpha overlays tuned to the navy rail — the light-grey Skeleton loader is for white surfaces and reads too bright here. Match item counts and geometry to the real nav so it settles into place on load.",
            behaviors: "Opacity pulse 1 → 0.5 → 1 at 2s; disabled under prefers-reduced-motion."
          }
        },
        {
          file: "preview/components-modal.html",
          name: "Modal",
          tagline: "Overlay surface for confirms, focused tasks, and destructive actions.",
          meta: {
            anatomy: "Scrim `rgba(9, 30, 66, 0.54)` · white panel with an 8px radius and `--shadow-overlay-strong` · header (question or noun-title) · body · footer (right-aligned actions; primary on the right).",
            options: "Max widths: small 300px (compact alerts), medium 500px (forms and confirmations), large 800px (multi-step or complex tasks). Each size contracts to the available viewport with a 16px minimum gutter. With or without close `×` in the header.",
            usage: "Use for confirms (destructive actions), short focused tasks, and content that requires the user's full attention. Do not use for navigation, casual previews, or anything that could live inline. Use small only for genuinely compact acknowledgements; destructive confirms with explanatory copy use medium. The header is a question or noun-title; the body names the specific object being acted on.",
            behaviors: "Esc dismisses (except in unsaved-changes flows). Click outside the panel dismisses unless the modal is confirming a destructive action. Focus traps inside the panel; on close, focus returns to the trigger. Animation: 200ms scrim fade + panel slide-up 8px."
          }
        },
        {
          file: "preview/components-multi-select.html",
          name: "Multi-select",
          tagline: "Select-style trigger that accepts multiple values rendered as chips.",
          meta: {
            anatomy: "Trigger field showing selected chips inline · trailing chevron · panel of checkboxes (so the multi-select intent is obvious). Each chip has a remove `×`.",
            options: "Plain, searchable, grouped. Footer action bar with `Select all` + `Clear` (toggleable, default enabled for Select all).",
            usage: "Use when the user can pick more than one value from a bounded list. For free-form text tags, use a Chip input instead. Limit visible chips inline and overflow to `+N more` past a sensible threshold.",
            behaviors: "Click options to toggle (no auto-close). Click outside or Esc closes. Removing a chip refocuses the trigger. Backspace inside an empty trigger removes the last chip. In read-only or disabled, chips drop their remove `×` and become inert labels — the value can't be mutated. The `+N more` chip is non-removable and opens a non-modal overflow popover listing every selection with its own remove `×`; focus moves into the popover on open, and Escape, an outside click, or focus leaving all close it and return focus to the chip. Field states: default/hover/focus/disabled/read-only/error — all border/background/message treatments that leave the trailing chevron untouched. No success or loading state on the trigger."
          }
        },
        {
          file: "preview/components-notifications.html",
          name: "Notifications",
          tagline: "Notification center surfaced from the global bell icon.",
          meta: {
            anatomy: "Bell icon in the global header with an unread Notification dot · popover panel with grouped rows (Today / This week / Older) · each row has a leading icon, title, snippet, timestamp · trailing `View` link.",
            options: "Read / unread state per row. Filter tabs (`All`, `Mentions`, `System`). Mark-all-as-read action.",
            usage: "Use as the persistent inbox for any non-urgent event the user should see eventually — pipeline run completes, comment mentions, system updates. For urgent actionable events, also surface a Toast.",
            behaviors: "Clicking the bell opens the panel and marks the dot dismissed (but does not auto-mark rows as read). Click a row to navigate to the source object and mark the row read."
          }
        },
        {
          file: "preview/components-product-launcher.html",
          name: "Product launcher (waffle)",
          tagline: "Grid of product tiles surfaced from the waffle icon in the global header.",
          meta: {
            anatomy: "Trigger: 24px waffle icon in the global header · popover with a 3-column grid · each tile shows the product's gradient circle, name, and one-line description. Footer shows the release-notes card.",
            usage: "Use as the only cross-product launcher. Do not duplicate it in the Left nav or in product-specific menus. Tiles are sorted by frequency of use, with newly-released products marked by a `New` badge for 30 days.",
            behaviors: "Hover bumps a tile's background to Blue-50. Click navigates to the product's home, opening in the same tab unless Shift is held."
          }
        },
        {
          file: "preview/components-search-overlay.html",
          name: "Search overlay",
          tagline: "Full-page search modal triggered from anywhere by `⌘ K`.",
          meta: {
            anatomy: "Centered modal (no scrim — backdrop blur is not used; instead a flat Indigo-1000 60% fill) · search input · grouped results by type (Pipelines / Snaps / Accounts / Docs) · keyboard hint footer.",
            usage: "Use as the global navigate-to-result entry point. For filtering content visible on the current screen, use a local Search field instead.",
            behaviors: "Opens on `⌘ K` / `Ctrl K` from any page; Esc closes. Up/Down arrows cycle results; Enter activates. Recent searches show on empty input; typing replaces them with live results."
          }
        },
        {
          file: "preview/components-select.html",
          name: "Select",
          tagline: "Single-choice dropdown with grouped and quiet (in-cell) variants.",
          meta: {
            anatomy: "Trigger (same shape as Input) with trailing chevron · panel (white, Raised shadow, 4px radius, max-height with scroll) · options (40px rows, 12px left padding, optional leading icon, current selection marked).",
            options: "Variants: standard, grouped (with labels + dividers), with icons, and quiet (borderless in-cell for dense tables). Sizes: default 40px, compact 32px.",
            usage: "Use for picking one value from 5–50 options. Below 5, prefer a Segmented control or Radio group. Above 50 or for unbounded sets, use a Combobox. Inside a dense table, use the quiet variant — the cell reads as text with a subtle chevron and only reveals its border on hover — instead of putting a bordered field in every row.",
            behaviors: "Click or Space/Enter opens. Arrow keys cycle options; typing jumps to the first match. Selecting closes the panel and updates the trigger. Esc closes without changing the value. The panel anchors to the trigger and flips above when it would clip below. Field states: default/hover/focus/disabled/read-only/error — all border/background/message treatments that leave the trailing chevron untouched. No success or loading state on the trigger; async resolution belongs to Combobox."
          }
        },
        {
          file: "preview/components-snapgpt-panel.html",
          name: "SnapGPT panel",
          tagline: "AI assistant side panel — woven through the suite as the AI accent.",
          meta: {
            anatomy: "Right-side panel (drawer-style, inline) · header with SnapGPT mark + close · message stream · prompt composer at the bottom · suggested-action chips above the composer.",
            usage: "Use as the persistent AI surface inside any product. The panel can suggest snaps, explain errors, generate config — never destructive actions without an explicit confirm. Always present AI output as `Editable AI output` so the user can review and adjust.",
            behaviors: "Trigger toggles the panel from the global header SnapGPT icon. Suggestions stream token-by-token; user can stop generation mid-stream. The AI accent (light blue tint) appears on AI-generated content but not on user messages."
          }
        },
        {
          file: "preview/components-table.html",
          name: "Table",
          tagline: "Dense data table — the dominant shape for Manager and Monitor.",
          meta: {
            anatomy: "Toolbar (count + text-button actions left, search + icon buttons right) · 40px header row with Label 14/22 ExtraBold cells, subtle vertical dividers, sort arrow only on the active column, per-column filter-funnel button to the left of the label · 40px data rows (Compact, default) with Body 14/22 Regular text · 1px Grey-200 row dividers · 12px horizontal cell padding · 40px left checkbox column · 80px right action column with right-aligned dots-vertical (always visible) · pagination footer.",
            options: "Toolbar configuration uses two small popovers anchored to the right-side icons: Display (row spacing — Expanded 48 / Compact 40 / Dense 32 — row striping, auto-refresh) and Columns (per-column show/hide checkboxes + drag-to-reorder). Per-column filters open from the funnel button on the column header itself (search input, multi-select checklist, or numeric range, depending on the column type). All changes apply instantly — no Apply/Cancel commit step. Sortable columns (single active sort), resizable columns with a 60px minimum, fluid % column widths down to an 800px table minimum (horizontal scroll inside the component below that), sticky header, sticky first column, bulk selection, expandable rows, inline edit.",
            usage: "Use for any list of structured records — pipelines, snaps, accounts, tasks. Tables scale to thousands of rows with pagination or virtual scroll. For 5 or fewer items, prefer a list of Cards.",
            behaviors: "Sort: click a sortable header to cycle asc → desc → unsorted (restoring original order); only the active column shows an arrow. Filter: click the funnel on a column header to open a per-column filter popover; the funnel turns blue while a filter is active and rows that don't match are hidden instantly. Selection: click the row checkbox to toggle; the header checkbox selects all when any are unselected and clears all otherwise; selecting flips the toolbar count to `N selected` and brings in selection actions (Delete / Clone / Stop / More). Row hover swaps the background to Grey-100. Selected row uses Blue-100. Display popover row-spacing radios apply live as you click. Columns popover checkboxes can't leave zero columns visible; drag handles reorder both the popover list and the actual table columns in lockstep."
          }
        },
        {
          file: "preview/components-tabs.html",
          name: "Tabs",
          tagline: "Horizontal tab bar that swaps views inside a single surface.",
          meta: {
            anatomy: "Tab list with a 1px Grey-300 underline · active tab indicator is a 2px Blue-600 underline above the row · 14/20 ExtraBold labels · 12px horizontal padding · 8px vertical.",
            options: "Sizes: default. With or without leading icons. With optional badge/count next to the label. Compact size planned for future release.",
            usage: "Use to swap between views in the same surface that share context (Configuration / Logs / Settings on a pipeline). For independent navigation across pages, use the Left nav.",
            behaviors: "Left/Right arrow moves focus; Home/End jump to first/last. Activation on click or Enter (or automatically on focus in `automatic activation` mode). Indicator slides between tabs in 150ms. Disabled tabs are skipped during keyboard navigation. Overflow: native horizontal scroll with hidden scrollbar."
          }
        },
        {
          file: "preview/components-time-range-selector.html",
          name: "Time range selector",
          tagline: "Segmented control of quick time presets with a More menu and custom-range calendar.",
          meta: {
            anatomy: "Small segmented control with quick presets (24h · 7d · 30d · 12mo) and a trailing `More` segment. More opens a Menu (Last month · Last quarter · Custom range…); Custom range… opens the two-month date-range calendar in a popover with a range readout and Cancel / Apply.",
            options: "Sizes: small (default, 24px) and default (30px). Preset set is configurable per context — as few as two segments (down to one preset + More) up to five. Single active range, mutually exclusive.",
            usage: "Use to scope a dashboard, chart, or log view to a time window. Placement depends on what it scopes: the page header at the page level when it drives the whole view; the upper right-hand corner outside a table (aligned with its title or above the header row); or inside the table actions row alongside search and filters when it scopes just that table. Quick presets cover the common windows; the More menu carries period-relative ranges and the custom calendar. Composes Segmented control + Menu + the Date picker range calendar; don't rebuild those.",
            behaviors: "Selecting a preset applies immediately. More opens the menu; choosing an overflow range or applying a custom range moves selection onto the More segment, which then shows the active value with a caret while the presets deselect. Custom range… opens the range calendar; Apply commits, Cancel and Esc discard. The range calendar inherits Date picker's two-month rule: grids are always six rows, and every out-of-month day is inert — muted, unhoverable, never tinted — so a range crossing the month boundary renders once, not once per pane."
          }
        },
        {
          file: "preview/components-toast.html",
          name: "Toast",
          tagline: "Transient message anchored bottom-right.",
          meta: {
            anatomy: "Card (white, Raised shadow, 4px radius) · leading status icon · message (14/22) · optional inline action link · optional dismiss `×`. An accent countdown bar (2px, bottom edge) appears only on toasts that carry an action. Stacks vertically with 8px gap.",
            options: "Tones: info / success / warning / alert · loading (indeterminate, grey). With or without action link (`Undo`, `View`).",
            usage: "Use for ephemeral feedback after an action — saves, deletes (with Undo), background process completes. Auto-dismiss after 3s (10s if there is an action link — enough time to notice and click); loading toasts have no timeout. For errors that need user attention, use a Banner or Modal.",
            behaviors: "Slide in from bottom-right in 200ms. Hover pauses the auto-dismiss timer (WCAG 2.2.1). Stack is FIFO; new toasts push above older ones. Dismiss via `×`, the action, or auto-timeout. The countdown bar shows only when there's an action to take. The loading tone is not user-dismissible (no `×`) — it resolves in place into a success/alert toast; if the operation is cancellable, expose an explicit `Cancel` action rather than the `×`."
          }
        },
        {
          file: "preview/components-tree-select.html",
          name: "Tree select",
          tagline: "Hierarchical picker — folders, snaplexes, org units.",
          meta: {
            anatomy: "Same trigger as Select · panel showing a tree with chevron disclosure on each parent · indentation 24px per level (12px leading inset for the checkbox). Single or multi-select. Multi-select trigger holds one chip token per value — a fully-checked branch is a single folder-icon chip — overflowing past `maxVisibleTokens` (default 3) into one non-removable `+N more` chip, the same overflow chip Multi-select uses. Never collapse the trigger to a bare \"N selected\" or a prose summary: chips keep the values identifiable and removable, and a leaf count would contradict the minimal-cover value.",
            options: "Single or multi (with `Select children` toggle when multi); searchable; lazy-loaded branches. Single-select is leaf-only by default (parents expand only); set `parentsSelectable` to allow picking a folder (e.g. \"Move to folder\"), with a per-node `selectable` override for mixed trees. Multi-select value is minimal-cover: a fully-checked branch collapses to its parent key — meaning that node and all descendants, including any added later — while a partially-checked branch lists its explicit child keys; onChange also carries the expanded leaf list for filter consumers.",
            usage: "Use when the items form a real hierarchy the user navigates — project folders, snaplex groups, org charts. For a flat tagged list, use a Multi-select.",
            behaviors: "Chevron toggles expand/collapse; clicking the row label selects. Search matches both leaf and folder names, collapses non-matching branches, highlights matched substrings, and auto-expands ancestors of matches; when a folder's own name matches, `Select all matching` covers its whole subtree. Selecting a parent in multi-mode optionally selects all descendants. Branch count chips are keyed to selection, not expansion — the copy never changes when a branch opens or closes: partially selected branches read `N / M`, branches with none or all selected read a plain `M` total (the checkbox already says which), and `0 / M` never renders. A collapsed branch holding selections is therefore never silent. Trigger field states: default/hover/focus/disabled/read-only/error — border/background/message treatments that leave the trailing chevron untouched. Loading and no-results render inside the popover body (a `.ts-state` row with the shared Blue-600 `.sl-spinner`), not on the trigger."
          }
        },
        {
          file: "preview/components-user-menu.html",
          name: "User menu",
          tagline: "Avatar in the global header opens an account + preferences popover.",
          meta: {
            anatomy: "Trigger: 32px avatar · popover with the user's name and email · org switcher · `Account`, `Preferences`, `Documentation`, `Sign out` rows.",
            usage: "Use as the single location for personal account actions. Org-level admin (users, billing, integrations) belongs in the Admin Manager product, not here.",
            behaviors: "Click outside or Esc closes. Org switcher swaps the active org and refreshes the page (or routes home if the current page does not exist in the new org)."
          }
        }
      ]
    },
    {
      num: "05",
      id: "patterns",
      name: "Patterns",
      description: "Reusable flows that combine components to solve a recurring product problem.",
      items: [
        {
          file: "preview/patterns-agent-activity-panel.html",
          name: "Agent activity panel",
          tagline: "Activity stream of agent tool calls — separate from the chat thread.",
          meta: {
            usage: "Use to surface what an agent is doing as it runs, grouped into Done, In progress, Blocked, and Queued. Kept distinct from the SnapGPT chat thread — linked but never merged into one stream. Only non-empty sections render.",
            behaviors: "The running item carries a 2px `--sl-blue-600` left border, a `--sl-blue-100` tint, and an inline spinner; blocked items use an orange left border. Clicking an item expands an inline tool disclosure with the tool name, request payload, and truncated response plus a `View all` link. The footer tracks overall progress (`Running step 2 of 4` → `Completed in 1m 22s`)."
          }
        },
        {
          file: "preview/patterns-agent-plan.html",
          name: "Agent plan",
          tagline: "Plan-and-execute flow — review, approve, then watch steps run.",
          meta: {
            usage: "Use when an agent proposes a multi-step plan the user should review before it runs. In the review state the user can approve the whole plan or edit/remove individual steps; during execution, completed steps lock while still-pending steps remain editable.",
            behaviors: "Steps move through pending → running → complete. Edit/Remove links appear on row hover and are hidden on running and completed steps. The running step gets a 2px `--sl-blue-600` left border, a `--sl-blue-100` tint, bold label, and comet-tail spinner. The footer swaps from Approve / Edit (review) to Pause / Stop (executing)."
          }
        },
        {
          file: "preview/patterns-agent-recovery.html",
          name: "Agent recovery",
          tagline: "Three distinct recovery paths — misunderstood, tool failure, partial success.",
          meta: {
            usage: "Use when an agent run goes wrong. Three paths: (A) misunderstood request — yellow, with an editable prompt and a Try again; (B) tool call failure — red, with tool detail (tool, status, retries, step) and Retry tool / Skip and continue; (C) partial success — orange, with a step-by-step status list and Retry from step N / Skip / Stop here.",
            behaviors: "Every recovery message is 3-part — what happened · why · what to try next — never a generic `Something went wrong`. Completed steps are always preserved as locked Done rows and are never lost on retry."
          }
        },
        {
          file: "preview/patterns-agent-step-override.html",
          name: "Agent step override",
          tagline: "Mid-execution controls — pause, resume, modify, skip, stop.",
          meta: {
            usage: "Use to give the user control over an agent mid-run. The executing state shows Pause + Stop, with Edit/Skip on hover for pending steps; pausing exposes Resume / Modify / Stop on the active step; modifying opens an inline text input (no modal); skipping dims and strikes through the step.",
            behaviors: "The paused active step takes a yellow border and background; modifying takes a blue border, background, and a focused input with Save / Cancel. Skipped steps drop to 45% opacity with a struck-through label. Completed steps are locked — only upcoming steps ever show Edit / Skip."
          }
        },
        {
          file: "preview/patterns-agent-tool-disclosure.html",
          name: "Agent tool disclosure",
          tagline: "Inline tool call + response — collapsed or expanded, success or error.",
          meta: {
            usage: "Use to show a single agent tool call inline in the chat thread or inside an activity-panel item. Collapsed shows the tool icon, tool name, and a summary chip; expanded reveals the request payload and a truncated response with copy / view full.",
            behaviors: "The chevron rotates up on expand. Success uses a green treatment; error uses a red trigger with an error message and Retry + Skip step affordances. Placed inline between chat messages or inside an activity panel item expansion."
          }
        },
        {
          file: "preview/patterns-ai-confidence.html",
          name: "AI confidence",
          tagline: "Visual treatment for AI output the user should sanity-check.",
          meta: {
            usage: "Use to flag AI output that is below high-confidence threshold — uncertain field mappings, partial generations. The user is asked to confirm or refine before continuing.",
            behaviors: "Low-confidence values render in the AI tint with a Yellow-600 left border and a `Review` chip. Confirming the value clears both the tint and the chip; refining re-runs the generation with the user's correction as context."
          }
        },
        {
          file: "preview/patterns-ai-assisted-input.html",
          name: "AI-assisted input",
          tagline: "Field with an inline AI generate button.",
          meta: {
            usage: "Use on free-text fields where AI can offer a useful first draft — pipeline description, error message, recipe name. The user always sees the AI suggestion before it becomes the value.",
            behaviors: "Click the AI button to generate; the suggestion streams into the field with the AI tint. Accept commits the value; Reject reverts to what was there. While generating, the field is read-only and the AI tint is visible."
          }
        },
        {
          file: "preview/patterns-bulk-selection.html",
          name: "Bulk selection",
          tagline: "Header checkbox + per-row checkbox + sticky action bar.",
          meta: {
            usage: "Use on any Table where the user may operate on more than one row at a time — delete, archive, tag, move. The header row swaps to a `N selected · actions` bar once at least one row is selected.",
            behaviors: "Header checkbox cycles unchecked → all-selected → indeterminate (when only some rows are selected). Shift+click on a row selects the range between the last selection and the clicked row. The action bar persists across pagination — the user's selection is preserved when the page changes."
          }
        },
        {
          file: "preview/patterns-destructive-confirm.html",
          name: "Destructive confirm",
          tagline: "Confirmation modal for irreversible actions.",
          meta: {
            usage: "Use before any irreversible action — deleting a pipeline, removing a connection, ending a session. The modal header is a question (`Are you sure you want to delete this pipeline?`); the body names the object (`'MG-pipeline-Nov2022' will be moved to the Recycle Bin and deleted forever after 30 days.`).",
            behaviors: "Use medium modal width (500px) when the confirmation includes explanatory copy. The safe action defaults to `Cancel`; the destructive button is red and appears on the right. Use positive paired labels only when both actions are affirmative choices, such as `No, don't save` / `Yes, save`."
          }
        },
        {
          file: "preview/patterns-drag-drop.html",
          name: "Drag and drop",
          tagline: "Drop affordances on canvas, lists, and tables.",
          meta: {
            usage: "Use for spatially-meaningful actions — placing a snap on the canvas, reordering pipeline parameters, dragging a file into an upload zone. For purely abstract reordering, prefer up/down buttons inside each row.",
            behaviors: "Drop targets bump their border to Blue-600 and their fill to Blue-100 on dragover. Invalid drop targets show a `not-allowed` cursor and reject the drop. After drop, the new item animates into place over 150ms; reorder shifts neighbors out of the way."
          }
        },
        {
          file: "preview/patterns-drawer-snapgpt.html",
          name: "Drawer + SnapGPT",
          tagline: "SnapGPT panel composed inside a Drawer surface.",
          meta: {
            usage: "Use when the AI assistant needs to operate on a selected object — explain this snap, refactor this pipeline, validate this config. The drawer carries the selected object's identity; SnapGPT operates inside.",
            behaviors: "Drawer slides in from the right (default 480px wide); SnapGPT message stream fills the body. Closing the drawer also ends the SnapGPT context for that object — open it again to start fresh."
          }
        },
        {
          file: "preview/patterns-editable-ai-output.html",
          name: "Editable AI output",
          tagline: "AI-generated content the user can review and edit before accepting.",
          meta: {
            usage: "Use whenever AI produces content the user is responsible for — generated configs, summaries, queries. The output renders with the AI tint, an explicit `AI-generated` badge, and is fully editable inline before the user commits.",
            behaviors: "Editing removes the AI tint progressively as the user touches each field. An `AI` chip in the corner persists until the user explicitly accepts the output. Reject discards the entire generation and reverts to the previous state."
          }
        },
        {
          file: "preview/patterns-empty-states.html",
          name: "Empty states",
          tagline: "First-run, no-results, and after-clear states.",
          meta: {
            usage: "Empty states explain why the view is empty and what to do next. First-run states include a primary action (`Create your first pipeline`). No-results states explain that the filter is the cause and offer a `Clear filters` action. After-clear states are minimal — they confirm the action without offering more affordance.",
            behaviors: "Illustration is optional and minimal — a flat icon, never a stock illustration of people. The primary action is a Button; secondary actions are text links. The 64×64 medallion is kept for full-container first-encounter states (first-run, no-permission) and omitted for resolved or small secondary ones — when omitted the title becomes the anchor. Inline empty states are one line (optional 16px glyph + message + optional single action; no description, no medallion, no second action) and wrap message-then-action on narrow containers rather than truncating. When two actions can't fit side by side they stack vertically (primary on top) via a container query — never clipped in one row."
          }
        },
        {
          file: "preview/patterns-error-states.html",
          name: "Error states",
          tagline: "Page-level, surface-level, and inline error layouts.",
          meta: {
            usage: "Page-level errors (404, 500) take the full canvas with an illustration and a way back. Surface-level errors (a failed list, a broken card) render an error message in place of the failed content with a Retry action. Inline errors (a single failed row) use a Red-600 badge and an inline message.",
            behaviors: "All retryable errors include a Retry button; on retry success, the surface returns to normal state without re-rendering surrounding content. Errors never block other parts of the page from working."
          }
        },
        {
          file: "preview/patterns-filter-sort.html",
          name: "Filter, sort, faceted search",
          tagline: "Combined filter bar above a Table — applied filters render as Chips.",
          meta: {
            usage: "Use above any data-dense Table. Filter controls live in a single horizontal bar; applied filters render as removable Chips below the bar. Sort lives in the column headers (click to sort, click again to reverse).",
            behaviors: "Filter changes update the table in 150ms debounce. Chips remove their filter when their `×` is clicked. A `Clear all` link appears once two or more filters are active. URL params encode the filter state so the view is shareable."
          }
        },
        {
          file: "preview/patterns-form-validation.html",
          name: "Form validation",
          tagline: "Inline error messages — specific, never generic.",
          meta: {
            usage: "Validate on blur for individual fields; on submit for the form as a whole. Error messages describe the constraint, not the symptom — `Must be a valid email address` beats `Invalid input`. Show one error per field at a time; if several violations exist, list the highest-priority one.",
            behaviors: "Error state borders the field in Red-600 and surfaces a 12/18 Red-600 message below. On submit, focus jumps to the first invalid field. Clearing the violation removes the error in the same paint frame — no animation."
          }
        },
        {
          file: "preview/patterns-inline-editing.html",
          name: "Inline editing",
          tagline: "Click a value to edit in place — no dedicated edit screen.",
          meta: {
            usage: "Use for fields where the user already sees the value and wants to change it without context-switching — pipeline name, description, account labels. For multi-field changes, use a dedicated edit drawer or modal.",
            behaviors: "Hover surfaces a subtle pencil icon. Click activates the editor with the current value selected. Enter or click-outside commits; Esc cancels. Disabled fields render the value with no hover affordance."
          }
        },
        {
          file: "preview/patterns-keyboard-shortcuts.html",
          name: "Keyboard shortcuts",
          tagline: "Shortcut conventions across the suite.",
          meta: {
            usage: "Use the suite's keyboard conventions: `⌘ K` opens the global search overlay; `⌘ S` saves; `⌘ /` toggles SnapGPT; `?` opens the shortcut cheat-sheet. Single-key shortcuts (without modifier) only work when no input is focused — never hijack typing.",
            behaviors: "All shortcuts surface in the `?` cheat-sheet. Custom shortcuts inside a product (e.g., Designer's `R` for run pipeline) list under their own product section."
          }
        },
        {
          file: "preview/patterns-pagination.html",
          name: "Pagination",
          tagline: "Page number controls + page size selector for long tables.",
          meta: {
            usage: "Use on Tables over 100 rows. Default page size is 25; allow 10 / 25 / 50 / 100. Show first / last / prev / next plus the current page in a row of pill buttons.",
            behaviors: "Clicking a page number jumps to that page. Changing the page size resets to page 1. The pagination bar sticks to the bottom of the table when the user scrolls vertically."
          }
        },
        {
          file: "preview/patterns-save-discard.html",
          name: "Save / discard",
          tagline: "Sticky action bar that surfaces when the user has unsaved changes.",
          meta: {
            usage: "Use on any edit surface with multiple fields where the user makes changes gradually — account settings, snap properties, schema editors. The bar pins to the bottom and shows once the form is dirty.",
            behaviors: "Save commits and dismisses the bar with a success Toast. Discard reverts to the last-saved state with a confirm modal if there are non-trivial changes. Navigating away while dirty triggers the unsaved-changes confirm modal."
          }
        },
        {
          file: "preview/patterns-undo-toast.html",
          name: "Undo via toast",
          tagline: "Reversible destructive actions skip the confirm modal and offer Undo in the toast.",
          meta: {
            usage: "Prefer this over a confirm modal whenever the operation is genuinely reversible within a short window — archive a record, remove a list item, dismiss a notification. The toast persists 10 seconds with the Undo link active.",
            behaviors: "Acting on Undo reverses the operation immediately and confirms with a second toast (`Pipeline restored`). After 10 seconds the toast auto-dismisses and the operation becomes permanent."
          }
        },
        {
          file: "preview/patterns-wizard.html",
          guidelinesInPreview: true,
          name: "Wizard / multi-step flow",
          tagline: "Guided multi-step flow with a vertical step rail.",
          meta: {
            anatomy: "Eight elements: (1) header with an action-led title and close `×` · (2) 240px vertical step rail · (3) completed step — Blue-600 fill with a 16px white check, clickable · (4) current step — white with a 2px Blue-600 ring, `aria-current=\"step\"` · (5) upcoming step — white with a 1.5px Grey-400 border, `aria-disabled` · (6) step title — a question or instruction expanding the label · (7) scrolling body · (8) footer with `Cancel` (ghost, left) and `Back` / `Next` (right), one primary. Rail: 22px dots with a 14px check, Blue-50 current row, connectors that turn Blue-600 behind completed steps. Labels 13/20 ExtraBold with an optional 11px sub-label.",
            options: "Every wizard uses the vertical step rail. Modal wizard for shorter flows, or in-page wizard for longer flows and steps with substantial content (title in the page header). Optional steps are marked `(optional)`; when only optional steps remain, a tertiary `Skip to review` sits beside Back. `Save draft` in the header for wizards of 5+ steps.",
            usage: "Use for a long task that breaks into 3+ ordered steps where later choices depend on earlier ones, or first-time setup that needs guidance (AutoSync setup, creating a Task, connection setup). Don't use for fewer than 3 steps (single form), non-linear editing (form sections with Save), or simple data entry. Always end with a Review step listing every input as label/value pairs grouped by step with `Edit` links. The final primary names the result (`Create task`, `Start sync`) — never Finish or Submit. Wizard title is verb + object; step labels are 1–2 word nouns; the last step is labelled Review.",
            behaviors: "`Next` validates the current step and stays disabled until it does — never auto-advance. `Back` keeps all values and is disabled on the first step; going back never resets later steps. Clicking a completed step returns to it (hover: dot to Blue-700, plus Grey-100 row fill on the vertical rail; focus: `--shadow-focus-ring` on the whole step); going back keeps later steps completed so the user can jump straight back; jumping forward to a step not yet reached is not allowed. Cancel or close with unsaved input asks to confirm. `Save draft` persists 14 days and resumes at the last completed step. Long-running submits show a progress bar and status message in the body with the footer disabled; completion shows a success or error message with one primary action and Close, and errors keep the input with `Back to review`. The indicator is a `nav` labelled `Steps`; completed steps are buttons; on step change focus moves to the new step title; validation errors move focus to the first invalid field."
          }
        }
      ]
    },
    {
      num: "06",
      id: "data-viz",
      name: "Data visualization",
      description: "Chart and graph types, with guidance on when to use each.",
      items: [
        {
          file: "preview/dataviz-bar.html",
          name: "Bar chart",
          tagline: "Vertical or horizontal bars — ranking and discrete comparisons.",
          meta: {
            anatomy: "Bars at 4px radius on the top edge (vertical) or right edge (horizontal); 1px gap between bars at narrow widths; grid lines Grey-200; axis labels Grey-700.",
            usage: "Use horizontal bars when category labels are long (snap names, error types); vertical bars when categories are short and ordered (months, sizes). Sort bars by value unless category order is canonical (months).",
            behaviors: "Hover lifts the bar to 1px Blue-600 outline and shows the exact value."
          }
        },
        {
          file: "preview/dataviz-calendar.html",
          name: "Calendar heatmap",
          tagline: "GitHub-style daily heatmap over a quarter or year.",
          meta: {
            usage: "Use to expose seasonality and weekly patterns across a long window — daily run volume, daily failure counts. The sequential palette goes from Grey-100 (zero) to Green-600 (max), preserving the empty-day reading.",
            behaviors: "Hover surfaces the date and value in a tooltip. Click drills into the day's runs."
          }
        },
        {
          file: "preview/dataviz-empty.html",
          name: "Chart empty state",
          tagline: "No-data message inside the chart area — never a blank canvas.",
          meta: {
            usage: "Use when a chart's query returns no rows. Render a centered icon (`bar-chart-3-off` or similar) + a one-line message explaining why (`No runs in the selected window`) + a `Clear filters` action if the empty state is filter-induced."
          }
        },
        {
          file: "preview/dataviz-loading.html",
          name: "Chart loading state",
          tagline: "Skeleton bars and lines while a chart fetches.",
          meta: {
            usage: "Use the chart-shape-matching skeleton — bar chart loading uses Skeleton bars, line chart uses a faint flat line, sparkline uses a thin grey rectangle. Animation is the standard Skeleton pulse, no spinner."
          }
        },
        {
          file: "preview/dataviz-combo.html",
          name: "Combo (bar + line)",
          tagline: "Bars and a line on a single chart with dual axes.",
          meta: {
            usage: "Use when comparing two unlike units that move together — throughput (bars, left axis) vs latency (line, right axis). Color the axes to match their series so readers do not misalign. Never plot more than one of each shape.",
            behaviors: "Tooltip aligns to the bar center and shows both values for the same time bucket."
          }
        },
        {
          file: "preview/dataviz-donut.html",
          name: "Donut chart",
          tagline: "Proportion of total across 3–5 categories.",
          meta: {
            anatomy: "Donut (not pie — center stays open for total or label) · max 5 slices · slices ordered by size (largest at 12 o'clock) · legend with values to the right.",
            usage: "Use for a small bounded set of categories whose proportion to the whole is the point. Never use for more than 5 categories or trends over time. For stacked proportions over time, use a Stacked area.",
            behaviors: "Hover highlights a slice and surfaces value + percent. Click filters the underlying view to that slice (when available)."
          }
        },
        {
          file: "preview/dataviz-gauge.html",
          name: "Gauge",
          tagline: "Arc showing a single value against a known range — capacity, utilization.",
          meta: {
            anatomy: "240° arc (default) or 180° arc · filled portion uses a sequential ramp · centered value with units below · optional zone bands (good / warning / danger).",
            usage: "Use for a single bounded value where 100% is meaningful — disk capacity, license usage, rate-limit budget. For values without a natural ceiling, use a sparkline or a KPI card instead."
          }
        },
        {
          file: "preview/dataviz-heatmap.html",
          name: "Heatmap",
          tagline: "Two-axis matrix of values colored by a sequential ramp.",
          meta: {
            usage: "Use for hour-of-day × day-of-week patterns, snap × pipeline performance grids. Cells are square or 1.5:1 wide; sequential palette goes from Grey-50 to the saturated step.",
            behaviors: "Hover highlights the row + column and surfaces the exact value."
          }
        },
        {
          file: "preview/dataviz-histogram.html",
          name: "Histogram",
          tagline: "Distribution of a numeric value — bin width chosen by the chart.",
          meta: {
            usage: "Use for run-duration distribution, payload-size distribution, error-rate distribution. Mark p50/p95/p99 with dashed vertical lines. Bins default to Freedman–Diaconis; allow the user to override for known-quirky data."
          }
        },
        {
          file: "preview/dataviz-hive-plot.html",
          name: "Hive plot",
          tagline: "Krzywinski-style 2- or 3-axis hive — categorical layout for many-to-many.",
          meta: {
            usage: "Use when the network has natural axis categories — Sources → Pipelines → Destinations (3-axis) or Sources ↔ Destinations (2-axis). Axis positions are log-scale by degree. Edge color follows the source axis; never connect nodes on the same axis.",
            behaviors: "Selection highlights one node with a dashed halo, brightens 1-hop neighbors, and dims the rest. The optional `node ribbons` variant uses concentric rings to encode a secondary metric (volume tiers) — use rings OR tick labels, never both."
          }
        },
        {
          file: "preview/dataviz-kpi.html",
          name: "KPI card",
          tagline: "Single big number, label, optional trend chip and sparkline.",
          meta: {
            anatomy: "Card · 10/14 ExtraBold uppercase label · 32–48px ExtraBold value · optional sparkline below · optional `+/-` trend chip.",
            usage: "Use for one number that matters — total pipelines, success rate, throughput. Pair with a trend so the user reads it as motion, not a static value. For multiple related numbers, use a small-multiple of KPI cards rather than one card with several values.",
            behaviors: "Hover surfaces the underlying time window in a tooltip. Click navigates to the drill-down view."
          }
        },
        {
          file: "preview/dataviz-sankey.html",
          name: "Sankey diagram",
          tagline: "Flow from sources to destinations — ribbon width = volume.",
          meta: {
            usage: "Use to expose record flow Sources → Pipelines → Destinations or any other many-to-many flow. Ribbon width encodes volume; node height encodes total throughput at that node. For 2-axis flows, prefer Hive plot.",
            behaviors: "Hover highlights a ribbon and dims the rest, surfacing the per-flow volume."
          }
        },
        {
          file: "preview/dataviz-sparkline.html",
          name: "Sparkline",
          tagline: "Small inline trend line — no axes, no labels.",
          meta: {
            usage: "Use inside KPI cards, table rows, and dense layouts where shape matters more than exact values. Width 60–120px, height 16–24px. Never add axis ticks or labels — the value is the trend.",
            behaviors: "Hover surfaces a single tooltip with the value and timestamp at the cursor position."
          }
        },
        {
          file: "preview/dataviz-stacked.html",
          name: "Stacked area",
          tagline: "Time series where the layers stack to show share of total.",
          meta: {
            usage: "Use when both total and composition over time matter — total runs split by status, throughput split by snap type. Order the stack with the largest/most-stable category at the bottom. Use a sequential or categorical palette consistent with the rest of the page.",
            behaviors: "Hover surfaces both the absolute value and the share of total for each layer at the cursor."
          }
        },
        {
          file: "preview/dataviz-gantt.html",
          name: "Swim-lane Gantt",
          tagline: "Pipeline runs along a timeline — color = final status.",
          meta: {
            usage: "Use for run-history visualization in Monitor. One row per pipeline; bars are run durations colored by final status (pastel-200 bg + dark-800 text). A continuous `streaming` lane marks realtime pipelines.",
            behaviors: "Hover lifts the bar and surfaces run id, duration, status, snaplex. Click drills into the run's detail view."
          }
        },
        {
          file: "preview/dataviz-timeseries.html",
          name: "Time series",
          tagline: "Line chart over time — single or multi-line.",
          meta: {
            anatomy: "X axis is time, ascending left to right. 1.5px lines using the categorical palette. Grid lines Grey-200; axis labels Grey-700. Markers on data points appear on hover.",
            usage: "Use for any over-time trend with 1–5 series. For more than 5 series, use small multiples. For percentages of a total over time, use Stacked area instead.",
            behaviors: "Hover snaps a crosshair to the nearest x value and shows a multi-series tooltip. Click-drag selects a range and zooms in; double-click resets the zoom."
          }
        },
        {
          file: "preview/dataviz-usage.html",
          name: "Usage rules",
          tagline: "When to reach for each chart type — and when not to.",
          meta: {
            usage: "Use this card as the decision tree for picking a chart. The default is the simplest visualization that answers the question — a number for a KPI, a sparkline for a trend, a small-multiple grid before a giant chart. Never use a chart to decorate; if the chart does not answer a specific question, remove it."
          }
        }
      ]
    },
    {
      num: "07",
      id: "advanced-editors",
      name: "Advanced editors",
      description: "Specialized multi-field editors for SnapLogic's configuration surfaces.",
      items: [
        {
          file: "preview/components-api-param-builder.html",
          name: "API parameter builder",
          tagline: "Build a REST request — path, query, headers, body.",
          meta: {
            anatomy: "Method picker (GET/POST/...) · URL field with inline `{path-param}` chips · tabbed editor for Query / Headers / Body / Auth · response preview below.",
            options: "Variants per HTTP method. Body editor mode (Raw / JSON / Form-data / x-www-form-urlencoded).",
            usage: "Use anywhere the user builds an outbound HTTP request — REST Snap, webhook test tool, custom API source. Pair with a `Send test request` action that shows the live response in the preview pane.",
            behaviors: "Path params chip out automatically from `{name}` segments in the URL. Switching body mode preserves edits where possible; otherwise warns before discarding. Auth tab swaps in the relevant auth fields (Basic, Bearer, OAuth, API key)."
          }
        },
        {
          file: "preview/components-code-editor.html",
          name: "Code editor",
          tagline: "Embedded Monaco-style code editor — JSON, JS, SQL, Python.",
          meta: {
            anatomy: "Container with a 1px Grey-400 border and 4px radius · 36px-tall toolbar with language picker, format, expand · gutter with line numbers · main editor (SF Mono 13/20) · status bar with cursor position and language.",
            options: "Languages: JSON, JavaScript, SQL, Python, plain text. Sizes: inline (200px), default (320px), expanded (full-screen).",
            usage: "Use anywhere the user writes more than a single line of code — pipeline expressions, custom SQL, JS snippets. For a one-line expression, use a plain Input with mono font.",
            behaviors: "Syntax highlighting and bracket matching per-language. `⌘ /` toggles comment on selection; `⌘ Enter` formats. Errors gutter-mark with Red-600 squiggles; warnings with Yellow-600."
          }
        },
        {
          file: "preview/components-connection-picker.html",
          name: "Connection picker",
          tagline: "Multi-step picker for selecting a connection or creating one inline.",
          meta: {
            anatomy: "Step 1: source type grid (Postgres, Salesforce, REST, etc.) · Step 2: existing connections for the chosen type · Step 3: inline new-connection form when no existing connection fits.",
            usage: "Use when a Snap or step needs to bind to a SaaS endpoint or database. Surfaces existing connections first so the user does not re-enter credentials; falls back to inline creation only when needed.",
            behaviors: "Step 1 is keyboard-navigable as a grid; arrow keys move the focus, Enter selects. Type-ahead in step 1 filters the grid by source name. Step 3 reuses the Form section + Form row primitives."
          }
        },
        {
          file: "preview/components-dynamic-repeater.html",
          name: "Dynamic repeater",
          tagline: "Field group the user can duplicate N times.",
          meta: {
            anatomy: "Vertical stack of identical sub-forms · each repeat has a remove `×` and a drag handle · `+ Add another` button below the stack.",
            options: "Min/max count constraints. Optional `Duplicate` action on each repeat that copies the previous values.",
            usage: "Use for ordered lists of structured items — pipeline parameters, mapping rules, conditional branches. For unordered tag-like lists, use a Chip input instead.",
            behaviors: "Drag handle reorders; Tab moves through fields then advances to the next repeat. Removing the last repeat leaves the empty add-button visible — never an empty stack with no affordance."
          }
        },
        {
          file: "preview/components-json-editor.html",
          name: "JSON editor",
          tagline: "Tree + raw view of a JSON document with inline edit.",
          meta: {
            anatomy: "Toolbar with mode toggle (Tree / Raw) · main pane · in Tree mode each row is a key with a typed editor on the right; in Raw mode it falls back to the Code editor with JSON highlighting.",
            options: "Tree, Raw, Diff (when comparing to a baseline). Read-only mode for output JSON.",
            usage: "Use for any user-edited JSON — pipeline configuration, account credentials, custom payloads. Diff mode pairs naturally with the Save / discard pattern.",
            behaviors: "Switching from Tree to Raw preserves edits; switching back validates and surfaces parse errors inline. Add / remove / reorder operations in Tree mode update the underlying JSON immediately."
          }
        },
        {
          file: "preview/components-key-value-editor.html",
          name: "Key/value editor",
          tagline: "Inline editor for headers, params, and other flat dicts.",
          meta: {
            anatomy: "Table-like rows · two columns (key, value) · trailing remove · `+ Add` row at the bottom · optional disabled-row checkbox column for skipping entries without removing them.",
            options: "Plain k/v, with description column, with disable toggle, with auth/secret masking on the value column.",
            usage: "Use for HTTP headers, query params, environment overrides — any short flat dictionary. For nested structures, use the JSON editor.",
            behaviors: "Tab from value to the next key (auto-appending a new row when on the last value). Drag-handle column reorders rows. Removing a row leaves no trace; disabling keeps the row but greys it and excludes it from the saved value."
          }
        },
        {
          file: "preview/components-schema-builder.html",
          name: "Schema builder",
          tagline: "Visual editor for JSON schemas — output specs, payload shapes.",
          meta: {
            anatomy: "Tree of fields · each field row: name, type, required toggle, default · child fields indented under their parent · `+` adds a child or sibling depending on the focused row.",
            options: "Output schema, input schema, request body, response body. Types: string, number, boolean, object, array, enum.",
            usage: "Use anywhere the user defines a structured payload — Snap output schema, custom API responses, webhook contracts. Pair with a sample-data view that validates against the schema as the user types.",
            behaviors: "Changing a parent type between object / array shows/hides the child editor. Required fields surface a red dot in the tree. Validation errors appear inline next to the offending row."
          }
        }
      ]
    },
    {
      num: "08",
      id: "templates",
      name: "Templates",
      description: "Full-page starting points — complete screens assembled from components and patterns.",
      items: [
        {
          file: "preview/templates-designer.html",
          name: "Designer · Empty canvas",
          tagline: "Full Designer template — global header, left rail, toolbar, and pipeline canvas.",
          meta: {
            usage: "Use as the reference layout for the Designer workspace. Composes the Global header, Left nav (snap palette), Toolbar (Build / Execution / Configuration / Version Control / Transfer groups), and the pipeline Canvas. The empty canvas shows a drag-Snaps hint.",
            behaviors: "Toolbar collapses to icons-only or expands with labels and group headers; the chevron toggles. Left rail can be resized and persists per user. The properties panel is hidden until a snap is selected. A standalone load-time treatment lives at preview/templates-designer-loading.html (kept out of the gallery because its head-level CSS/JS don't run when the gallery injects a preview body inline — open it directly)."
          }
        }
      ]
    }
  ]
};
