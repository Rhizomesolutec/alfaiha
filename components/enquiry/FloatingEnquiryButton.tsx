"use client";

import React from "react";
import { ClipboardList, Check } from "lucide-react";
import { useEnquiryCart } from "./EnquiryProvider";

export function FloatingEnquiryButton() {
  const { totalItems, isHydrated, openDrawer, lastAddedItem } = useEnquiryCart();

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2.5">
      {lastAddedItem && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center gap-2 border border-[#1d3b2d] bg-[#1a1b18] px-4 py-2.5 text-xs text-[#f8f6f1] shadow-lg"
        >
          <Check className="h-3.5 w-3.5 text-[#9b7e58] shrink-0" />
          <span className="max-w-[240px] truncate">
            Added <strong className="font-medium">{lastAddedItem}</strong>
          </span>
        </div>
      )}

      <button
        type="button"
        onClick={openDrawer}
        aria-label={`Open enquiry cart with ${totalItems} items`}
        className="group inline-flex items-center gap-3 border border-[#1d3b2d] bg-[#1d3b2d] px-4 py-3 text-[#f8f6f1] shadow-lg transition-all hover:bg-[#142b20] cursor-pointer"
      >
        <ClipboardList className="h-4 w-4 text-[#f8f6f1]" />
        <span className="hidden sm:inline text-xs font-medium uppercase tracking-[0.14em]">
          Enquiry List
        </span>
        <span className="inline-flex min-w-6 h-6 items-center justify-center bg-[#f8f6f1] px-1.5 font-mono text-xs font-semibold text-[#1d3b2d]">
          {isHydrated ? totalItems : 0}
        </span>
      </button>
    </div>
  );
}
