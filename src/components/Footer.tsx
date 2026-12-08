import React from "react";
import Link from "next/link";
import { MapPin, Mail, Phone, ExternalLink, Heart } from "lucide-react";
import { CLUB_INFO } from "@/lib/format";

export function Footer() {
  return (
    <footer className="mt-20 border-t-4 border-[#FACC15] bg-[#0B3B22] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand with Official Logo */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white p-1 shadow-md ring-2 ring-[#FACC15] shrink-0">
                <img
                  src="/images/club-logo.png"
                  alt="Logo CLB Sách và Hành động HVKTQS"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-editorial text-xl font-bold text-white">
                  CLB Sách &amp; Hành Động HVKTQS — BAM
                </h3>
                <p className="text-xs font-bold uppercase tracking-widest text-[#FACC15]">
                  Học viện Kỹ thuật Quân sự • Thành lập {CLUB_INFO.founded}
                </p>
              </div>
            </div>
            <p className="max-w-lg text-sm leading-relaxed text-emerald-100/85">
              Cổng thông tin chính thức của Câu lạc bộ Sách và Hành động Học viện Kỹ thuật Quân sự (Book Action MTA — BAM). Nơi kết nối sinh viên, học viên yêu sách, xây dựng tủ sách miễn phí và lan tỏa tinh thần{" "}
              <strong className="text-[#FACC15]">
                &ldquo;{CLUB_INFO.motto}&rdquo;
              </strong>
              .
            </p>
            <div className="pt-1">
              <a
                href={CLUB_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#008F39] px-4 py-2.5 text-sm font-bold text-white border border-[#FACC15]/50 transition hover:bg-[#FACC15] hover:text-[#0B3B22]"
              >
                Theo dõi Fanpage Facebook BAM HVKTQS
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-sans text-sm font-bold uppercase tracking-wider text-[#FACC15] mb-4">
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

          {/* Column 3: Contact */}
          <div>
            <h4 className="font-sans text-sm font-bold uppercase tracking-wider text-[#FACC15] mb-4">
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
                <span className="break-all">{CLUB_INFO.email}</span>
              </li>
            </ul>
            <p className="mt-4 rounded-xl bg-white/10 border border-[#FACC15]/25 p-3 text-xs text-emerald-100">
              <strong className="text-[#FACC15]">Thời gian hoạt động:</strong> Thứ 7 &amp; Chủ Nhật (Cuối tuần) tại Phòng 412, Tầng 4, Tòa S9 mới.
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-emerald-200/75">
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
