# A Field Guide to Tea · 茶之图谱

A bilingual (English / 中文) static reference site about *Camellia sinensis*: its
chemistry, its craft, and — eventually — its terroir and its rituals. No build
step, no framework. Open `index.html` in a browser, or serve the directory
locally.

## Pages

| File                    | Role                                              |
|-------------------------|---------------------------------------------------|
| `index.html`            | Hub page — links to every chapter                 |
| `tea-composition.html`  | Chapter 1 — chemical composition of fresh leaves  |
| `tea-processing.html`   | Chapter 2 — interactive lane diagram of the six tea families |

`Regions & Terroir` and `The Ceremony of Brewing` are placeholder cards on the
hub for future chapters.

## Project layout

```
.
├── index.html
├── tea-composition.html
├── tea-processing.html
├── assets/
│   ├── css/
│   │   ├── tokens.css        Design tokens (CSS variables) + Google Fonts
│   │   ├── base.css          Body, paper texture, container, breadcrumb
│   │   └── components.css    Header, section heading, footnote, footer, fadeUp
│   └── js/
│       └── tea-data.js       Six steps × six families — data + lane layout
├── images/
│   └── *.jpg / *.jpeg        Step illustrations (referenced by tea-data.js)
└── README.md
```

## Adding a new chapter

1. Copy an existing sub-page (`tea-composition.html` is the simplest template).
2. Update the `<title>`, the breadcrumb's last segment, and the `header` copy.
3. Replace the page body and the `<script>` block with chapter-specific content.
4. **Keep the three shared `<link>` tags at the top** — that's how the page
   inherits the design system.
5. Page-specific CSS goes inside the page's own `<style>` block, *below* the
   shared `<link>` tags so it can override them when needed.
6. Add a new `.chapter` card in `index.html`, or convert one of the
   `.chapter.upcoming` placeholders to a real link.

## Design system

### Tokens · `assets/css/tokens.css`

The only file with `:root` declarations. Color, paper-shadow, the six
tea-family swatches, and `--container-max` (the layout knob each page can
override). If a value is reused on more than one page, it lives here.

### Base · `assets/css/base.css`

The page foundation: the `body`, the gradient + paper texture, the centered
`.container`, and the `.breadcrumb`. Used by every page.

### Components · `assets/css/components.css`

The reusable UI blocks every page composes from: `header` (kicker, h1,
title-cn, subtitle), `.section-heading`, `.footnote`, `footer`, and the
`fadeUp` keyframes. Pages declare their own `animation-delay` for the
elements *they* contain.

### Per-page `<style>` blocks

Anything that exists on only one page lives in that page's inline
`<style>` block — pie chart styles in composition, the lane-diagram
grid in processing, the chapter cards in the hub.

To override a shared default for one page (e.g. a wider container),
re-declare the variable inside the page's `<style>`:

```css
:root { --container-max: 1240px; }
```

## Data

`assets/js/tea-data.js` defines:

- `STEPS` — 13 processing steps, each with bilingual name, meta, body copy, and
  optional `images` array referencing files in `images/`.
- `FAMILIES` — the six tea families, with their colors, processing paths, and
  flavor descriptors.
- `FAMILY_LANES`, `COL_ORDER`, `UNIFIED_BLOCKS`, `STEP_TO_FAMILIES` — the
  layout grammar that the processing page's lane diagram renders from.

The script attaches a single global, `window.TeaData`, that any future page
(terroir, brewing) can read without redefining the family list.

## Adding a step photo

1. Drop the file into `images/` (any name; lowercase preferred).
2. Open `assets/js/tea-data.js`, find the step in `STEPS`, and add the
   filename to its `images: [...]` array (max 2 are rendered in the panel).

## Conventions

- Every visible string has both an English and a Chinese form.
- Color, type, and spacing decisions go through the design system files —
  never inline a one-off color token. If you need a new one, add it to
  `tokens.css` once.
- Keep page-specific styles out of `components.css`. If a rule applies to
  only one page, it does not belong in the shared layer.
