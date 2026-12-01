import React, { Suspense } from "react";
import type { Metadata } from "next";
import {
  getAllProducts,
  getCategoriesWithCounts,
  getAllBrands,
} from "@/lib/catalogue";
import { CatalogueBrowser } from "@/components/products/CatalogueBrowser";
import { CatalogueSkeleton } from "@/components/products/CatalogueSkeleton";

export const metadata: Metadata = {
  title: "Product Catalogue",
  description:
    "Browse ALFAIHA's building materials catalogue across sanitaryware, hardware, porcelain tiles, plumbing, electricals, power tools, and construction chemicals.",
};

export default function ProductsPage() {
  const products = getAllProducts();
  const categories = getCategoriesWithCounts();
  const brands = getAllBrands();

  return (
    <div className="bg-[#f8f6f1]">
      {/* Page Header */}
      <section className="border-b border-[#e2ddd3] bg-[#ffffff]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9b7e58]">
            ALFAIHA Digital Catalogue
          </p>
          <h1 className="mt-2 font-display text-3xl font-medium text-[#1a1b18] sm:text-5xl">
            Building Materials Catalogue
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#555650] sm:text-base">
            Filter by material category, partner brand, or technical
            specification. Add products to your enquiry list to request a
            tailored quotation without online checkout.
          </p>
        </div>
      </section>

      {/* Catalogue Browser */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
        <Suspense fallback={<CatalogueSkeleton />}>
          <CatalogueBrowser
            products={products}
            categories={categories}
            brands={brands}
          />
        </Suspense>
      </section>
    </div>
  );
}
