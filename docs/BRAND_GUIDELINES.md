# FUDR — Brand & Frontend Guidelines

**Version:** 1.0 — 2026-04-25
**Audience:** every engineer, designer, or contractor who touches the FUDR UI (web, mobile, marketing)
**Goal:** one source of truth so anyone shipping a screen lands on the same colors, typography, spacing, motion, and tone — without asking.

> **Rule of thumb:** if Tailwind has a token for it (`bg-primary`, `text-muted-foreground`, `rounded-lg`), use the token. Don't introduce raw hex codes inside components. New tokens are added to `tailwind.config.ts` + `src/app/globals.css`, never inline.

---

## 1. Brand essence

**Product:** FUDR is a loyalty + engagement OS for restaurant chains in India. We sell branded mobile apps, a loyalty engine, and a live insights dashboard that plug into existing POS/KDS.

**Brand personality**

| Is                           | Is not                          |
|------------------------------|---------------------------------|
| Warm, appetizing, confident  | Clinical, corporate, fintech    |
| Indian-grounded, crafted     | Generic SaaS, global-ambient    |
| Operator-friendly, practical | Designer-precious, abstract     |
| Proud of restaurants         | A platform that talks down to them |

**Three words for the visual feel:** *saffron, paprika, cream*. Think evening biryani over a clay surface, not a SaaS dashboard at 2 PM.

**Voice in one sentence:** Talk like a smart, kind ops lead who's run a restaurant chain — not a startup pitch deck.

---

## 2. Logo & brand marks

The wordmark and `F` mark live as React components in `src/components/brand/fudr-logo.tsx`:

- **`<FudrLogo />`** — full lockup: gradient `F` tile + "FUDR" + "Loyalty OS" tagline. Use in nav bars, footers, login pages.
- **`<FudrMark />`** — square gradient `F` only (9 × 9). Use in tight contexts: avatars, app icons, favicons, condensed headers.

**Construction**

- Tile: `8 × 8` (32 px) for `<FudrLogo />`, `9 × 9` (36 px) for `<FudrMark />`, rounded `rounded-lg` (12 px), gradient `from-primary to-accent`, with a top-left highlight `from-white/25 to-transparent` for depth.
- Wordmark: `Plus Jakarta Sans 700`, tight `-0.015em` tracking.
- Tagline: `Inter 500`, uppercase, `tracking-[0.14em]`, `text-muted-foreground`.

**Don't**
- Don't recolor the gradient tile. The `paprika → saffron` gradient is the mark.
- Don't outline-stroke the `F` or set the wordmark in any other typeface.
- Don't render the logo on busy photography without a clear background plate (use `bg-card` or `bg-cream`).

**Clear space:** keep at least the height of the `F` tile clear on every side.

---

## 3. Color system

### 3.1 How tokens work

Every color is defined as **HSL channels** in `src/app/globals.css` and exposed as a Tailwind class via `tailwind.config.ts`. Components reference the token (`bg-primary`), never the raw value. This is what lets us flip dark mode and theme per-tenant later without touching components.

```css
:root {
  --primary: 16 82% 48%;
}
```
```ts
// tailwind.config.ts
primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" }
```
```tsx
<Button className="bg-primary text-primary-foreground" />
```

### 3.2 Light theme — full palette

