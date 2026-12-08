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
        <div className="book-3d relative h-full w-full overflow-hidden rounded-xl bg-[#E4F0E8]">
          <img
            src={coverImage}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/30 via-white/10 to-transparent" />
          <div className="book-sheen pointer-events-none absolute inset-0" />
        </div>
      </div>
    );
  }

  const bg = accentColor || "#0B3B22";

  return (
    <div className={`book-stage ${className}`}>
      <div
        className={`book-3d relative h-full w-full overflow-hidden rounded-xl select-none flex flex-col justify-between text-white ${
          compact ? "p-2.5" : "p-4"
        }`}
        style={{
          background: `radial-gradient(circle at 80% 15%, rgba(250, 204, 21, 0.16), transparent 50%), linear-gradient(150deg, ${bg} 0%, #051D10 100%)`,
        }}
      >
        {/* Classic bound book spine ridges & crease */}
        <div
          className={`pointer-events-none absolute inset-y-0 left-0 bg-gradient-to-r from-black/45 via-white/15 to-transparent ${
            compact ? "w-2.5" : "w-4"
          }`}
        />
        {!compact && (
          <>
            <div className="pointer-events-none absolute left-0 top-8 h-px w-3.5 bg-[#FACC15]/55" />
            <div className="pointer-events-none absolute left-0 bottom-8 h-px w-3.5 bg-[#FACC15]/55" />
            {/* Gold foil bookmark ribbon tab */}
            <div className="pointer-events-none absolute top-0 right-5 h-6 w-3 bg-gradient-to-b from-[#FACC15] to-[#CA8A04] shadow-sm [clip-path:polygon(0_0,100%_0,100%_100%,50%_74%,0_100%)]" />
          </>
        )}

        {/* Double embossed gold-foil editorial bookplate border */}
        <div
          className={`pointer-events-none absolute rounded-lg border border-[#FACC15]/40 ${
            compact ? "inset-1.5" : "inset-2.5"
          }`}
        />
        {!compact && (
          <div className="pointer-events-none absolute inset-[13px] rounded-[6px] border border-white/12" />
        )}

        {/* Specular light sheen sweep on hover */}
        <div className="book-sheen pointer-events-none absolute inset-0" />

        {/* Header code + icon */}
        <div
          className={`relative z-10 flex items-center justify-between gap-1 ${
            compact ? "pl-1" : "pl-2.5 pr-4"
          }`}
        >
          <span
            className={`inline-block rounded-full border border-[#FACC15]/35 bg-black/20 font-semibold tracking-wider uppercase backdrop-blur-xs ${
              compact ? "px-1.5 py-0.5 text-[8px]" : "px-2.5 py-0.5 text-[10px]"
            }`}
          >
            {code}
          </span>
          <BookOpen
            className={`text-[#FACC15] shrink-0 ${compact ? "w-3 h-3" : "w-4 h-4"}`}
          />
        </div>

        {/* Center gilded medallion title */}
        <div className={`relative z-10 my-auto ${compact ? "py-1 pl-1" : "py-3 pl-2.5 pr-1"}`}>
          {!compact && (
            <div className="mb-2 flex items-center gap-1.5">
              <span className="h-px w-3 bg-[#FACC15]/70" />
              <p className="text-[10px] uppercase tracking-[0.15em] text-[#FACC15] font-bold line-clamp-1">
                {category}
              </p>
            </div>
          )}
          <h4
            className={`font-editorial font-bold leading-snug text-white drop-shadow-xs ${
              compact ? "text-[11px] line-clamp-3" : "text-base sm:text-[17px] line-clamp-3"
            }`}
          >
            {title}
          </h4>
        </div>

        {/* Footer author + BAM gold seal */}
        <div
          className={`relative z-10 border-t border-[#FACC15]/25 flex items-center justify-between gap-1 ${
            compact ? "pl-1 pt-1" : "pl-2.5 pt-2"
          }`}
        >
          <span
            className={`text-emerald-50/90 truncate font-medium ${
              compact ? "text-[9px]" : "text-xs"
            }`}
          >
            {author}
          </span>
          {!compact && (
            <span className="text-[9px] tracking-[0.2em] uppercase text-[#FACC15] shrink-0 font-extrabold">
              BAM • MTA
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
