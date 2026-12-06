"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Check, ArrowUpRight } from "lucide-react";
import type { Product } from "@/types/catalogue";
import { useEnquiryCart } from "@/components/enquiry/EnquiryProvider";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className = "" }: ProductCardProps) {
  const { addItem, isInCart, isHydrated } = useEnquiryCart();
  const defaultVariant = product.variants[0];
  const inCart = isHydrated && isInCart(product.id, defaultVariant?.id);

  const handleAdd = () => {
    addItem({
      product,
      variant: defaultVariant,
      quantity: 1,
    });
  };

  return (
    <article
      className={`group flex flex-col overflow-hidden border border-[#dce2ec] bg-[#ffffff] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#102a4c]/50 hover:shadow-[0_14px_34px_-18px_rgba(11,25,44,0.2)] ${className}`}
    >
      {/* Image */}
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#edf0f5] block"
      >
        <Image
          src={product.images[0] ?? "/images/hero-architecture.webp"}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          <span className="border border-[#dce2ec] bg-[#f7f8fa]/95 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#0b192c] backdrop-blur-xs">
            {product.category}
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="font-semibold uppercase tracking-[0.14em] text-[#d96b27]">
            {product.brand}
          </span>
          <span className="font-mono text-[#4a586e]">{product.sku}</span>
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="mt-2 line-clamp-2 text-[15px] font-semibold leading-snug text-[#0b192c] transition-colors group-hover:text-[#102a4c]"
        >
          {product.name}
        </Link>

        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#4a586e]">
          {product.shortDescription}
        </p>

        {/* Key Specifications Preview */}
        {product.specifications.length > 0 && (
          <dl className="mt-4 space-y-1.5 border-t border-[#edf0f5] pt-3 text-[11px]">
            {product.specifications.slice(0, 2).map((spec) => (
              <div
                key={spec.label}
                className="flex items-baseline justify-between gap-3"
              >
                <dt className="text-[#4a586e] shrink-0">{spec.label}</dt>
                <dd className="truncate text-right font-medium text-[#0b192c]">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {/* Footer Actions */}
        <div className="mt-auto pt-5">
          <div className="mb-3 flex items-center justify-between border-t border-[#edf0f5] pt-3">
            <span className="text-xs font-semibold tracking-wide text-[#102a4c]">
              {product.priceLabel}
            </span>
            <span className="text-[11px] text-[#4a586e]">
              {product.availability}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleAdd}
              className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-[11px] font-medium uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                inCart
                  ? "border border-[#102a4c] bg-[#102a4c]/10 text-[#102a4c] hover:bg-[#102a4c] hover:text-[#f7f8fa]"
                  : "bg-[#102a4c] text-[#f7f8fa] hover:bg-[#0a1d36]"
              }`}
            >
              {inCart ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Add More
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" />
                  Enquire
                </>
              )}
            </button>

            <Link
              href={`/products/${product.slug}`}
              className="inline-flex items-center justify-center gap-1 border border-[#dce2ec] bg-[#f7f8fa] px-3 py-2.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#0b192c] transition-colors hover:border-[#0b192c]"
            >
              Details
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
