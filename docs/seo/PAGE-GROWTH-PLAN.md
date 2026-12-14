# Page growth plan: how each searched page grows

Based on `GSC-REPORT-2026-10-05.md`. Positions are 28-day averages; with about 300 impressions in total, treat them as direction only. "Function" is the job the page must do.

## A. Pages that already get impressions

| Page | Function | Target query | Now | Actions (done = shipped in this release) |
|---|---|---|---|---|
| `/` | Brand + routing | pura vida natural, puravida natural india | pos 6.8, 23 clicks | **Done:** disambiguating title, alternateName in schema, hero says what we sell, links to guides and supply pages. **Next:** Google Business Profile (largest brand lever) |
| `/products` | Catalogue hub | herbal extracts supplier, botanical ingredients list | pos 11 | **Done:** descriptive title, real category photos. **Next:** short intro with the four categories and the count, link to each landing page |
| `/products/oleoresins` | Category | oleoresin supplier in india | pos 83 | **Done:** new `/oleoresin-supplier-india` carries the intent and links here. **Next:** add 100-word intro and FAQ to the category page itself |
| `/encapsulated-oleoresins` | Money page | encapsulated oleoresin supplier / company | pos 29 | **Done:** cross-link from the supplier page. **Next:** per-spice sections (hing, black pepper, capsicum) with typical uses; confirm "manufacturer" wording |
| `/guides/oleoresin-vs-essential-oil-vs-extract` | Question to quote | oleoresin vs essential oil | pos 7, 1 click | **Done:** sidebar quote form, matching products, links to supplier page. **Next:** add a comparison table (answer box candidate) |
| `/guides/ashwagandha-extract-grades-explained` | Question to quote | ashwagandha extract 5% withanolides | pos 5, 0 clicks | **Done:** sidebar and product links. **Next:** rewrite the meta description as a benefit-led sentence; add a "grade chooser" table |
| `/guides/hplc-vs-uv-vs-gravimetric-coa` | Authority | hplc vs uv assay herbal extract | pos 2.8 | Few searches; keep as authority content and link from every product page's COA bullet |
| `/guides/standardised-vs-full-spectrum-herbal-extract` | Question to quote | standardised vs full spectrum extract | pos 19 | **Done:** cross-link to standardised extracts page. **Next:** add FAQ schema questions |
| `/about` | Trust | pura vida natural about | pos 12 | **Done:** title with company type and city, plain meta description. **Next:** remove "global reputation" wording unless evidenced |
| Rhodiola, Bilberry, Guggul product pages | Specs | rhodiola rosea extract supplier | pos 63 to 83 | Long run. Needs links in and a COA example. See section C |

## B. New pages created for search (this release)

| URL | Function | Primary query | Internal links in |
|---|---|---|---|
| `/oleoresin-supplier-india` | Supplier | oleoresin supplier in india | home, footer, guides, encapsulated page |
| `/herbal-extract-exporter-india` | Export trust | exporter of herbal extracts from india | home, footer, importing guide |
| `/standardised-botanical-extracts` | Specification | standardized botanical extracts | home, footer, standardised guide |
| `/nutraceutical-ingredients-supplier-india` | Supplier | nutraceutical ingredients supplier india | home, footer |

Each has FAQ and breadcrumb markup, an ItemList of real products, and the sidebar quote form.

## C. Long-run functions (months 2 to 12)

| Function | What to build | Success signal |
|---|---|---|
| **Ingredient authority** | For the 10 best-selling ingredients: spec table, COA sample (redacted), packing, use notes, FAQ | Positions below 20 for "<ingredient> extract supplier india" |
| **Export by market** | `/export/usa`, `/export/uk-eu`, `/export/uae`, `/export/australia`: documents, rules to check, Incoterms. No shipment claims | US impressions (90 today) turn into clicks |
| **Question content** | One guide per fortnight, each ending with the sidebar CTA | Page-1 positions for 10+ questions |
| **Proof** | Customer quotes with permission, certificates page, plant photos | Review markup only when real |
| **Links** | IndiaMART and TradeIndia profile links, LinkedIn page, trade association, one citable data page | 5 real referring domains |
| **Local / brand** | Google Business Profile with identical NAP, Q&A, photos | Branded searches show the knowledge panel |

## D. Rules

1. Never claim "manufacturer" until confirmed. Say "supplier and exporter".
2. Never add price, review or rating markup that is not real (earlier Search Console errors came from a price-less Offer).
3. Every new page: one query, one function, one CTA, internal links in and out, listed in sitemap and `llms.txt`.
4. Review in Search Console on the 3rd of each month, using the buyer-intent group, not total clicks.
