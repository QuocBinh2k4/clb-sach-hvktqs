import React from "react";

/**
 * Delicate 4-corner bookplate golden filigree accents.
 * Place inside any `relative` card or frame.
 */
export function CornerFiligree({
  color = "rgba(212, 160, 23, 0.65)",
  size = 24,
  inset = "inset-2.5",
}: {
  color?: string;
  size?: number;
  inset?: string;
}) {
  const cornerPath = "M2 18V5.5C2 3.567 3.567 2 5.5 2H18M6 12V6h6";
  return (
    <div className={`pointer-events-none absolute ${inset} z-10`} aria-hidden="true">
      <svg
        width={size}
        height={size}
        viewBox="0 0 20 20"
        fill="none"
        className="absolute top-0 left-0"
      >
        <path d={cornerPath} stroke={color} strokeWidth="1.25" strokeLinecap="round" />
      </svg>
      <svg
        width={size}
        height={size}
        viewBox="0 0 20 20"
        fill="none"
        className="absolute top-0 right-0 rotate-90"
      >
        <path d={cornerPath} stroke={color} strokeWidth="1.25" strokeLinecap="round" />
      </svg>
      <svg
        width={size}
        height={size}
        viewBox="0 0 20 20"
        fill="none"
        className="absolute bottom-0 right-0 rotate-180"
      >
        <path d={cornerPath} stroke={color} strokeWidth="1.25" strokeLinecap="round" />
      </svg>
      <svg
        width={size}
        height={size}
        viewBox="0 0 20 20"
        fill="none"
        className="absolute bottom-0 left-0 -rotate-90"
      >
        <path d={cornerPath} stroke={color} strokeWidth="1.25" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/**
 * 8-pointed BAM lotus/star geometric emblem watermark inspired by the official club logo.
 */
export function LotusRosetteWatermark({
  className = "h-64 w-64 text-[#FACC15]/10",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Outer 8-pointed star */}
      <polygon
        points="100,8 122,42 162,38 158,78 192,100 158,122 162,162 122,158 100,192 78,158 38,162 42,122 8,100 42,78 38,38 78,42"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      {/* Inner rotated 8-pointed rosette */}
      <polygon
        points="100,24 118,52 150,50 148,82 176,100 148,118 150,150 118,148 100,176 82,148 50,150 52,118 24,100 52,82 50,50 82,52"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="4 4"
      />
      <circle cx="100" cy="100" r="46" stroke="currentColor" strokeWidth="1.2" />
      <circle
        cx="100"
        cy="100"
        r="34"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeDasharray="2 3"
      />
      {/* Subtle atom orbit inspired by HVKTQS emblem */}
      <ellipse
        cx="100"
        cy="100"
        rx="28"
        ry="11"
        transform="rotate(30 100 100)"
        stroke="currentColor"
        strokeWidth="1"
      />
      <ellipse
        cx="100"
        cy="100"
        rx="28"
        ry="11"
        transform="rotate(-30 100 100)"
        stroke="currentColor"
        strokeWidth="1"
      />
      <ellipse
        cx="100"
        cy="100"
        rx="28"
        ry="11"
        transform="rotate(90 100 100)"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="100" cy="100" r="4" fill="currentColor" />
    </svg>
  );
}

/**
 * Fine editorial golden divider with centered 8-point diamond star.
 */
export function OrnateDivider({ dark = false }: { dark?: boolean }) {
  const line = dark
    ? "from-transparent via-[#FACC15]/45 to-transparent"
    : "from-transparent via-[#D4A017]/50 to-transparent";
  const starColor = dark ? "#FACC15" : "#008F39";
  return (
    <div className="flex items-center justify-center gap-3 py-1" aria-hidden="true">
      <div className={`h-px flex-1 bg-gradient-to-r ${line}`} />
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path
          d="M10 1L12.4 7.6L19 10L12.4 12.4L10 19L7.6 12.4L1 10L7.6 7.6L10 1Z"
          fill={starColor}
          fillOpacity="0.85"
        />
        <circle cx="10" cy="10" r="2" fill={dark ? "#072917" : "#FACC15"} />
      </svg>
      <div className={`h-px flex-1 bg-gradient-to-r ${line}`} />
    </div>
  );
}

/**
 * Ornate Hero Banner for internal sub-pages (/books, /events, /shop)
 * so every page carries the same bespoke BAM HVKTQS craft as the Homepage.
 */
export function OrnatePageBanner({
  eyebrow,
  title,
  subtitle,
  rightSlot,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  rightSlot?: React.ReactNode;
}) {
  return (
    <div className="relative mb-10 overflow-hidden rounded-3xl bg-emerald-lattice border-2 border-[#0B3B22] border-b-4 border-b-[#FACC15] px-6 py-8 sm:px-10 sm:py-11 text-white shadow-xl">
      <CornerFiligree color="rgba(250, 204, 21, 0.55)" size={26} inset="inset-3" />
      <LotusRosetteWatermark className="absolute -right-12 -top-12 h-64 w-64 text-[#FACC15]/12 animate-slow-spin" />
      <div className="pointer-events-none absolute -bottom-20 left-1/4 h-56 w-56 rounded-full bg-[#008F39]/25 blur-3xl" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FACC15]/40 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FACC15] backdrop-blur-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FACC15]" />
            {eyebrow}
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-bold leading-tight text-white">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-emerald-100/85 leading-relaxed">
            {subtitle}
          </p>
        </div>
        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </div>
    </div>
  );
}
