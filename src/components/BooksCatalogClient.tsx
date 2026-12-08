"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Filter, CheckCircle2, BookOpen, MapPin } from "lucide-react";
import { BookCover } from "./BookCover";
import { BOOK_CATEGORIES } from "@/lib/format";

export type BookDTO = {
  id: string;
  code: string;
  title: string;
  author: string;
  category: string;
  publisher: string;
  publishYear: number | null;
  pages: number | null;
  description: string;
  coverImage: string;
  accentColor: string;
  totalCopies: number;
  availableCopies: number;
  shelfLocation: string;
  featured: boolean;
};

export function BooksCatalogClient({ initialBooks }: { initialBooks: BookDTO[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("ALL");
  const [availableOnly, setAvailableOnly] = useState(false);

  const categories = useMemo(() => {
    const set = new Set<string>(BOOK_CATEGORIES);
    initialBooks.forEach((b) => set.add(b.category));
    return ["ALL", ...Array.from(set)];
  }, [initialBooks]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return initialBooks.filter((b) => {
      if (category !== "ALL" && b.category !== category) return false;
      if (availableOnly && b.availableCopies <= 0) return false;
      if (!q) return true;
      return (
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.code.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q)
      );
    });
  }, [initialBooks, query, category, availableOnly]);

  return (
    <div>
      {/* Search & Filter Bar */}
      <div className="rounded-2xl border border-[#D7E5DC] bg-white p-4 sm:p-5 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm theo tên sách, tác giả, mã sách (vd: BNA-001)..."
              className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] py-2.5 pl-10 pr-4 text-sm text-[#0B3B22] placeholder:text-slate-400 focus:border-[#008F39] focus:bg-white focus:outline-none"
            />
          </div>

          <label className="inline-flex items-center gap-2.5 rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-4 py-2.5 text-sm font-medium text-[#0B3B22] cursor-pointer select-none">
            <input
              type="checkbox"
              checked={availableOnly}
              onChange={(e) => setAvailableOnly(e.target.checked)}
              className="h-4 w-4 accent-[#008F39] rounded"
            />
            Chỉ hiện sách đang còn
          </label>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#425A4B] mr-1">
            <Filter className="h-3.5 w-3.5" />
            Thể loại:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                category === cat
                  ? "bg-[#0B3B22] text-white shadow-xs"
                  : "bg-[#F6FAF7] text-[#0B3B22] border border-[#D7E5DC] hover:border-[#008F39] hover:text-[#008F39]"
              }`}
            >
              {cat === "ALL" ? "Tất cả thể loại" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-6 mb-4 flex items-center justify-between text-sm text-[#425A4B]">
        <p>
          Đang hiển thị <strong className="text-[#0B3B22]">{filtered.length}</strong> /{" "}
          {initialBooks.length} đầu sách trong tủ sách CLB
        </p>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#D7E5DC] bg-white py-16 text-center">
          <BookOpen className="mx-auto h-10 w-10 text-slate-300" />
          <p className="mt-3 font-editorial text-lg font-bold text-[#0B3B22]">
            Không tìm thấy đầu sách phù hợp
          </p>
          <p className="mt-1 text-sm text-[#425A4B]">
            Hãy thử từ khóa khác hoặc bỏ bộ lọc thể loại nhé.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((book) => (
            <Link
              key={book.id}
              href={`/books/${book.id}`}
              className="group card-elevated flex flex-col overflow-hidden rounded-2xl border border-[#D7E5DC] bg-white p-4 shadow-2xs hover:border-[#008F39]/50"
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
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#008F39] truncate">
                    {book.category}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    {book.code}
                  </span>
                </div>
                <h3 className="mt-1 font-editorial text-base font-bold text-[#0B3B22] group-hover:text-[#008F39] transition line-clamp-2">
                  {book.title}
                </h3>
                <p className="mt-0.5 text-xs text-[#425A4B] line-clamp-1">
                  {book.author}
                </p>

                <p className="mt-2 flex items-center gap-1 text-[11px] text-slate-500">
                  <MapPin className="h-3 w-3 text-slate-400 shrink-0" />
                  <span className="truncate">{book.shelfLocation}</span>
                </p>

                <div className="mt-auto pt-3 flex items-center justify-between border-t border-[#EAF3ED]">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      book.availableCopies > 0
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-rose-50 text-rose-700"
                    }`}
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    {book.availableCopies > 0
                      ? `Còn ${book.availableCopies}/${book.totalCopies}`
                      : "Hết sách"}
                  </span>
                  <span className="text-xs font-bold text-[#0B3B22] group-hover:text-[#008F39]">
                    Chi tiết &amp; Mượn →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