| Token | Tailwind class | HSL | Hex (approx) | Use |
|---|---|---|---|---|
| `--background` | `bg-background` | `36 40% 98%` | `#FCFAF8` | Page background. The warm-white canvas. |
| `--foreground` | `text-foreground` | `24 20% 12%` | `#251D18` | Primary body text. |
| `--card` | `bg-card` | `0 0% 100%` | `#FFFFFF` | Surfaces that sit on top of the background — cards, modals, popovers. |
| `--card-foreground` | `text-card-foreground` | `24 20% 12%` | `#251D18` | Text on `--card`. |
| `--popover` | `bg-popover` | `0 0% 100%` | `#FFFFFF` | Dropdowns, tooltips, command menus. |
| `--popover-foreground` | `text-popover-foreground` | `24 20% 12%` | `#251D18` | Text on popovers. |
| `--primary` | `bg-primary` / `text-primary` | `16 82% 48%` | `#DE4C16` | Primary CTAs, headings accents, brand links. **Paprika.** |
| `--primary-foreground` | `text-primary-foreground` | `36 40% 98%` | `#FCFAF8` | Text on `--primary`. |
| `--secondary` | `bg-secondary` | `30 45% 94%` | `#F6F0E9` | Soft cream surface — review cards, gentle backgrounds. |
| `--secondary-foreground` | `text-secondary-foreground` | `24 20% 20%` | `#3D332A` | Text on `--secondary`. |
| `--muted` | `bg-muted` | `30 30% 94%` | `#EFE9DE` | Disabled chips, skeleton loaders. |
| `--muted-foreground` | `text-muted-foreground` | `24 10% 42%` | `#76695F` | Secondary text, captions, placeholders. |
| `--accent` | `bg-accent` / `text-accent-foreground` | `36 90% 56%` | `#F4A32A` | Highlights, badges, energetic CTAs. **Saffron.** |
| `--accent-foreground` | `text-accent-foreground` | `24 25% 14%` | `#2D2218` | Text on `--accent`. |
| `--destructive` | `bg-destructive` / `text-destructive` | `0 72% 52%` | `#DC2D2D` | Delete buttons, error messages, validation. |
| `--destructive-foreground` | `text-destructive-foreground` | `0 0% 100%` | `#FFFFFF` | Text on `--destructive`. |
| `--success` | `text-success` / `bg-success` | `152 58% 38%` | `#299965` | Positive metrics, success states, "+23%" deltas. |
| `--success-foreground` | `text-success-foreground` | `0 0% 100%` | `#FFFFFF` | Text on `--success`. |
| `--warning` | `text-warning` / `bg-warning` | `36 90% 50%` | `#F2960D` | Cautions, near-limit indicators. |
| `--warning-foreground` | `text-warning-foreground` | `24 25% 14%` | `#2D2218` | Text on `--warning`. |
| `--border` | `border-border` | `30 20% 90%` | `#EAE5E0` | All default borders, separators. |
| `--input` | `border-input` | `30 20% 90%` | `#EAE5E0` | Border on form inputs. |
| `--ring` | `ring-ring` | `16 82% 48%` | `#DE4C16` | Focus ring (mirrors `--primary`). |

### 3.3 Brand-only tokens

These are the raw brand pigments — used only inside the logo component, marketing gradients, and the `bg-warm-gradient` utility. **Don't reach for them in product UI**; use the semantic tokens above.

| Token | Tailwind class | HSL | Hex |
|---|---|---|---|
| `--brand-saffron` | `bg-brand-saffron` | `36 90% 56%` | `#F4A32A` |
| `--brand-paprika` | `bg-brand-paprika` | `16 82% 48%` | `#DE4C16` |
| `--brand-cream` | `bg-brand-cream` | `36 55% 96%` | `#FAF6EF` |
| `--brand-charcoal` | `bg-brand-charcoal` | `24 20% 14%` | `#2B221C` |

### 3.4 Dark theme

The dark theme is defined under `.dark { ... }` in `globals.css`. It re-points the same tokens — components don't change. Toggle with the `dark` class on `<html>`.

| Token | HSL | Hex (approx) |
|---|---|---|
| `--background` | `24 16% 8%` | `#181513` |
| `--foreground` | `36 30% 96%` | `#F7F2EA` |
| `--card` | `24 16% 11%` | `#211C19` |
| `--primary` | `16 82% 54%` | `#E45C2C` |
| `--accent` | `36 90% 56%` | `#F4A32A` |
| `--border` | `24 14% 20%` | `#3A322D` |
| `--muted-foreground` | `36 10% 70%` | `#B8AFA4` |

### 3.5 Color usage rules

1. **Primary is for action.** Reserve `bg-primary` for the single most important action on a screen (the "Continue" / "Create" button). Don't paint big surfaces with primary — that's what `bg-warm-gradient` and `bg-secondary` are for.
2. **Accent is for energy, not actions.** Saffron is for highlights, badges, and shimmer; the moment it competes with primary for attention, pull it back to `bg-accent/15`.
3. **Always pair backgrounds with their foreground token.** `bg-primary` always goes with `text-primary-foreground`, never with raw colors. This is what makes dark mode flip cleanly.
4. **Borders default to `border-border`, period.** No grey-100/grey-200 ladder.
5. **Disabled = `opacity-60`** with `pointer-events-none`. Don't desaturate to a custom grey.

