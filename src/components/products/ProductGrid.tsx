"use client";

import React, { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Product } from "@/types";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  highlightSlug?: string;
}

/** Cards shown at first, and added by each "Show more". Keeps long categories (140+ items) short to scroll. */
const PAGE = 24;

export function ProductGrid({ products, highlightSlug }: ProductGridProps) {
  const [visible, setVisible] = useState(PAGE);
  // A new filter or search starts again from the first page.
  useEffect(() => setVisible(PAGE), [products]);
  if (products.length === 0) {
    return (
      <div className="py-20 text-center">
        <div className="text-4xl mb-4">🔍</div>
        <h3 className="text-lg font-semibold text-gray-900">No products found</h3>
        <p className="mt-2 text-sm text-gray-500">
          Try adjusting your filters or search terms
        </p>
      </div>
    );
  }

  // A product linked from elsewhere (?highlight=) must be on screen.
  const highlightIdx = highlightSlug ? products.findIndex((p) => p.slug === highlightSlug) : -1;
  const shown = Math.max(visible, highlightIdx + 1);
  const remaining = products.length - shown;

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
        {products.slice(0, shown).map((product) => (
          <ProductCard key={product.id} product={product} highlight={product.slug === highlightSlug} />
        ))}
      </div>
      {remaining > 0 && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setVisible(shown + PAGE)}
            className="inline-flex h-12 items-center gap-2 rounded-xl border-2 border-emerald bg-emerald-50/70 px-7 text-sm font-bold text-emerald-700 transition-colors hover:bg-emerald hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2"
          >
            Show {Math.min(PAGE, remaining)} more <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </button>
          <p className="mt-2 text-xs text-gray-600" aria-live="polite">
            Showing {shown} of {products.length}
          </p>
        </div>
      )}
    </div>
  );
}
