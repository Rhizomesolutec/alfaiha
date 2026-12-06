"use client";

import React, { useRef } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { DEMO_CLIENT_REVIEWS } from "@/data/social-and-reviews";

export function ReviewsShowcase() {
  const railRef = useRef<HTMLDivElement>(null);

  const scrollRail = (direction: "left" | "right") => {
    const el = railRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.8, 380);
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <section className="border-t border-[#dce2ec] bg-[#f7f8fa]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-4 border-b border-[#dce2ec] pb-5 sm:flex-row sm:items-end sm:pb-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d96b27]">
              Client &amp; Trade Perspectives
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-medium text-[#0b192c] sm:mt-2 sm:text-4xl">
              What Builders &amp; Architects Say
            </h2>
          </div>

          <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-end">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#4a586e] sm:hidden">
              Slide left →
            </span>

            <div className="hidden items-center gap-2 sm:flex">
              <button
                type="button"
                onClick={() => scrollRail("left")}
                aria-label="Scroll reviews left"
                className="flex h-9 w-9 items-center justify-center border border-[#dce2ec] bg-[#ffffff] text-[#0b192c] transition-colors hover:border-[#102a4c] hover:bg-[#102a4c] hover:text-[#f7f8fa] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail("right")}
                aria-label="Scroll reviews right"
                className="flex h-9 w-9 items-center justify-center border border-[#dce2ec] bg-[#ffffff] text-[#0b192c] transition-colors hover:border-[#102a4c] hover:bg-[#102a4c] hover:text-[#f7f8fa] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Single-Line Left-Scrolling Review Cards (Mobile & Desktop) */}
        <div
          ref={railRef}
          className="-mx-4 mt-7 flex flex-nowrap gap-4 overflow-x-auto px-4 pb-2 snap-x snap-mandatory no-scrollbar sm:mx-0 sm:mt-10 sm:gap-6 sm:px-0"
        >
          {DEMO_CLIENT_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="group relative flex w-[82vw] max-w-[340px] shrink-0 snap-start flex-col justify-between border border-[#dce2ec] bg-[#ffffff] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#102a4c]/55 hover:shadow-[0_14px_34px_-18px_rgba(11,25,44,0.18)] sm:w-[360px] sm:p-7"
            >
              {/* Top accent hairline */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2px] bg-[#dce2ec] transition-colors duration-300 group-hover:bg-[#d96b27]"
              />

              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5 text-[#d96b27]"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-[#d96b27] text-[#d96b27]"
                      />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-[#dce2ec] transition-colors group-hover:text-[#d96b27]/60" />
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#0b192c]">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-[#edf0f5] pt-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-[#0b192c]">
                      {review.reviewerName}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#4a586e]">
                      {review.role} · {review.company}
                    </p>
                  </div>
                  <span className="shrink-0 border border-[#dce2ec] bg-[#f7f8fa] px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[#d96b27]">
                    {review.location}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between text-[11px] text-[#4a586e]">
                  <span>{review.projectType}</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider opacity-75">
                    {review.dateLabel}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-[11px] text-[#4a586e]">
          Demo testimonial cards prepared for layout showcase — replace with
          verified customer reviews in{" "}
          <code className="font-mono text-[#0b192c]">
            data/social-and-reviews.ts
          </code>
          .
        </p>
      </div>
    </section>
  );
}
