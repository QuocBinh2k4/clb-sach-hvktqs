import React from "react";
import Link from "next/link";
import {
  BookOpen,
  CalendarDays,
  ArrowRight,
  Clock,
  Sparkles,
  ExternalLink,
  CheckCircle2,
  Gift,
  MapPin,
  Award,
  HeartHandshake,
  Compass,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { BookCover } from "@/components/BookCover";
import { ProductCard } from "@/components/ProductCard";
import {
  CornerFiligree,
  LotusRosetteWatermark,
  OrnateDivider,
} from "@/components/ClubOrnaments";
import {
  AnimatedCounter,
  ClubMarqueeRibbon,
  RevealOnScroll,
  SpotlightCard,
} from "@/components/MotionPrimitives";
import { CLUB_INFO, formatDate, EVENT_STATUS_LABELS } from "@/lib/format";

export const revalidate = 60;

export default async function HomePage() {
  const [
    booksCount,
    copiesAgg,
    eventsCount,
    featuredBooks,
    featuredEvents,
    featuredProducts,
  ] = await Promise.all([
    prisma.book.count(),
    prisma.book.aggregate({ _sum: { totalCopies: true } }),
    prisma.event.count(),
    prisma.book.findMany({
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
      take: 4,
    }),
    prisma.event.findMany({
      orderBy: [{ featured: "desc" }, { eventDate: "desc" }],
      take: 5,
    }),
    prisma.product.findMany({
      where: { active: true },
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
      take: 4,
    }),
  ]);

  const totalCopies = copiesAgg._sum.totalCopies || 0;
  const spotlightEvent = featuredEvents[0];
  const secondaryEvents = featuredEvents.slice(1, 5);

  return (
    <div>
      {/* LIVE MARQUEE RIBBON */}
      <ClubMarqueeRibbon />

      {/* GRAND EDITORIAL HERO SECTION */}
      <section className="relative overflow-hidden bg-paper-pattern border-b-2 border-[#D2E2D8]">
        {/* Ambient Emerald & Gold Orbs + Subtle Lotus Watermark */}
        <div className="pointer-events-none absolute -top-28 -left-24 h-[420px] w-[420px] rounded-full bg-[#008F39]/13 blur-3xl animate-aurora" />
        <div className="pointer-events-none absolute top-10 right-0 h-[460px] w-[460px] rounded-full bg-[#FACC15]/20 blur-3xl animate-aurora-reverse" />
        <LotusRosetteWatermark className="hidden lg:block absolute -left-24 bottom-4 h-72 w-72 text-[#008F39]/[0.06]" />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-22">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Editorial Typography & Plaque */}
            <div className="lg:col-span-6 space-y-6 animate-fade-up">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D4A017]/55 bg-white/95 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#082D1A] shadow-xs backdrop-blur-xs">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#008F39] opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#008F39]" />
                </span>
                <span>CLB Sách &amp; Hành Động — HVKTQS</span>
                <span className="text-[#D4A017]">•</span>
                <span className="text-[#008F39]">EST. 2016</span>
              </div>

              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.1] tracking-tight text-[#082D1A]">
                Đọc sách —{" "}
                <span className="text-brand-gradient">Tư duy</span>{" "}
                <span className="italic font-semibold text-[#0B3B22]">để</span>{" "}
                <span className="relative inline-block">
                  <span className="relative z-10">Hành động</span>
                  <span className="absolute bottom-1 left-0 right-0 h-3.5 rounded-sm bg-gradient-to-r from-[#FACC15]/70 via-[#FDE047]/65 to-[#FACC15]/35 -z-0" />
                </span>
                .
              </h1>

              {/* Quote & Mission Accent Strip */}
              <div className="border-l-[3px] border-[#D4A017] pl-4 space-y-1.5 max-w-xl">
                <p className="text-base sm:text-[17px] leading-relaxed text-[#3F5849]">
                  Không gian tri thức của Học viện Kỹ thuật Quân sự (BAM) — tra cứu tủ sách dùng chung miễn phí, đăng ký mượn &amp; trả trực tuyến, cập nhật sự kiện CLB và ủng hộ quỹ qua gian hàng{" "}
                  <strong className="text-[#082D1A]">móc khóa 60 năm &amp; bao lì xì</strong>.
                </p>
              </div>

              {/* Dual Sculpted Action Buttons */}
              <div className="flex flex-wrap gap-3.5 pt-1">
                <Link
                  href="/books"
                  prefetch={true}
                  className="btn-shimmer inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#008F39] via-[#007E32] to-[#084C24] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-900/25 ring-1 ring-[#FACC15]/50 transition-all hover:shadow-xl hover:-translate-y-0.5 active:scale-95"
                >
                  <BookOpen className="h-4 w-4 text-[#FACC15]" />
                  Khám phá Tủ sách &amp; Mượn ngay
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/shop"
                  prefetch={true}
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-[#082D1A] bg-white/95 px-5 py-3.5 text-sm font-bold text-[#082D1A] shadow-xs transition-all hover:bg-[#082D1A] hover:text-[#FACC15] hover:-translate-y-0.5 active:scale-95"
                >
                  <Gift className="h-4 w-4 text-[#008F39]" />
                  Cửa hàng Móc khóa &amp; Lì xì
                </Link>
              </div>

              {/* Deluxe Framed Academy Metrics Plaque */}
              <div className="relative plaque-gold rounded-2xl border border-[#D4A017]/35 p-4 sm:p-5 max-w-xl">
                <CornerFiligree color="rgba(212, 160, 23, 0.55)" size={16} inset="inset-1.5" />
                <div className="grid grid-cols-3 divide-x divide-[#D4A017]/25 text-center">
                  <div className="px-2">
                    <p className="font-editorial text-2xl sm:text-3xl font-bold text-[#082D1A]">
                      <AnimatedCounter value={booksCount} suffix="+" />
                    </p>
                    <p className="text-[11px] font-semibold text-[#3F5849] mt-0.5">
                      Đầu sách ({totalCopies} bản)
                    </p>
                  </div>
                  <div className="px-2">
                    <p className="font-editorial text-2xl sm:text-3xl font-bold text-[#008F39]">
                      <AnimatedCounter value={10} suffix=" năm" />
                    </p>
                    <p className="text-[11px] font-semibold text-[#3F5849] mt-0.5">
                      Di sản văn hóa đọc
                    </p>
                  </div>
                  <div className="px-2">
                    <p className="font-editorial text-2xl sm:text-3xl font-bold text-[#082D1A]">
                      <AnimatedCounter value={eventsCount} suffix="+" />
                    </p>
                    <p className="text-[11px] font-semibold text-[#3F5849] mt-0.5">
                      Sự kiện chính chủ
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Multi-Layered Editorial Gallery Collage */}
            <div className="lg:col-span-6 animate-fade-up" style={{ animationDelay: "120ms" }}>
              <div className="relative pt-4 pb-8 sm:pb-12">
                {/* Rotating 8-point Golden Lotus Halo behind the gallery */}
                <LotusRosetteWatermark className="pointer-events-none absolute -top-10 -right-8 h-72 w-72 text-[#D4A017]/22 animate-slow-spin" />

                {/* Floating top-right Milestone Medallion */}
                <div className="hidden sm:flex absolute top-0 right-4 z-30 items-center gap-2 rounded-full border-2 border-[#FACC15] bg-[#072917] px-4 py-2 text-xs font-bold text-white shadow-xl animate-float-gentle">
                  <Award className="h-4 w-4 text-[#FACC15]" />
                  <span>10 Năm Lưu Dấu Thanh Xuân (2016–2026)</span>
                </div>

                {/* Main Matted Double-Border Gallery Frame */}
                <div className="relative z-10 rounded-[28px] bg-white p-2.5 shadow-2xl shadow-[#082D1A]/20 ring-1 ring-[#D4A017]/50">
                  <div className="group relative overflow-hidden rounded-[20px] bg-[#E4F0E8]">
                    <CornerFiligree color="rgba(250, 204, 21, 0.85)" size={24} inset="inset-3" />
                    <img
                      src="/images/events/bam-10-nam-luu-dau-thanh-xuan.jpg"
                      alt="CLB Sách và Hành động Học viện Kỹ thuật Quân sự - Kỷ niệm 10 năm tuổi trẻ"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#072917]/65 to-transparent" />
                  </div>
                </div>

                {/* Overlapping Tilted Secondary Photo Card (Magazine Depth — positioned clear of bottom bar) */}
                <div className="hidden md:block absolute -left-5 -top-4 z-20 w-44 rounded-2xl bg-white p-1.5 shadow-2xl ring-1 ring-[#D4A017]/65 -rotate-3 transition-transform duration-500 hover:rotate-0 hover:scale-105">
                  <img
                    src="/images/events/dem-sach-khi-gio-thay-mau.jpg"
                    alt="Đêm Sách Khi Gió Thay Màu - BAM HVKTQS"
                    className="aspect-[4/3] w-full rounded-xl object-cover"
                  />
                  <p className="mt-1.5 px-1 text-[10px] font-bold text-[#082D1A] text-center truncate">
                    Đêm Sách &ldquo;Khi Gió Thay Màu&rdquo;
                  </p>
                </div>

                {/* Floating Frosted-Glass Club Room Plaque */}
                <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-0 sm:left-8 sm:right-4 z-30 rounded-2xl border border-[#D4A017]/55 bg-white/94 p-4 shadow-2xl shadow-[#082D1A]/18 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white p-0.5 shadow-md ring-2 ring-[#FACC15] shrink-0">
                      <img
                        src="/images/club-logo.png"
                        alt="Logo BAM HVKTQS"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#008F39]">
                        Phòng CLB Sách &amp; Hành Động BAM
                      </p>
                      <p className="text-sm font-bold text-[#082D1A]">
                        Phòng 412, Tầng 4, S9 mới • Thứ 7 &amp; Chủ Nhật
                      </p>
                    </div>
                  </div>
                  <a
                    href={CLUB_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shimmer inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#072917] px-4 py-2.5 text-xs font-bold text-[#FACC15] ring-1 ring-[#FACC15]/40 hover:bg-[#14532D] shrink-0 transition"
                  >
                    Fanpage CLB
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: COLLECTOR BOOKSHELF SHOWCASE */}
      <section className="mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#008F39]">
                <Sparkles className="h-3.5 w-3.5 text-[#D4A017]" />
                Tủ sách dùng chung Phòng 412 • S9 mới
              </p>
              <h2 className="mt-1.5 font-editorial text-3xl sm:text-4xl font-bold text-[#082D1A]">
                Đầu sách tuyển chọn tuần này
              </h2>
            </div>
            <Link
              href="/books"
              prefetch={true}
              className="group inline-flex items-center gap-1.5 rounded-xl border border-[#D4A017]/50 bg-white px-4 py-2.5 text-sm font-bold text-[#082D1A] shadow-2xs hover:border-[#008F39] hover:text-[#008F39] transition"
            >
              Mở toàn bộ tủ sách
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mb-10">
            <OrnateDivider />
          </div>
        </RevealOnScroll>

        <div className="relative">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredBooks.map((book, idx) => (
              <RevealOnScroll key={book.id} delay={idx * 75}>
                <Link
                  href={`/books/${book.id}`}
                  className="group card-elevated relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#D2E2D8] bg-white p-4 shadow-sm hover:border-[#D4A017]/70"
                >
                  <BookCover
                    title={book.title}
                    author={book.author}
                    code={book.code}
                    category={book.category}
                    coverImage={book.coverImage}
                    accentColor={book.accentColor}
                    className="aspect-[3/4] w-full"
                  />
                  <div className="mt-4 flex flex-1 flex-col">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#008F39]">
                      {book.category}
                    </span>
                    <h3 className="mt-1 font-editorial text-base font-bold text-[#082D1A] group-hover:text-[#008F39] transition line-clamp-1">
                      {book.title}
                    </h3>
                    <p className="text-xs text-[#3F5849] mt-0.5 line-clamp-1">
                      {book.author}
                    </p>
                    <div className="mt-auto pt-3 flex items-center justify-between border-t border-[#EAF3ED]">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          book.availableCopies > 0
                            ? "bg-emerald-50 text-emerald-800 border border-emerald-200/70"
                            : "bg-rose-50 text-rose-700"
                        }`}
                      >
                        <CheckCircle2 className="h-3 w-3" />
                        {book.availableCopies > 0
                          ? `Còn ${book.availableCopies}/${book.totalCopies} quyển`
                          : "Đang hết sách"}
                      </span>
                      <span className="text-xs font-bold text-[#082D1A] group-hover:text-[#008F39] group-hover:translate-x-1 transition-all">
                        Mượn →
                      </span>
                    </div>
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
          {/* Architectural Bookshelf Ledge */}
          <div className="hidden lg:block mt-5 h-3.5 w-full rounded-full bookshelf-ledge border border-[#C4D9CC]" />
        </div>
      </section>

      {/* SECTION 2: IMPERIAL EMERALD EDITORIAL BENTO EVENTS GALLERY */}
      <section className="relative overflow-hidden bg-emerald-lattice py-20 text-white border-y-4 border-[#FACC15]">
        {/* Double thin inner gold rules */}
        <div className="pointer-events-none absolute inset-x-0 top-2 h-px bg-[#FACC15]/30" />
        <div className="pointer-events-none absolute inset-x-0 bottom-2 h-px bg-[#FACC15]/30" />
        <LotusRosetteWatermark className="absolute -right-20 top-10 h-96 w-96 text-[#FACC15]/[0.07] animate-slow-spin" />
        <LotusRosetteWatermark className="hidden lg:block absolute -left-24 bottom-8 h-80 w-80 text-emerald-300/[0.06]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#FACC15]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Sự kiện &amp; Hoạt động chính chủ CLB BAM HVKTQS
                </p>
                <h2 className="mt-1.5 font-editorial text-3xl sm:text-4xl font-bold text-white">
                  Dấu ấn Hành trình Văn hóa đọc
                </h2>
              </div>
              <Link
                href="/events"
                prefetch={true}
                className="group inline-flex items-center gap-1.5 rounded-xl border border-[#FACC15]/50 bg-white/10 px-4 py-2.5 text-sm font-bold text-[#FACC15] backdrop-blur-xs hover:bg-[#FACC15] hover:text-[#072917] transition"
              >
                Xem toàn bộ sự kiện
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="mb-10">
              <OrnateDivider dark />
            </div>
          </RevealOnScroll>

          {/* Asymmetric Magazine Bento Grid */}
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Spotlight Hero Event Card (7 cols) */}
            {spotlightEvent && (
              <RevealOnScroll className="lg:col-span-7">
                <a
                  href={spotlightEvent.facebookPostUrl || CLUB_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex h-full min-h-[420px] flex-col justify-end overflow-hidden rounded-3xl border border-[#FACC15]/45 bg-[#041B0F] shadow-2xl transition-all duration-500 hover:border-[#FACC15] hover:-translate-y-1"
                >
                  <CornerFiligree color="rgba(250, 204, 21, 0.7)" size={26} inset="inset-3.5" />
                  <img
                    src={spotlightEvent.coverImage}
                    alt={spotlightEvent.title}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#051F11] via-[#051F11]/65 to-[#051F11]/15" />

                  {/* Top Badges */}
                  <div className="absolute left-6 top-6 z-10 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#008F39] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white ring-1 ring-[#FACC15] shadow-md">
                      {EVENT_STATUS_LABELS[spotlightEvent.status] || spotlightEvent.status}
                    </span>
                    <span className="rounded-full bg-[#FACC15] px-3 py-1 text-[11px] font-extrabold text-[#072917] shadow-md">
                      {spotlightEvent.category}
                    </span>
                  </div>

                  {/* Bottom Editorial Copy */}
                  <div className="relative z-10 p-6 sm:p-8 space-y-3">
                    <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#FACC15]">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="h-4 w-4" />
                        {formatDate(spotlightEvent.eventDate)}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-emerald-100">
                        <MapPin className="h-4 w-4 text-[#FACC15]" />
                        {spotlightEvent.location}
                      </span>
                    </div>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug text-white group-hover:text-[#FACC15] transition-colors">
                      {spotlightEvent.title}
                    </h3>
                    <p className="text-sm text-emerald-100/85 line-clamp-2 max-w-2xl">
                      {spotlightEvent.summary}
                    </p>
                    <div className="pt-2">
                      <span className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-[#FACC15] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#072917] shadow-md">
                        Đọc bài viết trên Fanpage
                        <ExternalLink className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </a>
              </RevealOnScroll>
            )}

            {/* Right Column: 2 Stacked Editorial Cards (5 cols) */}
            <div className="lg:col-span-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              {secondaryEvents.slice(0, 2).map((ev, idx) => (
                <RevealOnScroll key={ev.id} delay={(idx + 1) * 90}>
                  <a
                    href={ev.facebookPostUrl || CLUB_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex h-full overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#FACC15]/75 hover:bg-white/[0.11] hover:shadow-xl"
                  >
                    <div className="relative w-36 sm:w-44 shrink-0 overflow-hidden bg-emerald-950">
                      <img
                        src={ev.coverImage}
                        alt={ev.title}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-4 sm:p-5 min-w-0">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                          <span className="text-[#FACC15] uppercase tracking-wider">
                            {ev.category}
                          </span>
                          <span className="text-emerald-200/80">
                            {formatDate(ev.eventDate)}
                          </span>
                        </div>
                        <h3 className="mt-1.5 font-editorial text-base sm:text-lg font-bold text-white group-hover:text-[#FACC15] transition line-clamp-2">
                          {ev.title}
                        </h3>
                        <p className="mt-1.5 text-xs text-emerald-100/75 line-clamp-2">
                          {ev.summary}
                        </p>
                      </div>
                      <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-xs">
                        <span className="truncate text-emerald-200/75 max-w-[60%]">
                          {ev.location}
                        </span>
                        <span className="inline-flex items-center gap-1 font-bold text-[#FACC15] shrink-0">
                          Bài viết <ExternalLink className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  </a>
                </RevealOnScroll>
              ))}
            </div>

            {/* Bottom Row: 2 Wide Gallery Cards (6 cols each) */}
            {secondaryEvents.slice(2, 4).map((ev, idx) => (
              <RevealOnScroll key={ev.id} delay={(idx + 2) * 80} className="lg:col-span-6">
                <a
                  href={ev.facebookPostUrl || CLUB_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col sm:flex-row overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#FACC15]/75 hover:bg-white/[0.11] hover:shadow-xl"
                >
                  <div className="relative aspect-[16/10] sm:aspect-auto sm:w-52 shrink-0 overflow-hidden bg-emerald-950">
                    <img
                      src={ev.coverImage}
                      alt={ev.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />
                    <span className="absolute left-2.5 top-2.5 rounded-full bg-[#072917]/90 px-2.5 py-0.5 text-[10px] font-bold text-[#FACC15] border border-[#FACC15]/40">
                      {EVENT_STATUS_LABELS[ev.status] || ev.status}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5 min-w-0">
                    <div>
                      <div className="flex items-center gap-3 text-xs text-[#FACC15] font-semibold">
                        <span className="inline-flex items-center gap-1">
                          <CalendarDays className="h-3.5 w-3.5" />
                          {formatDate(ev.eventDate)}
                        </span>
                        {ev.endTime && (
                          <span className="inline-flex items-center gap-1 text-emerald-200">
                            <Clock className="h-3.5 w-3.5" />
                            {ev.endTime}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1.5 font-editorial text-lg font-bold text-white group-hover:text-[#FACC15] transition line-clamp-2">
                        {ev.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-emerald-100/80 line-clamp-2">
                        {ev.summary}
                      </p>
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1 text-emerald-100/75 truncate max-w-[65%]">
                        <MapPin className="h-3.5 w-3.5 text-[#FACC15] shrink-0" />
                        <span className="truncate">{ev.location}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 font-bold text-[#FACC15] shrink-0">
                        Xem Fanpage <ExternalLink className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </a>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: BOUTIQUE FUNDRAISER SHOP (MÓC KHÓA & LÌ XÌ) */}
      <section className="mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#008F39]">
                <HeartHandshake className="h-4 w-4 text-[#D4A017]" />
                Góc Gây Quỹ Tủ Sách Học Viện
              </p>
              <h2 className="mt-1.5 font-editorial text-3xl sm:text-4xl font-bold text-[#082D1A]">
                Cửa hàng Móc khóa 60 năm &amp; Bao Lì Xì
              </h2>
              <p className="mt-1.5 text-sm text-[#3F5849] max-w-2xl">
                Mỗi ấn phẩm bạn ủng hộ đều hóa thành những trang sách mới nằm trên kệ tủ sách miễn phí tại Phòng 412, Tầng 4, Tòa S9 mới.
              </p>
            </div>
            <Link
              href="/shop"
              prefetch={true}
              className="group inline-flex items-center gap-1.5 rounded-xl border border-[#D4A017]/50 bg-white px-4 py-2.5 text-sm font-bold text-[#082D1A] shadow-2xs hover:border-[#008F39] hover:text-[#008F39] transition shrink-0"
            >
              Vào cửa hàng đầy đủ
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mb-10">
            <OrnateDivider />
          </div>
        </RevealOnScroll>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product, idx) => (
            <RevealOnScroll key={product.id} delay={idx * 75}>
              <ProductCard product={product} />
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* SECTION 4: ORNATE ACADEMY READING CHARTER & 3-STEP TIMELINE */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <RevealOnScroll direction="scale">
          <div className="relative overflow-hidden rounded-[30px] border-2 border-[#D4A017]/45 bg-gradient-to-br from-white via-[#F8FCF9] to-[#E6F4EB] p-8 sm:p-12 shadow-xl shadow-[#082D1A]/8">
            <CornerFiligree color="rgba(212, 160, 23, 0.7)" size={30} inset="inset-3.5" />
            <LotusRosetteWatermark className="pointer-events-none absolute -right-16 -bottom-16 h-80 w-80 text-[#008F39]/[0.07]" />

            <div className="relative z-10 grid gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-5 space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF9C3] border border-[#D4A017]/60 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#854D0E]">
                  <Compass className="h-3.5 w-3.5" />
                  Thẻ Bạn Đọc BAM HVKTQS
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#082D1A] leading-snug">
                  3 bước nhẹ nhàng để mượn sách miễn phí cuối tuần
                </h2>
                <p className="text-sm text-[#3F5849] leading-relaxed">
                  Đăng ký tài khoản thành viên một lần duy nhất bằng mã học viên / sinh viên HVKTQS để đặt giữ sách trực tuyến và nhận sách tận tay vào Thứ 7 &amp; Chủ Nhật.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    href="/register"
                    className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-[#072917] px-5 py-3 text-sm font-bold text-[#FACC15] ring-1 ring-[#FACC15]/40 shadow-md hover:bg-[#14532D] transition"
                  >
                    Đăng ký thẻ bạn đọc
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={CLUB_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border-2 border-[#008F39] bg-white px-5 py-3 text-sm font-bold text-[#008F39] hover:bg-[#008F39] hover:text-white transition"
                  >
                    Kết nối Fanpage
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 relative">
                {/* Connecting dashed gold line on desktop */}
                <div className="hidden sm:block pointer-events-none absolute left-10 right-10 top-11 h-0.5 border-t-2 border-dashed border-[#D4A017]/50" />

                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    {
                      step: "01",
                      title: "Chọn sách & Đăng ký",
                      desc: "Tìm cuốn sách bạn yêu thích trên thư viện web và gửi phiếu mượn (7–21 ngày).",
                    },
                    {
                      step: "02",
                      title: "Nhận sách P.412 S9 mới",
                      desc: "Ban Chủ nhiệm duyệt phiếu, bạn ghé Phòng 412 (Tầng 4, S9 mới) vào Thứ 7 & Chủ Nhật.",
                    },
                    {
                      step: "03",
                      title: "Hẹn trả trực tuyến",
                      desc: "Đọc xong chỉ cần bấm 'Đăng ký trả sách' trong Tài khoản và bàn giao đúng hạn.",
                    },
                  ].map((item) => (
                    <SpotlightCard
                      key={item.step}
                      className="card-elevated relative rounded-2xl border border-[#D4A017]/35 bg-white p-5 shadow-sm"
                    >
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#008F39] to-[#072917] font-editorial text-base font-bold text-[#FACC15] shadow-md ring-2 ring-[#FACC15]/60">
                        {item.step}
                      </div>
                      <h3 className="mt-3.5 font-editorial text-base font-bold text-[#082D1A]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#3F5849]">
                        {item.desc}
                      </p>
                    </SpotlightCard>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>
    </div>
  );
}
