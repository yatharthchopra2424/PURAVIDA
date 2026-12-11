/**
 * Visitor consent choice, kept in localStorage (never a cookie).
 *
 *   "all"        analytics on (Vercel Web Analytics + our first-party funnel counter)
 *   "essential"  nothing measured; only what the site needs (quote list, this choice)
 *
 * Neither analytics tool sets a cookie or identifies a person, but the visitor
 * is still given the choice and it is honoured everywhere.
 */
export type Consent = "all" | "essential" | null;

const KEY = "pv_consent";
export const CONSENT_EVENT = "pv-consent-change";

export function readConsent(): Consent {
  try {
    const v = localStorage.getItem(KEY);
    return v === "all" || v === "essential" ? v : null;
  } catch {
    return null;
  }
}

export function saveConsent(v: Exclude<Consent, null>) {
  try {
    localStorage.setItem(KEY, v);
  } catch {}
  window.dispatchEvent(new Event(CONSENT_EVENT));
}
