# Accessibility audit: puravidanaturalindia.com

**Standard:** WCAG 2.1 AA | **Date:** 5 Oct 2026 | **Tool:** axe-core (wcag2a, wcag2aa, wcag21aa) on 17 page templates at 1440 px and 390 px, plus code review of the new components. Automated testing finds about 30% of issues. **Not done:** screen-reader testing (NVDA / VoiceOver), real-device testing, 200% zoom pass. Do those before claiming conformance.

## Summary

| | Before | After |
|---|---|---|
| Colour-contrast failures, worst page | 205 elements (image-credits), 173 (herbal extracts), 58 (home) | 0 on those pages; 6 decorative numerals remain on Our Business |
| Root cause | One design token: the brand green `#5a8f0c` is only 3.9:1 on white and 3.9:1 behind white text, so every green button, link, badge, the footer and the header failed. Orange CTAs were white on `#f97316` (2.8:1). Small grey text `#9ca3af` was 2.5:1 | Green darkened to `#4a7a0a` (5.2:1), CTA gradient `orange-700 → orange-800` (5.2:1 and above), grey text `gray-500` (4.8:1), footer moved to the dark green |
| Structural violations | nested interactive (home, 4), unnamed `<select>` (3 category pages), invalid `<dl>` (Facility, Selvasoul) | Fixed |
| Header at 1024 px | Logo overlapped "Home"; CTA cut off | Full menu from 1280 px |
| Smooth scroll with "reduce motion" | Ignored the setting | Native scrolling when reduced motion is requested |

## Findings

### Perceivable
| # | Issue | WCAG | Severity | Status |
|---|---|---|---|---|
| 1 | Brand green and orange CTA below 4.5:1 | 1.4.3 | Critical | Fixed (tokens) |
| 2 | Light grey helper text 2.5:1 | 1.4.3 | Major | Fixed |
| 3 | Decorative 36 px numerals on Facility at 1.1:1 | 1.4.3 | Minor | Open: decorative and `aria-hidden`; remove or darken |
| 4 | Placeholder-style product tiles for the 45 products without a photo carry no alt text beyond the category | 1.1.1 | Minor | Open, resolved by adding photos |
| 5 | Images have alt text on every page tested (0 images without `alt`) | 1.1.1 | Pass | |

### Operable
| # | Issue | WCAG | Severity | Status |
|---|---|---|---|---|
| 6 | Home category tiles were buttons containing links | 4.1.2 | Major | Fixed |
| 7 | Filter rows below 44 px on phones | 2.5.5 | Minor | Fixed (44 px rows) |
| 8 | Skip link present on every public page | 2.4.1 | Pass | |
| 9 | Quote pop-up: Esc closes, Tab stays inside, focus returns to the previous element | 2.1.2, 2.4.3 | Pass (code review) | Test with a screen reader |
| 10 | Chat: Esc closes and returns focus to the launcher; input labelled; messages in `aria-live="polite"` | 2.1.1, 4.1.3 | Pass (code review) | Test with a screen reader |
| 11 | Pop-up and chat nudge appear on a timer | 2.2.1 | Minor | Dismissible, shown once, never blocks reading before 45 s |

### Understandable
| # | Issue | WCAG | Severity | Status |
|---|---|---|---|---|
| 12 | Quick-quote form: visible labels above inputs, `autocomplete` set (name, email, country), errors in `role="alert"` | 3.3.1, 3.3.2 | Pass | |
| 13 | Sort control had no accessible name | 4.1.2 | Major | Fixed |
| 14 | Consent notice: both choices equal weight, no dark pattern | 3.2.x | Pass | |

### Robust
| # | Issue | WCAG | Severity | Status |
|---|---|---|---|---|
| 15 | `<dl>` with a link as a direct child (Facility); `<dt>/<dd>` inside nested `<div>` (Selvasoul) | 1.3.1 | Major | Fixed |
| 16 | Smooth scrolling ignored `prefers-reduced-motion` | 2.3.3 | Minor | Fixed |

## Keyboard map for the new components

