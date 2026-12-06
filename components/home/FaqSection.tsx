"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Minus, ArrowRight } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How does the ALFAIHA product enquiry and quotation process work?",
    answer:
      "Browse any category or product in our digital catalogue, select your preferred finish or variant, and add items to your Enquiry Cart. Once your list is ready, open the Request Quotation page, enter your contact and project details, and submit or share directly with our trade desk via WhatsApp for an itemized quote.",
  },
  {
    question: "Do I need to pay online to submit a material enquiry?",
    answer:
      "No. ALFAIHA operates as a specification and quotation platform with zero mandatory online payment. You only receive confirmed pricing, lead times, and availability directly from our trade desk before placing any order.",
  },
  {
    question: "Can contractors and architects request bulk or BOQ project pricing?",
    answer:
      "Yes. Contractors, interior design studios, and developers can submit full Bills of Quantities (BOQ), architectural finish schedules, or multi-item enquiry lists to receive dedicated trade pricing and phased delivery coordination.",
  },
  {
    question: "Are technical specifications and standards provided for project submittals?",
    answer:
      "Every product in our catalogue lists core technical specifications, SKU references, and applicable EN, DIN, or ISO classifications. Complete datasheets and material submittal packages are provided upon quotation request.",
  },
  {
    question: "Can I view material finishes or request samples before ordering?",
    answer:
      "Yes. You can schedule a showroom visit or request finish samples — including PVD bronze brassware, porcelain slabs, and architectural ironmongery — through our trade desk prior to final project sign-off.",
  },
  {
    question: "What product categories does ALFAIHA supply?",
    answer:
      "ALFAIHA covers 12 core building material divisions: Sanitaryware, Ironmongery, Hardware, Hand & Site Tools, Power Tools, Electricals, Plumbing, Chemicals & Tapes, Tiles & Flooring, Paints & Accessories, Bathroom Accessories, and Safety Equipment.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-t border-[#dce2ec] bg-[#f7f8fa]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Header Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d96b27]">
                Everything You Need to Know About
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium leading-tight text-[#0b192c] sm:text-4xl">
                Everything You Need to Know About ALFAIHA
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4a586e]">
                Clear answers on our quotation workflow, project supply,
                technical submittals, and showroom consultations.
              </p>

              <div className="mt-7 border border-[#dce2ec] bg-[#ffffff] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0b192c]">
                  Need project-specific guidance?
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#4a586e]">
                  Our trade specialists can assist with custom material sourcing
                  and BOQ quotations.
                </p>
                <Link
                  href="/enquiry"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#102a4c] hover:underline"
                >
                  Submit a Quotation Enquiry
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Accordion Column */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#dce2ec] border border-[#dce2ec] bg-[#ffffff]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.question} className="transition-colors">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-[#f7f8fa]/70 sm:px-6 cursor-pointer"
                    >
                      <span className="text-sm font-semibold leading-snug text-[#0b192c] sm:text-[15px]">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-7 w-7 shrink-0 items-center justify-center border transition-colors ${
                          isOpen
                            ? "border-[#102a4c] bg-[#102a4c] text-[#f7f8fa]"
                            : "border-[#dce2ec] bg-[#f7f8fa] text-[#0b192c]"
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-3.5 w-3.5" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 pr-12 text-sm leading-relaxed text-[#4a586e] sm:px-6 sm:pb-6">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
