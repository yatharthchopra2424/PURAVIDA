"use client";

import { useId, useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { attribution, track } from "@/lib/track";
import { cn } from "@/lib/utils";

/**
 * Short enquiry form used by the guide sidebar, the timed pop-up and the
 * chat assistant. It posts to the same /api/contact route as the full quote
 * form, so every lead lands in Website Leads, the buyer gets the pk@
 * confirmation, and the team is notified. Four fields only: the full
 * specification can follow by email.
 */
export function MiniQuoteForm({
  source,
  defaultNeed = "",
  compact = false,
  submitLabel = "Get my quote",
  onDone,
}: {
  /** Where the form lives, stored with the lead (e.g. "guide-rail", "popup", "chat"). */
  source: string;
  defaultNeed?: string;
  compact?: boolean;
  submitLabel?: string;
  onDone?: () => void;
}) {
  const uid = useId();
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);
  const [f, setF] = useState({ name: "", email: "", need: defaultNeed, country: "" });
  const [trap, setTrap] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setError(null);
    const a = attribution();
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.name,
          email: f.email,
          country: f.country,
          message: `${f.need}\n\n(Sent from the ${source} form on ${window.location.pathname})`,
          items: [],
          sourcePage: `${window.location.pathname} [${source}]`,
          referrer: a.referrer,
          utm: a.utm,
          company_website: trap,
        }),
      });
      const payload = (await res.json().catch(() => ({}))) as { reference?: string; error?: string; fields?: Record<string, string> };
      if (res.ok) {
        setReference(payload.reference ?? null);
        setStatus("done");
        track("popup_submit", { source });
        onDone?.();
        return;
      }
      setError(payload.fields ? Object.values(payload.fields)[0] ?? payload.error ?? null : payload.error ?? null);
      setStatus("error");
    } catch {
      setError("We could not reach the server. Please try again, or email us directly.");
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div role="status" className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-900">
        <p className="flex items-center gap-2 font-bold">
          <CheckCircle2 className="h-5 w-5 text-emerald" aria-hidden="true" /> Request received
        </p>
        <p className="mt-1 leading-relaxed">
          We reply within one business day. A confirmation is on its way to your inbox{reference ? ` (reference ${reference})` : ""}.
        </p>
      </div>
    );
  }

  const field = "w-full rounded-lg border border-gray-300 bg-white px-3 text-base text-gray-900 placeholder:text-gray-500 focus:border-emerald focus:outline-none focus:ring-2 focus:ring-emerald/30 sm:text-sm";
  const label = "mb-1 block text-xs font-semibold text-gray-700";

  return (
    <form onSubmit={submit} className={cn("space-y-3", compact && "space-y-2.5")} noValidate>
      <div>
        <label htmlFor={`${uid}-need`} className={label}>
          What do you need, and how much?
        </label>
        <textarea
          id={`${uid}-need`}
          required
          rows={compact ? 2 : 3}
          maxLength={1000}
          value={f.need}
          onChange={(e) => setF({ ...f, need: e.target.value })}
          placeholder="e.g. Ashwagandha 5%, 500 kg per quarter"
          className={cn(field, "resize-none py-2")}
        />
      </div>
      <div className="grid gap-2.5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className={label}>Your name</label>
          <input id={`${uid}-name`} required autoComplete="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className={cn(field, "h-11 sm:h-10")} />
        </div>
        <div>
          <label htmlFor={`${uid}-country`} className={label}>Country</label>
          <input id={`${uid}-country`} autoComplete="country-name" value={f.country} onChange={(e) => setF({ ...f, country: e.target.value })} className={cn(field, "h-11 sm:h-10")} />
        </div>
      </div>
      <div>
        <label htmlFor={`${uid}-email`} className={label}>Work email</label>
        <input id={`${uid}-email`} type="email" required inputMode="email" autoComplete="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} className={cn(field, "h-11 sm:h-10")} />
      </div>
      {/* Honeypot: invisible to people, irresistible to bots. */}
      <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} className="absolute -left-[9999px] h-0 w-0 opacity-0" name="company_website" />
      {error && (
        <p role="alert" className="text-sm font-medium text-red-600">
          {error}
        </p>
      )}
      <Button type="submit" size="md" loading={status === "sending"} className="w-full" disabled={!f.name || !f.email || !f.need}>
        {submitLabel} <Send className="h-4 w-4" aria-hidden="true" />
      </Button>
      <p className="text-center text-[11px] leading-snug text-gray-600">No obligation. We use your details only to reply to this request.</p>
    </form>
  );
}
