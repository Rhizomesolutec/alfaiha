import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Layers,
  ShieldCheck,
  FileSpreadsheet,
  Truck,
} from "lucide-react";
import {
  getCategoriesWithCounts,
  getFeaturedProducts,
  getFeaturedBrandsWithCounts,
} from "@/lib/catalogue";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { WhoWeAreSection } from "@/components/home/WhoWeAreSection";
import { FaqSection } from "@/components/home/FaqSection";
import { InstagramShowcase } from "@/components/home/InstagramShowcase";
import { ReviewsShowcase } from "@/components/home/ReviewsShowcase";
import { CategoryCard } from "@/components/categories/CategoryCard";
import { ProductCard } from "@/components/products/ProductCard";
import { BrandCard } from "@/components/brands/BrandCard";

const WHY_CHOOSE_PILLARS = [
  {
    icon: Layers,
    number: "01",
    title: "Architectural Grade Selection",
    description:
      "Every division — from concealed sanitaryware and ironmongery to site tools and sealants — is curated for technical durability.",
  },
  {
    icon: FileSpreadsheet,
    number: "02",
    title: "Structured Quotation Workflow",
    description:
      "Compile products, finishes, and quantities into a single enquiry list and receive a clear, itemized trade or project quotation.",
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "Certified Material Standards",
    description:
      "Specification-ready materials aligned with EN, DIN, and ISO standards for residential villas, hospitality spaces, and commercial builds.",
  },
  {
    icon: Truck,
    number: "04",
    title: "Dedicated Project Coordination",
    description:
      "Direct support for contractors, architects, and procurement teams — from sample selection through scheduled site delivery.",
  },
];

