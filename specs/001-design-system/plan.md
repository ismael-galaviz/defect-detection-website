# Plan: Website adopts the Veritx design system

## Approach
1. **Upstream release 1.2.0** (defect-detection): the conformance check also scans `.jsx`/`.js`, and a Vite-for-JSX note in the README; no change to values. Without this the site's markup would go unchecked.
2. **Vendor** release 1.2.0 into `vx-design/` (hub ADR 006), alias `@design` in `vite.config.js`; CSS imported in `main.jsx` before the site's CSS. TSX components are compiled by Vite as is (no TypeScript dependency).
3. **ADR 002** (vendored copy, jsx check, exceptions if any), `docs/design/exceptions.md`, scripts `check` and `release:verify`, CI steps, `.gitleaks.toml` allowance for the manifest.
4. **Rewrite `index.css`** in steps: tokens first (replace `--navy`, `--cyan`, grays by `--vx-*`), then sizes/spaces/radii, then typography on the one scale; page by page.
5. **Components**: replace hand-written buttons, banners and status chips; forms use `vx-field`; labels from `translations.js` (es/en/fr) for `SkipLink`, `Banner closeLabel`, `StatusBadge word`.
6. **Map and demo chart** colours (FR-008) from design-system status values; verify in both themes.
7. **Busy states** on form submits (login, register, forgot password, recover username, verify e-mail).
8. **Docs**: SDD §10/§11 updated, README row, CLAUDE.md commands and trap, quickstart with the phone and theme/language checklist.

## Risks
- 1,603 lines of CSS and 8 pages: the biggest rewrite of the three repos; done page by page, `npm run build` and `npm test` after each.
- Marketing sections (hero, cards, pricing-like grids) have no design-system pattern: they get site-local layout CSS that uses only tokens; if one is needed twice in other repos it moves upstream later.
- Contrast of map/chart series in both themes needs a check (design-system contrast test covers tokens only).
- Test-first is minimal (ADR 001): existing `auth` and calculator tests must stay green; the rest is verified by build, the two checks, and the owner's phone check.

## Effort
About two days.