### 3.6 Signature gradients

| Name | Definition | Where to use |
|---|---|---|
| **Warm gradient** | `bg-warm-gradient` (defined in `tailwind.config.ts`) — radial saffron top + radial paprika bottom-right at low alpha | Page-level canvas for marketing, login, onboarding |
| **Brand mark** | `bg-gradient-to-br from-primary to-accent` | The `F` tile, brand badges, hero accents |
| **CTA hero** | `bg-gradient-to-br from-primary to-[hsl(var(--brand-paprika))]` | Footer CTA cards, full-bleed promo blocks |
| **Shimmer text** | `.shimmer-text` utility (in `globals.css`) | Hero headlines only — never on body copy |

---

## 4. Typography

### 4.1 Type families

- **Display:** `Plus Jakarta Sans` (weights 500, 600, 700, 800) — used for headings, hero copy, numeric KPIs, logo.
- **Body:** `Inter` (weights 400, 500, 600, 700) — used for everything else.

Both are loaded from Google Fonts in `src/app/layout.tsx`. Tailwind classes: `font-display` and `font-sans`.

```html
<!-- already wired in src/app/layout.tsx -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet" />
```

### 4.2 Heading defaults

`globals.css` sets `font-display` and `letter-spacing: -0.015em` on `h1–h4` automatically. Don't re-apply those.

### 4.3 Type scale

| Use | Tailwind class | Size / Line-height | Weight |
|---|---|---|---|
| Hero headline (marketing) | `font-display text-4xl md:text-6xl font-extrabold leading-[1.05] tracking-tight` | 36 / 60 px | 800 |
| Page title | `font-display text-3xl font-bold tracking-tight` | 30 px | 700 |
| Section title | `font-display text-2xl font-bold` | 24 px | 700 |
| Card title | `font-display text-lg font-bold` | 18 px | 700 |
| Stat / KPI | `font-display text-3xl font-extrabold` | 30 px | 800 |
| Body | `text-sm` (default) — 14 px / 20 | 400 |
| Body large | `text-base` — 16 px | 400 |
| Caption | `text-xs text-muted-foreground` | 12 px | 400 |
| Eyebrow / label | `text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground` | 10 px | 500 |
| Code / mono | `font-mono` (uses system mono stack) | match parent | 400 |

**Rule:** if a heading isn't using `font-display`, that's a bug. If body copy is using `font-display`, that's also a bug.

### 4.4 Numerals

- Treat numbers in stats and KPIs as a **first-class brand element** — always `font-display`, weight 700+, with `tabular-nums` if they're stacked in a column to align decimals.
- Currency in INR: `₹` always precedes, no space (`₹4,280`). Use Indian numbering for stats: `1.84L` (lakh), `2.4Cr` (crore) — these read native to operators.
- Deltas: positive `text-success`, negative `text-destructive`, with a leading `+` or `−`.

---

## 5. Spacing & layout

### 5.1 Container

```html
<div class="container">…</div>
```

Defined in `tailwind.config.ts`: centered, `1rem` horizontal padding, max-width `1400px` at `2xl`. Every page section starts with `<section class="container …">`.

### 5.2 Spacing scale

We use the default Tailwind 4-px scale. **Don't invent custom spacing values.** Most layouts only need:

- `gap-2` / `space-y-2` (8 px) — inside cards and tight clusters
- `gap-4` (16 px) — default form fields and grid gaps
- `gap-6` (24 px) — between distinct UI groups
- `py-16` / `py-24` (64 / 96 px) — vertical rhythm on marketing sections
- `pt-12` / `pt-16` — page-level top breathing room

### 5.3 Grid

- Marketing/dashboards: `grid grid-cols-1 md:grid-cols-12` and pick spans (`md:col-span-7`).
- Forms: `grid gap-4 md:grid-cols-2`.
- Feature grids: `grid gap-4 sm:grid-cols-2 lg:grid-cols-4`.

