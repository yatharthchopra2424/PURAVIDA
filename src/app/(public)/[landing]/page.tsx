import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { LANDING_PAGES, landingBySlug } from "@/data/landing-pages";
import { fetchProductsByCategory } from "@/lib/catalog";
import { JsonLd } from "@/components/shared/JsonLd";
import { GuideRail } from "@/components/engage/GuideRail";
import { breadcrumbSchema, jsonLdGraph } from "@/lib/structured-data";
import { absoluteUrl } from "@/lib/site";

export const revalidate = 3600;
export const dynamicParams = false;
export const generateStaticParams = () => LANDING_PAGES.map((p) => ({ landing: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ landing: string }> }): Promise<Metadata> {
  const p = landingBySlug((await params).landing);
  if (!p) return { title: "Not found", robots: { index: false } };
  return {
    title: { absolute: p.metaTitle },
    description: p.description,
    alternates: { canonical: `/${p.slug}` },
    openGraph: { type: "website", title: p.metaTitle, description: p.description, url: `/${p.slug}` },
  };
}

export default async function LandingPageRoute({ params }: { params: Promise<{ landing: string }> }) {
  const p = landingBySlug((await params).landing);
  if (!p) notFound();

  let products: Awaited<ReturnType<typeof fetchProductsByCategory>> = [];
  try {
    products = await fetchProductsByCategory(p.categorySlug);
  } catch {
    /* catalogue unreachable: page still renders */
  }
  const shown = products.slice(0, 24);
  const url = absoluteUrl(`/${p.slug}`);

  const schema = jsonLdGraph(
    {
      "@type": "WebPage",
      "@id": `${url}#page`,
      name: p.metaTitle,
      url,
      description: p.description,
      datePublished: p.published,
      publisher: { "@id": absoluteUrl("/#organization") },
    },
    {
      "@type": "ItemList",
      name: p.categoryLabel,
      itemListElement: shown.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, url: absoluteUrl(`/products/${x.categorySlug}/${x.slug}`) })),
    },
    { "@type": "FAQPage", mainEntity: p.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: p.categoryLabel, path: `/products/${p.categorySlug}` },
      { name: p.h1, path: `/${p.slug}` },
    ])
  );

  return (
    <article className="pb-20 pt-28 lg:pt-32">
      <JsonLd data={schema} />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,44rem)_20rem] lg:justify-between lg:gap-12">
        <div className="min-w-0">
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-emerald">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href={`/products/${p.categorySlug}`} className="hover:text-emerald">{p.categoryLabel}</Link>
          </nav>
          <h1 className="font-heading text-3xl font-black leading-tight tracking-tight text-emerald-700 text-balance sm:text-4xl">{p.h1}</h1>
          <p className="mt-4 text-lg leading-relaxed text-gray-700 text-pretty">{p.intro}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact#quote" className="btn-shine inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-orange-700 to-orange-800 px-6 font-bold text-white shadow-lg shadow-orange-500/25 transition-all hover:-translate-y-0.5">
              Request a quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href={`/products/${p.categorySlug}`} className="inline-flex h-12 items-center justify-center whitespace-nowrap rounded-xl border-2 border-emerald px-6 font-semibold text-emerald-700 transition-colors hover:bg-emerald hover:text-white">
              Browse the range
            </Link>
          </div>

          <GuideRail topic={p.slug} products={[]} placement="inline" />

          {p.sections.map((s) => (
            <section key={s.heading} className="mt-10">
              <h2 className="font-heading text-2xl font-bold text-gray-900">{s.heading}</h2>
              {s.body.map((t) => (
                <p key={t} className="mt-3 text-[17px] leading-[1.75] text-gray-700">{t}</p>
              ))}
              {s.bullets && (
                <ul className="mt-3 list-disc space-y-2 pl-6 text-[17px] leading-relaxed text-gray-700 marker:text-emerald">
                  {s.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {shown.length > 0 && (
            <section className="mt-12">
              <h2 className="font-heading text-2xl font-bold text-gray-900">In our {p.categoryLabel.toLowerCase()} range</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {shown.map((x) => (
                  <li key={x.id}>
                    <Link href={`/products/${x.categorySlug}/${x.slug}`} className="flex min-h-11 flex-col justify-center rounded-xl border border-gray-200 px-3.5 py-2 hover:border-emerald hover:bg-emerald-50/50">
                      <span className="text-sm font-semibold text-gray-900">{x.name}</span>
                      {(x.activeIngredient || x.botanicalName) && <span className="truncate text-xs text-gray-500">{x.activeIngredient || x.botanicalName}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={`/products/${p.categorySlug}`} className="mt-4 inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline">
                See all {products.length} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </section>
          )}

          <section className="mt-12">
            <h2 className="font-heading text-2xl font-bold text-gray-900">Questions buyers ask</h2>
            <div className="mt-4 space-y-3">
              {p.faq.map(([q, a]) => (
                <details key={q} className="group rounded-xl border border-gray-200 bg-white p-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-gray-900">
                    {q}
                    <span className="text-xl leading-none text-emerald transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-3 text-[15px] leading-relaxed text-gray-600">{a}</p>
                </details>
              ))}
            </div>
          </section>

          <div className="mt-10">
            <h2 className="text-sm font-bold text-gray-500">Read next</h2>
            <ul className="mt-3 space-y-2">
              {p.related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="font-semibold text-emerald-700 hover:underline">{r.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="hidden lg:block">
          <GuideRail topic={p.slug} products={shown.slice(0, 4).map((x) => ({ label: x.name, href: `/products/${x.categorySlug}/${x.slug}`, note: x.activeIngredient ?? undefined }))} placement="sidebar" productsLabel="Popular in this range" />
        </div>
      </div>
    </article>
  );
}
