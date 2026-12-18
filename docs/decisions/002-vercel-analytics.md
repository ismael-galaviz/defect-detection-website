# 002. Vercel Web Analytics

- Status: accepted
- Date: 2026-12-18

## Context

The owner wants Vercel Web Analytics on every public Vercel site to see visits. It needs the
`@vercel/analytics` package, and the project's rules require a decision record for any new dependency.

## Decision

Add `@vercel/analytics` (runtime) and mount its `<Analytics />` component once at the app root. Routes are hash fragments, so
only the first load of a visit is counted as a page view, not each in-app navigation.
It counts page views and anonymous visitors, sets no cookies and is served by Vercel from this site's own
origin (`/_vercel/insights/*`). It only reports once Web Analytics is enabled in the Vercel project's
dashboard (owner action); before that the component does nothing. The Hobby plan prohibits commercial use,
so a commercial site needs a paid plan.

## Consequences

One small runtime dependency and a Vercel-only feature. Visit data lives in Vercel, not in this repo.
