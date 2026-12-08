import React from "react";
import { BookOpen } from "lucide-react";

type BookCoverProps = {
  title: string;
  author: string;
  code: string;
  category: string;
  coverImage?: string | null;
  accentColor?: string | null;
  compact?: boolean;
  className?: string;
};

export function BookCover({
  title,
  author,
  code,
  category,
  coverImage,
  accentColor = "#0B3B22",
  compact = false,
  className = "",
}: BookCoverProps) {
  if (coverImage) {
    return (
      <div className={`book-stage ${className}`}>
        <div className="book-3d relative h-full w-full overflow-hidden rounded-xl bg-[#E4F0E8] shadow-md">
          <img
            src={coverImage}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="book-sheen pointer-events-none absolute inset-0" />
        </div>
      </div>
    );
  }

  const bg = accentColor || "#0B3B22";

  return (
    <div className={`book-stage ${className}`}>
      <div
        className={`book-3d relative h-full w-full overflow-hidden rounded-xl shadow-md select-none flex flex-col justify-between text-white ${
          compact ? "p-2.5" : "p-4"
        }`}
        style={{
          background: `linear-gradient(145deg, ${bg} 0%, #072616 100%)`,
        }}
      >
        {/* Book spine crease highlight */}
        <div
          className={`pointer-events-none absolute inset-y-0 left-0 bg-gradient-to-r from-black/40 via-white/15 to-transparent ${
            compact ? "w-2" : "w-3.5"
          }`}
        />
        {/* Subtle gold & white editorial frame */}
        <div
          className={`pointer-events-none absolute rounded-lg border border-[#FACC15]/25 ${
            compact ? "inset-1.5" : "inset-2.5"
          }`}
        />
        {/* Diagonal moving light sheen on hover */}
        <div className="book-sheen pointer-events-none absolute inset-0" />

        <div
          className={`relative z-10 flex items-center justify-between gap-1 ${
            compact ? "pl-1" : "pl-2"
          }`}
        >
          <span
            className={`inline-block rounded-full bg-white/15 font-semibold tracking-wider uppercase backdrop-blur-xs ${
              compact ? "px-1.5 py-0.5 text-[8px]" : "px-2 py-0.5 text-[10px]"
            }`}
          >
            {code}
          </span>
          <BookOpen
            className={`text-[#FACC15] shrink-0 ${compact ? "w-3 h-3" : "w-4 h-4"}`}
          />
        </div>

        <div className={`relative z-10 my-auto ${compact ? "py-1 pl-1" : "py-3 pl-2"}`}>
          {!compact && (
            <p className="text-[10px] uppercase tracking-[0.14em] text-[#FACC15] font-semibold mb-1.5 line-clamp-1">
              {category}
            </p>
          )}
          <h4
            className={`font-editorial font-bold leading-snug text-white ${
              compact ? "text-[11px] line-clamp-3" : "text-base sm:text-lg line-clamp-3"
            }`}
          >
            {title}
          </h4>
        </div>

        <div
          className={`relative z-10 border-t border-white/15 flex items-center justify-between gap-1 ${
            compact ? "pl-1 pt-1" : "pl-2 pt-2"
          }`}
        >
          <span
            className={`text-white/85 truncate ${compact ? "text-[9px]" : "text-xs"}`}
          >
            {author}
          </span>
          {!compact && (
            <span className="text-[9px] tracking-widest uppercase text-[#FACC15]/80 shrink-0 font-bold">
              BAM MTA
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
