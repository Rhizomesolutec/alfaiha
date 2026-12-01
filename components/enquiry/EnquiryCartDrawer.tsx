"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Plus, Minus, Trash2, ArrowRight, ClipboardList } from "lucide-react";
import { useEnquiryCart } from "./EnquiryProvider";

export function EnquiryCartDrawer() {
  const {
    items,
    totalItems,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearCart,
  } = useEnquiryCart();

  // Close drawer on Escape key
  useEffect(() => {
    if (!isDrawerOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Enquiry Cart"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#1a1b18]/45 backdrop-blur-[2px] transition-opacity"
        onClick={closeDrawer}
      />

      {/* Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#ffffff] shadow-2xl border-l border-[#e2ddd3]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#e2ddd3] px-6 py-5">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#9b7e58]">
              Quotation List
            </p>
            <h2 className="mt-0.5 text-lg font-semibold text-[#1a1b18]">
              Enquiry Cart ({totalItems})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close enquiry cart"
            className="inline-flex h-9 w-9 items-center justify-center border border-[#e2ddd3] text-[#1a1b18] transition-colors hover:bg-[#f8f6f1] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="mb-4 flex h-14 w-14 items-center justify-center border border-[#e2ddd3] bg-[#f8f6f1] text-[#555650]">
                <ClipboardList className="h-6 w-6" />
              </div>
              <h3 className="text-base font-medium text-[#1a1b18]">
                Your enquiry list is empty
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[#555650]">
                Browse our building materials catalogue and add items to request a
                tailored project quotation.
              </p>
              <Link
                href="/products"
                onClick={closeDrawer}
                className="mt-6 inline-flex items-center gap-2 bg-[#1d3b2d] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#f8f6f1] transition-colors hover:bg-[#142b20]"
              >
                Explore Products
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#e2ddd3]">
              {items.map((item) => (
                <li key={item.key} className="py-4 first:pt-0">
                  <div className="flex gap-4">
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={closeDrawer}
                      className="relative h-20 w-20 shrink-0 overflow-hidden border border-[#e2ddd3] bg-[#efece4]"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#9b7e58]">
                            {item.brand}
                          </p>
                          <Link
                            href={`/products/${item.slug}`}
                            onClick={closeDrawer}
                            className="mt-0.5 block truncate text-sm font-medium text-[#1a1b18] hover:text-[#1d3b2d]"
                          >
                            {item.name}
                          </Link>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="p-1 text-[#555650] transition-colors hover:text-[#1a1b18] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      {item.variantLabel && (
                        <p className="mt-1 text-xs text-[#555650] truncate">
                          {item.variantLabel}
                        </p>
                      )}

                      <p className="mt-1 font-mono text-[11px] text-[#555650]">
                        SKU: {item.sku}
                      </p>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#e2ddd3] bg-[#f8f6f1]">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            className="flex h-7 w-7 items-center justify-center text-[#1a1b18] transition-colors hover:bg-[#efece4] cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-8 px-2 text-center font-mono text-xs font-medium text-[#1a1b18]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="flex h-7 w-7 items-center justify-center text-[#1a1b18] transition-colors hover:bg-[#efece4] cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="text-xs font-medium text-[#1d3b2d]">
                          {item.priceLabel}
                        </span>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#e2ddd3] bg-[#f8f6f1] px-6 py-5">
            <div className="mb-4 flex items-center justify-between text-xs text-[#555650]">
              <span>
                {items.length} product{items.length === 1 ? "" : "s"} ·{" "}
                {totalItems} total unit{totalItems === 1 ? "" : "s"}
              </span>
              <button
                type="button"
                onClick={clearCart}
                className="underline underline-offset-2 hover:text-[#1a1b18] cursor-pointer"
              >
                Clear list
              </button>
            </div>

            <Link
              href="/enquiry"
              onClick={closeDrawer}
              className="flex w-full items-center justify-center gap-2 bg-[#1d3b2d] px-5 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#f8f6f1] transition-colors hover:bg-[#142b20]"
            >
              Proceed to Request Quotation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="mt-2.5 text-center text-[11px] text-[#555650]">
              No payment required. Receive a tailored trade or retail quote.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
