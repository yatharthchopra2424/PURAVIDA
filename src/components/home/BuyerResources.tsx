import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GUIDES } from "@/data/guides";
import { LANDING_PAGES } from "@/data/landing-pages";

/**
 * Home-page doorway to the pages that rank in search (guides) and the pages
 * written for buyer phrases (landing pages). Until now the home page linked
 * to neither, so Google and visitors had no path from the strongest page on
 * the site to the content that earns impressions.
 */
export function BuyerResources() {
  const guides = GUIDES.slice(0, 4);
  return (
    <section aria-labelledby="buyer-resources-title" className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id="buyer-resources-title" className="font-heading text-2xl font-black tracking-tight text-emerald-700 sm:text-3xl">
          Buying guides and supply pages
        </h2>
        <p className="mt-2 max-w-2xl text-gray-600">Plain answers to what purchasing managers and formulators ask before they order.</p>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="text-sm font-bold text-gray-500">Supply from India</h3>
            <ul className="mt-3 divide-y divide-gray-100 border-y border-gray-100">
              {LANDING_PAGES.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${p.slug}`} className="group flex min-h-11 items-center justify-between gap-3 py-3 font-semibold text-gray-900 hover:text-emerald-700">
                    <span>{p.h1.replace(/ for .*/, "")}</span>
                    <ArrowRight className="h-4 w-4 flex-shrink-0 text-gray-400 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-500">Buyer guides</h3>
            <ul className="mt-3 divide-y divide-gray-100 border-y border-gray-100">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}`} className="group flex min-h-11 items-center justify-between gap-3 py-3 font-semibold text-gray-900 hover:text-emerald-700">
                    <span>{g.metaTitle}</span>
                    <ArrowRight className="h-4 w-4 flex-shrink-0 text-gray-400 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
