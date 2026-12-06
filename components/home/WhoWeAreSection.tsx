import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const WHO_WE_ARE_HIGHLIGHTS = [
  {
    label: "12 Material Divisions",
    detail: "Sanitaryware, ironmongery, tools, MEP & architectural finishes.",
  },
  {
    label: "Specification-First",
    detail: "Clear SKUs, technical datasheets, and coordinated finish palettes.",
  },
  {
    label: "Trade & Project Desk",
    detail: "Dedicated quotation and BOQ support for builders and designers.",
  },
];

export function WhoWeAreSection() {
  return (
    <section className="border-t border-[#dce2ec] bg-[#ffffff]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
        {/* Left: Editorial Architectural Photograph */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#dce2ec] bg-[#edf0f5]">
            <Image
              src="/images/hero-sanitaryware.webp"
              alt="ALFAIHA architectural building materials curation"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute bottom-4 left-4 border border-[#f7f8fa]/30 bg-[#0b192c]/80 px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#f7f8fa] backdrop-blur-xs">
              ALFAIHA · Trade &amp; Architectural Supply
            </div>
          </div>
        </div>

        {/* Right: Narrative & Architectural Highlights */}
        <div className="lg:col-span-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d96b27]">
            Who We Are?
          </p>
          <h2 className="mt-2 font-display text-3xl font-medium leading-tight text-[#0b192c] sm:text-4xl">
            A modern building materials partner built for lasting spaces.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#4a586e] sm:text-base">
            ALFAIHA brings together structural essentials and refined
            architectural finishes under one curated platform. Whether you are
            specifying concealed sanitaryware for a boutique villa, sourcing
            ironmongery and MEP components for a commercial tower, or equipping
            a contracting crew on site, our catalogue is structured for clarity
            and speed.
          </p>

          <dl className="mt-7 grid grid-cols-1 gap-4 border-y border-[#dce2ec] py-6 sm:grid-cols-3">
            {WHO_WE_ARE_HIGHLIGHTS.map((item) => (
              <div key={item.label}>
                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#102a4c]">
                  {item.label}
                </dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-[#4a586e]">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 bg-[#102a4c] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#f7f8fa] transition-colors hover:bg-[#0a1d36]"
            >
              More About ALFAIHA
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="text-xs font-medium uppercase tracking-[0.16em] text-[#102a4c] underline decoration-[#d96b27] underline-offset-8 hover:text-[#0a1d36]"
            >
              Visit Showroom
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
