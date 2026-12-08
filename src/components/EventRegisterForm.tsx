"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, AlertCircle, Send } from "lucide-react";
import { useApp } from "./Providers";

export function EventRegisterForm({
  eventId,
  eventStatus,
  isFull,
}: {
  eventId: string;
  eventStatus: string;
  isFull: boolean;
}) {
  const router = useRouter();
  const { user, toast } = useApp();
  const [fullName, setFullName] = useState("");
  const [studentCode, setStudentCode] = useState("");
  const [unit, setUnit] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (user) {
      setFullName((prev) => prev || user.fullName);
      setStudentCode((prev) => prev || user.studentCode);
      setUnit((prev) => prev || user.unit);
      setPhone((prev) => prev || user.phone);
      setEmail((prev) => prev || user.email);
    }
  }, [user]);

  if (eventStatus === "PAST") {
    return (
      <div className="rounded-2xl border border-[#D7E5DC] bg-[#ECF5EF] p-5 text-sm text-[#425A4B]">
        Sự kiện này đã diễn ra thành công. Hãy theo dõi mục <strong>Sự kiện CLB</strong> hoặc Fanpage để tham gia các chương trình sắp tới nhé!
      </div>
    );
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 space-y-2">
        <div className="flex items-center gap-2 text-emerald-800 font-bold">
          <CheckCircle2 className="h-5 w-5" />
          Đăng ký tham gia thành công!
        </div>
        <p className="text-sm text-emerald-900">
          CLB đã ghi nhận thông tin của bạn. Hẹn gặp bạn tại chương trình nhé!
        </p>
      </div>
    );
  }

  if (isFull) {
    return (
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
        Sự kiện hiện đã đủ số lượng đăng ký giữ chỗ. Bạn vẫn có thể theo dõi cập nhật thêm slot trên Fanpage CLB nhé!
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch(`/api/events/${eventId}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          studentCode,
          unit,
          phone,
          email,
          note,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Không thể đăng ký lúc này.");
        return;
      }
      setDone(true);
      toast("Đã đăng ký tham gia sự kiện thành công!");
      router.refresh();
    } catch {
      setError("Lỗi kết nối máy chủ.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#D7E5DC] bg-white p-6 space-y-4 shadow-sm"
    >
      <div>
        <h3 className="font-editorial text-xl font-bold text-[#0B3B22]">
          Đăng ký tham gia sự kiện
        </h3>
        <p className="mt-1 text-xs text-[#425A4B]">
          Điền thông tin để Ban Tổ chức giữ chỗ và chuẩn bị tài liệu chu đáo nhất.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800 flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      <div className="space-y-3">
        <div>
          <label className="block text-xs font-bold text-[#0B3B22] mb-1">
            Họ và tên *
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Nguyễn Văn A"
            className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3.5 py-2.5 text-sm focus:border-[#008F39] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-[#0B3B22] mb-1">
              Mã HV / SV
            </label>
            <input
              type="text"
              value={studentCode}
              onChange={(e) => setStudentCode(e.target.value)}
              placeholder="2215xxxx"
              className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3.5 py-2.5 text-sm focus:border-[#008F39] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#0B3B22] mb-1">
              Số điện thoại *
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="09xxxxxxxx"
              className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3.5 py-2.5 text-sm focus:border-[#008F39] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#0B3B22] mb-1">
            Lớp / Đại đội / Đơn vị
          </label>
          <input
            type="text"
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            placeholder="VD: CNTT1 - Đại đội 257"
            className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3.5 py-2.5 text-sm focus:border-[#008F39] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#0B3B22] mb-1">
            Email (nhận nhắc lịch)
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email@mta.edu.vn"
            className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3.5 py-2.5 text-sm focus:border-[#008F39] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#0B3B22] mb-1">
            Lời nhắn / Câu hỏi cho BTC
          </label>
          <textarea
            rows={2}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Không bắt buộc..."
            className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3.5 py-2.5 text-sm focus:border-[#008F39] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#008F39] py-3 text-sm font-bold text-white shadow-sm hover:bg-[#006E2C] disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {submitting ? "Đang gửi đăng ký..." : "Xác nhận tham gia"}
      </button>
    </form>
  );
}