export default function HomePage() {
  const allCategories = getCategoriesWithCounts();
  const featuredCategories = allCategories.slice(0, 8);
  const featuredProducts = getFeaturedProducts(12);
  const featuredBrands = getFeaturedBrandsWithCounts();

  return (
    <div className="bg-[#f7f8fa]">
      {/* ── HERO SECTION (3s SLIDING ARCHITECTURAL SHOWCASE) ──────────────── */}
      <HeroCarousel />

      {/* ── BROWSE BY CATEGORY ────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
        <div className="flex flex-col items-start justify-between gap-3 border-b border-[#dce2ec] pb-5 sm:flex-row sm:items-end sm:pb-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d96b27]">
              Material Divisions
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-medium text-[#0b192c] sm:mt-2 sm:text-4xl">
              Browse by Category
            </h2>
          </div>
          <div className="flex w-full items-center justify-between sm:w-auto sm:justify-end">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#4a586e] sm:hidden">
              Slide left →
            </span>
            <Link
              href="/categories"
              className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[#102a4c] hover:underline"
            >
              All {allCategories.length} Categories
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Single-line horizontal swipe rail on mobile; responsive grid on sm+ */}
        <div className="-mx-4 mt-7 flex flex-nowrap gap-4 overflow-x-auto px-4 pb-2 snap-x snap-mandatory no-scrollbar sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {featuredCategories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              className="w-[76vw] max-w-[290px] shrink-0 snap-start sm:w-auto sm:max-w-none"
            />
          ))}
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ─────────────────────────────────────────────── */}
      <section className="border-y border-[#dce2ec] bg-[#ffffff]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
          <div className="flex flex-col items-start justify-between gap-3 border-b border-[#dce2ec] pb-5 sm:flex-row sm:items-end sm:pb-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d96b27]">
                Selected Specifications
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-medium text-[#0b192c] sm:mt-2 sm:text-4xl">
                Featured Products
              </h2>
            </div>
            <div className="flex w-full items-center justify-between sm:w-auto sm:justify-end">
              <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#4a586e] sm:hidden">
                Slide left →
              </span>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[#102a4c] hover:underline"
              >
                Browse Full Catalogue
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Single-line horizontal swipe rail on mobile; responsive grid on sm+ */}
          <div className="-mx-4 mt-7 flex flex-nowrap gap-4 overflow-x-auto px-4 pb-2 snap-x snap-mandatory no-scrollbar sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                className="w-[82vw] max-w-[310px] shrink-0 snap-start sm:w-auto sm:max-w-none"
              />
            ))}
          </div>

          <p className="mt-7 text-xs leading-relaxed text-[#4a586e] sm:mt-8">
            Note: Featured items represent demonstration catalogue entries
            prepared for the ALFAIHA digital platform. Add any item to your
            enquiry list to request live availability and project pricing.
          </p>
        </div>
      </section>

      {/* ── POPULAR BRANDS (LUXURY EDITORIAL GALLERY) ─────────────────────── */}
      <section className="border-y border-[#e6dfd6] bg-[#faf8f5]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
          <div className="flex flex-col items-start justify-between gap-3 border-b border-[#e6dfd6] pb-5 sm:flex-row sm:items-end sm:pb-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#d96b27]">
                Specification Partners
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-medium text-[#0b192c] sm:mt-2 sm:text-4xl">
                Popular Brands
              </h2>
            </div>
            <div className="flex w-full items-center justify-between sm:w-auto sm:justify-end">
              <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#4a586e] sm:hidden">
                Slide left →
              </span>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[#0b192c] hover:text-[#d96b27] transition-colors"
              >
                Filter by Brand
                <ArrowUpRight className="h-4 w-4 text-[#d96b27]" />
              </Link>
            </div>
          </div>

          {/* Single-line horizontal swipe rail on mobile; 4-col luxury gallery grid on desktop */}
          <div className="-mx-4 mt-7 flex flex-nowrap gap-4 overflow-x-auto px-4 pb-2 snap-x snap-mandatory no-scrollbar sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
            {featuredBrands.map((brand) => (
              <BrandCard
                key={brand.id}
                brand={brand}
                className="w-[78vw] max-w-[295px] shrink-0 snap-start sm:w-auto sm:max-w-none"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE ALFAIHA ────────────────────────────────────────────── */}
      <section className="border-y border-[#dce2ec] bg-[#edf0f5]/60">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d96b27]">
                The ALFAIHA Standard
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-medium text-[#0b192c] sm:mt-2 sm:text-4xl">
                Why Choose ALFAIHA
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4a586e]">
                Built for architects, contractors, and property developers who
                value precision, consistent specifications, and responsive trade
                supply.
              </p>
            </div>
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#4a586e] sm:hidden">
              Slide left →
            </span>
          </div>

          <div className="-mx-4 mt-8 flex flex-nowrap gap-4 overflow-x-auto px-4 pb-2 snap-x snap-mandatory no-scrollbar sm:mx-0 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
            {WHY_CHOOSE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="group relative flex w-[80vw] max-w-[300px] shrink-0 snap-start flex-col border border-[#dce2ec] bg-[#ffffff] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#102a4c]/50 hover:shadow-[0_14px_34px_-18px_rgba(11,25,44,0.18)] sm:w-auto sm:max-w-none sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center border border-[#dce2ec] bg-[#f7f8fa] text-[#102a4c] transition-colors group-hover:border-[#102a4c] group-hover:bg-[#102a4c] group-hover:text-[#f7f8fa]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-medium text-[#d96b27]">
                      {pillar.number}
                    </span>
                  </div>
                  <h3 className="mt-6 text-base font-semibold text-[#0b192c]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4a586e]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── WHO WE ARE? ───────────────────────────────────────────────────── */}
      <WhoWeAreSection />

      {/* ── CLIENT REVIEWS SHOWCASE (SINGLE-LINE LEFT SCROLL) ─────────────── */}
      <ReviewsShowcase />

      {/* ── INSTAGRAM SHOWCASE (SINGLE-LINE LEFT SCROLL) ──────────────────── */}
      <InstagramShowcase />

      {/* ── EVERYTHING YOU NEED TO KNOW ABOUT ALFAIHA (FAQ) ───────────────── */}
      <FaqSection />

      {/* ── BUSINESS ENQUIRY / QUOTATION CTA ──────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
        <div className="relative overflow-hidden border border-[#102a4c] bg-[#0b192c] px-5 py-10 text-[#f7f8fa] sm:px-12 sm:py-14 lg:flex lg:items-center lg:justify-between lg:py-16">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#102a4c] via-[#d96b27] to-[#102a4c]"
          />
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d96b27]">
              Trade &amp; Project Quotations
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-medium leading-tight sm:mt-3 sm:text-4xl">
              Sourcing materials for a residential or commercial project?
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-[#f7f8fa]/80 sm:mt-4 sm:text-base">
              Submit your Bill of Quantities or build an enquiry list directly
              from our catalogue. Our trade desk prepares tailored quotations
              with specification confirmation and delivery scheduling.
            </p>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-3.5 lg:mt-0 lg:shrink-0">
            <Link
              href="/enquiry"
              className="inline-flex items-center justify-center gap-2 bg-[#d96b27] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#ffffff] transition-colors hover:bg-[#b85418]"
            >
              Request Quotation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border border-[#f7f8fa]/35 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#f7f8fa] transition-colors hover:border-[#f7f8fa] hover:bg-[#f7f8fa]/10"
            >
              Contact Trade Desk
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
