import React from "react";
import { prisma } from "@/lib/prisma";
import { BooksCatalogClient } from "@/components/BooksCatalogClient";
import { OrnatePageBanner } from "@/components/ClubOrnaments";

export const revalidate = 60;

export default async function BooksPage() {
  const books = await prisma.book.findMany({
    orderBy: [{ featured: "desc" }, { code: "asc" }],
  });

  const totalCopies = books.reduce((s, b) => s + b.totalCopies, 0);
  const availCopies = books.reduce((s, b) => s + b.availableCopies, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <OrnatePageBanner
        eyebrow="Thư viện CLB Sách & Hành Động HVKTQS (BAM)"
        title="Tủ sách Dùng chung Học viện"
        subtitle="Tra cứu các đầu sách hiện có tại Phòng 412, Tầng 4, Tòa S9 mới, kiểm tra số lượng còn sẵn và đăng ký mượn hoàn toàn miễn phí cho học viên, sinh viên."
        rightSlot={
          <div className="rounded-2xl border border-[#FACC15]/40 bg-white/10 px-5 py-3.5 backdrop-blur-xs text-right">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#FACC15]">
              Hiện trạng kho sách
            </p>
            <p className="font-editorial text-2xl font-bold text-white mt-0.5">
              {availCopies} / {totalCopies}{" "}
              <span className="text-sm font-sans font-normal text-emerald-100">
                bản sẵn sàng
              </span>
            </p>
          </div>
        }
      />

      <BooksCatalogClient initialBooks={books} />
    </div>
  );
}
