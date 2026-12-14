# Benchmarks: what B2B ingredient leaders do on their sites

Tool: `D:\Current Projects\Website_ui_scraper` (Playwright capture, then Gemini writes the reports), run 5 Oct 2026 with robots.txt respected.

## What was actually captured

| Site | Result | Why it matters |
|---|---|---|
| **synthite.com** (Indian oleoresin and extract leader, the closest like-for-like competitor) | **Complete**: 10 pages, 292 assets, 9 reports | Full teardown in `Website_ui_scraper/output/www.synthite.com_20261005-162633/reports/` |
| **indena.com** (global botanical extract maker, pharma/nutraceutical) | **Complete** after patching the scraper: 10 pages, 112 assets, 9 reports | `Website_ui_scraper/output/www.indena.com_20261005-165304/reports/` |
| sabinsa.com, kerry.com | **Not completed.** First attempt hit a Playwright decoding bug in `scraper/network.py`, which I fixed (`_safe_post`). The Indena re-run worked; the Sabinsa crawl was still unresponsive and Kerry was not reached | Honest gap: re-run later (`_batch.sh`) |
| razorpay.com, huly.io, heidihealth.com, flowcv, allmorphic | Captured earlier in your folder | UI-quality references (checkout, product-led SaaS), not ingredient suppliers |

I did not invent findings for the three failed sites.

## Synthite: what they do well (and we now match or beat)

| Pattern | Synthite | PuraVida now |
|---|---|---|
| One dominant action per page, named for the buyer ("Ask Our Scientist") | Olive pill on every hero | "Request a quote" in header, hero, guides, landing pages, pop-up |
| Always-reachable assistant ("Synbot", fixed bottom-right, avatar with pulse) | Search-style finder | Chat assistant bottom-right: FAQ + live catalogue + quote form |
| Gated downloads as lead generation (40 brochure buttons on one page) | Yes | **Not yet** (phase P5): planned "Product list + specification sheet" gated download |
| Certifications page as a proof hub | Yes (`/certifications/`) | `/facility` lists FSSAI, GST, Udyam with verify links |
| Big numbers strip (50+ years, 90+ countries, 8 facilities) | Yes | 14+ years, 256+ ingredients, India + export, 1-day reply (true numbers only) |
| Ingredient Solutions by application | Yes | Landing pages by buyer phrase; application hubs in P6 |

## Synthite: where they are weak (our opening)

| Weakness measured by the scraper | Their number | Ours |
|---|---|---|
| Homepage weight | 24.15 MB (a 19.3 MB uncompressed video), FCP 3.4 s | Images are WebP/AVIF, no video |
| Accessibility | 72 contrast failures, 0 skip links, 30 small touch targets per page | Skip link present; contrast fixes shipped in this release; touch targets fixed (see ACCESSIBILITY-AUDIT) |
| Heading structure | 20 heading-level skips | Checked per page in the audit |
| Product specifics | Application-level pages, no per-ingredient spec pages | 256 ingredient pages with spec table, FAQ, schema |
| Mobile | Heavy | Phone sticky quote bar, 44px targets |

**Positioning conclusion:** Synthite wins on scale and brand. We cannot out-scale them. We can win the buyer who wants a **specific ingredient, a spec sheet, a fast written quote and a human reply**, with a lighter, more accessible, more honest site.

## Indena: what to take and what to avoid

| Observation (from the scraper report) | Take or avoid |
|---|---|
| Navigation by **health need**, then product, then CDMO service | Take the idea for application hubs (P6), but we avoid health-need claims: use ingredient and specification hubs instead |
| Compliance documents (AEO and other certificates) downloadable from one certifications page | Take: a documents page with our FSSAI, GST, Udyam and Halal certificates |
| Technical inquiry form (`/infosend/`) as the main conversion | We have the quote form plus a 4-field form on every guide |
| 241 contrast violations, 61 unlabelled form controls, no skip link, 6.6 MB of images on the home page, jQuery plus Bootstrap plus Tailwind | Avoid. Our scan after fixes shows near zero contrast failures on the pages tested |

## Other reference captures

Razorpay, Huly, Heidi Health, FlowCV and Allmorphic were captured on earlier days. They are product and SaaS sites, not ingredient suppliers, and I did not re-read their reports for this release, so no findings are drawn from them here.

## Next actions

1. Re-run Sabinsa and Kerry with the patched scraper and add their findings here.
2. Build the gated spec-sheet download (P5).
3. Re-run the Synthite crawl in 3 months to track their changes.
