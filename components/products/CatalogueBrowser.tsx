"use client";

import React, { useMemo, useState, useCallback } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import {
  Search,
  SlidersHorizontal,
  X,
  ArrowUpDown,
  RotateCcw,
} from "lucide-react";
import type {
  Brand,
  CategoryWithCount,
  Product,
  ProductSortOption,
} from "@/types/catalogue";
import { filterAndSortProducts } from "@/lib/catalogue";
import { ProductCard } from "./ProductCard";

interface CatalogueBrowserProps {
  products: Product[];
  categories: CategoryWithCount[];
  brands: Brand[];
}

export function CatalogueBrowser({
  products,
  categories,
  brands,
}: CatalogueBrowserProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeQuery = searchParams.get("q") ?? "";
  const activeCategory = searchParams.get("category") ?? "";
  const activeBrand = searchParams.get("brand") ?? "";
  const activeSort =
    (searchParams.get("sort") as ProductSortOption) || "featured";

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const updateParams = useCallback(
    (updates: Record<string, string>) => {
      const next = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([key, value]) => {
        if (!value || (key === "sort" && value === "featured")) {
          next.delete(key);
        } else {
          next.set(key, value);
        }
      });
      const qs = next.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [router, pathname, searchParams]
  );

  const clearAllFilters = useCallback(() => {
    router.replace(pathname, { scroll: false });
  }, [router, pathname]);

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(products, {
        query: activeQuery,
        category: activeCategory,
        brand: activeBrand,
        sort: activeSort,
      }),
    [products, activeQuery, activeCategory, activeBrand, activeSort]
  );

  const hasActiveFilters = Boolean(
    activeQuery || activeCategory || activeBrand || activeSort !== "featured"
  );

  const activeCategoryObj = categories.find((c) => c.slug === activeCategory);
  const activeBrandObj = brands.find((b) => b.slug === activeBrand);

  const filterPanelContent = (
    <div className="space-y-8">
      {/* Category Filter */}
      <div>
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d96b27]">
          Category
        </h3>
        <ul className="mt-3.5 space-y-1.5">
          <li>
            <button
              type="button"
              onClick={() => updateParams({ category: "" })}
              className={`flex w-full items-center justify-between px-2.5 py-2 text-left text-sm transition-colors cursor-pointer ${
                !activeCategory
                  ? "bg-[#102a4c] font-medium text-[#f7f8fa]"
                  : "text-[#0b192c] hover:bg-[#edf0f5]"
              }`}
            >
              <span>All Categories</span>
              <span className="font-mono text-xs opacity-75">
                {products.length}
              </span>
            </button>
          </li>
          {categories.map((cat) => {
            const selected = activeCategory === cat.slug;
            return (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() =>
                    updateParams({ category: selected ? "" : cat.slug })
                  }
                  className={`flex w-full items-center justify-between px-2.5 py-2 text-left text-sm transition-colors cursor-pointer ${
                    selected
                      ? "bg-[#102a4c] font-medium text-[#f7f8fa]"
                      : "text-[#0b192c] hover:bg-[#edf0f5]"
                  }`}
                >
                  <span className="truncate pr-2">{cat.name}</span>
                  <span className="font-mono text-xs opacity-75">
                    {cat.productCount}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Brand Filter */}
      <div className="border-t border-[#dce2ec] pt-7">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d96b27]">
          Brand
        </h3>
        <ul className="mt-3.5 space-y-1.5">
          <li>
            <button
              type="button"
              onClick={() => updateParams({ brand: "" })}
              className={`flex w-full items-center justify-between px-2.5 py-2 text-left text-sm transition-colors cursor-pointer ${
                !activeBrand
                  ? "bg-[#102a4c] font-medium text-[#f7f8fa]"
                  : "text-[#0b192c] hover:bg-[#edf0f5]"
              }`}
            >
              <span>All Brands</span>
            </button>
          </li>
          {brands.map((brand) => {
            const selected = activeBrand === brand.slug;
            return (
              <li key={brand.id}>
                <button
                  type="button"
                  onClick={() =>
                    updateParams({ brand: selected ? "" : brand.slug })
                  }
                  className={`flex w-full items-center justify-between px-2.5 py-2 text-left text-sm transition-colors cursor-pointer ${
                    selected
                      ? "bg-[#102a4c] font-medium text-[#f7f8fa]"
                      : "text-[#0b192c] hover:bg-[#edf0f5]"
                  }`}
                >
                  <span>{brand.name}</span>
                  <span className="text-[10px] uppercase tracking-wider opacity-65">
                    {brand.origin}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {hasActiveFilters && (
        <div className="border-t border-[#dce2ec] pt-6">
          <button
            type="button"
            onClick={clearAllFilters}
            className="flex w-full items-center justify-center gap-2 border border-[#0b192c] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#0b192c] transition-colors hover:bg-[#0b192c] hover:text-[#f7f8fa] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:col-span-3 lg:block">
        <div className="sticky top-36 border border-[#dce2ec] bg-[#ffffff] p-6">
          {filterPanelContent}
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:col-span-9">
        {/* Toolbar */}
        <div className="mb-6 flex flex-col gap-3 border border-[#dce2ec] bg-[#ffffff] p-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4a586e]" />
            <input
              type="search"
              value={activeQuery}
              onChange={(e) => updateParams({ q: e.target.value })}
              placeholder="Search by product name, brand, specification, or SKU..."
              aria-label="Search products"
              className="w-full border border-[#dce2ec] bg-[#f7f8fa] py-2.5 pl-10 pr-4 text-sm text-[#0b192c] placeholder:text-[#4a586e]/70 focus:border-[#102a4c] focus:bg-[#ffffff] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2.5">
            {/* Mobile Filter Button */}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 border border-[#dce2ec] bg-[#f7f8fa] px-3.5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-[#0b192c] lg:hidden cursor-pointer"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Filters
            </button>

            {/* Sort Select */}
            <div className="relative inline-flex items-center">
              <ArrowUpDown className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#4a586e]" />
              <label htmlFor="catalogue-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="catalogue-sort"
                value={activeSort}
                onChange={(e) => updateParams({ sort: e.target.value })}
                className="border border-[#dce2ec] bg-[#f7f8fa] py-2.5 pl-9 pr-8 text-xs font-medium uppercase tracking-[0.1em] text-[#0b192c] focus:border-[#102a4c] focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured First</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="name-desc">Name: Z to A</option>
                <option value="brand-asc">Brand: A to Z</option>
              </select>
            </div>
          </div>
        </div>

        {/* Mobile Filters Collapsible */}
        {mobileFiltersOpen && (
          <div className="mb-6 border border-[#dce2ec] bg-[#ffffff] p-5 lg:hidden">
            <div className="mb-4 flex items-center justify-between border-b border-[#dce2ec] pb-3">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0b192c]">
                Filter Catalogue
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1 text-[#4a586e] cursor-pointer"
                aria-label="Close filters"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {filterPanelContent}
          </div>
        )}

        {/* Active Filter Summary Row */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-[#4a586e]">
            Showing{" "}
            <span className="font-mono font-semibold text-[#0b192c]">
              {filteredProducts.length}
            </span>{" "}
            of{" "}
            <span className="font-mono text-[#0b192c]">{products.length}</span>{" "}
            demonstration products
          </p>

          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2">
              {activeQuery && (
                <button
                  type="button"
                  onClick={() => updateParams({ q: "" })}
                  className="inline-flex items-center gap-1.5 border border-[#dce2ec] bg-[#ffffff] px-2.5 py-1 text-xs text-[#0b192c] hover:border-[#0b192c] cursor-pointer"
                >
                  Query: &ldquo;{activeQuery}&rdquo;
                  <X className="h-3 w-3" />
                </button>
              )}
              {activeCategoryObj && (
                <button
                  type="button"
                  onClick={() => updateParams({ category: "" })}
                  className="inline-flex items-center gap-1.5 border border-[#dce2ec] bg-[#ffffff] px-2.5 py-1 text-xs text-[#0b192c] hover:border-[#0b192c] cursor-pointer"
                >
                  {activeCategoryObj.name}
                  <X className="h-3 w-3" />
                </button>
              )}
              {activeBrandObj && (
                <button
                  type="button"
                  onClick={() => updateParams({ brand: "" })}
                  className="inline-flex items-center gap-1.5 border border-[#dce2ec] bg-[#ffffff] px-2.5 py-1 text-xs text-[#0b192c] hover:border-[#0b192c] cursor-pointer"
                >
                  {activeBrandObj.name}
                  <X className="h-3 w-3" />
                </button>
              )}
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs font-medium text-[#102a4c] underline underline-offset-4 hover:text-[#0a1d36] cursor-pointer"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>

        {/* Results Grid or Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="border border-[#dce2ec] bg-[#ffffff] px-6 py-16 text-center">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#d96b27]">
              No Matching Products
            </p>
            <h2 className="mt-2 font-display text-2xl font-medium text-[#0b192c]">
              We couldn&rsquo;t find materials matching those filters.
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#4a586e]">
              Try adjusting your search keywords, clearing active category or
              brand filters, or contact our trade desk for custom sourcing.
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="mt-6 inline-flex items-center gap-2 bg-[#102a4c] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#f7f8fa] transition-colors hover:bg-[#0a1d36] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Catalogue Filters
            </button>
          </div>
        ) : (
          <>
            <div className="mb-3 flex items-center justify-between sm:hidden">
              <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#4a586e]">
                Slide left to browse →
              </span>
            </div>
            <div className="-mx-4 flex flex-nowrap gap-4 overflow-x-auto px-4 pb-2 snap-x snap-mandatory no-scrollbar sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  className="w-[82vw] max-w-[310px] shrink-0 snap-start sm:w-auto sm:max-w-none"
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
