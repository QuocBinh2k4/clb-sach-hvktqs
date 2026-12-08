"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookMarked,
  Calendar,
  CheckCircle2,
  LogIn,
  Clock,
  AlertCircle,
} from "lucide-react";
import { useApp } from "./Providers";

export function BorrowBookForm({
  bookId,
  bookTitle,
  availableCopies,
}: {
  bookId: string;
  bookTitle: string;
  availableCopies: number;
}) {
  const router = useRouter();
  const { user, authLoading, toast } = useApp();
  const [durationDays, setDurationDays] = useState(14);
  const [pickupDate, setPickupDate] = useState(() => {
    const tomorrow = new Date(Date.now() + 86400000);
    return tomorrow.toISOString().split("T")[0];
  });
  const [memberNote, setMemberNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successCode, setSuccessCode] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/borrows", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookId,
          durationDays,
          pickupDate,
          memberNote,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Không thể đăng ký mượn sách.");
        return;
      }
      setSuccessCode(data.record.code);
      toast(`Đã gửi phiếu đăng ký mượn (${data.record.code})!`);
      router.refresh();
    } catch {
      setError("Có lỗi kết nối, vui lòng thử lại.");
    } finally {
      setSubmitting(false);
    }
  };

  if (successCode) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/90 p-6 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-editorial text-lg font-bold text-emerald-950">
              Đăng ký mượn sách thành công!
            </h3>
            <p className="mt-1 text-sm text-emerald-900">
              Mã phiếu mượn của bạn là{" "}
              <strong className="font-mono bg-white px-2 py-0.5 rounded border border-emerald-200">
                {successCode}
              </strong>
              . Ban Chủ nhiệm sẽ duyệt phiếu và giữ cuốn <strong>{bookTitle}</strong> cho bạn tại Phòng 412, Tầng 4, Tòa S9 mới (hoạt động Thứ 7 &amp; Chủ Nhật).
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/account"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0B3B22] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#14532D]"
          >
            Xem phiếu mượn trong Tài khoản
          </Link>
          <Link
            href="/books"
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-300 bg-white px-4 py-2.5 text-sm font-semibold text-emerald-900 hover:bg-emerald-100/50"
          >
            Tiếp tục xem tủ sách
          </Link>
        </div>
      </div>
    );
  }

  if (availableCopies <= 0) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6">
        <div className="flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-sans text-base font-bold text-rose-900">
              Đầu sách hiện tạm hết bản sẵn sàng
            </h3>
            <p className="mt-1 text-sm text-rose-800">
              Tất cả các bản in của cuốn sách này đang được bạn đọc khác mượn. Hãy quay lại sau vài ngày hoặc chọn một đầu sách khác trong tủ sách nhé!
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!authLoading && !user) {
    return (
      <div className="rounded-2xl border border-[#D7E5DC] bg-white p-6 space-y-4 shadow-2xs">
        <div className="flex items-center gap-2.5 text-[#0B3B22]">
          <BookMarked className="h-5 w-5 text-[#008F39]" />
          <h3 className="font-editorial text-lg font-bold">
            Đăng ký mượn sách trực tuyến
          </h3>
        </div>
        <p className="text-sm text-[#425A4B] leading-relaxed">
          Vui lòng đăng nhập tài khoản thành viên CLB (Học viên / Sinh viên HVKTQS) để gửi phiếu đăng ký mượn sách và theo dõi hạn trả trực tuyến.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href={`/login?next=/books/${bookId}`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#008F39] px-5 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-[#006E2C]"
          >
            <LogIn className="h-4 w-4" />
            Đăng nhập để mượn sách
          </Link>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-xl border border-[#0B3B22] px-5 py-2.5 text-sm font-bold text-[#0B3B22] hover:bg-[#0B3B22] hover:text-white transition"
          >
            Chưa có tài khoản? Đăng ký ngay
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#D7E5DC] bg-white p-6 space-y-5 shadow-2xs"
    >
      <div className="flex items-center justify-between gap-2 border-b border-[#EAF3ED] pb-3.5">
        <div className="flex items-center gap-2.5">
          <BookMarked className="h-5 w-5 text-[#008F39]" />
          <h3 className="font-editorial text-lg font-bold text-[#0B3B22]">
            Phiếu đăng ký mượn sách
          </h3>
        </div>
        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
          Miễn phí 100%
        </span>
      </div>

      {user && (
        <div className="rounded-xl bg-[#F6FAF7] border border-[#D7E5DC] px-4 py-3 text-xs text-[#425A4B] flex flex-wrap gap-x-6 gap-y-1">
          <span>
            Người mượn: <strong className="text-[#0B3B22]">{user.fullName}</strong>
          </span>
          {user.studentCode && (
            <span>
              Mã HV/SV: <strong className="text-[#0B3B22]">{user.studentCode}</strong>
            </span>
          )}
          {user.unit && (
            <span>
              Đơn vị: <strong className="text-[#0B3B22]">{user.unit}</strong>
            </span>
          )}
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#425A4B] mb-1.5">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> Thời hạn mượn dự kiến
            </span>
          </label>
          <select
            value={durationDays}
            onChange={(e) => setDurationDays(Number(e.target.value))}
            className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3.5 py-2.5 text-sm font-medium text-[#0B3B22] focus:border-[#008F39] focus:bg-white focus:outline-none"
          >
            <option value={7}>7 ngày (1 tuần)</option>
            <option value={14}>14 ngày (2 tuần — Khuyên dùng)</option>
            <option value={21}>21 ngày (3 tuần)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#425A4B] mb-1.5">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" /> Ngày hẹn qua P.412 S9 mới lấy sách (T7 / CN)
            </span>
          </label>
          <input
            type="date"
            required
            value={pickupDate}
            onChange={(e) => setPickupDate(e.target.value)}
            className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3.5 py-2.5 text-sm font-medium text-[#0B3B22] focus:border-[#008F39] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-[#425A4B] mb-1.5">
          Ghi chú cho Ban Chủ nhiệm (không bắt buộc)
        </label>
        <textarea
          rows={2}
          value={memberNote}
          onChange={(e) => setMemberNote(e.target.value)}
          placeholder="Ví dụ: Mình qua nhận sách vào chiều Thứ 7 tại Phòng 412 S9 mới..."
          className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3.5 py-2.5 text-sm text-[#0B3B22] placeholder:text-slate-400 focus:border-[#008F39] focus:bg-white focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-xl bg-[#008F39] py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#006E2C] disabled:opacity-60"
      >
        {submitting ? "Đang gửi phiếu đăng ký..." : "Gửi phiếu đăng ký mượn sách"}
      </button>
    </form>
  );
}
