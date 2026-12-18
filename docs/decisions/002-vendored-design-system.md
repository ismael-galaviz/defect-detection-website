# 002. Vendored Veritx design system

- Status: accepted
- Date: 2026-12-18

## Context

The site had its own palette (navy and cyan), 27 hand-written buttons, its own sizes and no dark theme. Hub ADR 006 sets one Veritx design system: defect-detection owns it and
other repos copy a tagged release (`frontend/design-system`, release 1.2.0). Spec 001 applies it here. Owner decisions (2026-12-18): full Veritx look in light and dark, one type
scale (no larger display sizes), languages unchanged.

## Decision

| Area | Choice | Trade-off |
| --- | --- | --- |
| Copy | `vx-design/` holds the release files plus `VERSION`, `CHANGELOG.md`, `MANIFEST.json`; never edited by hand | Updating = copy the next release over it |
| Use | `@design` alias (`vite.config.js`) to `vx-design/src`; CSS imported in `main.jsx` before `index.css`; shared components imported from `@design/components` (TSX compiled by Vite, **no TypeScript dependency**) | |
| Drift | `npm run release:verify` (in CI) compares every file with the manifest | Fails when a copy was edited |
| Conformance | `npm run check` (in CI) runs the release's check (1.2.0 reads `.js` and `.jsx`) on `src/`; exceptions in `docs/design/exceptions.md` (none today) | Run-time values reach CSS through `cssVars` (custom properties set from a ref), because `style=` in markup is banned |
| Tooling | Node runs the TypeScript check scripts directly (Node 22.18+, CI uses 22) | |
| Theme | Follows the system (light and dark), no switch; both theme-colour tags in `index.html` | Every section is themed; there are no always-dark sections any more |
| Languages | Spanish, English and French unchanged; labels of shared components come from `translations.js` (`ui.*`): skip link, banner close, map label, menu and calendar labels | A new shared label needs three strings |
| Skip link | Rendered with `label`; because the site routes by hash, a click moves focus to `#contenido` without changing the hash | Small handler in `App.jsx` |
| Tabs / toggles | Month, time slot and contact-mode choices are `Button`s with `aria-pressed` (primary when chosen) | Look differs slightly from the old segmented control |
| Chart colours | Defect types use design-system status values (error, warning, info, muted) through `.defect-*` classes, so they follow the theme | Contrast between the red and brown series in the light theme is close: checked by eye only, see quickstart |

## Consequences

- Easier: one look and one control scale across Veritx repos; a control changes once upstream.
- Harder: a design change needs a release upstream, then a copy here; the secret scan allows `vx-design/MANIFEST.json` (`.gitleaks.toml`).
- Owed: the owner's check on a phone, in both themes and all three languages (spec 001 quickstart).
