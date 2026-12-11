"use client";

import Link from "next/link";
import { ArrowRight, FileCheck2, Globe2, ShieldCheck } from "lucide-react";
import { MiniQuoteForm } from "@/components/engage/MiniQuoteForm";
import { track } from "@/lib/track";

export interface RailLink {
  label: string;
  href: string;
  note?: string;
}

const PROOF = [
  { icon: Globe2, text: "Exports from New Delhi to buyers worldwide" },
  { icon: FileCheck2, text: "Certificate of analysis for every batch, on request" },
  { icon: ShieldCheck, text: "FSSAI licensed, Halal India certified" },
];

/**
 * Sidebar for buyer guides. People land on a guide from a search for a
 * question, not for a manufacturer, so the rail turns the topic they just read
 * into the next step: the matching products, the proof that we can ship
 * them, and a two-minute request form.
 *
 * Desktop: sticks beside the article. Phone: shown as a block after the
 * answer, so it is never missed and never covers the text.
 */
export function GuideRail({ topic, products, placement, productsLabel = "Products mentioned in this guide" }: { topic: string; products: RailLink[]; placement: "sidebar" | "inline"; productsLabel?: string }) {
  const click = (what: string) => track("guide_cta_click", { guide: topic, what });

  return (
    <aside
      aria-label="Buy this ingredient from PuraVida Natural"
      className={
        placement === "sidebar"
          ? "sticky top-[7.5rem] hidden max-h-[calc(100dvh-8.5rem)] overflow-y-auto overscroll-contain rounded-2xl border border-emerald-100 bg-white p-5 shadow-[0_8px_30px_-12px_rgba(21,94,52,0.25)] lg:block"
          : "mt-8 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-5 lg:hidden"
      }
    >
      <p className="text-sm font-bold text-emerald-800">Buying this in bulk?</p>
      <h2 className="mt-1 font-heading text-lg font-bold leading-snug text-gray-900">Get a written quote from the manufacturer</h2>

      <ul className="mt-3 space-y-2">
        {PROOF.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-start gap-2 text-[13px] leading-snug text-gray-700">
            <Icon className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald" aria-hidden="true" />
            {text}
          </li>
        ))}
      </ul>

      <div className="mt-4">
        <MiniQuoteForm source="guide-rail" compact submitLabel="Request quote" />
      </div>

      {products.length > 0 && (
        <nav aria-label="Related products" className="mt-5 border-t border-gray-100 pt-4">
          <p className="text-xs font-semibold text-gray-600">{productsLabel}</p>
          <ul className="mt-2 space-y-1">
            {products.map((p) => (
              <li key={p.href}>
                <Link
                  href={p.href}
                  onClick={() => click(p.label)}
                  className="group flex min-h-11 items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-sm font-semibold text-emerald-800 hover:bg-emerald-50 sm:min-h-9"
                >
                  <span className="min-w-0">
                    <span className="block truncate">{p.label}</span>
                    {p.note && <span className="block truncate text-xs font-normal text-gray-500">{p.note}</span>}
                  </span>
                  <ArrowRight className="h-4 w-4 flex-shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/products" onClick={() => click("all-products")} className="mt-2 inline-block px-2 text-sm font-semibold text-gray-600 underline-offset-4 hover:text-emerald hover:underline">
            Browse all 250+ products
          </Link>
        </nav>
      )}
    </aside>
  );
}
