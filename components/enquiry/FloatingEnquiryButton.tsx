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
          className="flex items-center gap-2 border border-[#102a4c] bg-[#0b192c] px-4 py-2.5 text-xs text-[#f7f8fa] shadow-lg"
        >
          <Check className="h-3.5 w-3.5 text-[#d96b27] shrink-0" />
          <span className="max-w-[240px] truncate">
            Added <strong className="font-medium">{lastAddedItem}</strong>
          </span>
        </div>
      )}

      <button
        type="button"
        onClick={openDrawer}
        aria-label={`Open enquiry cart with ${totalItems} items`}
        className="group inline-flex items-center gap-3 border border-[#102a4c] bg-[#0b192c] px-4 py-3 text-[#f7f8fa] shadow-[0_14px_30px_-10px_rgba(11,25,44,0.45)] transition-all hover:bg-[#102a4c] cursor-pointer"
      >
        <ClipboardList className="h-4 w-4 text-[#d96b27]" />
        <span className="hidden sm:inline text-xs font-medium uppercase tracking-[0.14em]">
          Enquiry List
        </span>
        <span className="inline-flex min-w-6 h-6 items-center justify-center bg-[#d96b27] px-1.5 font-mono text-xs font-semibold text-[#ffffff]">
          {isHydrated ? totalItems : 0}
        </span>
      </button>
    </div>
  );
}