### 5.4 Border radius

Defined as `--radius: 0.75rem` (12 px). Always use the token, never raw `rounded-[14px]`.

| Class | Value | Use |
|---|---|---|
| `rounded-sm` | 8 px | small chips, focus pill |
| `rounded-md` | 10 px | inputs, secondary buttons |
| `rounded-lg` | 12 px | primary buttons, cards |
| `rounded-2xl` | 16 px | feature cards, dual-entry promo cards |
| `rounded-3xl` | 24 px | hero/footer CTA blocks |
| `rounded-full` | full | avatars, badges, status dots |

### 5.5 Elevation / shadow

We use a deliberately small shadow set. Don't introduce custom box-shadows.

| Class | Use |
|---|---|
| `shadow-sm` | Subtle lift on buttons and cards on hover |
| `shadow` | Default card surfaces |
| `shadow-xl` | Floating insight cards on hero, popovers |
| `shadow-2xl` | Phone frame in marketing hero |

The phone-frame device shadow is hand-tuned in `.device-frame` (see `globals.css`). Don't mimic it elsewhere.

---

## 6. Component library

All UI primitives live in `src/components/ui/`. Every primitive is built on **Radix UI** + **class-variance-authority** + **Tailwind**, and uses the `cn()` helper from `@/lib/utils` for conditional classes. **Add new variants here, not in feature files.**

### 6.1 Buttons (`Button`)

Variants and sizes (defined in `src/components/ui/button.tsx`):

| Variant | Use |
|---|---|
| `default` | Primary action — paprika fill |
| `accent` | Energetic secondary action — saffron fill (use sparingly) |
| `outline` | Secondary action with border, transparent fill |
| `ghost` | Tertiary, in toolbars and nav |
| `secondary` | Soft cream surface — review pages, low-key actions |
| `destructive` | Delete, remove, irreversible |
| `link` | Inline text link only |

Sizes: `sm` (36 h), `default` (40 h), `lg` (44 h), `xl` (48 h), `icon` (40 sq).

**Rule:** one `default` button per screen. Everything else is `outline` or `ghost`.

### 6.2 Inputs

- `<Input />` — 40 h, `rounded-md`, `border-input`, `focus-visible:ring-2 focus-visible:ring-ring`. Always paired with `<Label />`.
- Labels above inputs, 12 px (`text-xs`), `font-medium`, `text-foreground/80`.
- Error messages below inputs: `text-xs text-destructive`.
- Use `Field` wrappers (see `src/app/onboarding/page.tsx`) for label + input + error consistency.

### 6.3 Cards

`<Card>` is just a `rounded-lg border bg-card shadow-sm` surface. Padding lives on the card, not on a child wrapper:
```tsx
<Card className="p-6 md:p-8">…</Card>
```

### 6.4 Badges

| Variant | Use |
|---|---|
| `default` | Step counter, status |
| `secondary` | Tags, filter chips |
| `accent` | Eyebrow / category labels above headings |

### 6.5 Form patterns

The onboarding wizard (`src/app/onboarding/page.tsx`) is the canonical form pattern:
- Stepper at the top with current/done/upcoming states
- Section header (`<SectionHeader>`) with an icon tile in `bg-primary/10 text-primary`
- Two-column grid for paired fields, full-width for address/long fields
- Inline validation, errors red below the field
- Footer with Back (`ghost`) on left, Continue/Submit (`default`) on right

Reuse this pattern for any multi-step flow.

---

## 7. Iconography

