# Portfolio design system: GR-1 Datasheet

The portfolio documents Garret like a precision part: a component datasheet. White sheets sit on a grey desk; each section is a sheet with a header strip naming the part (GR-1) and the section. All values live in `app/globals.css` (`:root`).

## World

- **Sheets**: `section.sheet` on `--paper`, separated by desk gaps, with a 2px ink rule under a `sheet-head` (part number, section title in condensed caps, "Garret Rebagoda · Datasheet").
- **Part number**: GR-1 in condensed 900 weight, ultramarine. Used in the header badge, overview title, OG image, and favicon.
- **Figures and tables** carry numbered datasheet captions ("Figure 1.", "Table 3."). Tables use a 2px ink top rule, tinted head row, hairline rows, tabular numerals.
- **Signal chains**: ruled boxes joined by ultramarine traces with arrowheads (`.chain`, `.stage`).
- **Signature**: hovering a block in the NEXUS block diagram lights its traces and its note (pure CSS `:has()`); hovering or focusing a pin-table row lights its pin on the DIP-8 drawing. Traces draw once on load.

## Colour

Restrained: ink on paper, with one signal colour that does every job colour does.

| Token | Use |
| --- | --- |
| `--signal` / `--signal-ink` | Part number, primary buttons, links, traces, current revision row, highlights |
| `--ink`, `--ink-2`, `--ink-3` | Text ranks |
| `--rule`, `--rule-strong`, `--tint` | Hairlines, frames, table heads |
| `--desk`, `--paper` | Page ground, sheets |

Light only, by design: a datasheet is a printed document read in daylight.

## Type

Archivo variable (self-hosted by `next/font`) on two width settings: `wdth 100` for reading, `--narrow` (`wdth 75`) for headings, labels, table heads, part numbers, and diagram text. Prose is held to a 65ch measure (`--measure`).

## Shape and motion

Square corners (2px buttons, 0 on sheets), single soft sheet shadow, no gradients, glass, or glow. The only motion is the trace draw-on and 160ms state transitions; all of it collapses under `prefers-reduced-motion`.

## Content rules

- Sanitized work stays sanitized: no client or employer names, credentials, production data, or unverified metrics.
- No invented specs: tables hold real facts (operating modes, providers, toolkit, releases), never fabricated numbers.
- Golden Leaf AI is off the site until a mission, website, and logo exist.

## Assets

- `public/work/nexus-thread.webp`, `public/work/nexus-ops-dark.webp`: real captures of the redesigned NEXUS (V2.35 code plus the card-catalog redesign), taken from a local run at 1440×900 @2x and converted to WebP.
- `public/og.png`: rendered from an HTML datasheet layout at 1200×630.
- `public/favicon.svg`: GR monogram on the signal colour.
- Images use `next/image` with `unoptimized`, because the site is a static export to GitHub Pages with no image optimizer.
