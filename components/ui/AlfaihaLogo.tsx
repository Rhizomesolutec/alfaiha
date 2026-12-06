import React from "react";
import Image from "next/image";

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
    <span className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      {/* Official ALFAIHA transparent architectural logo — no background box */}
      <Image
        src="/images/alfaiha-logo.webp"
        alt="ALFAIHA Logo"
        width={96}
        height={71}
        priority
        className={`h-12 w-auto shrink-0 object-contain transition-all duration-300 sm:h-14 ${
          isLight ? "drop-shadow-[0_2px_10px_rgba(255,255,255,0.28)]" : ""
        }`}
      />

      <span className="flex flex-col leading-none">
        <span
          className={`font-sans text-lg font-semibold tracking-[0.26em] sm:text-xl ${
            isLight ? "text-[#f7f8fa]" : "text-[#0b192c]"
          }`}
        >
          ALFAIHA
        </span>
        {showSubtitle && (
          <span
            className={`mt-1 text-[10px] font-medium uppercase tracking-[0.22em] ${
              isLight ? "text-[#f7f8fa]/75" : "text-[#4a586e]"
            }`}
          >
            Building Materials
          </span>
        )}
      </span>
    </span>
  );
}
