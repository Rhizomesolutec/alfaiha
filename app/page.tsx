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
    <div className="bg-[#f8f6f1]">
      {/* ── HERO SECTION (3s SLIDING ARCHITECTURAL SHOWCASE) ──────────────── */}
      <HeroCarousel />

      {/* ── BROWSE BY CATEGORY ────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
        <div className="flex flex-col items-start justify-between gap-3 border-b border-[#e2ddd3] pb-5 sm:flex-row sm:items-end sm:pb-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9b7e58]">
              Material Divisions
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-medium text-[#1a1b18] sm:mt-2 sm:text-4xl">
              Browse by Category
            </h2>
          </div>
          <div className="flex w-full items-center justify-between sm:w-auto sm:justify-end">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#555650] sm:hidden">
              Slide left →
            </span>
            <Link
              href="/categories"
              className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[#1d3b2d] hover:underline"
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
      <section className="border-y border-[#e2ddd3] bg-[#ffffff]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
          <div className="flex flex-col items-start justify-between gap-3 border-b border-[#e2ddd3] pb-5 sm:flex-row sm:items-end sm:pb-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9b7e58]">
                Selected Specifications
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-medium text-[#1a1b18] sm:mt-2 sm:text-4xl">
                Featured Products
              </h2>
            </div>
            <div className="flex w-full items-center justify-between sm:w-auto sm:justify-end">
              <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#555650] sm:hidden">
                Slide left →
              </span>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[#1d3b2d] hover:underline"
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

          <p className="mt-7 text-xs leading-relaxed text-[#555650] sm:mt-8">
            Note: Featured items represent demonstration catalogue entries
            prepared for the ALFAIHA digital platform. Add any item to your
            enquiry list to request live availability and project pricing.
          </p>
        </div>
      </section>

      {/* ── POPULAR BRANDS (PREMIUM ARCHITECTURAL SHOWCASE) ───────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
        <div className="flex flex-col items-start justify-between gap-3 border-b border-[#e2ddd3] pb-5 sm:flex-row sm:items-end sm:pb-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9b7e58]">
              Specification Partners
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-medium text-[#1a1b18] sm:mt-2 sm:text-4xl">
              Popular Brands
            </h2>
          </div>
          <div className="flex w-full items-center justify-between sm:w-auto sm:justify-end">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#555650] sm:hidden">
              Slide left →
            </span>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[#1d3b2d] hover:underline"
            >
              Filter by Brand
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Single-line horizontal swipe rail on mobile; 4-col premium grid on desktop */}
        <div className="-mx-4 mt-7 flex flex-nowrap gap-4 overflow-x-auto px-4 pb-2 snap-x snap-mandatory no-scrollbar sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {featuredBrands.map((brand) => (
            <BrandCard
              key={brand.id}
              brand={brand}
              className="w-[74vw] max-w-[275px] shrink-0 snap-start sm:w-auto sm:max-w-none"
            />
          ))}
        </div>
      </section>

      {/* ── WHY CHOOSE ALFAIHA ────────────────────────────────────────────── */}
      <section className="border-y border-[#e2ddd3] bg-[#efece4]/60">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9b7e58]">
                The ALFAIHA Standard
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-medium text-[#1a1b18] sm:mt-2 sm:text-4xl">
                Why Choose ALFAIHA
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#555650]">
                Built for architects, contractors, and property developers who
                value precision, consistent specifications, and responsive trade
                supply.
              </p>
            </div>
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#555650] sm:hidden">
              Slide left →
            </span>
          </div>

          <div className="-mx-4 mt-8 flex flex-nowrap gap-4 overflow-x-auto px-4 pb-2 snap-x snap-mandatory no-scrollbar sm:mx-0 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
            {WHY_CHOOSE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="group relative flex w-[80vw] max-w-[300px] shrink-0 snap-start flex-col border border-[#e2ddd3] bg-[#ffffff] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1d3b2d]/50 hover:shadow-[0_14px_34px_-18px_rgba(26,27,24,0.18)] sm:w-auto sm:max-w-none sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center border border-[#e2ddd3] bg-[#f8f6f1] text-[#1d3b2d] transition-colors group-hover:border-[#1d3b2d] group-hover:bg-[#1d3b2d] group-hover:text-[#f8f6f1]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-medium text-[#9b7e58]">
                      {pillar.number}
                    </span>
                  </div>
                  <h3 className="mt-6 text-base font-semibold text-[#1a1b18]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#555650]">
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
        <div className="border border-[#1d3b2d] bg-[#1d3b2d] px-5 py-10 text-[#f8f6f1] sm:px-12 sm:py-14 lg:flex lg:items-center lg:justify-between lg:py-16">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9b7e58]">
              Trade &amp; Project Quotations
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-medium leading-tight sm:mt-3 sm:text-4xl">
              Sourcing materials for a residential or commercial project?
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-[#f8f6f1]/80 sm:mt-4 sm:text-base">
              Submit your Bill of Quantities or build an enquiry list directly
              from our catalogue. Our trade desk prepares tailored quotations
              with specification confirmation and delivery scheduling.
            </p>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-3.5 lg:mt-0 lg:shrink-0">
            <Link
              href="/enquiry"
              className="inline-flex items-center justify-center gap-2 bg-[#f8f6f1] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#1d3b2d] transition-colors hover:bg-[#efece4]"
            >
              Request Quotation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border border-[#f8f6f1]/35 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#f8f6f1] transition-colors hover:border-[#f8f6f1]"
            >
              Contact Trade Desk
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
