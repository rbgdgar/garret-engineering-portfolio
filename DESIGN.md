# Portfolio design system: Dark product-launch

A bold, dark, modern portfolio in the vein of Linear, Vercel, and Raycast (direction pinned by the user on 2026-11-12). Near-black ground, crisp white Geist type, and one indigo-to-cyan light that marks the product and the primary moments. The real NEXUS interface is the hero image. Source of truth: `app/globals.css` (`:root`).

## Colors

| Token | Use |
| --- | --- |
| `--bg`, `--bg-raised`, `--surface` | Page ground, cards, bento tiles |
| `--line`, `--line-strong` | Hairlines and borders |
| `--ink`, `--ink-2`, `--ink-3` | Text ranks; the hero's second line uses `--ink-3` |
| `--indigo`, `--cyan`, `--accent`, `--accent-soft` | Glows, live-demo button, architecture wires, flow connectors, latest release |
| `--ok`, `--warn`, `--danger` | Operating-mode pills only |

Dark only, by design.

## Typography

Geist (UI and display) and Geist Mono (tech strip, versions, stack line), self-hosted by `next/font`. Display runs 700 with -0.035 to -0.05em tracking; the NEXUS title is the one place type takes the gradient.

## Components

- **Nav**: sticky, translucent, blurred; GR gradient mark, section links, white "Get in touch" pill.
- **Buttons**: pill-shaped; light (white fill), ghost (hairline), accent (indigo with glow); text links for LinkedIn and GitHub.
- **Hero**: centred two-tone headline, sub, actions, availability pill with a pulsing dot, and the NEXUS screenshot tilted back in perspective, fading into the page.
- **Tech strip**: mono list between hairlines.
- **Bento**: six-column grid of tiles (architecture SVG with animated dashed wires, operating modes with status pills, Operations Matrix screenshot bleeding off the edge, model-routing chips, stack).
- **Case card**: title, body, gradient-connected flow, check-marked outcomes, provider table.
- **Toolkit**: hairline grid of eight groups. **Principles**: four columns under top rules. **Timeline**: release cards, latest lit with the accent.
- **CTA**: large rounded panel with glow, headline, and contact actions.

## Shape and motion

Radii 14px (tiles, cards), 24px (CTA), 999px (buttons, pills, chips). Motion: hero shot settles from a steeper tilt, architecture wires flow, the availability dot pulses, buttons lift 1px on hover; all collapse under `prefers-reduced-motion`.

## Content rules

- Sanitized work stays sanitized: no client or employer names, credentials, production data, or unverified metrics.
- Facts only: providers, operating modes, toolkit, and releases come from the NEXUS repo and the CV.
- Golden Leaf AI is off the site until a mission, website, and logo exist.

## Assets

- `public/work/nexus-thread.webp`, `nexus-ops.webp`: real captures of the redesigned NEXUS (dark theme) at 1440×900 @2x, converted to WebP.
- `public/og.png`: rendered from an HTML layout at 1200×630.
- `public/favicon.svg`: GR on the indigo-to-cyan gradient.
- Images use `next/image` with `unoptimized` for the static GitHub Pages export.
