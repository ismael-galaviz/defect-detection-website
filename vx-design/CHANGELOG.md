# Design system versions

Another Veritx repo holds a copy of a released version (hub ADR 006). Copy the files listed in `check/release.ts` (`FILES`) plus
`MANIFEST.json` and `VERSION`, keep the same folder layout, and run `node check/release.ts verify` from the copy: it fails when any
file differs from the version it names. To update a copy, copy the next version over it; never edit a copy by hand.

A repo that holds a copy must allow `MANIFEST.json` in its secret scan: its file hashes are public checksums that the default rules mistake for API keys (see `.gitleaks.toml` here).

To release a change here: edit, bump `VERSION`, add an entry below, run `npm run release:manifest`, commit, and tag the merge commit
`design-system-vX.Y.Z` (the owner pushes the tag).

## 1.2.0

For a view written in JavaScript (the website):

- The conformance check also reads `.js` and `.jsx` files (raw colours, inline styles, hand-written buttons, images without alt text, English words in visible
  JSX text, and the skip link). Values, components and the other rules are unchanged.

## 1.1.0

For a view whose text is not Spanish (the phone app keeps English, recorded in its exceptions):

- `SkipLink` takes an optional `label`; `Banner` takes an optional `closeLabel`. Defaults are unchanged (Spanish).
- `[data-theme="dark"]` is documented as usable by a view with a recorded dark-only exception.

## 1.0.0

First named version (spec 024). Everything from spec 009 plus:

- Control scale: `control-sm` 32 px, `control-md` 36 px, `target-touch` 44 px on a coarse pointer; fields as tall as buttons; 16 px
  text in fields on touch screens; `touch-action: manipulation` on controls.
- Shared components (`src/components.tsx`): Button (secondary, primary, quiet, danger; small; loading), IconButton, StatusIcon,
  StatusBadge, StatusValue, Banner (dismissible), Empty, TableWrap, SkipLink.
- Conformance check rules: `hand-button`, `control-size`, `skip-link`, `theme-color`.
- `motion-spin` value; the confirmation pattern places its buttons as direct children.
- Removed: `target-primary` (use `control-md`).
