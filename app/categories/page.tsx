import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getCategoriesWithCounts } from "@/lib/catalogue";
import { CategoryCard } from "@/components/categories/CategoryCard";

export const metadata: Metadata = {
  title: "Product Categories",
  description:
    "Explore all ALFAIHA building material divisions including Sanitaryware, Hardware, Tiles & Flooring, Plumbing, Electricals, Power Tools, Construction Chemicals, and Paints.",
};

export default function CategoriesPage() {
  const categories = getCategoriesWithCounts();

  return (
    <div className="bg-[#f7f8fa]">
      <section className="border-b border-[#dce2ec] bg-[#ffffff]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d96b27]">
            Material Divisions
          </p>
          <h1 className="mt-2 font-display text-3xl font-medium text-[#0b192c] sm:text-5xl">
            All Product Categories
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4a586e] sm:text-base">
            Navigate ALFAIHA&rsquo;s building materials by architectural
            discipline — from structural adhesives and MEP infrastructure to
            sanitaryware and architectural finishes.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="mb-3 flex items-center justify-between sm:hidden">
          <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#4a586e]">
            {categories.length} Divisions · Slide left →
          </span>
        </div>
        <div className="-mx-4 flex flex-nowrap gap-4 overflow-x-auto px-4 pb-2 snap-x snap-mandatory no-scrollbar sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              className="w-[78vw] max-w-[295px] shrink-0 snap-start sm:w-auto sm:max-w-none"
            />
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border border-[#dce2ec] bg-[#ffffff] p-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-[#0b192c]">
              Looking for a specific architectural specification?
            </h2>
            <p className="mt-1 text-sm text-[#4a586e]">
              Search across all categories or submit a custom project enquiry to
              our trade desk.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex shrink-0 items-center gap-2 bg-[#102a4c] px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#f7f8fa] transition-colors hover:bg-[#0a1d36]"
          >
            Search Full Catalogue
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
