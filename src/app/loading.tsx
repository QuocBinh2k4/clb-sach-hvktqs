import React from "react";

export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8 animate-pulse">
      <div className="space-y-3 max-w-xl">
        <div className="h-4 w-40 rounded-full bg-[#D7E5DC]" />
        <div className="h-9 w-80 rounded-xl bg-[#C4D9CC]" />
        <div className="h-4 w-full rounded-lg bg-[#E4F0E8]" />
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-[#D7E5DC] bg-white p-4 space-y-4"
          >
            <div className="aspect-[3/4] w-full rounded-xl bg-[#E4F0E8]" />
            <div className="h-3 w-20 rounded bg-[#D7E5DC]" />
            <div className="h-5 w-3/4 rounded bg-[#C4D9CC]" />
            <div className="h-3 w-1/2 rounded bg-[#E4F0E8]" />
          </div>
        ))}
      </div>
    </div>
  );
}
