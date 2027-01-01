---
name: Credence Africa
description: The institutional execution system for Africa's growth markets.
source: "Design canvas 'Credence Africa Website' (claude.ai artifact YEgREDnGiGapoToW1cqokV), implemented October 2026"
colors:
  primary: "#FF4820"
  primary-deep: "#C42D0A"
  ink: "#0A0A0A"
  black: "#000000"
  panel: "#111111"
  tile: "#1E1E1E"
  surface: "#FFFFFF"
  soft: "#FAFAF9"
  line: "#E7E5E2"
  line-soft: "#EEEBE7"
  line-dark: "#262626"
  chip: "#D9D6D2"
  body: "#3F3F46"
  body-2: "#4A4A52"
  body-3: "#5C5C63"
  body-dark: "#BDBDBD"
  mute: "#8C8C8C"
  whatsapp: "#1F7A4D"
typography:
  display:
    fontFamily: "Outfit, sans-serif"
    fontSize: "clamp(41.5px, 5.58vw, 81px)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.045em"
  page-title:
    fontFamily: "Outfit, sans-serif"
    fontSize: "clamp(32px, 3.8vw, 54px)"
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: "-0.04em"
  closing:
    fontFamily: "Outfit, sans-serif"
    fontSize: "clamp(36px, 4.5vw, 68.5px)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.045em"
  statement:
    fontFamily: "Outfit, sans-serif"
    fontSize: "clamp(27px, 3.06vw, 45px)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Outfit, sans-serif"
    fontSize: "clamp(29px, 2.88vw, 41.5px)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Outfit, sans-serif"
    fontSize: "19px"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Outfit, sans-serif"
    fontSize: "15.5px"
    fontWeight: 400
    lineHeight: 1.6
  kicker:
    fontFamily: "Outfit, sans-serif"
    fontSize: "12px"
    fontWeight: 400
rounded:
  none: "0"
  pill: "999px"
spacing:
  section: "128px"
  section-tight: "112px"
  gutter: "40px (20px at 720px and below)"
  container: "1400px"
components:
  pill-light: { backgroundColor: "{colors.surface}", textColor: "{colors.ink}", rounded: "{rounded.pill}", padding: "13px 22px" }
  pill-dark: { backgroundColor: "{colors.ink}", textColor: "{colors.surface}", rounded: "{rounded.pill}", padding: "13px 22px" }
  pill-accent: { backgroundColor: "{colors.primary}", textColor: "{colors.ink}", rounded: "{rounded.pill}", padding: "13px 22px" }
  pill-outline: { backgroundColor: "{colors.ink}", textColor: "{colors.surface}", rounded: "{rounded.pill}", padding: "12px 22px" }
  pill-outline-on-white: { backgroundColor: "transparent", textColor: "{colors.ink}", rounded: "{rounded.pill}", padding: "12px 22px" }
---

# Design System: Credence Africa

Implemented from the October 2026 design canvas. The canvas is the source of truth for the look; this
file summarises it so new work stays consistent. The wording of the services, home, about and consult
pages follows the client's final copy document of 31 December 2026 instead, not the canvas. The code lives in `src/components/site/*`
(primitives, hero, copy sections and the page templates) and the shared rules at the end of
`src/app/globals.css`.

## 1. Overview

