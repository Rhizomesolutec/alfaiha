import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Building2, Compass, Layers, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "About ALFAIHA",
  description:
    "Learn about ALFAIHA's architectural building materials catalogue, trade supply philosophy, and commitment to specification quality.",
};

const PRINCIPLES = [
  {
    icon: Compass,
    title: "Specification Clarity",
    description:
      "Clear technical data, finish options, and SKU references so architects and contractors can specify materials with confidence.",
  },
  {
    icon: Layers,
    title: "Cohesive Material Palette",
    description:
      "From concealed plumbing infrastructure to PVD bronze hardware and honed porcelain slabs, our divisions are curated to work together.",
  },
  {
    icon: Building2,
    title: "Built for Projects & Retail",
    description:
      "Whether sourcing for a private residence renovation or a multi-unit commercial build, our quotation workflow scales effortlessly.",
  },
  {
    icon: ShieldCheck,
    title: "Dependable Trade Support",
    description:
      "Direct communication with knowledgeable material specialists rather than anonymous checkout carts.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#f7f8fa]">
      {/* Header */}
      <section className="border-b border-[#dce2ec] bg-[#ffffff]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d96b27]">
              About ALFAIHA
            </p>
            <h1 className="mt-3 font-display text-4xl font-medium leading-tight text-[#0b192c] sm:text-5xl">
              Architectural materials curated for enduring spaces.
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-[#4a586e] sm:text-base">
              ALFAIHA is a modern building materials supplier focused on
              bringing together essential construction systems and refined
              architectural finishes under one structured catalogue.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#4a586e] sm:text-base">
              We partner with builders, interior studios, MEP contractors, and
              homeowners — simplifying product discovery, technical comparison,
              and project quotation across ten core material divisions.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-[#102a4c] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#f7f8fa] transition-colors hover:bg-[#0a1d36]"
              >
                Explore Catalogue
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-[#dce2ec] bg-[#f7f8fa] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#0b192c] transition-colors hover:border-[#0b192c]"
              >
                Contact Trade Desk
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#dce2ec] bg-[#edf0f5]">
              <Image
                src="/images/hero-architecture.webp"
                alt="ALFAIHA architectural showroom"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d96b27]">
            Our Approach
          </p>
          <h2 className="mt-2 font-display text-3xl font-medium text-[#0b192c] sm:text-4xl">
            How we support every stage of construction
          </h2>
        </div>

        <div className="-mx-4 mt-8 flex flex-nowrap gap-4 overflow-x-auto px-4 pb-2 snap-x snap-mandatory no-scrollbar sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {PRINCIPLES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="w-[80vw] max-w-[300px] shrink-0 snap-start border border-[#dce2ec] bg-[#ffffff] p-6 sm:w-auto sm:max-w-none sm:p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center border border-[#dce2ec] bg-[#f7f8fa] text-[#102a4c]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-[#0b192c]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4a586e]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
