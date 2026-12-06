import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { CategoryWithCount } from "@/types/catalogue";

interface CategoryCardProps {
  category: CategoryWithCount;
  className?: string;
}

export function CategoryCard({ category, className = "" }: CategoryCardProps) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className={`group relative flex flex-col overflow-hidden border border-[#dce2ec] bg-[#ffffff] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#102a4c]/55 hover:shadow-[0_14px_34px_-18px_rgba(11,25,44,0.22)] ${className}`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#edf0f5]">
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes="(max-width: 640px) 78vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b192c]/45 via-transparent to-transparent opacity-65 transition-opacity group-hover:opacity-45" />
        <span className="absolute bottom-3 left-3 border border-[#f7f8fa]/30 bg-[#0b192c]/80 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#f7f8fa] backdrop-blur-xs">
          {category.productCount}{" "}
          {category.productCount === 1 ? "Item" : "Items"}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-[15px] font-semibold tracking-tight text-[#0b192c] transition-colors group-hover:text-[#102a4c]">
            {category.name}
          </h3>
          <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#d96b27] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#4a586e]">
          {category.shortDescription}
        </p>
      </div>
    </Link>
  );
}
