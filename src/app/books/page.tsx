import React from "react";
import { BookOpen } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { BooksCatalogClient } from "@/components/BooksCatalogClient";

export const dynamic = "force-dynamic";

export default async function BooksPage() {
  const books = await prisma.book.findMany({
    orderBy: [{ featured: "desc" }, { code: "asc" }],
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#008F39]">
            <BookOpen className="h-4 w-4" />
            Thư viện CLB Sách &amp; Hành động HVKTQS
          </div>
          <h1 className="mt-1.5 font-editorial text-3xl sm:text-4xl font-bold text-[#0B3B22]">
            Tủ sách Học viện
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#425A4B]">
            Tra cứu các đầu sách hiện có, kiểm tra số lượng còn sẵn và đăng ký mượn sách miễn phí trực tuyến.
          </p>
        </div>
      </div>

      <BooksCatalogClient initialBooks={books} />
    </div>
  );
}
