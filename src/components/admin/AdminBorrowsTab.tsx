"use client";

import React, { useMemo, useState } from "react";
import { Check, X, RotateCcw, CalendarPlus, Search } from "lucide-react";
import { BORROW_STATUS_META, formatDate } from "@/lib/format";

export type AdminBorrowDTO = {
  id: string;
  code: string;
  status: string;
  durationDays: number;
  pickupDate: string | null;
  borrowDate: string | null;
  dueDate: string | null;
  returnedAt: string | null;
  memberNote: string;
  adminNote: string;
  createdAt: string;
  book: {
    id: string;
    code: string;
    title: string;
    author: string;
  };
  user: {
    id: string;
    fullName: string;
    email: string;
    studentCode: string;
    unit: string;
    phone: string;
  };
};

export function AdminBorrowsTab({
  records,
  onRefresh,
  toast,
}: {
  records: AdminBorrowDTO[];
  onRefresh: () => Promise<void>;
  toast: (msg: string, type?: "success" | "error") => void;
}) {
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return records.filter((r) => {
      if (statusFilter !== "ALL" && r.status !== statusFilter) return false;
      if (!q) return true;
      return (
        r.code.toLowerCase().includes(q) ||
        r.book.title.toLowerCase().includes(q) ||
        r.book.code.toLowerCase().includes(q) ||
        r.user.fullName.toLowerCase().includes(q) ||
        r.user.studentCode.toLowerCase().includes(q) ||
        r.user.phone.includes(q)
      );
    });
  }, [records, statusFilter, query]);

  const runAction = async (
    id: string,
    action: "APPROVE" | "REJECT" | "CONFIRM_RETURN" | "EXTEND",
    successMsg: string
  ) => {
    setBusyId(id);
    try {
      const res = await fetch(`/api/borrows/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast(data.error || "Thao tác thất bại.", "error");
        return;
      }
      toast(successMsg);
      await onRefresh();
    } finally {
      setBusyId(null);
    }
  };

  const counts = useMemo(() => {
    const map: Record<string, number> = { ALL: records.length };
    for (const r of records) {
      map[r.status] = (map[r.status] || 0) + 1;
    }
    return map;
  }, [records]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "ALL", label: "Tất cả" },
            { id: "PENDING", label: "Chờ duyệt" },
            { id: "RETURN_REQUESTED", label: "Đang hẹn trả" },
            { id: "BORROWED", label: "Đang mượn" },
            { id: "RETURNED", label: "Đã trả" },
            { id: "REJECTED", label: "Từ chối" },
          ].map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStatusFilter(s.id)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                statusFilter === s.id
                  ? "bg-[#0B3B22] text-white"
                  : "bg-white border border-[#D7E5DC] text-[#0B3B22] hover:border-[#008F39]"
              }`}
            >
              {s.label} ({counts[s.id] || 0})
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm mã phiếu, tên SV, tên sách..."
            className="w-full rounded-xl border border-[#C4D9CC] bg-white py-2 pl-9 pr-3 text-xs focus:border-[#008F39] focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#D7E5DC] bg-white p-12 text-center text-sm text-[#425A4B]">
          Không có phiếu mượn trả nào khớp bộ lọc.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((rec) => {
            const meta = BORROW_STATUS_META[rec.status] || BORROW_STATUS_META.PENDING;
            const isOverdue =
              ["BORROWED", "RETURN_REQUESTED"].includes(rec.status) &&
              rec.dueDate &&
              new Date(rec.dueDate) < new Date();
            const isBusy = busyId === rec.id;

            return (
              <div
                key={rec.id}
                className="rounded-2xl border border-[#D7E5DC] bg-white p-4 sm:p-5 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#0B3B22] bg-[#F6FAF7] px-2 py-0.5 rounded border border-[#D7E5DC]">
                      {rec.code}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${meta.bg} ${meta.color} ${meta.border}`}
                    >
                      {meta.label}
                    </span>
                    {isOverdue && (
                      <span className="rounded-full bg-rose-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                        Quá hạn
                      </span>
                    )}
                  </div>

                  <p className="font-editorial text-base font-bold text-[#0B3B22]">
                    {rec.book.title}{" "}
                    <span className="font-mono text-xs font-normal text-slate-400">
                      ({rec.book.code})
                    </span>
                  </p>

                  <p className="text-xs text-[#425A4B]">
                    Người mượn: <strong className="text-[#0B3B22]">{rec.user.fullName}</strong>{" "}
                    {rec.user.studentCode ? `(${rec.user.studentCode})` : ""} •{" "}
                    {rec.user.unit} • SĐT: <strong>{rec.user.phone}</strong>
                  </p>

                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#425A4B]">
                    <span>Hẹn lấy: {formatDate(rec.pickupDate)}</span>
                    {rec.borrowDate && <span>Ngày mượn: {formatDate(rec.borrowDate)}</span>}
                    {rec.dueDate && (
                      <span className={isOverdue ? "text-rose-700 font-bold" : ""}>
                        Hạn trả: {formatDate(rec.dueDate)}
                      </span>
                    )}
                    {rec.returnedAt && (
                      <span className="text-emerald-700">
                        Đã trả: {formatDate(rec.returnedAt)}
                      </span>
                    )}
                  </div>

                  {rec.memberNote && (
                    <p className="text-xs text-[#425A4B] bg-[#F6FAF7] rounded-lg px-3 py-1.5 whitespace-pre-line">
                      Ghi chú bạn đọc: {rec.memberNote}
                    </p>
                  )}
                </div>

                {/* Action controls */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {rec.status === "PENDING" && (
                    <>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() =>
                          runAction(
                            rec.id,
                            "APPROVE",
                            `Đã duyệt & bàn giao phiếu ${rec.code}`
                          )
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-50"
                      >
                        <Check className="h-3.5 w-3.5" />
                        Duyệt &amp; Giao sách
                      </button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() =>
                          runAction(rec.id, "REJECT", `Đã từ chối phiếu ${rec.code}`)
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 disabled:opacity-50"
                      >
                        <X className="h-3.5 w-3.5" />
                        Từ chối
                      </button>
                    </>
                  )}

                  {["BORROWED", "RETURN_REQUESTED"].includes(rec.status) && (
                    <>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() =>
                          runAction(
                            rec.id,
                            "CONFIRM_RETURN",
                            `Đã xác nhận trả sách (${rec.code})`
                          )
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#008F39] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#006E2C] disabled:opacity-50"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Xác nhận đã trả
                      </button>
                      {rec.status === "BORROWED" && (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() =>
                            runAction(
                              rec.id,
                              "EXTEND",
                              `Đã gia hạn +7 ngày cho phiếu ${rec.code}`
                            )
                          }
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3 py-2 text-xs font-bold text-[#0B3B22] hover:bg-white disabled:opacity-50"
                        >
                          <CalendarPlus className="h-3.5 w-3.5" />
                          Gia hạn +7d
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