- **Library:** [`lucide-react`](https://lucide.dev). No other icon set.
- **Default size:** `h-4 w-4` (16 px) inline, `h-5 w-5` for prominent icons, `h-3.5 w-3.5` inside small chips.
- **Color:** inherit from parent (`text-muted-foreground`, `text-primary`). Never recolor inline.
- **Stroke width:** lucide default (2 px). Don't override.
- **Tile pattern:** when an icon needs visual weight, wrap it: `<div class="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary">`. This is the standard "section icon" treatment.

---

## 8. Motion & animation

Defined in `tailwind.config.ts` under `keyframes` + `animation`, and a couple of utilities in `globals.css`. Keep it short, restrained, and purposeful.

### 8.1 Built-in animations

| Name | Class | Duration / curve | Use |
|---|---|---|---|
| `fade-in` | `animate-fade-in` | 0.35s `ease-out` (4 px lift + opacity) | First-paint reveal of cards, lists |
| `accordion-down` / `accordion-up` | applied via Radix Accordion | 0.2s `ease-out` | Accordion expand/collapse |
| `shimmer` | `.shimmer-text` utility | 3s linear infinite | Hero headline gradient sweep — **headline only** |

### 8.2 Hover & interaction

Standard rules — these are already baked into our components, but if you write custom interactions, match them:

- **Buttons & cards:** `transition-colors` for color hovers (default Tailwind 150ms).
- **Lift on hover:** `transition-all hover:-translate-y-1 hover:shadow-xl` for promotional/landing cards.
- **Arrow nudge:** when a card has a trailing `→` arrow, animate it with `transition-transform group-hover:translate-x-1`. Pair with `group` on the parent.
- **Focus ring:** every interactive element gets `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`. This is non-negotiable for accessibility.

### 8.3 Page-level motion

- Use `<Suspense>` boundaries with the `animate-fade-in` utility for content that streams in.
- **Don't** add page-transition wrappers, parallax scrolling, or scroll-triggered animations. They look great in demos and break under real data.
- **Don't** use `transition-all` on layout properties (height, width). Animate `transform` and `opacity` only.

### 8.4 Loading states

- Spinners: `<Loader2 className="h-4 w-4 animate-spin" />`. Always paired with a verb ("Signing in…").
- Skeletons: `bg-muted animate-pulse rounded-md` at the same height as the final content. Don't exceed 3 skeleton rows in a list.
- Page-level loaders: avoid full-page spinners. Stream the page in with skeleton placeholders.

### 8.5 Reduced motion

Respect `prefers-reduced-motion`. The shimmer animation and any future parallax must be wrapped in:
```css
@media (prefers-reduced-motion: reduce) {
  .shimmer-text { animation: none; }
}
```
(If you add a new looped or large-motion animation, wire its no-motion fallback in the same commit.)

---

## 9. Imagery & illustration

- **Photography:** food-first, daylight, top-down or 45° plate shots, warm color grade. No aerial drone-shot stock photos.
- **Aspect ratios:** 16/9 for hero, 4/3 for menu items, 1/1 for round avatars.
- **Treatment:** images sit on a `bg-cream` plate or inside a `rounded-2xl` mask. Never bleed unmasked food photography behind text.
- **Illustration:** none in v1. If we add any, they're hand-drawn, single-color line work in `--primary` or `--brand-charcoal`. No 3D blob/abstract gradients.

---

## 10. Voice & tone

We write copy for restaurant operators, not for the FUDR product team.

| Do | Don't |
|---|---|
| "Turn diners into regulars." | "Engage your customer LTV." |
| "Plug into your POS." | "Seamlessly integrate with your point-of-sale infrastructure." |
| "Add your first branch." | "Configure your initial location entity." |
| "We'll send a code to your phone." | "An OTP has been dispatched." |
| "Free mango lassi with any biryani." | "Promotional combo offer activated." |

**Rules**

- **Active voice. Present tense.** "Loyalty points expire after 90 days." Not "Loyalty points will be expired."
- **Numbers and rupees over adjectives.** "1.84L members across 18 outlets" beats "Trusted by many."
- **Short sentences.** Most marketing sentences are under 12 words.
- **Never use "leverage," "unlock," "synergy," "enable," or "empower."**
- **Confirm with verbs, not exclamation marks.** "You're all set." not "All set!!!"

---

## 11. Accessibility

- **Contrast:** `--foreground` on `--background` clears WCAG AA at all body sizes. `--muted-foreground` on `--background` is for ≥ 12 px text only — don't put it on smaller copy. Run any new color pairing through a contrast checker.
- **Focus:** every interactive element shows a visible focus ring (`ring-2 ring-ring`). Never `outline-none` without a replacement.
- **Touch targets:** minimum 40 × 40 px (`h-10 w-10`) on mobile.
- **Forms:** every input has a `<Label>`, `aria-label`, or `aria-labelledby`. Errors use `role="alert"` (when added) or are referenced via `aria-describedby`.
- **Icons:** decorative icons inside text get `aria-hidden`. Standalone icon buttons get `aria-label` (see the password show/hide toggle in `src/app/onboarding/page.tsx`).
- **Motion:** see §8.5.
- **Keyboard:** the whole app must be navigable with Tab + Enter. Test the onboarding wizard end-to-end with the keyboard before merging UI changes.

---

## 12. File structure

```
src/
├── app/                        # Next.js App Router
│   ├── (marketing)/            # Public pages (home, /pricing later)
│   ├── admin/                  # Restaurant chain admin console
│   ├── app/                    # Sample customer mobile-web preview
│   ├── api/                    # BFF route handlers (proxy to Java backend)
│   ├── onboarding/             # Multi-step signup wizard
│   ├── login/                  # Sign-in
│   ├── globals.css             # Tokens, base styles, utilities
│   └── layout.tsx              # Fonts + metadata
├── components/
│   ├── ui/                     # Primitives (Button, Input, Card, Checkbox …)
│   ├── brand/                  # FudrLogo, FudrMark, sample brand marks
│   ├── admin/                  # Admin-only composed components
│   ├── customer/               # Customer-app composed components
│   ├── food-tile.tsx           # Cross-cutting feature tiles
│   └── view-switcher.tsx
├── lib/
│   ├── utils.ts                # cn() class-merge helper
│   └── mock-data.ts            # Prototype-only data (replace with API client)
└── ...
```

**Where to add new things**

| Adding… | Goes in… |
|---|---|
| A new color token | `globals.css` (`:root` + `.dark`) **and** `tailwind.config.ts` |
| A new primitive (Tooltip, Toast) | `src/components/ui/` |
| A composed component (e.g., a `LoyaltyTierCard`) | `src/components/admin/` or wherever it's used |
| A new icon | Don't. Pick one from `lucide-react` |
| A new font | Don't. Confirm with design first; if approved, add to `<head>` in `layout.tsx` |
| A new animation | `tailwind.config.ts` keyframes; **always** add a `prefers-reduced-motion` fallback |

---

## 13. Tailwind quick reference

```html
<!-- Page wrapper -->
<div class="min-h-screen bg-warm-gradient">
  <header class="container flex h-16 items-center justify-between">…</header>
  <main class="container py-12">…</main>
</div>

<!-- Section header with icon tile -->
<div class="mb-6 flex items-start gap-3 border-b border-border pb-5">
  <div class="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary">
    <Icon class="h-4 w-4" />
  </div>
  <div>
    <h2 class="font-display text-lg font-bold">Title</h2>
    <p class="text-sm text-muted-foreground">Subtitle</p>
  </div>
</div>

<!-- Stat -->
<div class="rounded-lg border bg-card p-4">
  <div class="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Repeat-visit rate</div>
  <div class="font-display text-2xl font-bold text-success">+23.6%</div>
</div>

<!-- Inline link -->
<a class="text-primary underline-offset-4 hover:underline">…</a>

<!-- Disabled -->
<button class="opacity-60 pointer-events-none">…</button>
```

---

## 14. PR checklist for any UI change

Before opening a PR, confirm:

- [ ] No raw hex codes inside components — all colors come from tokens.
- [ ] No custom font sizes outside the scale in §4.3.
- [ ] No custom shadows or border-radius values.
- [ ] All interactive elements have visible `focus-visible` rings.
- [ ] All copy follows §10 voice rules.
- [ ] New colors added to **both** `globals.css` (light + dark) and `tailwind.config.ts`.
- [ ] New animations have a `prefers-reduced-motion` fallback.
- [ ] Mobile breakpoint tested at 390 × 780 (iPhone 14 viewport).
- [ ] Page works with keyboard-only navigation.

---

## 15. Roadmap & versioning

This document is living. Bump the version at the top whenever a token changes.

- **1.0 (2026-04-25):** initial publication of the FUDR design system.

For questions or proposed changes, ping the design owner before opening a PR — token changes are easy to add and very hard to remove once 30 components depend on them.
