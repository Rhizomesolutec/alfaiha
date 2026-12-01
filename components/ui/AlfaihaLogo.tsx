import React from "react";

interface AlfaihaLogoProps {
  variant?: "dark" | "light";
  showSubtitle?: boolean;
  className?: string;
}

export function AlfaihaLogo({
  variant = "dark",
  showSubtitle = false,
  className = "",
}: AlfaihaLogoProps) {
  const isLight = variant === "light";

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Minimal architectural monogram rule */}
      <span
        aria-hidden="true"
        className={`inline-flex h-8 w-8 items-center justify-center border text-xs font-semibold tracking-widest ${
          isLight
            ? "border-[#f8f6f1]/35 text-[#f8f6f1]"
            : "border-[#1d3b2d] bg-[#1d3b2d] text-[#f8f6f1]"
        }`}
      >
        AF
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-sans text-lg font-semibold tracking-[0.26em] ${
            isLight ? "text-[#f8f6f1]" : "text-[#1a1b18]"
          }`}
        >
          ALFAIHA
        </span>
        {showSubtitle && (
          <span
            className={`mt-1 text-[10px] font-medium uppercase tracking-[0.22em] ${
              isLight ? "text-[#f8f6f1]/65" : "text-[#555650]"
            }`}
          >
            Building Materials
          </span>
        )}
      </span>
    </span>
  );
}
