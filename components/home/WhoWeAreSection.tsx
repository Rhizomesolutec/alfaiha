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
    <section className="border-t border-[#e2ddd3] bg-[#ffffff]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
        {/* Left: Editorial Architectural Photograph */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#e2ddd3] bg-[#efece4]">
            <Image
              src="/images/hero-sanitaryware.jpg"
              alt="ALFAIHA architectural building materials curation"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute bottom-4 left-4 border border-[#f8f6f1]/30 bg-[#1a1b18]/80 px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#f8f6f1] backdrop-blur-xs">
              ALFAIHA · Trade &amp; Architectural Supply
            </div>
          </div>
        </div>

        {/* Right: Narrative & Architectural Highlights */}
        <div className="lg:col-span-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9b7e58]">
            Who We Are?
          </p>
          <h2 className="mt-2 font-display text-3xl font-medium leading-tight text-[#1a1b18] sm:text-4xl">
            A modern building materials partner built for lasting spaces.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#555650] sm:text-base">
            ALFAIHA brings together structural essentials and refined
            architectural finishes under one curated platform. Whether you are
            specifying concealed sanitaryware for a boutique villa, sourcing
            ironmongery and MEP components for a commercial tower, or equipping
            a contracting crew on site, our catalogue is structured for clarity
            and speed.
          </p>

          <dl className="mt-7 grid grid-cols-1 gap-4 border-y border-[#e2ddd3] py-6 sm:grid-cols-3">
            {WHO_WE_ARE_HIGHLIGHTS.map((item) => (
              <div key={item.label}>
                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1d3b2d]">
                  {item.label}
                </dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-[#555650]">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 bg-[#1d3b2d] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#f8f6f1] transition-colors hover:bg-[#142b20]"
            >
              More About ALFAIHA
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="text-xs font-medium uppercase tracking-[0.16em] text-[#1d3b2d] underline decoration-[#9b7e58] underline-offset-8 hover:text-[#142b20]"
            >
              Visit Showroom
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
