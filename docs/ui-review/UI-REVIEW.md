# UI review: page by page (honest)

Method: Playwright screenshots of 17 page templates at 1440 px and 390 px, before and after this release (`docs/ui-review/before`, `docs/ui-review/after`), plus axe-core and DOM measurements. Framework: `yatharth-premium-ui` (Persuade mode, V6 / M4 / D6) and a user-journey read of each page against the buyers in `docs/research/USER-RESEARCH-PLAN.md`.
Limits: automated tools find about a third of accessibility problems; I did not test with a screen reader or on real phones. The scan ran on the local build, not the live site.

## 1. Verdict

| Area | Before | Now | Comment |
|---|---|---|---|
| First impression | Hero said "extraction processes that preserve nature's most potent compounds": vague, unprovable | Says what you sell and where you sell it | Good start. The hero photo is still decorative, not product |
| Density | Home page 8,514 px desktop, 14,600 px phone (17 screens) | 7,656 px desktop (-10%), 13,202 px phone (-10%) | Better; phone is still long |
| Repetition | Three separate "about us" blocks, three "Learn more about us" buttons | One about block + company facts | Done |
| Colour contrast | 30 to 205 failing elements per page | See ACCESSIBILITY-AUDIT | Root cause was one design token |
| CTA naming | "Send Inquiry", "Get Quote", "Discover Extracts", "Request Quote" | "Request a quote" everywhere (product card keeps "Get Quote", the short form) | Done |
| Header at 1024 px | Logo overlapped "Home", CTA clipped | Full menu from 1280 px, hamburger below | Done |
| Space under header | 110 to 120 px of dead space above every page title | 28 px | Done |

## 2. Page by page

| Page | What works | What does not | Fixed now | Still open |
|---|---|---|---|---|
| **Home** | Clear category tabs, working carousel with photos, strong credentials strip | Long; "Why choose" repeated six identical icon cards, one per row on phones; gold card titles unreadable; claims such as "leading manufacturer and global reputation" are not backed by anything on the site | 2-column compact cards, readable titles, one about section, spacing cut, links to guides and supply pages | Replace claim wording after you confirm manufacturer vs supplier; hero image is a generic lab |
| **Products index** | Simple | Category cards were a leaf emoji on grey | Real category photos | Add product counts per sub-category |
| **Category pages** (herbal extracts: 24,000 px on phone) | Filters, search, sort | Extremely long; 45 products have no photo so the grid is full of icons; filter rows were small tap targets | 44 px filter rows on phone, sort control labelled | Paginate or "Load more" (60 cards per load); add photos (P4) |
| **Product page** | Photo, spec table, FAQ, sticky phone quote bar | "Applications" tags such as Stress Reduction, Mental Performance, Energy read as health claims; this is a regulatory risk for supplement markets | Contrast and tap targets | Review the application tags with a regulatory eye before promoting |
| **Encapsulated oleoresins** | Best commercial page, good FAQ | Title says "manufacturer & supplier"; empty right half of the hero | Cross-link to the supplier page | Confirm wording; add one product image or diagram to the hero |
| **About, Our Business, Industry, Advantage, Facility** | Consistent hero + body | Heroes take a third of the screen; body copy small and long-winded; "disease free pure & simple life" style wording | Less top padding, descriptive About title and meta | Condense copy; merge Advantage and Facility into one page |
| **Contact / quote** | Clear 3-step form, product search, structured lines | Long form for a first enquiry | The 4-field quick form now exists in pop-up, chat and guides | Offer WhatsApp as an alternative channel (number already on site) |
| **Guides** (5) | Direct answer first, readable measure | Dead end: no products, no form | Sidebar with form, products, proof; phone block after the answer | Add a comparison table to each guide |
| **Selvasoul** | Clean product page, Amazon CTA | Consent notice overlapped the CTA row on first view | Notice is smaller and non-blocking | Show price on Amazon only; do not add price markup |
| **Image credits** | Honest attribution | 13,000 px tall table | None | Paginate; it is a legal page, low priority |

## 3. Measured change

Generated from the two scans (`before` vs `after`). Pages marked "-" in the after column were not captured in the "before" run.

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

Reading it honestly: contrast failures fell from hundreds to near zero. Most pages are 40 to 95 px **taller** on desktop, not shorter, because the footer gained three links and guides show an inline quote card on phones. The page that was meant to shrink did: **home fell from 8,514 to 7,656 px on desktop (-10%) and from 14,600 to 13,202 px on phones (-10%)**. Category pages (20,000+ px) are unchanged and are the next compaction target. "Small targets" counts every focusable element under 32 px, including visually hidden checkbox inputs, so it overstates the problem; the rows people actually tap were enlarged.


## 4. What a bulk buyer now sees

1. Lands on a guide from Google, reads the answer, and sees a right-hand panel: "Sourcing this in bulk?" with the proof points and a 4-field form.
2. Wants a quick answer: opens the chat, asks about export, samples or a product, and gets a written answer plus a link; offers the quote form when the topic is commercial.
3. Has read for a minute or reached 60% of the page: one quote pop-up, once a week, closable with Esc, X or "Not now".
4. Chooses "Essential only" in the privacy notice: no analytics are collected.

## 5. Backlog by impact and effort

| # | Item | Impact | Effort | Owner |
|---|---|---|---|---|
| 1 | Confirm manufacturer vs supplier and fix wording on home, about and encapsulated pages | High (trust, legal) | S | You decide, I edit |
| 2 | Product photos for 45 items | High | M | You (API key or photos) |
| 3 | Paginate category pages | Medium | M | Claude |
| 4 | Gated spec-sheet download | High | M | Claude |
| 5 | Review application tags on product pages for claims | High (regulatory) | S | You + Claude |
| 6 | Merge Advantage and Facility; condense About | Medium | M | Claude |
| 7 | WhatsApp button in chat and header | Medium | S | Claude |
| 8 | Hero with real product or plant photography | Medium | S | You provide photos |
