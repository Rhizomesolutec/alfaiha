import React from "react";
import type { Metadata } from "next";
import { QuotationFormView } from "@/components/enquiry/QuotationFormView";

export const metadata: Metadata = {
  title: "Request Quotation",
  description:
    "Review your selected building materials and submit a tailored quotation request to the ALFAIHA trade desk.",
};

export default function EnquiryPage() {
  return (
    <div className="bg-[#f7f8fa]">
      <section className="border-b border-[#dce2ec] bg-[#ffffff]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d96b27]">
            Trade &amp; Retail Quotation Desk
          </p>
          <h1 className="mt-2 font-display text-3xl font-medium text-[#0b192c] sm:text-5xl">
            Request a Quotation
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4a586e] sm:text-base">
            Review your selected materials, adjust quantities, and enter your
            contact details below. Our team will confirm availability, technical
            specifications, and project pricing.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
        <QuotationFormView />
      </section>
    </div>
  );
}
