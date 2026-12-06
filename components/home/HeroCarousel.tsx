"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface HeroSlide {
  src: string;
  alt: string;
  tag: string;
  indexLabel: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/images/hero-architecture.webp",
    alt: "ALFAIHA architectural building materials showroom",
    tag: "Architectural Showroom",
    indexLabel: "01",
  },
  {
    src: "/images/hero-sanitaryware.webp",
    alt: "Luxury architectural sanitaryware and brushed bronze brassware",
    tag: "Sanitaryware & Brassware",
    indexLabel: "02",
  },
  {
    src: "/images/cat-hardware.webp",
    alt: "Solid brushed bronze door hardware and architectural ironmongery",
    tag: "Architectural Ironmongery",
    indexLabel: "03",
  },
  {
    src: "/images/cat-tiles.webp",
    alt: "Curated natural stone and rectified porcelain material palette",
    tag: "Porcelain & Stone",
    indexLabel: "04",
  },
];

const SLIDE_INTERVAL_MS = 3000;

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative flex min-h-[70vh] items-center overflow-hidden border-b border-[#dce2ec] bg-[#0b192c] text-[#f7f8fa] sm:min-h-[85vh]"
    >
      {/* Horizontal Sliding Image Track */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="flex h-full w-full transition-transform duration-700 ease-out will-change-transform"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.src}
              className="relative h-full w-full shrink-0 overflow-hidden"
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={idx === 0}
                sizes="100vw"
                className={`object-cover transition-transform duration-[3200ms] ease-out ${
                  activeIndex === idx ? "scale-[1.04]" : "scale-100"
                }`}
              />
            </div>
          ))}
        </div>

        {/* Architectural Scrims */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0b192c]/65 via-[#0b192c]/30 to-[#0b192c]/75" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b192c]/85 via-[#0b192c]/45 to-transparent" />
      </div>

      {/* Hero Foreground Content — Minimal & spacious on mobile, rich on desktop */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-28 pb-20 sm:px-6 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28">
        <div className="max-w-xl lg:max-w-2xl">
          <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#f7f8fa]/85 sm:inline-flex sm:items-center sm:gap-2 sm:border sm:border-[#f7f8fa]/25 sm:bg-[#0b192c]/45 sm:px-3.5 sm:py-1.5 sm:text-[11px] sm:tracking-[0.22em] sm:backdrop-blur-xs">
            <span className="sm:hidden">ALFAIHA · Building Materials</span>
            <span className="hidden sm:inline">
              ALFAIHA · Architectural Materials &amp; Trade Supply
            </span>
          </p>

          <h1 className="mt-3.5 font-display text-[34px] font-medium leading-[1.1] tracking-tight text-[#f7f8fa] sm:mt-6 sm:text-5xl lg:text-[64px]">
            Everything You Need to Build Better.
          </h1>

          {/* Concise 1-sentence subtitle on mobile; full architectural overview on sm+ */}
          <p className="mt-3.5 max-w-sm text-sm leading-relaxed text-[#f7f8fa]/82 sm:hidden">
            Curated sanitaryware, ironmongery, tools &amp; architectural
            finishes for modern projects.
          </p>
          <p className="mt-6 hidden max-w-xl text-base leading-relaxed text-[#f7f8fa]/85 sm:block sm:text-lg">
            Discover a curated catalogue of sanitaryware, ironmongery, hardware,
            hand &amp; power tools, electricals, chemicals, safety gear, and
            architectural finishes — built for effortless specification and
            project quotation.
          </p>

          {/* Clean CTA layout: neat single primary button + light link on mobile, dual buttons on sm+ */}
          <div className="mt-6 flex flex-wrap items-center gap-4 sm:mt-9 sm:gap-3.5">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2.5 bg-[#d96b27] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#ffffff] shadow-[0_12px_28px_-10px_rgba(217,107,39,0.55)] transition-colors hover:bg-[#b85418] sm:px-7 sm:py-4"
            >
              Explore Products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/enquiry"
              className="inline-flex items-center justify-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[#f7f8fa]/90 underline decoration-[#d96b27] underline-offset-8 transition-colors hover:text-[#ffffff] sm:border sm:border-[#f7f8fa]/45 sm:bg-[#0b192c]/35 sm:px-7 sm:py-4 sm:no-underline sm:backdrop-blur-xs sm:hover:border-[#f7f8fa] sm:hover:bg-[#f7f8fa] sm:hover:text-[#0b192c]"
            >
              Request Quote
            </Link>
          </div>
        </div>
      </div>

      {/* Minimal Bottom Slide Indicator Bar */}
      <div className="absolute inset-x-0 bottom-0 z-10 border-t border-[#f7f8fa]/15 bg-[#0b192c]/30 backdrop-blur-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-6 sm:py-3.5">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-[#f7f8fa]/90">
            <span className="font-mono text-[#d96b27]">
              {currentSlide.indexLabel} / 0{HERO_SLIDES.length}
            </span>
            <span className="hidden text-[#f7f8fa]/35 sm:inline">|</span>
            <span className="hidden sm:inline">{currentSlide.tag}</span>
          </div>

          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Hero showcase slides"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.src}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View slide ${idx + 1}: ${slide.tag}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1 transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "w-8 sm:w-10 bg-[#d96b27]"
                      : "w-4 sm:w-5 bg-[#f7f8fa]/35 hover:bg-[#f7f8fa]/65"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
