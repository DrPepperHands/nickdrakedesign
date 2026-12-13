# Design System — Nick Drake Design

## Visual World: Technical Blueprint Editorial

A high-contrast architectural grid system inspired by `netcraft.solutions`, `shift5.io`, `wodniack.dev`, and `peabodyhouse.com`. Replaces vintage broadsheet styling with razor-thin `1px` structural gridlines, `0px` corner radius, three-surface chapter alternation (Cobalt → Chalk Paper → Deep Navy), and flush `#F5F5A3` signal CTAs.

## Color System

Derived strictly from the two brand anchors (`#2745E4` Cobalt and `#F5F5A3` Signal Lemon) plus warm architectural chalk (`#F5F4EE`):

| Token | Hex / Value | Role |
| :--- | :--- | :--- |
| `--navy-950` | `#0A1344` | Outer viewport frame, dark portfolio band, footer colophon |
| `--navy-900` | `#0C185E` | Elevated dark cells, primary ink on `--yellow-300` (`14.2:1`) |
| `--blue-500` | `#2745E4` | Hero blueprint canvas, flagship web design accent, footer CTA band |
| `--blue-600` | `#1C34B8` | Cobalt hover / pressed state |
| `--blue-50` | `#ECEFFE` | Tinted surface for flagship Web Design scope boxes on light paper |
| `--yellow-300` | `#F5F5A3` | Primary rectangular CTA fill, audit highlights, active state fill |
| `--yellow-400` | `#EBEB7A` | Primary CTA hover state |
| `--yellow-50` | `#FCFCE8` | Subtle tint for audit callouts and `$250` credit banners |
| `--paper-50` | `#F5F4EE` | Primary light reading surface (matches wordmark fill) |
| `--paper-100` | `#EAE9E0` | Recessed cells, table headers, secondary strips |
| `--ink-900` | `#0D132B` | Primary headings & ink on light surfaces (`16.8:1`) |
| `--ink-600` | `#3F4866` | Supporting body text on light surfaces (`8.1:1`) |
| `--ink-400` | `#667091` | Secondary metadata on light surfaces (`4.6:1`) |
| `--line-on-dark` | `rgba(245, 244, 238, 0.28)` | `1px` blueprint gridlines on `#2745E4` and `#0A1344` |
| `--line-on-dark-strong` | `rgba(245, 244, 238, 0.55)` | Major horizontal breaks and active dark borders |
| `--line-on-light` | `rgba(13, 19, 43, 0.18)` | `1px` architectural gridlines on `#F5F4EE` |
| `--line-on-light-strong` | `#0D132B` | Section flags, table headers, hover borders on light |

## Typography

- **Brand Wordmark:** Custom stylized `NICK DRAKE DESIGN` graphic (`/images/nick-drake-design-wordmark.png`) in `#F5F4EE`.
- **Display (`--font-display`):** `Archivo` (`600`, `700`), uppercase for hero and major section titles, tight tracking (`-0.02em`), tight leading (`1.04–1.12`).
- **Technical / UI (`--font-mono`):** `JetBrains Mono` (`400`, `500`, `700`), `font-variant-numeric: tabular-nums`, used for hero sub-copy, nav, pricing figures, metadata, tags, and button labels.
- **Body (`--font-sans`):** `IBM Plex Sans` (`400`, `500`, `600`), `1.65` line-height, `65ch–75ch` reading measure.

## Surfaces, Borders & Motion

- **Zero radius (`border-radius: 0px`)** across all buttons, cards, badges, inputs, and tables. No drop shadows.
- **Shared `1px` gridlines** instead of floating cards with gutters.
- **Three-surface rhythm:** Cobalt `#2745E4` Hero → Chalk Paper `#F5F4EE` (About, Services & Pricing) → Deep Navy `#0A1344` (Selected Work) → Cobalt/Navy Footer.
- **Motion:** Crisp `150ms` color/cell inversions on hover and `4px` directional arrow shifts; `prefers-reduced-motion: reduce` disables ticker animation and smooth scroll.
- **Icons:** Inline vector SVGs (`1.5px` stroke) only—no emoji or Unicode icons.
