# Design System: Ramazan Akyol (ramazanakyol.me)

## 1. Visual Theme & Product Fit
- **Archetype:** Editorial & Modern Finance Personal Profile.
- **Audience & Purpose:** Academic and professional contacts in Banking & Insurance alongside peers from the FiveM / Ducks Community ecosystem. The interface must communicate calm discipline, truthfulness, and craft rather than generic developer dashboards.
- **Mode:** Adaptive Light & Dark (`color-scheme: light dark` by default, honoring OS preference) with a zero-FOUC, two-state manual override in the header.
  - **Light Mode (Warm Paper & Ink):** Archival warm paper ground (`#FAF8F4`) with deep warm ink (`#171614`) — comfortable contrast without pure-white glare.
  - **Dark Mode (Deep Warm Anthracite):** Warm obsidian ground (`#111110`) with soft parchment ink (`#F2EFE9`) — preserves the same warm neutral temperature as Light Mode.
- **Density:** Editorial medium-low density with generous vertical rhythm, controlled reading width (`max-w-[820px]`), and a single compact horizontal strip for real-time Lanyard presence.

## 2. Color Palette & Tokens

All neutral tones stay strictly in the **warm stone/paper** family (no arbitrary mixing of cool blue-grays with warm neutrals).

| Semantic Token | Light Value | Dark Value | Contrast / Role |
| :--- | :--- | :--- | :--- |
| `--color-bg` | `#FAF8F4` | `#111110` | Primary page canvas |
| `--color-surface` | `#F2EFE9` | `#191917` | Unified live presence strip & subtle containers |
| `--color-surface-hover` | `#EAE6DD` | `#22211E` | Interactive surface hover |
| `--color-fg` | `#171614` | `#F2EFE9` | Primary headings & ink (> 15:1) |
| `--color-muted` | `#57534E` | `#A8A29E` | Body copy & descriptions (> 7:1, WCAG AAA/AA) |
| `--color-subtle` | `#736C66` | `#8E8882` | Metadata, timestamps, secondary labels (> 4.7:1, WCAG AA) |
| `--color-line` | `#E4DFD5` | `#262522` | Hairline structural dividers |
| `--color-line-strong` | `#C7BFB1` | `#3C3A35` | Strong dividers, underlines, active borders |
| `--color-accent` | `#1B5E43` | `#4EA882` | Single primary accent — Deep Forest / Banknote Green (> 7:1) |
| `--color-accent-hover` | `#144A34` | `#64BA96` | Primary button / link hover |
| `--color-accent-fg` | `#FAF8F4` | `#0C1511` | Text on accent fill |

### Semantic Real-State Colors (Lanyard Presence Only)
Reserved exclusively for live Discord/Spotify presence states bound to real Lanyard data — never used for decorative dots or marketing badges:
- **Online / Spotify Active:** `#15803D` (light) / `#4ADE80` (dark)
- **Idle:** `#B45309` (light) / `#FBBF24` (dark)
- **Do Not Disturb:** `#B91C1C` (light) / `#F87171` (dark)
- **Offline:** `var(--color-subtle)`

### Radius & Elevation
- **Radius (`--radius`):** `0.75rem` (`12px`) for containers (`LivePresenceStrip`), `9999px` for primary action pill if used or `0.5rem` (`8px`) crisp editorial buttons.
- **Shadows:** Flat hairline elevation only. No colored neon glows, no heavy drop shadows, no backdrop glassmorphism clutter.

## 3. Typography
- **Display & Editorial Emphasis:** `Instrument Serif` (regular & italic, `latin-ext` for full Turkish glyph support `ğ, ş, ı, İ, ö, ü, ç`). Used for the hero tagline, motto pull-quote, and footer invitation. `text-wrap: balance`.
- **UI & Body:** `Geist` (`latin-ext`), `15px–16px` (`0.9375rem–1rem`), `line-height: 1.65`, reading measure constrained to `max-w-[60ch]`, `text-wrap: pretty`.
- **Mono & Metrics:** `Geist Mono` (`latin-ext`) with `font-variant-numeric: tabular-nums` strictly for Spotify timestamps, handles, and concise technical tags.
- **Hierarchy:** Achieved through scale, serif/sans contrast, ink contrast, and hairline rules rather than nested boxes.

## 4. Layout & Responsive Strategy
- **Container:** Centered `max-w-[820px]` with `px-5 sm:px-8` horizontal padding.
- **Page Flow:**
  1. Single-row semantic `<header>` (wordmark + `<nav aria-label="Ana menü">` + `ThemeToggle`).
  2. Editorial Hero (name, serif tagline, concise intro, primary & external contact actions).
  3. Unified `LivePresenceStrip` (`grid-cols-1 md:grid-cols-2`, divided by a `1px` hairline) showing real-time Discord & Spotify status via a single shared `LanyardProvider`.
  4. Editorial 2-column content rows (`sm:grid-cols-[11rem_1fr]`) separated by `1px solid var(--color-line)` — left column holds the plain section heading, right column holds content.
  5. Editorial `<SiteFooter>` with closing invitation and single set of social/email links.
- **Mobile Collapse (`< 768px`, verified at `375px`):** All grids collapse cleanly to single column with zero horizontal overflow (`scrollWidth <= innerWidth`), `>= 15px` body text, and `>= 44×44px` interactive touch targets.

## 5. Component & Motion Standards
- **Theme Switching:** Implemented per modern web platform standards (`<meta name="color-scheme" content="light dark">` + minimal synchronous anti-FOUC script + `:root:has(> head > meta[name="color-scheme"][content="dark|light"])` + `light-dark()` with `@media (prefers-color-scheme: dark)` fallback).
- **Focus & Interactive States:**
  - Every interactive element defines `default`, `hover`, `active`, and a single crisp `:focus-visible` ring (`outline: 2px solid var(--color-accent); outline-offset: 3px;` — never doubled with box-shadow rings).
  - Current navigation page indicated via `aria-current="page"` plus a non-color cue (underline + medium weight, >= 3:1 contrast).
  - External links use `<ExternalLink>` with a single crisp diagonal `↗` SVG icon and `(yeni sekmede açılır)` screen-reader text.
  - Loading state for `LivePresenceStrip` uses matched-height quiet skeletons to avoid CLS; idle states are plain and truthful.
- **Motion:** Subtle, quick transitions (`150ms–200ms` ease-out) using GPU-composited properties only (`transform`, `opacity`, `color`, `border-color`). Spotify progress bar animates via `transform: scaleX(...)` rather than layout width/height. Full `prefers-reduced-motion: reduce` compliance.

## 6. Anti-Patterns (Strictly Forbidden)
- **No Rainbow Glows or Card-Inside-Card Nesting:** Never assign distinct neon hover colors to individual sections or wrap content in multiple nested rounded boxes.
- **No Decorative Chrome (`unslop-ui`):** No uppercase eyebrow labels, no `01 / 02 / 03` decorative numbering, no pulsing decorative status dots (`animate-pulse`), no thick colored edge accent stripes (`border-l-4`), no `→` arrows on internal links.
- **No Unverified or Fake Telemetry:** Never invent server status badges (*"Sunucu Aktif"* vs *"Whitelist Kapalı"*), fake audio specs (*"320 kbps HQ"*, *"0 Hz · Sessiz"*), or unverified stats.
- **No Redundant Connections or Duplicate Contact Blocks:** Maintain exactly one shared Lanyard WebSocket/REST session across the app, and avoid repeating the same social links in three separate blocks on one page.
