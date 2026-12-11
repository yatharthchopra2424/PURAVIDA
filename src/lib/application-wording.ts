/**
 * Application tags, worded as support, never as treatment.
 *
 * The catalogue holds 290 free-text application tags written over time,
 * many of which read as medical claims ("Acne Treatment", "Diabetes",
 * "Pain Relief", "Cold Sores"). A supplier's website must not promise that
 * an ingredient treats, cures or prevents anything: the claims belong to the
 * finished product and the rules of the market it is sold in.
 *
 * Every tag is therefore mapped, at the point where products are loaded, to
 *   - a neutral INDUSTRY use ("Flavoring", "Cosmetics"), kept as written, or
 *   - a "Supports ..." / "Aids ..." area, via the rules below.
 * The raw tags stay in the database (and keep working for search); only what
 * visitors and search engines read is softened. Unrecognised tags fall back
 * to "General wellness support" rather than being shown as written.
 */

// Uses of an ingredient in a process or product type; not health statements.
const INDUSTRY =
  /^(flavou?ring|spice|perfum(ery|es)|fragrance|aromatherapy|cosmetics?|skincare|skin care|hair care|oral care|food( industry| processing| preservation| & beverage)?|natural colou?ring|emulsifier|pharmaceutical( use| formulations)?|nutraceuticals?|research|sports nutrition|nutrition|vegan nutrition|ayurvedic (formulations|medicine)|insect repellent|alkalizing agent|bioavailability( enhancer)?|enhanced bioavailability|skin moisturizer|skin hydration)$/i;

// First match wins, so order matters (specific before general).
const RULES: [RegExp, string][] = [
  [/antioxid|anti-?aging|cellular|rejuven|methylation|cell division/i, "Supports antioxidant defence"],
  [/eye|vision|macular|blue light/i, "Supports eye health"],
  [/sugar|glucose|diabet|insulin|carbohydrate|starch/i, "Supports healthy blood sugar"],
  [/cholesterol|lipid|cardi|heart|circulat|venous|varicose|vein|blood flow|capillary|nitric|edema|bleeding|blood(?! purif| clean)/i, "Supports heart and circulation"],
  [/liver|hepat|detox|cleans|purif|lymph|blood clean|kidney & liver|gastric prot/i, "Supports liver and natural cleansing"],
  [/kidney|urinary|diuretic|stone|prostate/i, "Supports urinary wellness"],
  [/immun|antimicrob|anti-?bacter|antisept|antipyret|cough|cold|respirat|allerg/i, "Supports immune and respiratory wellness"],
  [/digest|gut|colon|laxative|carminat|bloating|appetite|antispasmodic|stomach|gastric/i, "Aids digestion"],
  [/weight|fat |fat$|thermogenic|metabolism|slim/i, "Supports weight management"],
  [/memory|cogni|brain|mental|alert|neuro|focus|clarity/i, "Supports memory and focus"],
  [/stress|mood|relax|anxiety|adaptogen|nervine|sedative|sleep|nerve|serotonin|dopamine|anti-stress|brain tonic/i, "Supports calm and restful sleep"],
  [/inflam/i, "Supports a healthy inflammatory response"],
  [/joint|gout|mobility|cartilage|bone|muscle relief|pain|headache|migraine|analgesic|spasm|calcium/i, "Supports joint and bone comfort"],
  [/skin|hair|nail|acne|psoria|pigment|collagen|elastic|bright|derma|cold sore/i, "Supports skin, hair and nails"],
  [/muscle|energy|stamina|endurance|vital|strength|performance|recovery|protein|growth|sports|carnosine|volume/i, "Supports energy and stamina"],
  [/male|libido|testost|sexual|aphrodis|female|women|menstru|menopaus|pcos|uterine|fertil|lactation|prenatal|pms|hormon|reproduct/i, "Supports men's and women's wellness"],
  [/oral/i, "Supports oral care"],
];

const FALLBACK = "General wellness support";

export function softenApplication(tag: string): string {
  const t = tag.trim();
  if (!t) return "";
  if (INDUSTRY.test(t)) return t.charAt(0).toUpperCase() + t.slice(1);
  for (const [re, label] of RULES) if (re.test(t)) return label;
  return FALLBACK;
}

/** Softened, de-duplicated tags in their original order. */
export function softenApplications(tags: string[] | null | undefined): string[] {
  const out: string[] = [];
  for (const raw of tags ?? []) {
    const s = softenApplication(raw);
    if (s && !out.includes(s)) out.push(s);
  }
  return out;
}

const isSupport = (s: string) => /^(supports|aids|general wellness)/i.test(s);

/**
 * One sentence for descriptions and FAQ answers, e.g.
 * "Typical uses include flavoring and cosmetics. It is traditionally used to support antioxidant defence and joint and bone comfort."
 */
export function applicationSentence(apps: string[]): string {
  const uses = apps.filter((a) => !isSupport(a)).map((a) => a.toLowerCase());
  const supports = apps
    .filter(isSupport)
    .map((a) => a.replace(/^(supports|aids)\s+/i, "").replace(/^general wellness support$/i, "general wellness"))
    .map((a) => a.toLowerCase());
  const parts: string[] = [];
  if (uses.length) parts.push(`Typical uses include ${list(uses.slice(0, 3))}.`);
  if (supports.length) parts.push(`It is traditionally used to support ${list(supports.slice(0, 3))}.`);
  return parts.join(" ");
}

function list(items: string[]): string {
  if (items.length <= 1) return items[0] ?? "";
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}
