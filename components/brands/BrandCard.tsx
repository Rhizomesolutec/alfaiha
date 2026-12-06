import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { BrandWithCount } from "@/lib/catalogue";

interface BrandCardProps {
  brand: BrandWithCount;
  className?: string;
}

function getBrandMonogram(name: string): string {
  const parts = name
    .replace(/[^a-zA-Z0-9\s]/g, "")
    .trim()
    .split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

export function BrandCard({ brand, className = "" }: BrandCardProps) {
  const monogram = getBrandMonogram(brand.name);

  return (
    <Link
      href={`/products?brand=${brand.slug}`}
      className={`group relative flex flex-col overflow-hidden border border-[#e6dfd6] bg-[#ffffff] shadow-[0_10px_30px_-20px_rgba(11,25,44,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-[#d96b27]/70 hover:shadow-[0_22px_44px_-20px_rgba(217,107,39,0.22)] ${className}`}
    >
      {/* Top Champagne-Ivory Emblem Showcase Band */}
      <div className="relative flex h-32 flex-col justify-between overflow-hidden border-b border-[#efe7dc] bg-gradient-to-br from-[#ffffff] via-[#fdf7f0] to-[#f6eadc] p-5">
        {/* Top fine copper-orange accent bar */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#d96b27]/55 to-transparent transition-all duration-300 group-hover:via-[#d96b27]"
        />

        {/* Oversized soft watermark monogram */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-4 right-2 select-none font-display text-[84px] font-semibold leading-none text-[#d96b27]/[0.09] transition-transform duration-500 group-hover:scale-105 group-hover:text-[#d96b27]/[0.14]"
        >
          {monogram}
        </span>

        {/* Top row: Origin tag */}
        <div className="relative z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#b85418]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d96b27]" />
            {brand.origin}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4a586e]/80">
            {String(brand.productCount).padStart(2, "0")}{" "}
            {brand.productCount === 1 ? "Item" : "Items"}
          </span>
        </div>

        {/* Centerpiece Luxury Emblem + Brand Name */}
        <div className="relative z-10 flex items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#d96b27]/40 bg-[#ffffff] font-mono text-xs font-semibold tracking-[0.14em] text-[#0b192c] shadow-xs transition-all duration-300 group-hover:border-[#d96b27] group-hover:bg-[#d96b27] group-hover:text-[#ffffff]">
            {monogram}
          </div>
          <h3 className="truncate font-display text-[26px] font-semibold leading-none tracking-tight text-[#0b192c] transition-colors group-hover:text-[#b85418]">
            {brand.name}
          </h3>
        </div>
      </div>

      {/* Bottom Pure-White Specification & Action Area */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <p className="line-clamp-2 text-xs leading-relaxed text-[#4a586e]">
          {brand.specialty}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-[#f1ece4] pt-3.5">
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#4a586e]">
            Official Collection
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0b192c] transition-colors group-hover:text-[#d96b27]">
            Explore
            <span className="flex h-6 w-6 items-center justify-center border border-[#e6dfd6] bg-[#faf7f2] text-[#d96b27] transition-all duration-300 group-hover:border-[#d96b27] group-hover:bg-[#d96b27] group-hover:text-[#ffffff]">
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}
