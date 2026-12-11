import { COMPANY } from "@/lib/constants";

/**
 * Knowledge base for the site assistant.
 *
 * Every answer here restates something the site already says elsewhere
 * (home, /our-business, /encapsulated-oleoresins, the guides, the footer).
 * Nothing is invented: no prices, no minimum quantities, no lead times, no
 * certifications beyond FSSAI licence and Halal India. Where the honest
 * answer is "it depends on the product", the answer says so and routes the
 * buyer to a quote, which is the real next step.
 */

export interface ChatLink {
  label: string;
  href: string;
}

export interface KbEntry {
  id: string;
  /** Lower-case phrases; a hit on any scores the entry. Longer phrases score more. */
  match: string[];
  answer: string;
  links?: ChatLink[];
  /** Offer the inline quote form after this answer. */
  offerQuote?: boolean;
}

const WA = `https://wa.me/${COMPANY.phone.replace(/\D/g, "")}`;

export const SMALL_TALK: { match: RegExp; answer: string }[] = [
  { match: /^(hi|hello|hey|hii+|namaste|good (morning|afternoon|evening))\b/, answer: "Hello, and welcome to PuraVida Natural. I can help you find a product, explain how export and samples work, or start a quote. What are you looking for?" },
  { match: /^(thanks|thank you|thx|ok thanks|great|perfect|got it)\b/, answer: "You're welcome. If you would like prices or a specification, the quote form takes about a minute and we reply within one business day." },
  { match: /^(bye|goodbye|see you|that'?s all|nothing else)\b/, answer: "Thank you for visiting. Our team is on email and phone Monday to Saturday, 9 AM to 6 PM IST." },
  { match: /\b(are you (a )?(bot|human|real|ai)|who are you|your name)\b/, answer: "I'm the PuraVida website assistant, an automated helper. I answer from what is published on this site. For prices, specifications and anything binding, our team replies in writing." },
];

export const KB: KbEntry[] = [
  {
    id: "quote",
    match: ["quote", "quotation", "price", "pricing", "rate", "cost", "how much", "buy", "order", "purchase", "inquiry", "enquiry"],
    answer:
      "We quote per product, because price depends on grade, quantity, packing and destination. Tell us the product and the quantity and we reply in writing within one business day. There is no obligation.",
    links: [{ label: "Open the quote form", href: "/contact#quote" }],
    offerQuote: true,
  },
  {
    id: "export",
    match: ["export", "exports", "overseas", "international", "shipping", "ship to", "deliver", "worldwide", "usa", "united states", "uk", "europe", "uae", "dubai", "canada", "australia", "germany", "country"],
    answer:
      "Yes, we export from New Delhi. A typical shipment travels with a commercial invoice, packing list, certificate of analysis and certificate of origin, plus a Halal certificate where needed. Shipping terms such as FOB or CIF are agreed in the written quote. Your own country's import rules decide what else is required, so please confirm them with your customs broker.",
    links: [
      { label: "Export documents explained", href: "/guides" },
      { label: "Quote for my country", href: "/contact#quote" },
    ],
    offerQuote: true,
  },
  {
    id: "sample",
    match: ["sample", "samples", "trial", "test batch", "evaluate", "lab test"],
    answer:
      "Samples for your lab can be arranged, with the certificate of analysis for the batch. Sample availability and charges depend on the product, so name the product in a quote request and mark that you want a sample.",
    links: [{ label: "Request a sample", href: "/contact#quote" }],
    offerQuote: true,
  },
  {
    id: "coa",
    match: ["coa", "certificate of analysis", "analysis", "hplc", "uv", "assay", "specification", "spec sheet", "tds", "msds", "sds", "test report"],
    answer:
      "A certificate of analysis is available on request for each batch. Specification sheets and safety data sheets can be sent with a quote. If you are comparing suppliers, ask for the test method as well as the percentage: HPLC, UV and gravimetric results are not interchangeable.",
    links: [{ label: "Guide: reading a COA", href: "/guides/hplc-vs-uv-vs-gravimetric-coa" }],
  },
  {
    id: "certs",
    match: ["certificate", "certification", "certified", "fssai", "halal", "license", "licence", "gst", "iso", "gmp", "kosher", "organic", "compliance", "regulatory"],
    answer:
      `We hold an FSSAI licence (${COMPANY.fssaiLicense}) and Halal India certification, and we are GST registered (${COMPANY.gst}). We do not claim certifications we do not hold. If your market needs a specific document, ask and we will tell you plainly what is available.`,
    links: [{ label: "Our business and credentials", href: "/our-business" }],
  },
  {
    id: "moq",
    match: ["moq", "minimum order", "minimum quantity", "min order", "lead time", "how long", "delivery time", "payment", "terms", "packing", "packaging"],
    answer:
      "Minimum order quantity, packing sizes, lead time and payment terms differ by product, so we state them in the written quote rather than give one number that may not apply. Send the product and quantity and you will have them within one business day.",
    links: [{ label: "Get the terms for my product", href: "/contact#quote" }],
    offerQuote: true,
  },
  {
    id: "oleoresin",
    match: ["oleoresin", "oleoresins", "encapsulated", "spice extract", "asafoetida", "hing", "capsicum", "turmeric oleoresin", "paprika", "masala"],
    answer:
      "We supply oleoresins, and we have a dedicated range of encapsulated oleoresins, which are free-flowing powders for food manufacturers. Carrier and loading are agreed per specification because they depend on the spice, the application and your market's food rules.",
    links: [
      { label: "Encapsulated oleoresins", href: "/encapsulated-oleoresins" },
      { label: "Oleoresin vs essential oil vs extract", href: "/guides/oleoresin-vs-essential-oil-vs-extract" },
    ],
    offerQuote: true,
  },
  {
    id: "extract",
    match: ["extract", "herbal", "standardised", "standardized", "withanolide", "curcumin", "ashwagandha", "bilberry", "rhodiola", "guggul", "botanical"],
    answer:
      "Our herbal extracts are listed with their botanical name, active marker and strength where we have them. If you need a particular grade, the guide below explains what standardised means and what to ask any supplier.",
    links: [
      { label: "Herbal extracts", href: "/products/herbal-extracts" },
      { label: "Standardised vs full-spectrum", href: "/guides/standardised-vs-full-spectrum-herbal-extract" },
    ],
    offerQuote: true,
  },
  {
    id: "nutra",
    match: ["nutraceutical", "nutraceuticals", "amino acid", "protein", "whey", "collagen", "creatine", "glutathione", "coq10", "supplement ingredient"],
    answer:
      "Our nutraceutical range covers amino acids, proteins and other supplement ingredients. Browse the range, or tell us the compound and grade you need.",
    links: [{ label: "Nutraceuticals", href: "/products/nutraceuticals" }],
    offerQuote: true,
  },
  {
    id: "essential-oil",
    match: ["essential oil", "essential oils", "oil"],
    answer: "Essential oils are a category alongside extracts and oleoresins. Open the range to see what is available, or send us the oil, botanical origin and quantity you need.",
    links: [{ label: "Essential oils", href: "/products/essential-oils" }],
    offerQuote: true,
  },
  {
    id: "private-label",
    match: ["private label", "white label", "custom", "oem", "contract", "formulation", "custom blend"],
    answer: "Custom requirements are handled case by case. Describe what you need, including the product, strength and market, in a quote request and our team will tell you what is possible.",
    links: [{ label: "Describe my requirement", href: "/contact#quote" }],
    offerQuote: true,
  },
  {
    id: "contact",
    match: ["contact", "phone", "call", "email", "address", "location", "where are you", "office", "whatsapp", "talk to", "speak to", "human", "hours", "open"],
    answer: `You can reach us at ${COMPANY.email} or ${COMPANY.phone}, Monday to Saturday, 9 AM to 6 PM IST. We are at ${COMPANY.addressShort}.`,
    links: [
      { label: "Contact page", href: "/contact" },
      { label: "WhatsApp", href: WA },
    ],
  },
  {
    id: "about",
    match: ["about", "company", "who", "experience", "years", "since", "history", "manufacturer", "manufacture", "manufacturing", "make", "factory", "trader", "supplier"],
    answer:
      `PuraVida Natural is a manufacturer, supplier and exporter of botanical extracts, essential oils, oleoresins and nutraceuticals from New Delhi, with ${COMPANY.experienceYears}+ years of team experience in botanical ingredients. We manufacture most of what we sell and also supply selected ingredients. The current entity, ${COMPANY.legalName}, was registered in 2022.`,
    links: [{ label: "About us", href: "/about" }],
  },
  {
    id: "selvasoul",
    match: ["selvasoul", "isabgol", "fiber blend", "fibre blend", "psyllium", "amazon"],
    answer: "Selvasoul Digestive Fiber Blend is our consumer product (Isabgol and Saunf), sold on Amazon India.",
    links: [{ label: "Selvasoul page", href: "/selvasoul-digestive-fiber-blend" }],
  },
];

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9\s%+-]/g, " ").replace(/\s+/g, " ").trim();

/** Best knowledge-base entry for a message, or null when nothing scores. */
export function matchKb(message: string): KbEntry | null {
  const q = ` ${norm(message)} `;
  let best: { entry: KbEntry; score: number } | null = null;
  for (const entry of KB) {
    let score = 0;
    for (const m of entry.match) {
      if (q.includes(` ${m} `) || (m.length > 5 && q.includes(m))) score += m.split(" ").length + 1;
    }
    if (score > 0 && (!best || score > best.score)) best = { entry, score };
  }
  return best?.entry ?? null;
}

export function smallTalk(message: string): string | null {
  const q = norm(message);
  for (const s of SMALL_TALK) if (s.match.test(q)) return s.answer;
  return null;
}

/** The whole knowledge base as plain text, used to ground the language model. */
export function knowledgeText(): string {
  return KB.map((e) => `- ${e.answer}`).join("\n");
}

export const SUGGESTIONS = [
  "Get a quote",
  "Do you export to my country?",
  "Can I get a sample and COA?",
  "What certifications do you have?",
  "Find a product",
];
