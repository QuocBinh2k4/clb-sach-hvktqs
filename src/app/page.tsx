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
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { BookCover } from "@/components/BookCover";
import { ProductCard } from "@/components/ProductCard";
import {
  AnimatedCounter,
  ClubMarqueeRibbon,
  RevealOnScroll,
  SpotlightCard,
} from "@/components/MotionPrimitives";
import { CLUB_INFO, formatDate, EVENT_STATUS_LABELS } from "@/lib/format";

export const dynamic = "force-dynamic";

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
      include: { _count: { select: { registrations: true } } },
      take: 6,
    }),
    prisma.product.findMany({
      where: { active: true },
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
      take: 4,
    }),
  ]);

  const totalCopies = copiesAgg._sum.totalCopies || 0;

  return (
    <div>
      {/* LIVE MARQUEE RIBBON */}
      <ClubMarqueeRibbon />

      {/* CINEMATIC HERO SECTION */}
      <section className="relative overflow-hidden bg-paper-pattern border-b border-[#D7E5DC]">
        {/* Animated Emerald & Gold Ambient Orbs */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#008F39]/14 blur-3xl animate-aurora" />
        <div className="pointer-events-none absolute top-16 right-0 h-[420px] w-[420px] rounded-full bg-[#FACC15]/20 blur-3xl animate-aurora-reverse" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl animate-aurora" />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-22">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6 animate-fade-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#008F39]/30 bg-white/90 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#006E2C] shadow-xs backdrop-blur-xs">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#008F39] opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#008F39]" />
                </span>
                CLB Sách &amp; Hành Động — HVKTQS (BAM • Est. 2016)
              </div>

              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.12] tracking-tight text-[#0B3B22]">
                Đọc sách —{" "}
                <span className="text-brand-gradient">Tư duy</span> để{" "}
                <span className="relative inline-block">
                  <span className="relative z-10">Hành động</span>
                  <span className="absolute bottom-1 left-0 right-0 h-3 rounded-sm bg-[#FACC15]/55 -z-0" />
                </span>
                .
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#425A4B] max-w-xl">
                Tra cứu tủ sách miễn phí của CLB BAM Học viện Kỹ thuật Quân sự, đăng ký mượn &amp; trả sách trực tuyến nhanh gọn, theo dõi các sự kiện văn hóa đọc và ủng hộ quỹ tủ sách qua gian hàng{" "}
                <strong className="text-[#0B3B22]">móc khóa &amp; bao lì xì</strong> độc quyền.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-1">
                <Link
                  href="/books"
                  className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#008F39] to-[#00742E] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-700/25 transition-all hover:shadow-xl hover:-translate-y-0.5 active:scale-95"
                >
                  <BookOpen className="h-4 w-4" />
                  Khám phá Tủ sách &amp; Mượn ngay
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-[#0B3B22] bg-white/90 px-5 py-3.5 text-sm font-bold text-[#0B3B22] shadow-xs transition-all hover:bg-[#0B3B22] hover:text-white hover:-translate-y-0.5 active:scale-95"
                >
                  <Gift className="h-4 w-4 text-[#008F39] group-hover:text-[#FACC15]" />
                  Cửa hàng Móc khóa &amp; Lì xì
                </Link>
              </div>

              {/* Animated Metrics Strip */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#C4D9CC]/80 max-w-lg">
                <div className="rounded-2xl bg-white/75 border border-[#D7E5DC] p-3.5 backdrop-blur-xs">
                  <p className="font-editorial text-2xl sm:text-3xl font-bold text-[#0B3B22]">
                    <AnimatedCounter value={booksCount} suffix="+" />
                  </p>
                  <p className="text-[11px] font-semibold text-[#425A4B] mt-0.5">
                    Đầu sách ({totalCopies} bản)
                  </p>
                </div>
                <div className="rounded-2xl bg-white/75 border border-[#D7E5DC] p-3.5 backdrop-blur-xs">
                  <p className="font-editorial text-2xl sm:text-3xl font-bold text-[#008F39]">
                    <AnimatedCounter value={10} suffix=" năm" />
                  </p>
                  <p className="text-[11px] font-semibold text-[#425A4B] mt-0.5">
                    Văn hóa đọc MTA
                  </p>
                </div>
                <div className="rounded-2xl bg-white/75 border border-[#D7E5DC] p-3.5 backdrop-blur-xs">
                  <p className="font-editorial text-2xl sm:text-3xl font-bold text-[#0B3B22]">
                    <AnimatedCounter value={eventsCount} suffix="+" />
                  </p>
                  <p className="text-[11px] font-semibold text-[#425A4B] mt-0.5">
                    Sự kiện &amp; Dấu ấn
                  </p>
                </div>
              </div>
            </div>

            {/* Right Visual Showcase — Real 10th Anniversary BAM Photo + Floating Badges */}
            <div className="lg:col-span-6 animate-fade-up" style={{ animationDelay: "120ms" }}>
              <div className="relative">
                {/* Floating top-right milestone chip */}
                <div className="hidden sm:flex absolute -top-4 -right-3 z-20 items-center gap-2 rounded-2xl border border-[#FACC15] bg-[#0B3B22] px-4 py-2 text-xs font-bold text-white shadow-xl animate-float-gentle">
                  <Award className="h-4 w-4 text-[#FACC15]" />
                  10 Năm Lưu Dấu Thanh Xuân
                </div>

                {/* Main photo frame with golden double ring */}
                <div className="group overflow-hidden rounded-3xl border-4 border-white shadow-2xl shadow-[#0B3B22]/20 ring-2 ring-[#FACC15]/80 bg-[#EAF3ED]">
                  <img
                    src="/images/events/bam-10-nam-luu-dau-thanh-xuan.jpg"
                    alt="CLB Sách và Hành động Học viện Kỹ thuật Quân sự - Kỷ niệm 10 năm tuổi trẻ"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Glassmorphism Club Desk Floating Bar */}
                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:left-5 sm:right-5 z-20 rounded-2xl border border-white/80 bg-white/92 p-4 shadow-2xl shadow-[#0B3B22]/15 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white p-0.5 shadow-sm ring-2 ring-[#FACC15] shrink-0">
                      <img
                        src="/images/club-logo.png"
                        alt="Logo BAM HVKTQS"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#008F39]">
                        Phòng CLB Sách &amp; Hành Động BAM
                      </p>
                      <p className="text-sm font-bold text-[#0B3B22]">
                        Phòng 412, Tầng 4, S9 mới • Hoạt động Thứ 7 &amp; Chủ Nhật
                      </p>
                    </div>
                  </div>
                  <a
                    href={CLUB_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shimmer inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0B3B22] px-4 py-2.5 text-xs font-bold text-[#FACC15] hover:bg-[#14532D] shrink-0 transition"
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

      {/* SECTION 1: FEATURED BOOKS WITH 3D TILT */}
      <section className="mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#008F39]">
                <Sparkles className="h-3.5 w-3.5" />
                Tủ sách dùng chung MTA
              </p>
              <h2 className="mt-1 font-editorial text-3xl sm:text-4xl font-bold text-[#0B3B22]">
                Đầu sách nổi bật tuần này
              </h2>
            </div>
            <Link
              href="/books"
              className="group inline-flex items-center gap-1.5 rounded-xl border border-[#C4D9CC] bg-white px-4 py-2.5 text-sm font-bold text-[#0B3B22] hover:border-[#008F39] hover:text-[#008F39] transition"
            >
              Xem toàn bộ tủ sách
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </RevealOnScroll>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredBooks.map((book, idx) => (
            <RevealOnScroll key={book.id} delay={idx * 80}>
              <Link
                href={`/books/${book.id}`}
                className="group card-elevated flex h-full flex-col overflow-hidden rounded-2xl border border-[#D7E5DC] bg-white p-4 shadow-2xs hover:border-[#008F39]/40"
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
                  <h3 className="mt-1 font-editorial text-base font-bold text-[#0B3B22] group-hover:text-[#008F39] transition line-clamp-1">
                    {book.title}
                  </h3>
                  <p className="text-xs text-[#425A4B] mt-0.5 line-clamp-1">
                    {book.author}
                  </p>
                  <div className="mt-auto pt-3 flex items-center justify-between border-t border-[#EAF3ED]">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        book.availableCopies > 0
                          ? "bg-emerald-50 text-emerald-800"
                          : "bg-rose-50 text-rose-700"
                      }`}
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      {book.availableCopies > 0
                        ? `Còn ${book.availableCopies}/${book.totalCopies} quyển`
                        : "Đang hết sách"}
                    </span>
                    <span className="text-xs font-bold text-[#0B3B22] group-hover:text-[#008F39] group-hover:translate-x-1 transition-all">
                      Mượn →
                    </span>
                  </div>
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* SECTION 2: CINEMATIC CLUB EVENTS GALLERY */}
      <section className="relative overflow-hidden bg-[#0B3B22] py-18 text-white border-y-4 border-[#FACC15]">
        {/* Ambient golden & emerald spotlights */}
        <div className="pointer-events-none absolute -top-24 right-10 h-80 w-80 rounded-full bg-[#FACC15]/12 blur-3xl animate-aurora" />
        <div className="pointer-events-none absolute -bottom-24 left-10 h-80 w-80 rounded-full bg-[#008F39]/25 blur-3xl animate-aurora-reverse" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#FACC15]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Hình ảnh thực tế từ Fanpage BAM HVKTQS
                </p>
                <h2 className="mt-1 font-editorial text-3xl sm:text-4xl font-bold text-white">
                  Sự kiện &amp; Dấu ấn Hoạt động CLB
                </h2>
              </div>
              <Link
                href="/events"
                className="group inline-flex items-center gap-1.5 rounded-xl border border-[#FACC15]/40 bg-white/10 px-4 py-2.5 text-sm font-bold text-[#FACC15] backdrop-blur-xs hover:bg-[#FACC15] hover:text-[#0B3B22] transition"
              >
                Xem tất cả sự kiện
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </RevealOnScroll>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredEvents.map((ev, idx) => (
              <RevealOnScroll key={ev.id} delay={(idx % 3) * 90}>
                <a
                  href={ev.facebookPostUrl || CLUB_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-xs transition-all duration-300 hover:-translate-y-1.5 hover:bg-white/[0.11] hover:border-[#FACC15]/75 hover:shadow-2xl hover:shadow-black/30"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-emerald-950">
                    <img
                      src={ev.coverImage}
                      alt={ev.title}
                      className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B3B22]/70 via-transparent to-transparent" />
                    <span
                      className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider shadow-md ${
                        ev.status === "UPCOMING"
                          ? "bg-[#008F39] text-white ring-1 ring-[#FACC15]"
                          : "bg-[#0B3B22]/90 text-[#FACC15] border border-[#FACC15]/40"
                      }`}
                    >
                      {EVENT_STATUS_LABELS[ev.status] || ev.status}
                    </span>
                    <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#0B3B22] shadow-sm">
                      {ev.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-3 text-xs text-[#FACC15] font-semibold">
                      <span className="inline-flex items-center gap-1">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {formatDate(ev.eventDate)}
                      </span>
                      {ev.endTime && (
                        <span className="inline-flex items-center gap-1 text-emerald-200">
                          <Clock className="h-3.5 w-3.5" />
                          đến {ev.endTime}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 font-editorial text-lg font-bold text-white group-hover:text-[#FACC15] transition line-clamp-2">
                      {ev.title}
                    </h3>
                    <p className="mt-2 text-sm text-emerald-100/80 line-clamp-2 flex-1">
                      {ev.summary}
                    </p>

                    <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between text-xs text-emerald-100/80">
                      <span className="inline-flex items-center gap-1 truncate max-w-[68%]">
                        <MapPin className="h-3.5 w-3.5 text-[#FACC15] shrink-0" />
                        <span className="truncate">{ev.location}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#FACC15] font-bold shrink-0">
                        Xem Fanpage
                        <ExternalLink className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </a>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: FUNDRAISER SHOP (MÓC KHÓA & LÌ XÌ) */}
      <section className="mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#008F39]">
                <HeartHandshake className="h-4 w-4" />
                Góc Gây Quỹ Tủ Sách Học Viện
              </p>
              <h2 className="mt-1 font-editorial text-3xl sm:text-4xl font-bold text-[#0B3B22]">
                Cửa hàng Móc khóa &amp; Bao Lì Xì CLB
              </h2>
              <p className="mt-1.5 text-sm text-[#425A4B] max-w-2xl">
                Mỗi chiếc móc khóa hay phong bao lì xì bạn ủng hộ sẽ biến thành những cuốn sách mới nằm trên kệ miễn phí của CLB Sách và Hành động HVKTQS.
              </p>
            </div>
            <Link
              href="/shop"
              className="group inline-flex items-center gap-1.5 rounded-xl border border-[#C4D9CC] bg-white px-4 py-2.5 text-sm font-bold text-[#0B3B22] hover:border-[#008F39] hover:text-[#008F39] transition shrink-0"
            >
              Xem toàn bộ cửa hàng
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </RevealOnScroll>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product, idx) => (
            <RevealOnScroll key={product.id} delay={idx * 80}>
              <ProductCard product={product} />
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* SECTION 4: INTERACTIVE 3-STEP TIMELINE & COMMUNITY CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <RevealOnScroll direction="scale">
          <div className="relative overflow-hidden rounded-3xl border border-[#C4D9CC] bg-gradient-to-br from-white via-[#F6FAF7] to-[#E4F4EA] p-8 sm:p-12 shadow-lg shadow-[#0B3B22]/5">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#FACC15]/20 blur-3xl" />

            <div className="relative grid gap-8 lg:grid-cols-12 items-center">
              <div className="lg:col-span-5 space-y-3.5">
                <span className="inline-block rounded-full bg-[#FEF9C3] border border-[#FACC15] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#854D0E]">
                  Quy trình mượn trả trực tuyến
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0B3B22]">
                  3 bước đơn giản để mượn sách miễn phí tại BAM
                </h2>
                <p className="text-sm text-[#425A4B] leading-relaxed">
                  Không thủ tục rườm rà. Đăng ký tài khoản thành viên một lần duy nhất bằng thông tin học viên/sinh viên HVKTQS để mượn sách và theo dõi hạn trả bất cứ lúc nào.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    href="/register"
                    className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-[#0B3B22] px-5 py-3 text-sm font-bold text-white shadow-md hover:bg-[#14532D] transition"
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

              <div className="lg:col-span-7 grid gap-4 sm:grid-cols-3">
                {[
                  {
                    step: "01",
                    title: "Chọn sách & Đăng ký",
                    desc: "Tìm cuốn sách bạn yêu thích trên thư viện web và gửi phiếu đăng ký mượn (7–21 ngày).",
                  },
                  {
                    step: "02",
                    title: "Nhận sách tại P.412 S9 mới",
                    desc: "Ban Chủ nhiệm duyệt phiếu, bạn ghé Phòng 412 (Tầng 4, Tòa S9 mới) vào Thứ 7 hoặc Chủ Nhật để nhận sách.",
                  },
                  {
                    step: "03",
                    title: "Hẹn trả trên Web",
                    desc: "Đọc xong chỉ cần bấm 'Đăng ký trả sách' trong trang Tài khoản và mang sách trả đúng hạn.",
                  },
                ].map((item) => (
                  <SpotlightCard
                    key={item.step}
                    className="card-elevated rounded-2xl border border-[#D7E5DC] bg-white p-5 shadow-xs"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F6ED] font-editorial text-lg font-bold text-[#008F39] ring-1 ring-[#008F39]/20">
                      {item.step}
                    </div>
                    <h3 className="mt-3 font-sans text-base font-bold text-[#0B3B22]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#425A4B]">
                      {item.desc}
                    </p>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>
    </div>
  );
}
