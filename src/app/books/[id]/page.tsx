import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  Building2,
  Calendar,
  FileText,
  MapPin,
  CheckCircle2,
  ShieldAlert,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { BookCover } from "@/components/BookCover";
import { BorrowBookForm } from "@/components/BorrowBookForm";

export const dynamic = "force-dynamic";

export default async function BookDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const book = await prisma.book.findUnique({
    where: { id },
    include: {
      _count: { select: { borrowRecords: true } },
    },
  });

  if (!book) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/books"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#425A4B] hover:text-[#008F39] mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Quay lại Thư viện Sách
      </Link>

      <div className="grid gap-10 lg:grid-cols-12 items-start">
        {/* Left: Cover & Quick Facts */}
        <div className="lg:col-span-4 space-y-5">
          <BookCover
            title={book.title}
            author={book.author}
            code={book.code}
            category={book.category}
            coverImage={book.coverImage}
            accentColor={book.accentColor}
            className="aspect-[3/4] w-full max-w-xs mx-auto lg:max-w-none shadow-xl"
          />

          <div className="rounded-2xl border border-[#D7E5DC] bg-white p-5 space-y-3 text-sm">
            <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-[#008F39]">
              Thông tin thư mục
            </h3>
            <div className="space-y-2.5 text-[#425A4B]">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4 text-slate-400" /> Mã sách CLB
                </span>
                <span className="font-mono font-bold text-[#0B3B22]">{book.code}</span>
              </div>
              {book.publisher && (
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="h-4 w-4 text-slate-400" /> Nhà xuất bản
                  </span>
                  <span className="font-medium text-[#0B3B22] text-right">
                    {book.publisher}
                  </span>
                </div>
              )}
              {book.publishYear && (
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-slate-400" /> Năm xuất bản
                  </span>
                  <span className="font-medium text-[#0B3B22]">{book.publishYear}</span>
                </div>
              )}
              {book.pages && (
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5">
                    <FileText className="h-4 w-4 text-slate-400" /> Số trang
                  </span>
                  <span className="font-medium text-[#0B3B22]">{book.pages} trang</span>
                </div>
              )}
              <div className="flex items-start justify-between gap-2 pt-2 border-t border-[#EAF3ED]">
                <span className="inline-flex items-center gap-1.5 shrink-0">
                  <MapPin className="h-4 w-4 text-[#008F39]" /> Vị trí kệ
                </span>
                <span className="font-semibold text-[#0B3B22] text-right">
                  {book.shelfLocation}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Synopsis & Borrow Form */}
        <div className="lg:col-span-8 space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#E8F6ED] px-3 py-1 text-xs font-bold text-[#006E2C]">
                {book.category}
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                  book.availableCopies > 0
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-rose-50 text-rose-700 border border-rose-200"
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {book.availableCopies > 0
                  ? `Còn sẵn ${book.availableCopies} / ${book.totalCopies} bản`
                  : `Đang hết sách (0 / ${book.totalCopies})`}
              </span>
              <span className="text-xs text-[#425A4B]">
                • {book._count.borrowRecords} lượt đăng ký mượn
              </span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0B3B22] leading-tight">
              {book.title}
            </h1>
            <p className="text-base font-medium text-[#425A4B]">
              Tác giả: <strong className="text-[#0B3B22]">{book.author}</strong>
            </p>
          </div>

          <div className="rounded-2xl border border-[#D7E5DC] bg-white p-6">
            <h2 className="font-sans text-xs font-bold uppercase tracking-wider text-[#008F39] mb-2.5">
              Giới thiệu nội dung
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#334155] whitespace-pre-line">
              {book.description ||
                "Đầu sách tuyển chọn thuộc Tủ sách dùng chung của CLB Sách và Hành động - Học viện Kỹ thuật Quân sự."}
            </p>
          </div>

          {/* Borrow Form */}
          <BorrowBookForm
            bookId={book.id}
            bookTitle={book.title}
            availableCopies={book.availableCopies}
          />

          {/* Borrowing Rules */}
          <div className="rounded-2xl border border-[#D7E5DC] bg-[#ECF5EF]/70 p-5 text-xs sm:text-sm text-[#425A4B] space-y-2">
            <p className="font-bold text-[#0B3B22] inline-flex items-center gap-1.5">
              <ShieldAlert className="h-4 w-4 text-[#008F39]" />
              Nội quy mượn &amp; trả sách CLB Sách và Hành động HVKTQS
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Mỗi thành viên được mượn tối đa <strong>3 cuốn sách</strong> cùng lúc hoàn toàn miễn phí.</li>
              <li>Giữ gìn sách sạch sẽ, không viết vẽ, gập góc hay làm rách trang sách.</li>
              <li>Khi đọc xong, vui lòng bấm <strong>&ldquo;Đăng ký trả sách&rdquo;</strong> trong mục Tài khoản và bàn giao tại <strong>Phòng 412, Tầng 4, Tòa S9 mới</strong> vào hai ngày cuối tuần (Thứ 7 &amp; Chủ Nhật).</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
