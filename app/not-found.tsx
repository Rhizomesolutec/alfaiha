import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-28 text-center sm:px-6">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#9b7e58]">
        404 · Page Not Found
      </p>
      <h1 className="mt-3 font-display text-4xl font-medium text-[#1a1b18] sm:text-5xl">
        The requested page could not be found.
      </h1>
      <p className="mt-4 max-w-md text-sm text-[#555650]">
        The product, category, or page you are looking for may have moved or is
        no longer listed in the current catalogue.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 bg-[#1d3b2d] px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#f8f6f1] hover:bg-[#142b20]"
        >
          Explore Products
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 border border-[#e2ddd3] bg-[#ffffff] px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#1a1b18] hover:border-[#1a1b18]"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
