import React from "react";

export function CatalogueSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="border border-[#dce2ec] bg-[#ffffff] animate-pulse"
        >
          <div className="aspect-[4/3] w-full bg-[#edf0f5]" />
          <div className="p-5 space-y-3">
            <div className="flex justify-between">
              <div className="h-3 w-20 bg-[#edf0f5]" />
              <div className="h-3 w-16 bg-[#edf0f5]" />
            </div>
            <div className="h-4 w-3/4 bg-[#edf0f5]" />
            <div className="h-3 w-full bg-[#edf0f5]" />
            <div className="h-3 w-2/3 bg-[#edf0f5]" />
            <div className="pt-4 grid grid-cols-2 gap-2">
              <div className="h-9 bg-[#edf0f5]" />
              <div className="h-9 bg-[#edf0f5]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
