/**
 * Search landing pages.
 *
 * Each page answers one phrase buyers actually type, taken from the
 * Search Console report (Sep 6 to Oct 3, 2026): "oleoresin supplier in
 * india", "oleoresin manufacturer in india", "standardized botanical
 * extracts", plus the export interest shown by 90 impressions from the US.
 *
 * Content rules, same as the guides: general industry knowledge plus what
 * the site already states about PuraVida. No prices, no minimum quantities,
 * no certifications beyond FSSAI licence and Halal India. PuraVida manufactures
 * most of what it sells and also supplies selected ingredients (owner,
 * Oct 2026), so pages say "manufacturer and supplier".
 */

export interface LandingSection {
  heading: string;
  body: string[];
  bullets?: string[];
}

export interface LandingPage {
  slug: string;
  /** Browser tab / search title (aim for 50 to 58 characters). */
  metaTitle: string;
  description: string;
  h1: string;
  intro: string;
  /** Category whose products are listed on the page. */
  categorySlug: string;
  categoryLabel: string;
  sections: LandingSection[];
  faq: [string, string][];
  related: { label: string; href: string }[];
  published: string;
}

export const LANDING_PAGES: LandingPage[] = [
  {
    slug: "oleoresin-manufacturer-india",
    metaTitle: "Oleoresin Manufacturer & Supplier in India",
    description:
      "Spice and herb oleoresins manufactured in New Delhi and supplied in bulk to food manufacturers in India and overseas. Black pepper, capsicum, turmeric, hing and more.",
    h1: "Oleoresin manufacturer and supplier in India for food and spice makers",
    intro:
      "PuraVida Natural manufactures and supplies spice and herb oleoresins from New Delhi to masala, seasoning, sauce, snack and beverage makers in India, and exports them overseas. Choose the spice, tell us the strength and pack you need, and we quote in writing within one business day.",
    categorySlug: "oleoresins",
    categoryLabel: "Oleoresins",
    sections: [
      {
        heading: "What an oleoresin gives a food manufacturer",
        body: [
          "An oleoresin is the solvent extract of a spice. It carries both the aroma (volatile oil) and the resin that brings pungency and colour, so it behaves much like the whole spice but in a concentrated, repeatable form.",
          "Manufacturers use oleoresins because strength can be specified and tested batch to batch, and because the extract avoids the microbial load and variability of raw ground spice.",
        ],
      },
      {
        heading: "How buying from us works",
        body: [],
        bullets: [
          "Tell us the oleoresin, the strength or specification you need, and the monthly quantity.",
          "We confirm grade, packing, price and shipping terms in a written quote, normally within one business day.",
          "Ask for a sample and the certificate of analysis for the batch before you commit.",
          "For export, we prepare the commercial invoice, packing list, certificate of analysis and certificate of origin, and a Halal certificate where needed.",
        ],
      },
      {
        heading: "Liquid or powder",
        body: [
          "Many dry-blend customers prefer the oleoresin as a free-flowing powder on a food-grade carrier, because it can be weighed and mixed like any dry ingredient. That form is covered on our encapsulated oleoresins page.",
        ],
      },
    ],
    faq: [
      ["Which oleoresins do you supply?", "Our catalogue lists oleoresins of black pepper, capsicum, paprika, ginger, turmeric, cumin, clove, cinnamon, coriander, fennel, garlic, onion, nutmeg, mace, coffee and hing (asafoetida), among others. Open the range below for the full list."],
      ["Do you export oleoresins?", "Yes. We manufacture and supply buyers in India and export overseas from New Delhi. Tell us the destination country so we can advise on the documents required."],
      ["How do I compare oleoresin suppliers?", "Compare the specification, the test method behind each figure, the packing and the shipping term, not just the price per kilo. Our guide on oleoresins, essential oils and extracts explains the differences."],
      ["What is the minimum order and the lead time?", "Both depend on the oleoresin and the quantity, so we state them in the written quote rather than quote one number that may not apply to you."],
    ],
    related: [
      { label: "Encapsulated oleoresins", href: "/encapsulated-oleoresins" },
      { label: "Oleoresin vs essential oil vs extract", href: "/guides/oleoresin-vs-essential-oil-vs-extract" },
      { label: "Importing from India: documents", href: "/guides/importing-herbal-extracts-from-india-documents" },
    ],
    published: "2026-10-05",
  },
  {
    slug: "herbal-extract-exporter-india",
    metaTitle: "Herbal Extract Manufacturer & Exporter, India",
    description:
      "Export herbal extracts, oleoresins and nutraceutical ingredients manufactured in New Delhi. Export documents, certificate of analysis, samples and written quotes for overseas buyers.",
    h1: "Herbal extract manufacturer and exporter from India for overseas buyers",
    intro:
      "We manufacture and export standardised herbal extracts, oleoresins, essential oils and nutraceutical ingredients from New Delhi to manufacturers and brands abroad. Send the product, the quantity and your country, and we reply with a written quote and the documents your shipment needs.",
    categorySlug: "herbal-extracts",
    categoryLabel: "Herbal extracts",
    sections: [
      {
        heading: "What travels with an export shipment",
        body: ["A typical shipment of herbal extracts from India is accompanied by:"],
        bullets: [
          "Commercial invoice and packing list, with batch numbers.",
          "Certificate of analysis for the batch shipped.",
          "Certificate of origin.",
          "Specification sheet and safety data sheet.",
          "Halal certificate, where your customer or market requires it.",
        ],
      },
      {
        heading: "Before you order",
        body: [
          "Your own country's import rules decide what else is required, including registration of the ingredient and labelling. Please confirm these with your customs broker and regulator. We will tell you plainly what documents we can supply.",
          "Ask for a sample and its certificate of analysis first, and agree shipping terms (for example FOB or CIF), packing, lead time and payment terms in writing together with the price.",
        ],
      },
      {
        heading: "Who we manufacture for",
        body: [
          "Our buyers are supplement and nutraceutical manufacturers, food and beverage producers, brand owners, formulators and distributors. We work with trial quantities for development as well as production volumes.",
        ],
      },
    ],
    faq: [
      ["Which countries do you export to?", "We quote for buyers anywhere that Indian botanical ingredients can be legally imported. Tell us your country and we will confirm what is possible and what documents apply."],
      ["Can I get samples before a bulk order?", "Samples for your lab can be arranged, with the batch certificate of analysis. Availability and charges depend on the product."],
      ["Do you hold a Halal certificate?", "Yes, we are Halal India certified, and we are FSSAI licensed. We do not claim certifications we do not hold."],
      ["How fast will I get a quote?", "Within one business day, in writing, with grade, packing, shipping term and validity stated."],
    ],
    related: [
      { label: "Importing herbal extracts from India: documents", href: "/guides/importing-herbal-extracts-from-india-documents" },
      { label: "Reading a COA: HPLC, UV, gravimetric", href: "/guides/hplc-vs-uv-vs-gravimetric-coa" },
      { label: "Facility and registrations", href: "/facility" },
    ],
    published: "2026-10-05",
  },
  {
    slug: "standardised-botanical-extracts",
    metaTitle: "Standardised Botanical Extracts: Manufacturer, India",
    description:
      "Standardised herbal and botanical extracts with a named marker, tested by a stated method, manufactured for supplement and food makers. Bulk and export from New Delhi.",
    h1: "Standardised botanical extracts for manufacturers",
    intro:
      "A standardised extract is adjusted so a named marker compound reaches a fixed percentage in every batch. That is what lets a supplement maker repeat a dose and pass a specification. Browse our range, then ask for the batch certificate of analysis and the test method for the grade you need.",
    categorySlug: "herbal-extracts",
    categoryLabel: "Herbal extracts",
    sections: [
      {
        heading: "What to look for on a specification",
        body: [],
        bullets: [
          "The botanical name and the plant part used.",
          "The marker compound and its percentage, for example withanolides or curcuminoids.",
          "The test method behind the figure: HPLC, UV and gravimetric results are not interchangeable.",
          "The extraction solvent and any carrier.",
          "A certificate of analysis for the batch you will receive, not a typical value.",
        ],
      },
      {
        heading: "Standardised or full-spectrum",
        body: [
          "Choose standardised when you need a repeatable dose and a specification to meet. Choose full-spectrum when the plant's natural mix of compounds is the point. Our guide sets out the trade-offs.",
        ],
      },
    ],
    faq: [
      ["What does standardised mean?", "The extract is adjusted so a named marker compound reaches a fixed percentage in every batch, and that percentage is verified by a stated test method."],
      ["Can you supply a grade that is not listed?", "Tell us the botanical, the marker and the percentage you need. We confirm what we can supply."],
      ["Do you supply certificates of analysis?", "Yes, on request for each batch."],
      ["Do you export?", "Yes. We manufacture and supply buyers in India and overseas."],
    ],
    related: [
      { label: "Standardised vs full-spectrum extract", href: "/guides/standardised-vs-full-spectrum-herbal-extract" },
      { label: "Ashwagandha extract grades explained", href: "/guides/ashwagandha-extract-grades-explained" },
      { label: "Reading a COA", href: "/guides/hplc-vs-uv-vs-gravimetric-coa" },
    ],
    published: "2026-10-05",
  },
  {
    slug: "nutraceutical-ingredients-manufacturer-india",
    metaTitle: "Nutraceutical Ingredients Manufacturer, India",
    description:
      "Amino acids, proteins and supplement ingredients manufactured and supplied in bulk from New Delhi to manufacturers in India and overseas. Request a quote and certificate of analysis.",
    h1: "Nutraceutical ingredients manufacturer and supplier in India",
    intro:
      "From amino acids and protein ingredients to specialty compounds such as CoQ10 and glutathione, we manufacture and supply nutraceutical ingredients to supplement makers and brand owners in India and abroad. Pick the ingredient, tell us the grade and quantity, and we reply in writing within one business day.",
    categorySlug: "nutraceuticals",
    categoryLabel: "Nutraceuticals",
    sections: [
      {
        heading: "Choosing a grade",
        body: [
          "The same ingredient can be sold to food, supplement or pharmacopoeial grades. State the grade you need and the standard it should meet, and ask for the certificate of analysis for the batch.",
        ],
      },
      {
        heading: "Regulatory fit",
        body: [
          "Whether an ingredient may be used in your product depends on your market's rules. We provide the specification and documents; the regulatory decision for your market stays with you and your regulator.",
        ],
      },
    ],
    faq: [
      ["Do you supply in bulk?", "Yes. Quantities and pack sizes are confirmed in the written quote."],
      ["Can I request a sample?", "Yes. Name the ingredient in a quote request and mark that you want a sample."],
      ["Do you export?", "Yes, from New Delhi. Tell us your country for the document list."],
    ],
    related: [
      { label: "Importing from India: documents", href: "/guides/importing-herbal-extracts-from-india-documents" },
      { label: "Reading a COA", href: "/guides/hplc-vs-uv-vs-gravimetric-coa" },
    ],
    published: "2026-10-05",
  },
];

export const landingBySlug = (slug: string) => LANDING_PAGES.find((p) => p.slug === slug);
