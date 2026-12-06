import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-28 text-center sm:px-6">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#d96b27]">
        404 · Page Not Found
      </p>
      <h1 className="mt-3 font-display text-4xl font-medium text-[#0b192c] sm:text-5xl">
        The requested page could not be found.
      </h1>
      <p className="mt-4 max-w-md text-sm text-[#4a586e]">
        The product, category, or page you are looking for may have moved or is
        no longer listed in the current catalogue.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 bg-[#102a4c] px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#f7f8fa] hover:bg-[#0a1d36]"
        >
          Explore Products
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 border border-[#dce2ec] bg-[#ffffff] px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#0b192c] hover:border-[#0b192c]"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
