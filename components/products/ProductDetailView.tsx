"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Plus,
  Minus,
  ClipboardList,
  Check,
  ArrowRight,
  Info,
} from "lucide-react";
import type { Product } from "@/types/catalogue";
import { useEnquiryCart } from "@/components/enquiry/EnquiryProvider";

interface ProductDetailViewProps {
  product: Product;
}

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const { addItem, isInCart, isHydrated } = useEnquiryCart();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0]?.id ?? ""
  );
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const selectedVariant = product.variants.find(
    (v) => v.id === selectedVariantId
  );
  const displaySku = selectedVariant
    ? `${product.sku}-${selectedVariant.skuSuffix}`
    : product.sku;
  const alreadyInCart =
    isHydrated && isInCart(product.id, selectedVariant?.id);

  const handleAddToEnquiry = () => {
    addItem({
      product,
      variant: selectedVariant,
      quantity,
      openDrawer: true,
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
      {/* Left: Image Gallery */}
      <div className="lg:col-span-6">
        <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#dce2ec] bg-[#edf0f5]">
          <Image
            src={
              product.images[selectedImageIndex] ??
              product.images[0] ??
              "/images/hero-architecture.webp"
            }
            alt={product.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {product.images.length > 1 && (
          <div className="mt-4 grid grid-cols-4 gap-3">
            {product.images.map((img, idx) => (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => setSelectedImageIndex(idx)}
                aria-label={`View image ${idx + 1} of ${product.name}`}
                className={`relative aspect-[4/3] overflow-hidden border bg-[#edf0f5] transition-all cursor-pointer ${
                  selectedImageIndex === idx
                    ? "border-[#102a4c] ring-1 ring-[#102a4c]"
                    : "border-[#dce2ec] opacity-75 hover:opacity-100"
                }`}
              >
                <Image
                  src={img}
                  alt={`${product.name} view ${idx + 1}`}
                  fill
                  sizes="150px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}

        {/* Sample data notice */}
        {product.isSampleData && (
          <div className="mt-6 flex items-start gap-3 border border-[#dce2ec] bg-[#ffffff] p-4 text-xs text-[#4a586e]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#d96b27]" />
            <p className="leading-relaxed">
              <strong className="font-medium text-[#0b192c]">
                Demonstration Catalogue Item:
              </strong>{" "}
              Technical specifications, finishes, and lead times are confirmed
              by the ALFAIHA trade desk upon quotation request.
            </p>
          </div>
        )}
      </div>

      {/* Right: Product Info & Enquiry Controls */}
      <div className="lg:col-span-6">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <Link
            href={`/categories/${product.categorySlug}`}
            className="border border-[#dce2ec] bg-[#ffffff] px-2.5 py-1 font-medium uppercase tracking-[0.14em] text-[#0b192c] hover:border-[#102a4c]"
          >
            {product.category}
          </Link>
          <span className="font-medium uppercase tracking-[0.16em] text-[#d96b27]">
            {product.brand}
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-medium tracking-tight text-[#0b192c] sm:text-4xl">
          {product.name}
        </h1>

        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#4a586e]">
          <span className="font-mono">
            SKU: <strong className="text-[#0b192c]">{displaySku}</strong>
          </span>
          <span className="text-[#dce2ec]">|</span>
          <span>Status: {product.availability}</span>
          {product.unit && (
            <>
              <span className="text-[#dce2ec]">|</span>
              <span>Supply Unit: {product.unit}</span>
            </>
          )}
        </div>

        {/* Price / Quote Row */}
        <div className="mt-6 border-y border-[#dce2ec] py-5">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#4a586e]">
            Pricing &amp; Trade Quotation
          </p>
          <p className="mt-1 text-xl font-semibold text-[#102a4c]">
            {product.priceLabel}
          </p>
          <p className="mt-1 text-xs text-[#4a586e]">
            Project and volume pricing available via our quotation desk.
          </p>
        </div>

        {/* Description */}
        <p className="mt-6 text-sm leading-relaxed text-[#4a586e]">
          {product.description}
        </p>

        {/* Variants Selector */}
        {product.variants.length > 0 && (
          <div className="mt-7">
            <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0b192c]">
              Available Variants
            </label>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {product.variants.map((variant) => {
                const selected = variant.id === selectedVariantId;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    className={`border px-3.5 py-3 text-left text-xs transition-colors cursor-pointer ${
                      selected
                        ? "border-[#102a4c] bg-[#102a4c]/5 font-medium text-[#0b192c]"
                        : "border-[#dce2ec] bg-[#ffffff] text-[#4a586e] hover:border-[#c2ccdc] hover:text-[#0b192c]"
                    }`}
                  >
                    <span className="block">{variant.label}</span>
                    <span className="mt-1 block font-mono text-[10px] opacity-70">
                      {product.sku}-{variant.skuSuffix}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Quantity & Add to Enquiry Cart */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-stretch">
          <div className="inline-flex items-center justify-between border border-[#dce2ec] bg-[#ffffff] sm:w-36">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="flex h-12 w-11 items-center justify-center text-[#0b192c] transition-colors hover:bg-[#edf0f5] cursor-pointer"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="font-mono text-sm font-semibold text-[#0b192c]">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Increase quantity"
              className="flex h-12 w-11 items-center justify-center text-[#0b192c] transition-colors hover:bg-[#edf0f5] cursor-pointer"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAddToEnquiry}
            className="flex flex-1 items-center justify-center gap-2.5 bg-[#102a4c] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#f7f8fa] transition-colors hover:bg-[#0a1d36] cursor-pointer"
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" />
                Added to Enquiry Cart
              </>
            ) : (
              <>
                <ClipboardList className="h-4 w-4" />
                {alreadyInCart ? "Add Additional Quantity" : "Add to Enquiry Cart"}
              </>
            )}
          </button>
        </div>

        <div className="mt-3">
          <Link
            href="/enquiry"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#102a4c] hover:underline"
          >
            Go directly to Request Quotation
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Technical Specifications Table */}
        <div className="mt-10 border border-[#dce2ec] bg-[#ffffff]">
          <div className="border-b border-[#dce2ec] bg-[#f7f8fa] px-5 py-3.5">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0b192c]">
              Technical Specifications
            </h2>
          </div>
          <dl className="divide-y divide-[#edf0f5]">
            {product.specifications.map((spec) => (
              <div
                key={spec.label}
                className="grid grid-cols-1 gap-1 px-5 py-3 text-sm sm:grid-cols-12 sm:gap-4"
              >
                <dt className="text-[#4a586e] sm:col-span-5">{spec.label}</dt>
                <dd className="font-medium text-[#0b192c] sm:col-span-7">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
