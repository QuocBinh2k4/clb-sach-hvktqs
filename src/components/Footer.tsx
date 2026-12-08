import React from "react";
import Link from "next/link";
import { MapPin, Mail, Phone, ExternalLink, Heart, Clock } from "lucide-react";
import { CLUB_INFO } from "@/lib/format";
import {
  CornerFiligree,
  LotusRosetteWatermark,
  OrnateDivider,
} from "./ClubOrnaments";

export function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden border-t-4 border-[#FACC15] bg-emerald-lattice text-white">
      <div className="pointer-events-none absolute inset-x-0 top-1.5 h-px bg-[#FACC15]/35" />
      <LotusRosetteWatermark className="absolute -right-24 -bottom-24 h-96 w-96 text-[#FACC15]/[0.07]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand Crest */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white p-1 shadow-xl ring-2 ring-[#FACC15] shrink-0">
                <img
                  src="/images/club-logo.png"
                  alt="Logo CLB Sách và Hành động HVKTQS"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-editorial text-xl sm:text-2xl font-bold text-white">
                  CLB Sách &amp; Hành Động HVKTQS — BAM
                </h3>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FACC15] mt-0.5">
                  Học viện Kỹ thuật Quân sự • Thành lập {CLUB_INFO.founded}
                </p>
              </div>
            </div>
            <p className="max-w-lg text-sm leading-relaxed text-emerald-100/85 border-l-2 border-[#FACC15]/60 pl-4">
              Cổng thông tin chính thức của Câu lạc bộ Sách và Hành động Học viện Kỹ thuật Quân sự (Book Action MTA — BAM). Lan tỏa văn hóa đọc và tinh thần{" "}
              <strong className="text-[#FACC15]">
                &ldquo;{CLUB_INFO.motto}&rdquo;
              </strong>{" "}
              qua 10 năm đồng hành cùng học viên, sinh viên MTA.
            </p>
            <div className="pt-1">
              <a
                href={CLUB_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-[#008F39] px-5 py-2.5 text-sm font-bold text-white border border-[#FACC15]/60 shadow-md transition hover:bg-[#FACC15] hover:text-[#072917]"
              >
                Theo dõi Fanpage Facebook BAM HVKTQS
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-sans text-xs font-extrabold uppercase tracking-[0.2em] text-[#FACC15] mb-4">
              Khám phá nhanh
            </h4>
            <ul className="space-y-2.5 text-sm text-emerald-100/85">
              <li>
                <Link href="/books" className="hover:text-[#FACC15] transition">
                  Thư viện &amp; Mượn sách trực tuyến
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-[#FACC15] transition">
                  Sự kiện &amp; Hoạt động CLB BAM
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-[#FACC15] transition">
                  Cửa hàng Móc khóa &amp; Lì xì
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-[#FACC15] transition">
                  Lịch sử mượn trả cá nhân
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#FACC15] transition">
                  Cổng Ban Chủ nhiệm (Admin)
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Ornate Club Room Plaque */}
          <div>
            <h4 className="font-sans text-xs font-extrabold uppercase tracking-[0.2em] text-[#FACC15] mb-4">
              Liên hệ &amp; Phòng CLB
            </h4>
            <ul className="space-y-3 text-sm text-emerald-100/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#FACC15] shrink-0 mt-0.5" />
                <span>
                  {CLUB_INFO.deskLocation}
                  <br />
                  <span className="text-xs text-emerald-200/70">
                    {CLUB_INFO.address}
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#FACC15] shrink-0" />
                <span>{CLUB_INFO.hotline}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#FACC15] shrink-0" />
                <span className="text-xs whitespace-nowrap">{CLUB_INFO.email}</span>
              </li>
            </ul>
            <div className="relative mt-4 rounded-xl bg-white/[0.08] border border-[#FACC15]/35 p-3.5 text-xs text-emerald-100">
              <CornerFiligree color="rgba(250, 204, 21, 0.5)" size={12} inset="inset-1" />
              <p className="inline-flex items-center gap-1.5 font-bold text-[#FACC15]">
                <Clock className="h-3.5 w-3.5" />
                Thời gian hoạt động
              </p>
              <p className="mt-1">
                Thứ 7 &amp; Chủ Nhật (Cuối tuần) tại Phòng 412, Tầng 4, Tòa S9 mới.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 mb-6">
          <OrnateDivider dark />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-emerald-200/75">
          <p>
            © {new Date().getFullYear()} CLB Sách &amp; Hành Động — Học viện Kỹ thuật Quân sự (BAM).
          </p>
          <p className="inline-flex items-center gap-1.5">
            Xây dựng với{" "}
            <Heart className="h-3.5 w-3.5 text-[#FACC15] fill-[#FACC15]" /> vì văn hóa đọc MTA
          </p>
        </div>
      </div>
    </footer>
  );
}
