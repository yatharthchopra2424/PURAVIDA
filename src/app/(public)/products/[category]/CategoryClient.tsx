"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal, ChevronDown } from "lucide-react";
import { Category, Product } from "@/types";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ProductFilters } from "@/components/products/ProductFilters";
import { Input } from "@/components/ui/Input";
import { hasRealImage } from "@/components/products/ProductThumb";

/**
 * Reads `?highlight=` from the URL.
 *
 * Deliberately NOT useSearchParams(): on a statically rendered route
 * that forces the entire subtree out of the prerendered HTML, which
 * silently removed the heading, filters and product grid from what the
 * server — and crawlers — return.
 *
 * useSyncExternalStore gives a server snapshot of `undefined` and the
 * real value on the client, with no setState-in-effect and no
 * hydration mismatch. Highlighting a card is purely visual, so
 * resolving it after hydration costs nothing.
 */
const subscribeToHistory = (onChange: () => void) => {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
};

function useHighlightParam(): string | undefined {
  return useSyncExternalStore(
    subscribeToHistory,
    () =>
      new URLSearchParams(window.location.search).get("highlight") ?? undefined,
    () => undefined
  );
}

export function CategoryClient({
  category,
  products,
}: {
  category: Category;
  products: Product[];
}) {
  const highlightSlug = useHighlightParam();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedApplications, setSelectedApplications] = useState<string[]>([]);
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("popularity");
  // Phones: the filter list is long, so it starts collapsed.
  const [filtersOpen, setFiltersOpen] = useState(false);
  const activeFilterCount = selectedApplications.length + selectedIngredients.length;

  const allApplications = useMemo(() => {
    const apps = new Set<string>();
    products.forEach((p) => p.applications.forEach((a) => apps.add(a)));
    return Array.from(apps).sort();
  }, [products]);

  const allIngredients = useMemo(() => {
    const ingredients = new Set<string>();
    products.forEach((p) => {
      if (p.activeIngredient) ingredients.add(p.activeIngredient);
    });
    return Array.from(ingredients).sort();
  }, [products]);

  const filteredProducts = useMemo(() => {
    let result = products;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.botanicalName?.toLowerCase().includes(q) ||
          p.activeIngredient?.toLowerCase().includes(q)
      );
    }

    if (selectedApplications.length > 0) {
      result = result.filter((p) =>
        p.applications.some((a) => selectedApplications.includes(a))
      );
    }

    if (selectedIngredients.length > 0) {
      result = result.filter((p) =>
        selectedIngredients.includes(p.activeIngredient || "")
      );
    }

    switch (sortBy) {
      case "name-asc":
        result = [...result].sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "name-desc":
        result = [...result].sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "popularity":
      default:
        // Products with a real photo first, so the first screen is pictures, not placeholders.
        result = [...result].sort(
          (a, b) => Number(hasRealImage(b)) - Number(hasRealImage(a)) || b.popularity - a.popularity
        );
    }

    return result;
  }, [products, searchQuery, selectedApplications, selectedIngredients, sortBy]);

  return (
    <div className="pb-12 pt-28 lg:pb-20 lg:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="no-scrollbar mb-8 flex items-center gap-2 overflow-x-auto whitespace-nowrap text-sm text-gray-600">
          <Link href="/" className="transition-colors hover:text-black">
            Home
          </Link>
          <span>/</span>
          <Link
            href="/products"
            className="transition-colors hover:text-black"
          >
            Products
          </Link>
          <span>/</span>
          <span className="font-medium text-black">{category.name}</span>
        </nav>

        {/* Header */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-black lg:text-4xl">
              {category.name}
            </h1>
            <p className="mt-2 text-black opacity-75">
              {filteredProducts.length} product
              {filteredProducts.length !== 1 ? "s" : ""} available
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
            <Input
              type="text"
              placeholder={`Search ${category.name}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 text-black placeholder:text-gray-500"
            />
          </div>
        </div>

        {/* Layout: Filters + Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr]">
          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => setFiltersOpen((o) => !o)}
              aria-expanded={filtersOpen}
              className="flex h-12 w-full items-center justify-between rounded-xl border border-gray-200 bg-white px-4 text-sm font-semibold text-gray-800 shadow-sm"
            >
              <span className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-emerald" aria-hidden="true" />
                Filters &amp; sort
                {activeFilterCount > 0 && (
                  <span className="rounded-full bg-emerald px-2 py-0.5 text-[11px] font-bold text-white">{activeFilterCount}</span>
                )}
              </span>
              <ChevronDown className={`h-4 w-4 transition-transform ${filtersOpen ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
          </div>
          <div className={`${filtersOpen ? "block" : "hidden"} lg:block`}>
          <ProductFilters
            applications={allApplications}
            activeIngredients={allIngredients}
            selectedApplications={selectedApplications}
            selectedIngredients={selectedIngredients}
            onApplicationChange={setSelectedApplications}
            onIngredientChange={setSelectedIngredients}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />
          </div>
          <ProductGrid products={filteredProducts} highlightSlug={highlightSlug} />
        </div>
      </div>
    </div>
  );
}
