# Quickstart: check spec 001

Automatic: `npm test` · `npm run build` · `npm run check` · `npm run release:verify`.

Measured in headless Chromium: home, demo and login render in light and dark at 1280 px and at 390 px with no horizontal scroll.

## Owner's check on a phone (T013, pending)

Open the Vercel preview of this branch, with the phone set to light, then dark; repeat in Spanish, English and French (header switch):

1. Home: every section is readable; no section stays dark in the light theme; buttons are easy to hit (44 px).
2. Product and About menus open and close; the mobile menu button works; Tab shows the "skip to content" link.
3. Contact form: switch between message and appointment, pick a day and a time, send (simulated).
4. Demo: simulate a new roll; the four defect colours are distinguishable in **both** themes (in light, the red and brown series are the closest: tell me if they are not).
5. Calculator and login/register/forgot password/recover username: fields are as tall as buttons, the eye button shows the password, the submit button shows a spinner while it works.
6. Nothing scrolls sideways at 360 px.
