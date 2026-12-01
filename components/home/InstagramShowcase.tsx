"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
} from "lucide-react";

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
import {
  ALFAIHA_INSTAGRAM_HANDLE,
  ALFAIHA_INSTAGRAM_URL,
  DEMO_INSTAGRAM_POSTS,
} from "@/data/social-and-reviews";

export function InstagramShowcase() {
  const railRef = useRef<HTMLDivElement>(null);

  const scrollRail = (direction: "left" | "right") => {
    const el = railRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.8, 360);
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <section className="border-t border-[#e2ddd3] bg-[#ffffff]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-4 border-b border-[#e2ddd3] pb-5 sm:flex-row sm:items-end sm:pb-6">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9b7e58]">
              <InstagramIcon className="h-3.5 w-3.5" />
              On Instagram · {ALFAIHA_INSTAGRAM_HANDLE}
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-medium text-[#1a1b18] sm:mt-2 sm:text-4xl">
              From Our Showroom &amp; Projects
            </h2>
          </div>

          <div className="flex w-full items-center justify-between gap-4 sm:w-auto sm:justify-end">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#555650] sm:hidden">
              Slide left →
            </span>

            <div className="hidden items-center gap-2 sm:flex">
              <button
                type="button"
                onClick={() => scrollRail("left")}
                aria-label="Scroll Instagram posts left"
                className="flex h-9 w-9 items-center justify-center border border-[#e2ddd3] bg-[#f8f6f1] text-[#1a1b18] transition-colors hover:border-[#1d3b2d] hover:bg-[#1d3b2d] hover:text-[#f8f6f1] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail("right")}
                aria-label="Scroll Instagram posts right"
                className="flex h-9 w-9 items-center justify-center border border-[#e2ddd3] bg-[#f8f6f1] text-[#1a1b18] transition-colors hover:border-[#1d3b2d] hover:bg-[#1d3b2d] hover:text-[#f8f6f1] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <a
              href={ALFAIHA_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[#1d3b2d] hover:underline"
            >
              Follow Us
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Single-Line Left-Scrolling Showcase (Mobile & Desktop) */}
        <div
          ref={railRef}
          className="-mx-4 mt-7 flex flex-nowrap gap-4 overflow-x-auto px-4 pb-2 snap-x snap-mandatory no-scrollbar sm:mx-0 sm:mt-10 sm:gap-5 sm:px-0"
        >
          {DEMO_INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.id}
              href={post.postUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-[78vw] max-w-[305px] shrink-0 snap-start flex-col overflow-hidden border border-[#e2ddd3] bg-[#f8f6f1] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1d3b2d]/55 hover:shadow-[0_14px_34px_-18px_rgba(26,27,24,0.2)] sm:w-[300px]"
            >
              {/* Image */}
              <div className="relative aspect-[4/4] w-full overflow-hidden bg-[#efece4]">
                <Image
                  src={post.image}
                  alt={post.caption}
                  fill
                  sizes="310px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1b18]/50 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-45" />

                <span className="absolute left-3 top-3 border border-[#f8f6f1]/30 bg-[#1a1b18]/75 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#f8f6f1] backdrop-blur-xs">
                  {post.categoryTag}
                </span>

                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center border border-[#f8f6f1]/30 bg-[#1a1b18]/65 text-[#f8f6f1] backdrop-blur-xs transition-colors group-hover:bg-[#1d3b2d]">
                  <InstagramIcon className="h-3.5 w-3.5" />
                </span>

                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 text-[11px] font-medium text-[#f8f6f1]">
                  <MapPin className="h-3 w-3 text-[#9b7e58]" />
                  {post.location}
                </span>
              </div>

              {/* Caption & Footer */}
              <div className="flex flex-1 flex-col bg-[#ffffff] p-5">
                <p className="line-clamp-3 text-xs leading-relaxed text-[#555650]">
                  <span className="mr-1.5 font-semibold text-[#1a1b18]">
                    {post.handle}
                  </span>
                  {post.caption}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-[#efece4] pt-3.5 mt-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#555650]">
                    {post.dateLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1d3b2d]">
                    View Post
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#9b7e58]" />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        <p className="mt-6 text-[11px] text-[#555650]">
          Demo showcase posts — easily replaceable with live Instagram posts in{" "}
          <code className="font-mono text-[#1a1b18]">
            data/social-and-reviews.ts
          </code>
          .
        </p>
      </div>
    </section>
  );
}
