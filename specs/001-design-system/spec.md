# Feature Specification: Website adopts the Veritx design system

**Feature Branch**: `claude/project-thread-dib7wq`
**Created**: 2026-12-18
**Status**: Draft, waiting for the owner's confirmation
**Source**: hub ADR 006 *One Veritx design system*; defect-detection spec 024 (design system 1.1.0). Settled with the owner on 2026-12-18:
full Veritx look in light and dark (follows the system), the same type scale as the other views (no larger display sizes), vendored copy of a tagged release,
languages unchanged (Spanish, English, French).

## Why

The site has its own palette (navy and cyan, 34 hand-written colour values), 27 hand-written buttons, its own sizes and 1,603 lines of CSS. It does not look like the
rest of Veritx Vision, has no dark theme, and its buttons are not guaranteed to fit a finger.

## Scope

Every page: home, about, demo, calculator, login, register, verify e-mail, forgot password, recover username, privacy policy, and the map. Behaviour, routes (`#/...`),
copy and the simulated portal do not change.

**Not in scope**: new content, new pages, translating anything, a backend.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - The site looks like Veritx Vision (Priority: P1)
**Acceptance Scenarios**:
1. **Given** any page, **Then** every colour, size, space and radius comes from the design system's values; no raw colour or size remains in the site's styles.
2. **Given** a phone or computer set to dark, **Then** the whole site is dark and readable (contrast checked in both themes); set to light, it is light.
3. **Given** headings and body text, **Then** they use the design system's one type scale.

### User Story 2 - Buttons and fields fit the finger (Priority: P1)
**Acceptance Scenarios**:
1. **Given** a phone, **Then** every button has a hit area of at least 44 px and fields use 16 px text; on a computer buttons and fields are 36 px.
2. **Given** a slow action (send a form), **Then** its button shows it is busy and ignores a second press.

### User Story 3 - One component set, in three languages (Priority: P1)
**Acceptance Scenarios**:
1. **Given** button, banner, status badge and empty state, **Then** the site uses the shared ones; none is written by hand.
2. **Given** the language is Spanish, English or French, **Then** labels of shared components (skip link, banner close, status words) are in that language.

### User Story 4 - Drift is caught (Priority: P2)
**Acceptance Scenarios**:
1. **Given** someone edits the vendored copy by hand, **Then** CI fails and names the file.
2. **Given** a new raw colour, inline style, hand-written button or image without alt text, **Then** the conformance check fails.

## Requirements
- **FR-001** Only design-system values for colour, size, space, radius, motion, in both themes.
- **FR-002** Control scale of design-system 1.1.0 (36/32/44 px, 16 px field text on touch).
- **FR-003** Button, icon button, banner, status badge, empty state come from the shared set.
- **FR-004** Busy state on slow actions.
- **FR-005** Skip link, main landmark, light and dark theme-colour tags.
- **FR-006** Labels of shared components follow the site language.
- **FR-007** Vendored copy with version and hashes, verified in CI; conformance check in CI. The check must also read the site's `.jsx` files (needs a design-system release, see plan).
- **FR-008** The map and the demo chart keep readable, colour-blind-safe series colours in both themes, taken from design-system status values or, if none fits, a new upstream value.
- **FR-009** Routes, copy, calculator results and simulated portal behaviour do not change; existing tests pass.

## Non-goals
Larger marketing display sizes; new brand colours; a language switch redesign; moving to TypeScript.

## Success Criteria
- No raw colours, inline styles or hand-written buttons; conformance and hash checks green in CI; existing tests pass.
- Owner's phone check in both themes and all three languages: no horizontal scroll at 360 px, nothing unreadable.
