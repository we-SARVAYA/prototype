<!--
  PR Template — keep what applies, delete what doesn't.
  Brand & frontend rules: docs/BRAND_GUIDELINES.md
-->

## Summary

<!-- 1–3 bullets: what changed and why. Skip the "what" if the diff already shows it — focus on the why. -->

-

## Screenshots / video

<!-- For any UI change, drop a before/after screenshot or a 10s screen recording.
     For backend-only PRs, delete this section. -->

| Before | After |
|---|---|
|        |       |

## Test plan

- [ ]
- [ ]

---

## UI checklist

<!-- Required for any PR that touches files under src/app, src/components, globals.css, or tailwind.config.ts.
     Delete this whole section if the PR is backend-only. -->

**Tokens & system**
- [ ] No raw hex codes inside components — all colors come from tokens (`bg-primary`, `text-muted-foreground`, etc.).
- [ ] No custom font sizes outside the type scale in `BRAND_GUIDELINES.md` §4.3.
- [ ] No custom shadows or border-radius values; used `rounded-{sm,md,lg,2xl,3xl}` and `shadow-{sm,,xl,2xl}`.
- [ ] New colors added to **both** `src/app/globals.css` (`:root` + `.dark`) **and** `tailwind.config.ts`.
- [ ] New primitives live under `src/components/ui/`, not in feature files.

**Typography & copy**
- [ ] Headings use `font-display`; body copy uses default `font-sans`.
- [ ] Stat / KPI numbers are `font-display`, weight ≥ 700, with `tabular-nums` if column-aligned.
- [ ] Copy follows the voice rules in `BRAND_GUIDELINES.md` §10 (active voice, no "leverage/unlock/synergy/empower").

**Interaction & motion**
- [ ] Every interactive element has a visible `focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`.
- [ ] Disabled states use `opacity-60 pointer-events-none` (or the primitive's built-in `disabled:` styles).
- [ ] Any new animation has a `@media (prefers-reduced-motion: reduce)` fallback.
- [ ] Loading states use `<Loader2 className="animate-spin" />` paired with a verb ("Saving…"), or skeletons capped at 3 rows.

**Accessibility**
- [ ] Every input has a `<Label>`, `aria-label`, or `aria-labelledby`.
- [ ] Standalone icon buttons have `aria-label`; decorative icons have `aria-hidden`.
- [ ] Tested keyboard-only navigation through the changed flow (Tab + Enter + Esc).
- [ ] Color contrast clears WCAG AA (`text-muted-foreground` only on ≥ 12 px copy).

**Responsiveness**
- [ ] Tested at 390 × 780 (iPhone 14 viewport) and at desktop ≥ 1280.
- [ ] No horizontal scrolling at any breakpoint between 360 and 1440.

---

## Backend / API checklist

<!-- For PRs that change Java services, the API route handlers under src/app/api, or shared payload contracts.
     Delete if not applicable. -->

- [ ] Public payload shapes are documented (or the OpenAPI spec is updated).
- [ ] Tenant isolation: every new query filters by `tenant_id`; no service-role bypass added.
- [ ] Migrations are reversible; no `DROP COLUMN` / `RENAME` without a deprecation step.
- [ ] Sensitive fields (passwords, tokens, secrets) are not logged.
- [ ] Errors return structured JSON (`{ ok: false, message }`), not raw stack traces.

---

## Risk & rollout

- [ ] Reviewed the diff for unrelated changes (lockfile drift, formatter churn, accidental console.logs).
- [ ] If this touches production data or migrations, a rollback plan is in the PR description.
- [ ] If this is behind a feature flag / staged rollout, the flag name and removal plan are noted below.

<!-- Flag: -->
<!-- Removal plan: -->

---

## Linked issues / docs

<!-- Closes #
     Linear:
     Doc: -->
