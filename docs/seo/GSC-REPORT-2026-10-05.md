# Search Console report: 6 Sep to 3 Oct 2026 (28 days)

Source: `private-docs/analytics/puravidanaturalindia.com-Performance-on-Search-2026-10-05/` (moved out of `public/`, which is served to the internet) (Pages, Queries, Countries, Devices, Chart).
Honest caveat first: this is a **very small sample** (about 300 impressions, 26 clicks). Treat every number as a direction, not a proof. Do not draw conclusions from one query.

## 1. The numbers

| Metric | Value | Reading |
|---|---|---|
| Clicks | 26 | 23 of them (88%) land on the home page |
| Impressions | about 300 | Daily impressions rose from about 10 to about 25 across the month: indexing is working |
| Average CTR | about 8.7% | Inflated by branded searches that already know us |
| Mobile vs desktop | 198 vs 211 impressions | Half of all searchers are on phones: mobile UX is not optional |

## 2. Who is searching: brand versus buyers

| Group | Queries | What it tells us |
|---|---|---|
| **Our name, spelled many ways** | pura vida natural (22% CTR, 2 clicks), puravida products, puravida, purivada, puraveda, puravito, puravida bio, pura vida nutrients, pura vida kosmetik, pura vida productos naturales, herboristeria pura vida malaga | People are looking for us by name, but "Pura Vida" is a common phrase (Costa Rica, Spanish "pure life", shops, cosmetics). Peru, Costa Rica, Spain, Portugal and Mexico impressions are almost certainly **not buyers**. |
| **Real buyer searches (what we want)** | encapsulated oleoresin supplier (pos 72), encapsulated oleoresin company (88), oleoresin supplier in india (44), oleoresin manufacturer in india (53), encapsulated asafoetida oleoresin company (86), encapsulated tea masala oleoresin company (94), standardized botanical extracts (83), antioxidant powder (52) | Real buying intent, in the 40 to 94 range: page 5 to 10 of results, i.e. invisible. **This is the gap to close.** |
| **Ingredient names** | rhodiola extract (82), rhodiola rosea extract (63), bilberry extract (68), guggul extract (83) | Competing with large suppliers; long-run only. |
| **Questions** | oleoresin vs essential oil (6.3), difference between oleoresin and essential oil (7) | We **already rank on page 1** for these through the guides. |

## 3. Pages

| Page | Impr. | Clicks | Pos. | Verdict |
|---|---|---|---|---|
| `/` | 217 | 23 | 6.8 | Carries the site. Mostly branded. |
| `/products` | 46 | 1 | 11.3 | Title was generic ("Products"): rewritten. |
| `/guides/oleoresin-vs-essential-oil-vs-extract` | 37 | 1 | 7.1 | Best content page. Needs a bulk-buyer next step on the page (now added). |
| `/guides/ashwagandha-extract-grades-explained` | 24 | 0 | **5.0** | Page 1, zero clicks: a snippet/CTR problem and a "no onward path" problem. |
| `/guides/hplc-vs-uv-vs-gravimetric-coa` | 5 | 0 | **2.8** | Position 2.8 but only 5 impressions: very specialist query. |
| `/about` | 44 | 0 | 12.3 | Brand searchers; title was "Our Story": rewritten with the company type and city. |
| `/encapsulated-oleoresins` | 12 | 1 | 28.6 | The strongest commercial page; ranks 29. Needs links and depth. |
| `/products/oleoresins` | 16 | 0 | **83** | The category page that should rank for "oleoresin supplier": it does not. New landing page created. |
| Rhodiola / Bilberry / Guggul product pages | 8 / 3 / 2 | 0 | 68 to 83 | Newly indexed. Will take weeks. |

## 4. Countries

| Country | Impr. | Note |
|---|---|---|
| India | 199 | 24 clicks. Home market works. |
| **United States** | **90** | Position 10.7, 1 click. **Export opportunity**: US buyers are seeing us. Export page created. |
| Canada, UK, UAE, Australia, South Africa, Singapore | 15, 9, 5, 5, 4, 3 | Real export markets for botanicals. |
| Peru, Costa Rica, Spain, Portugal, Mexico, Colombia, Dominican Rep. | about 30 combined | "Pura Vida" phrase traffic. Ignore. |

## 5. What we changed (this release)

| # | Finding | Fix | Status |
|---|---|---|---|
| 1 | Brand is ambiguous | Home title is now "PuraVida Natural India: Herbal Extracts & Oleoresins"; `alternateName` variants added to Organization JSON-LD; About title names the city and the business type | Done |
| 2 | Buyer queries rank 40 to 94 | Four new landing pages, each targeting one real query (see section 6) | Done |
| 3 | Guides rank page 1 but earn no business | Sidebar on every guide: bulk-quote form, proof points, the exact products the guide discusses | Done |
| 4 | Generic titles (`Products`, `Our Story`) | Rewritten as descriptive absolute titles | Done |
| 5 | US demand (90 impr.) | `/herbal-extract-exporter-india` | Done |
| 6 | New pages must be discovered | Added to sitemap, llms.txt, footer links. IndexNow script covers them: run `npm run seo:indexnow` after deploy | Done, run after deploy |

## 6. New landing pages and the query each targets

| URL | Targets | Current position of the query |
|---|---|---|
| `/oleoresin-supplier-india` | oleoresin supplier in india / oleoresin manufacturer in india | 44 / 53 |
| `/herbal-extract-exporter-india` | exporter of herbal extracts from india; US export demand | new |
| `/standardised-botanical-extracts` | standardized botanical extracts | 83 |
| `/nutraceutical-ingredients-supplier-india` | nutraceutical ingredients supplier india | new |

Note on the word "manufacturer": searchers use it, but the site describes PuraVida as **supplier and exporter**. The landing pages say "supplier". The encapsulated-oleoresins page and its Open Graph title still say "manufacturer & supplier": confirm with the owners whether PuraVida manufactures or sources, and keep every page consistent. A wrong manufacturer claim is a trust and legal risk with B2B buyers.

## 7. Short run (next 30 days): what moves the needle

| Priority | Action | Owner |
|---|---|---|
| 1 | In Search Console: URL Inspection, Request Indexing for the 4 new landing pages and `/` | You |
| 2 | Google Business Profile, IndiaMART, TradeIndia with the identical NAP (see `04-SEARCH-VISIBILITY-STEPS.md`). This is the biggest lever for branded and local queries | You |
| 3 | Get 3 to 5 real backlinks: IndiaMART and TradeIndia profile links, a LinkedIn company page, any trade association | You |
| 4 | Re-read this report on 3 Nov 2026 and compare positions for the 4 target queries | Claude / you |
| 5 | Write 5 more guides, one per target phrase family (list in plan 03) | Claude |

## 8. Long run (3 to 12 months): how to rank for "extract"

Head terms ("herbal extract", "botanical extract") are dominated by global suppliers and will not be won directly. The realistic path is a ladder:

1. **Own the questions** (guides rank page 1 already): publish 1 buyer guide per fortnight on specifications, testing, shipping and regulation.
2. **Own "supplier in India" + ingredient** phrases through landing pages for the 10 best-selling ingredients, each with a real specification table and a COA example.
3. **Own export by market** (USA, UK/EU, UAE, Australia): one short page per market, listing documents and rules, without claiming shipments you have not made.
4. **Earn links**: directories, trade bodies, and one original piece of data (for example a price-index-free "specification comparison") that others cite.
5. **Reviews and proof**: collect real customer testimonials with permission. Only then add review markup. Never fabricate.
6. Measure monthly: impressions for the buyer-intent group (section 2), not total clicks.