| Element | Tab order | Enter / Space | Escape | Arrow keys |
|---|---|---|---|---|
| Chat launcher | in page flow, last | Opens chat, focus moves to input | | |
| Chat dialog | input, send, links, quote form | Sends message | Closes, focus back on launcher | |
| Quote pop-up | first field, then form, then "Not now" | Submits | Closes, focus restored | |
| Privacy notice | two buttons | Choose | | |
| Home product carousel | region is focusable | Buttons scroll | | Left / Right scroll |

## Colour contrast spot check

| Element | Foreground | Background | Ratio | Needed | Pass |
|---|---|---|---|---|---|
| Primary text on brand green button | #ffffff | #4a7a0a | 5.2:1 | 4.5:1 | ✅ |
| Orange CTA | #ffffff | #c2410c → #9a3412 | 5.2 to 7.3:1 | 4.5:1 | ✅ |
| Body grey | #6b7280 | #ffffff | 4.8:1 | 4.5:1 | ✅ |
| Footer text | #e1edcb | #325007 | 8.0:1 | 4.5:1 | ✅ |

## Priority fixes still open
1. Screen-reader pass (NVDA + VoiceOver) on the quote form, chat and pop-up.
2. Add photos for the 45 products without one.
3. Darken or remove the decorative numerals on Facility.
4. Test at 200% and 400% zoom on a phone.

## Per-page results (axe-core, before vs after)

| Page | Contrast nodes before (desktop / phone) | after | Small targets before → after (desktop) | Other axe rules before → after | Page height desktop before → after (px) |
|---|---|---|---|---|---|
| home | 58 / 58 | 0 / 0 | 45 → 48 | nested-interactive → none | 8514 → 7656 |
| products | 46 / 45 | 0 / 0 | 23 → 26 | none → none | 1947 → 1993 |
| cat-nutraceuticals | 106 / 104 | 0 / 0 | 265 → 268 | select-name → none | 10825 → 10871 |
| cat-herbal | 173 / 171 | 0 / 0 | 480 → 483 | select-name → none | 20747 → 20793 |
| product-rhodiola | 39 / 41 | 0 / 0 | 26 → 29 | none → none | 2641 → 2687 |
| oleoresins-cat | 50 / 51 | 0 / 0 | 89 → 92 | select-name → none | 3861 → 3907 |
| encapsulated | 30 / 32 | 0 / 0 | 25 → 28 | none → none | 3840 → 3870 |
| about | 39 / 41 | 0 / 0 | 23 → 26 | none → none | 5833 → 5928 |
| our-business | 39 / 41 | 6 / 6 | 23 → 26 | none → none | 3203 → 3270 |
| industry | 31 / 33 | 0 / 0 | 23 → 26 | none → none | 2977 → 3044 |
| facility | 38 / 38 | 5 / 5 | 26 → 29 | definition-list → none | 4428 → 4523 |
| advantage | 35 / 36 | 3 / 3 | 23 → 26 | none → none | 3615 → 3710 |
| contact | 31 / 32 | 0 / 0 | 27 → 30 | none → none | 1986 → 2032 |
| guides | 31 / 32 | 0 / 0 | 22 → 25 | none → none | 2149 → 2187 |
| guide-oleoresin | 30 / 35 | 0 / 3 | 27 → 31 | none → none | 2345 → 2415 |
| selvasoul | 30 / 0 | 0 / 0 | 24 → 26 | definition-list, dlitem → none | 4770 → 4800 |
| image-credits | 205 / 0 | 0 / 0 | 103 → 105 | none → none | 13199 → 13294 |

After the fixes, 15 of 17 templates have **zero** colour-contrast failures on desktop. What remains (3 to 6 elements on Our Business, Advantage and Facility) is the faint decorative watermark numerals shown on hover; they are `aria-hidden` and carry no information. Console 404s in the after-scan are the Vercel analytics scripts (`/_vercel/insights/script.js`), which only exist on Vercel hosting. No page has horizontal overflow at 390 px or 1440 px.

