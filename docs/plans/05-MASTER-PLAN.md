# Master plan 05: engagement, UI optimisation and search growth

Created 5 Oct 2026. Companion documents:

| Doc | What it holds |
|---|---|
| `docs/seo/GSC-REPORT-2026-10-05.md` | Search Console analysis, short and long run SEO |
| `docs/research/USER-RESEARCH-PLAN.md` | Buyers, journey, hypotheses, interview guide |
| `docs/ui-review/UI-REVIEW.md` | Page-by-page honest UI review (screens, spacing, density) |
| `docs/ui-review/ACCESSIBILITY-AUDIT.md` | WCAG 2.1 AA audit (axe-core + manual) |
| `docs/ui-review/BENCHMARKS.md` | What B2B ingredient leaders do, from the website scraper |

Design read: `Persuade · bulk buyers, formulators, importers · request a quote · V6 / M4 / D6 · light, emerald + one orange CTA`.

## Phases and status

Legend: DONE = built, type-checked and verified in the browser. TODO = not started. YOU = needs your action.

| Phase | Scope | Status |
|---|---|---|
| **P0 Evidence** | Screenshots of 17 page templates at desktop and phone, axe-core accessibility scan, Search Console analysis, scraper run on B2B leaders | DONE (competitor crawl partial, see BENCHMARKS) |
| **P1 Engagement layer** | Guide sidebar with quote form and matching products; chat assistant (FAQ + live catalogue, no AI guessing); consent notice; timed / exit-intent quote pop-up; analytics events | DONE |
| **P2 UI optimisation** | Tighter spacing, one "about" section instead of three, 2-column feature grid on phones, orange CTA made AA-contrast, consistent "Request a quote" label, hero copy that says what the company sells | DONE for home and shared components; other pages: see UI-REVIEW backlog |
| **P3 SEO quick wins** | Brand disambiguation (title + alternateName), 4 landing pages, better titles, sitemap, llms.txt, footer links | DONE |
| **P4 Product photos** | 45 products still without a photo | TODO (YOU: add Pixabay / Pexels key, or send photos) |
| **P5 Lead magnet** | Gated "Product list + specification sheet" download, as Synthite does with brochures | TODO |
| **P6 Content engine** | 5 more guides, 10 ingredient landing pages with real spec tables, one page per export market | TODO |
| **P7 Trust proof** | Customer testimonials with permission, real review markup only after that | TODO (YOU) |
| **P8 Measurement** | Monthly review of buyer-intent impressions, quote rate by source, chat and pop-up conversion in the admin Traffic page | TODO (first review 3 Nov 2026) |

## What the new engagement layer does (P1)

| Piece | Where | Behaviour | Guard rails |
|---|---|---|---|
| Guide / landing sidebar | Guides, landing pages | Sticky on desktop, a card after the answer on phones. Quote form + 3 proof points + the products the guide discusses | Posts to `/api/contact`: lands in Website Leads, buyer gets the pk@ confirmation |
| Chat assistant | Every public page except `/contact` | Floating button; quick chips; answers from `src/lib/chat-kb.ts` and the live catalogue via `/api/chat`; offers the quote form when the topic is commercial | No AI model, so it cannot invent a price, a lead time or a certificate. Rate-limited, 400-character limit |
| Consent notice | Every public page | Bottom-left, non-blocking. "Essential only" switches off both analytics tools | Choice kept in localStorage; honoured by Vercel Analytics and the first-party counter |
| Quote pop-up | Every public page except `/contact` | First of: 45 s on page, 60% scroll on a guide / product page, or exit intent on desktop | Waits for the consent answer; never over another dialog; 7 days after dismiss, 30 after sending; Esc, close button, click-outside and "Not now" all work |

## Rules we keep

1. No claim without evidence: no "manufacturer" unless confirmed, no certification we do not hold, no reviews we did not collect.
2. One primary action per screen: "Request a quote".
3. Anything that interrupts (pop-up, chat nudge) happens once and respects the visitor's choice.
4. Measure before and after: every new surface fires a named event (`chat_open`, `chat_message`, `popup_view`, `popup_submit`, `guide_cta_click`).

## Your actions (nothing here can be done from code)

| # | Action |
|---|---|
| 1 | Deploy, then in Search Console request indexing for: `/`, `/oleoresin-supplier-india`, `/herbal-extract-exporter-india`, `/standardised-botanical-extracts`, `/nutraceutical-ingredients-supplier-india` and resubmit the sitemap |
| 2 | Run `npm run seo:indexnow` after the deploy |
| 3 | Confirm: does PuraVida *manufacture* or *source and supply*? Pages should say the same thing everywhere |
| 4 | Submit one real quote on the live site and confirm the pk@ confirmation arrives |
| 5 | Open the admin Traffic page weekly and note chat and pop-up numbers |
| 6 | Finish Google Business Profile, IndiaMART, TradeIndia with the identical NAP |

## Verification log (5 Oct 2026)

| Check | Result |
|---|---|
| `tsc --noEmit` | Clean |
| `next build` (production) | Passes; 4 new landing pages generated statically; `/api/chat` is dynamic |
| axe-core, 19 templates x desktop and phone | Contrast failures 30 to 205 per page before, 0 on 15 of 17 desktop templates after; structural violations fixed |
| Browser test | Chat answers export and product questions; quote pop-up opens on scroll and exit intent and closes with Esc; guide sidebar renders; header fits at 1024 px |
| **Not tested** | Submitting the quote forms (would create a real lead and send real email); screen readers; real phones; the Sabinsa and Kerry crawls |
| Moved | Search Console export from `public/` (it was downloadable from the website) to `private-docs/analytics/` |
