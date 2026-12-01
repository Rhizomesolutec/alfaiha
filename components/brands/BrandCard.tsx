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
      className={`group relative flex flex-col justify-between overflow-hidden border border-[#e2ddd3] bg-[#ffffff] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1d3b2d]/60 hover:shadow-[0_14px_34px_-18px_rgba(26,27,24,0.22)] ${className}`}
    >
      {/* Top architectural bronze-to-green hairline accent */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] bg-[#e2ddd3] transition-colors duration-300 group-hover:bg-[#1d3b2d]"
      />

      {/* Header: Monogram Crest + Origin Tag */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-11 w-11 items-center justify-center border border-[#e2ddd3] bg-[#f8f6f1] font-mono text-xs font-semibold tracking-[0.14em] text-[#1d3b2d] transition-colors duration-300 group-hover:border-[#1d3b2d] group-hover:bg-[#1d3b2d] group-hover:text-[#f8f6f1]">
          {monogram}
        </div>
        <span className="border border-[#e2ddd3] bg-[#f8f6f1] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#9b7e58]">
          {brand.origin}
        </span>
      </div>

      {/* Brand Wordmark & Specialty */}
      <div className="mt-6">
        <h3 className="font-display text-[26px] font-semibold leading-tight tracking-tight text-[#1a1b18] transition-colors group-hover:text-[#1d3b2d]">
          {brand.name}
        </h3>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#555650]">
          {brand.specialty}
        </p>
      </div>

      {/* Architectural Footer Row */}
      <div className="mt-6 flex items-center justify-between border-t border-[#efece4] pt-4">
        <span className="font-mono text-[11px] font-medium text-[#555650]">
          {brand.productCount}{" "}
          {brand.productCount === 1 ? "Product" : "Products"}
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1d3b2d]">
          Explore
          <ArrowUpRight className="h-3.5 w-3.5 text-[#9b7e58] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
