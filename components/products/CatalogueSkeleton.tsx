import React from "react";

export function CatalogueSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="border border-[#e2ddd3] bg-[#ffffff] animate-pulse"
        >
          <div className="aspect-[4/3] w-full bg-[#efece4]" />
          <div className="p-5 space-y-3">
            <div className="flex justify-between">
              <div className="h-3 w-20 bg-[#efece4]" />
              <div className="h-3 w-16 bg-[#efece4]" />
            </div>
            <div className="h-4 w-3/4 bg-[#efece4]" />
            <div className="h-3 w-full bg-[#efece4]" />
            <div className="h-3 w-2/3 bg-[#efece4]" />
            <div className="pt-4 grid grid-cols-2 gap-2">
              <div className="h-9 bg-[#efece4]" />
              <div className="h-9 bg-[#efece4]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
