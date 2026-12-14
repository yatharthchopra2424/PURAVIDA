# User research: how bulk buyers find and decide

Method: `/design:user-research` framework (jobs to be done, journey map, interview guide, impact/effort), applied to the evidence we have today. **No interviews have been run yet.** Everything marked *Hypothesis* needs the interviews in section 5 before it is treated as fact.

## 1. Who the site is for

| Buyer | Job to be done | Where they start | What they need before they email |
|---|---|---|---|
| **Formulator / manufacturer** (supplements, food, beverage) | "Find a supplier whose specification I can put in my own spec sheet" | A question or an ingredient name on Google | Marker %, test method, COA, packing, sample |
| **Brand owner** (private label, D2C) | "Get a repeatable ingredient with paperwork I can show my regulator" | Ingredient + "supplier" | Certificates (FSSAI, Halal), traceability, MOQ |
| **Trader / distributor** | "Get a fair price and a reliable lead time on a list of items" | Marketplace (IndiaMART, TradeIndia), then the website to verify | Multi-product quote, payment terms |
| **Overseas importer** | "Import from India without paperwork surprises" | "exporter of ... from India" | Export documents, Incoterms, a human to talk to |
| **Researcher / lab** | "Small quantity for evaluation" | Ingredient name | Sample, COA, quick reply |

*Evidence for these groups:* Search Console shows question searches (oleoresin vs essential oil, ranking page 1), supplier searches ("oleoresin supplier in india", ranking 44 to 94), and 90 impressions from the United States. The quote form already has a "Buyer type" field with the first four.

## 2. Journey and where it breaks today

| Stage | Buyer does | Site today | Break | Fix shipped in this release |
|---|---|---|---|---|
| Discover | Googles a question | 5 guides rank on page 1 | Guide had one block at the bottom, no products, no proof | Sidebar with quote form, proof, matching products |
| Verify | "Is this a real supplier?" | Credentials strip, GST, FSSAI | Claims scattered over 3 "about us" sections; "manufacturer" wording unclear | One about section; claims review (see UI review) |
| Evaluate | Compares specs | Product pages with spec table | 45 products without photos; no downloadable spec | Photos agent; spec PDF is a next step (lead magnet) |
| Ask | Wants an answer now | Contact form, quote drawer | No quick channel for a simple question | Chat assistant (FAQ + live catalogue) |
| Commit | Requests quote | Quote drawer, `/contact` | Needed to find the form; no prompt for passive readers | Timed or exit-intent quote pop-up, once per week |
| Follow-up | Waits | pk@ confirmation email | Depends on SMTP_PK settings being live | Test with one real quote |

## 3. Hypotheses to test

| # | Hypothesis | If true, we would see | Metric |
|---|---|---|---|
| H1 | Guide readers will request a quote if the form is beside the text | Guide sidebar submissions > 0 per 100 guide visits | `popup_submit` source `guide-rail` |
| H2 | Buyers ask simple questions (export, sample, COA) before they email | Chat opens > 3% of sessions; top chips are export and sample | `chat_open`, `chat_message` |
| H3 | Overseas buyers want documents and Incoterms up front | Export landing page converts better than home for non-India traffic | quote rate by country |
| H4 | A downloadable spec/brochure beats a form for early-stage buyers (Synthite gates 40 brochures behind a form) | Download requests > quote requests on spec pages | new lead magnet |
| H5 | Phones are used to browse, desktops to enquire | Mobile 50% of impressions, but fewer submissions | quote rate by device |

## 4. Success measures (monthly, from the admin Traffic page)

| Measure | Today | Target by month 3 |
|---|---|---|
| Quote requests (site) | read from Website Leads | 2x the first-month count |
| Quote rate (submissions / sessions) | unknown, small sample | track, then improve 25% |
| Buyer-intent impressions (Search Console group) | about 60 / month | 500 / month |
| Guide to quote conversions | 0 (no path existed) | > 0 every month |

## 5. Interview guide (5 to 8 buyers, 30 minutes each)

Recruit from the leads database and existing customers. Offer a short call, not a survey.

1. **Warm-up (5 min):** your role, what you make, which ingredients you buy.
2. **Context (10 min):** the last time you chose a new ingredient supplier: how did you start, who else did you consider, what did you check first? What did you ask for that you could not find?
3. **Deep dive (10 min):** show the home page and a product page on a phone and a laptop. Think aloud: what do you expect to happen if you tap "Get quote"? What is missing before you would email?
4. **Reaction (5 min):** show the guide page with the sidebar and the chat. What would make you use or ignore them?
5. **Wrap-up:** one thing that would make you trust us more. Anything we missed?

Probes: "What does that mean to you?", "What would you do next?", "Who else has to approve this?"

## 6. Analysis plan

- Affinity map the answers into: trust, specification, logistics, price, speed.
- Impact / effort matrix to order the backlog in `docs/plans/05-MASTER-PLAN.md`.
- Re-score hypotheses H1 to H5 as confirmed / rejected / open after 5 interviews.