A photographic, editorial system. Every page opens on one full-bleed photograph (the Nairobi skyline
on Home, professionals on a terrace above the city, set at 72% across, elsewhere) under a shade that
darkens the top, bottom and left where the text sits, with a translucent header laid over it and a large, light, tightly tracked
title. Below the hero, white sections alternate with ink (#0A0A0A) bands; content sits in
hairline grids and ledger rows rather than floating cards. A single vermillion
(#FF4820) marks emphasis: kickers, numbers, tile icons, rules and the primary call to action on
dark grounds. Pages close on a darkened city photograph with a centred call to action.

## 2. Colour

- **Vermillion** `#FF4820` (`primary`): kicker squares, icon strokes, step rules, accent pills
  (with ink text), active navigation. It is below 4.5:1 on white, so accent text on light
  grounds uses **primary-deep** `#C42D0A`.
- **Ink** `#0A0A0A`: text on white, dark bands, dark pills, icon tiles. **Black** `#000000` is
  the footer. **Panel** `#111111` and **tile** `#1E1E1E` are surfaces inside dark bands.
- **Hairlines**: `#E7E5E2` on white, `#EEEBE7` inside lists, `#262626` on ink. Chips use `#D9D6D2`.
- **Text greys**: body `#3F3F46`, secondary `#4A4A52`, tertiary `#5C5C63`, statement tails and
  meta `#8C8C8C`, large numerals `#B5B5B5` / `#C9C6C2`, body on ink `#BDBDBD`.

## 3. Typography

One family, Outfit, on a 90% body size. Headings are weight 400 with tight negative tracking
(-0.035em sections, -0.04em interior heroes, -0.045em Home's hero and closing bands); h3 is 500 at -0.01em. Body copy is
15.5px at 1.6. Kickers are 12px with a 6px vermillion square before them (`.eb`). Section headings
drop to 29px at phone width (`.h2`). Long statements pair a dark lead with a grey (`#8C8C8C`) continuation.

## 4. Layout

Container 1400px with 40px gutters (20px at 720px and below). Sections are 112–128px tall in
padding. Two-column splits are 5fr / 7fr with a 56px gap and collapse under 900px. Grids are
hairline grids (`.bgrid`): the container draws the top and left rules and each cell its right
and bottom, so there is never a gap between cells.

## 5. Components

- **Pills** (`Pill`): light, dark, accent and outline variants, 13px, fully rounded, with the
  up-right arrow on primary variants. Hover lifts 2px with a soft shadow. Outline pills on a dark
  or photo ground are filled ink so they stay legible (the canvas leaves them transparent; this is
  the user's call); on white they stay transparent.
- **Chips** (`Chip`): bordered pills for tags and related links; hover darkens the border.
- **Icon tiles** (`IconTile`): 44px ink squares with a vermillion stroke icon; they lift when
  their card is hovered.
- **Hero** (`Hero`): photo, gradient, then two rows on interior pages: breadcrumb, title, intro and
  buttons at the bottom of the first, and a base bar with the scroll cue. Heights follow the screen,
  capped at 820px (`tall`) or 660px. A service page's title says the service and the place, so its
  Credence name sits above as a small line (`eyebrow`), which takes the breadcrumb's last entry; a third
  action (`btn3`) is a plain link with a down arrow. Home (`size="full"`, 100svh) keeps its earlier layout
  at the user's request rather than the canvas's November hero: title, a rule, then the description,
  buttons and scroll cue on the left and a white feature card on the far right. The gap between the title
  and the rule stops at 96px (a taller screen adds the extra above the title).
- **Copy template** (`CopyPageView`, `CopySections`): every content page (home, about, the services
  directory, the six service pages, sectors, themes, who we work with) is the hero followed by statement,
  split, products, ledger, cards, steps, directory, FAQ and closing sections. The copy lives in
  `src/lib/*-content.ts`, `audience-pages.ts`, `service-pages.ts` and `copy-pages.ts`, with each page's
  search title and description.
- **Service pages**: products, then "Our Services" as an ink ledger, who we work with, our approach,
  connected services, the questions and a closing line. Products are never pages of their own.
- **Products** (`products` section): with `leads`, those show first as a card grid and the rest wait under
  "See all products" (`SeeAll`), which opens itself when the address points inside it; without leads every
  group shows. A group (`ProductGroup`) is one hairline grid whose first cell is ink and holds the group's
  name; a group of four sits four across under a full-width name, two by two on tablets. Product names
  carry a plain vermillion label on the next line. Product numbers are for planning and never shown.
- **Ledger** (`LedgerRow`): full-width rows of title (5fr) beside the text (7fr), split by hairlines; the
  product grids use the same component as a `cell`. Every row has an `id`, so links and old product
  addresses can point straight at it.
- **Cards**: as many across as fit; a set of six sits three across so the grid has no holes. A card's
  name can carry a plain label (`d`) on the next line.
- **Events page**: Credence Engage's copy (`engagePage`, at the user's request): its hero and statement,
  then the live event listings, then the rest of its sections. Each event links to its page on the
  Engage website, never to a copy here.
- **Briefings band** (`BriefingsBand`): an ink split above the questions on the Credence Intelligence page
  and at the end of the Insights pages, whose button opens the Credence Intelligence Briefings form in the
  same ink dialog as the consultation form.
- **Header**: absolute over the hero, translucent ink with a 6px blur, dropdown menus on
  `#111111`, a white "Book a Consultation" pill; collapses to a menu button at 1180px. Services lists
  the six core services, then Credence Institute and Credence Engage under a small "Specialist
  businesses" caption, which open their own sites. Closed menus stay in the page's HTML for crawlers.
- **Sister-site links**: a link to Credence Institute, Credible Perspectives or Credence Engage
  that has no icon of its own ends in a vermillion ↗ (`::after`), nudging up-right on hover. It is
  written `\2197\FE0E` and the body sets `font-variant-emoji: text`, so iOS never swaps in the emoji.
- **Footer**: black, a bordered five-cell grid (the second lists the six services and the two specialist
  businesses), vermillion headings; floating WhatsApp and call buttons sit bottom-right on every page.
- **Closing band** (`CtaBand`): the city photograph darkened, centred heading, optional text and pills. The
  service pages close on a sentence instead (`size="line"`, a paragraph at statement size).
- **FAQ** (`FaqList`): the heading across the top and the questions, in bold, in two columns (one under
  900px); native details/summary rows with a round plus that turns into a cross.

## 6. Motion

Load entrances on the header and hero (`cr-in`, staggered `cr-d1`–`cr-d4`, the hero photo
settling from 1.07 scale). Below the fold, headings, kickers and grid cells reveal on scroll with
CSS scroll timelines where the browser supports them; elsewhere they are simply visible.
Hover: pills lift, arrows nudge up-right, grid cards turn their title vermillion-deep.
`prefers-reduced-motion: reduce` switches every animation and transition off.

## 7. Responsive and touch

The canvas is drawn at desktop and 390px. These rules adapt it to the sizes between and beyond
(added October 2026; they are deliberate departures from the canvas, not drift):

- **Gutters:** header, hero and footer use the page's 20px gutter at 720px and below (footer
  cells 24px), so every left edge lines up on a phone.
- **Hero:** interior pages hide the "Scroll down" cue at 900px and below. Home's base row has two
  columns from 984px and stacks below that without the cue, with the card capped at 560px. The
  canvas's phone title sizes (34/36px) scale down below about 400px so long words fit. At 900px and
  below the text crosses the whole photo, so the shade is even and dark enough for 4.5:1 everywhere.
  At 720px and below the hero's buttons are full width.
- **Long copy:** at 720px and below a ledger row and a product inside a group show only their name and
  label, which open the text. It is hidden by CSS alone, so it stays in the HTML, and a row opens itself
  when the address points at it.
- **Header:** at 1180px and below it returns as a near-opaque bar when the reader scrolls up and
  slides away on scroll down; at the top of the page it is the canvas header. The menu panel
  scrolls within the screen. Desktop keeps the canvas behaviour (no pinning).
- **Form fields:** `.fld` is 14.5px with a fine pointer and 16px on touch, because iOS zooms the
  page when a focused field's text is smaller.
- **Touch:** hover effects apply only where hovering exists (`(hover: hover)`; Tailwind's
  `hoverOnlyWhenSupported`); touch gets a press state instead. Small controls carry `.hit`,
  which grows the tap area to 44px on coarse pointers (`::before`) without changing their look; footer link
  rows open to 44px apart on touch so those areas never overlap.
- **Images:** photos in sections use `next/image` (sized WebP per device); the `.ph` and
  `.ph-city` grounds switch to 960px copies at 720px and below. Floating buttons sit in a row
  on screens under 500px tall.

## 8. Rules

- Buttons and chips are pills; cards, sections, images and grids keep square corners.
- Text on vermillion is ink, never white. Vermillion text on white is reserved for large sizes;
  use `#C42D0A` for small accent text.
- Separate content with hairlines and ink bands, not shadows; the hero card and dropdowns are
  the only shadowed elements.
- Pages start with the hero (the header is white and sits over it).

## 9. Admin

The admin (`/admin`) is a working tool, so it follows product rules rather than the marketing
ones: a fixed type scale, no entrance motion and vermillion only for primary actions, the current
page and things waiting for attention. It keeps the site's identity: Outfit, ink, square frames,
pill buttons and the kicker square.

- **Shell** (`src/components/admin/shell.tsx`): from 1024px, a 264px ink sidebar grouped into
  Publishing and Enquiries; the current page is a `#1E1E1E` tile with a vermillion icon and
  square. Below 1024px an ink top bar opens the same navigation as a drawer from the left.
- **Pages** open with a 40px title (30px on phones) at -0.035em with its count in grey, then the
  page's actions as pills: vermillion for the main one, outlined ink for the rest.
- **Lists:** enquiries and comments are an inbox (`Entry`) because the message is the point.
  Everything else is a table that becomes labelled records below 768px (`RecordTable`). Lists
  open on a 1px ink rule; tables sit in a hairline frame with a `#FAFAF9` header row.
- **States:** skeleton rows while loading, a dashed frame with an ink icon tile when empty and a
  red-tinted panel with Try again when Firestore refuses. Deleting always asks first and uses a
  red pill (`#B42318`), never vermillion.
- **Dates** are British: 10 Nov 2026, 14:32.
- **Editor** (`src/components/lexical-editor.tsx`, `src/components/editor/*`): one toolbar for insights and
  briefings, sticky under the top bar; briefings (`forEmail`) leave out what email can't show. Colours come
  from a fixed palette that reads at 4.5:1. Whatever the editor can add is styled once, under `.rich-text`
  in `globals.css`, for both the editor and the article page.
- The shared parts live in `src/components/admin/ui.tsx`. Use them rather than restyling the
  shadcn components page by page.
