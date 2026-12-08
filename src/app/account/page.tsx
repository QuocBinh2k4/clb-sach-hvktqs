"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  ShoppingBag,
  CalendarDays,
  User,
  RotateCcw,
  XCircle,
  QrCode,
  ShieldCheck,
  Clock,
  MapPin,
  LogIn,
} from "lucide-react";
import { useApp } from "@/components/Providers";
import { BookCover } from "@/components/BookCover";
import {
  BORROW_STATUS_META,
  ORDER_STATUS_META,
  buildVietQRUrl,
  formatDate,
  formatDateTime,
  formatVND,
} from "@/lib/format";

type BorrowItem = {
  id: string;
  code: string;
  status: string;
  durationDays: number;
  pickupDate: string | null;
  borrowDate: string | null;
  dueDate: string | null;
  returnRequestedAt: string | null;
  returnedAt: string | null;
  memberNote: string;
  adminNote: string;
  createdAt: string;
  book: {
    id: string;
    code: string;
    title: string;
    author: string;
    category: string;
    coverImage: string;
    accentColor: string;
    shelfLocation: string;
  };
};

type OrderItemDTO = {
  id: string;
  orderCode: string;
  deliveryMethod: string;
  deliveryAddress: string;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  totalAmount: number;
  note: string;
  createdAt: string;
  items: {
    id: string;
    productName: string;
    unitPrice: number;
    quantity: number;
  }[];
};

type EventRegItem = {
  id: string;
  createdAt: string;
  event: {
    id: string;
    slug: string;
    title: string;
    category: string;
    eventDate: string;
    endTime: string;
    location: string;
    status: string;
    coverImage: string;
  };
};

export default function AccountPage() {
  const { user, authLoading, toast } = useApp();
  const [tab, setTab] = useState<"borrows" | "orders" | "events">("borrows");
  const [borrows, setBorrows] = useState<BorrowItem[]>([]);
  const [orders, setOrders] = useState<OrderItemDTO[]>([]);
  const [registrations, setRegistrations] = useState<EventRegItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Return modal state
  const [returnTarget, setReturnTarget] = useState<BorrowItem | null>(null);
  const [returnNote, setReturnNote] = useState("");
  const [actionBusy, setActionBusy] = useState(false);

  // QR preview modal
  const [qrOrder, setQrOrder] = useState<OrderItemDTO | null>(null);

  const loadData = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const [bRes, oRes, eRes] = await Promise.all([
        fetch("/api/borrows", { cache: "no-store" }),
        fetch("/api/orders", { cache: "no-store" }),
        fetch("/api/account/registrations", { cache: "no-store" }),
      ]);
      if (bRes.ok) {
        const d = await bRes.json();
        setBorrows(d.records || []);
      }
      if (oRes.ok) {
        const d = await oRes.json();
        setOrders(d.orders || []);
      }
      if (eRes.ok) {
        const d = await eRes.json();
        setRegistrations(d.registrations || []);
      }
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      loadData();
    } else if (!authLoading) {
      setLoading(false);
    }
  }, [user, authLoading, loadData]);

  const handleCancelBorrow = async (record: BorrowItem) => {
    if (!confirm(`Bạn chắc chắn muốn hủy phiếu đăng ký mượn "${record.book.title}"?`)) {
      return;
    }
    setActionBusy(true);
    try {
      const res = await fetch(`/api/borrows/${record.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "CANCEL" }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast(data.error || "Không thể hủy phiếu mượn.", "error");
        return;
      }
      toast("Đã hủy phiếu đăng ký mượn sách.");
      await loadData();
    } finally {
      setActionBusy(false);
    }
  };

  const handleRequestReturn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!returnTarget) return;
    setActionBusy(true);
    try {
      const res = await fetch(`/api/borrows/${returnTarget.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "REQUEST_RETURN",
          note: returnNote || "Hẹn trả sách tại Phòng 412, Tầng 4, Tòa S9 mới (Thứ 7 / Chủ Nhật).",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast(data.error || "Không thể gửi yêu cầu trả sách.", "error");
        return;
      }
      toast("Đã gửi lịch hẹn trả sách cho Ban Chủ nhiệm!");
      setReturnTarget(null);
      setReturnNote("");
      await loadData();
    } finally {
      setActionBusy(false);
    }
  };

  if (!authLoading && !user) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8F6ED] text-[#008F39]">
          <User className="h-7 w-7" />
        </div>
        <h1 className="font-editorial text-2xl font-bold text-[#0B3B22]">
          Vui lòng đăng nhập tài khoản
        </h1>
        <p className="text-sm text-[#425A4B]">
          Đăng nhập để theo dõi sách đang mượn, đăng ký trả sách và xem đơn hàng ủng hộ CLB.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Link
            href="/login?next=/account"
            className="inline-flex items-center gap-2 rounded-xl bg-[#008F39] px-5 py-3 text-sm font-bold text-white hover:bg-[#006E2C]"
          >
            <LogIn className="h-4 w-4" />
            Đăng nhập ngay
          </Link>
          <Link
            href="/register"
            className="rounded-xl border border-[#0B3B22] px-5 py-3 text-sm font-bold text-[#0B3B22] hover:bg-white"
          >
            Đăng ký mới
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      {/* Profile Banner */}
      {user && (
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B3B22] via-[#11502F] to-[#0B3B22] border-b-4 border-[#FACC15] p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 animate-fade-up">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#008F39] text-white font-editorial text-2xl font-bold shrink-0">
              {user.fullName.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-editorial text-2xl font-bold">{user.fullName}</h1>
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#FACC15]">
                  {user.role === "ADMIN" ? "Ban Chủ nhiệm CLB" : "Thành viên CLB"}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-300">
                {user.studentCode ? `Mã HV/SV: ${user.studentCode} • ` : ""}
                {user.unit || user.email}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">
                {user.email} • SĐT: {user.phone || "Chưa cập nhật"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {user.role === "ADMIN" && (
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 rounded-xl bg-[#008F39] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#006E2C]"
              >
                <ShieldCheck className="h-4 w-4" />
                Vào Trang Quản trị CLB
              </Link>
            )}
            <Link
              href="/books"
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 border border-white/15 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/20"
            >
              <BookOpen className="h-4 w-4" />
              Mượn thêm sách
            </Link>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#D7E5DC] pb-3">
        {[
          {
            id: "borrows" as const,
            label: "Sách mượn & Trả",
            count: borrows.length,
            icon: BookOpen,
          },
          {
            id: "orders" as const,
            label: "Đơn hàng Cửa hàng",
            count: orders.length,
            icon: ShoppingBag,
          },
          {
            id: "events" as const,
            label: "Sự kiện đã đăng ký",
            count: registrations.length,
            icon: CalendarDays,
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                tab === item.id
                  ? "bg-[#0B3B22] text-white shadow-xs"
                  : "bg-white border border-[#D7E5DC] text-[#0B3B22] hover:border-[#008F39]"
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  tab === item.id
                    ? "bg-white/20 text-white"
                    : "bg-[#F6FAF7] text-[#425A4B]"
                }`}
              >
                {item.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {loading ? (
        <div className="py-16 text-center text-sm text-[#425A4B]">
          Đang tải dữ liệu tài khoản...
        </div>
      ) : tab === "borrows" ? (
        <div className="space-y-4">
          {borrows.length === 0 ? (
            <div className="rounded-2xl border border-[#D7E5DC] bg-white p-12 text-center space-y-3">
              <BookOpen className="mx-auto h-10 w-10 text-slate-300" />
              <p className="font-editorial text-lg font-bold text-[#0B3B22]">
                Bạn chưa mượn cuốn sách nào
              </p>
              <p className="text-sm text-[#425A4B]">
                Ghé thư viện CLB để chọn cho mình một cuốn sách hay hoàn toàn miễn phí nhé!
              </p>
              <Link
                href="/books"
                className="inline-flex items-center gap-2 rounded-xl bg-[#008F39] px-4 py-2.5 text-sm font-bold text-white"
              >
                Khám phá tủ sách
              </Link>
            </div>
          ) : (
            borrows.map((rec) => {
              const meta = BORROW_STATUS_META[rec.status] || BORROW_STATUS_META.PENDING;
              const isOverdue =
                ["BORROWED", "RETURN_REQUESTED"].includes(rec.status) &&
                rec.dueDate &&
                new Date(rec.dueDate) < new Date();

              return (
                <div
                  key={rec.id}
                  className="rounded-2xl border border-[#D7E5DC] bg-white p-5 shadow-2xs flex flex-col sm:flex-row gap-5"
                >
                  <Link href={`/books/${rec.book.id}`} className="shrink-0">
                    <BookCover
                      title={rec.book.title}
                      author={rec.book.author}
                      code={rec.book.code}
                      category={rec.book.category}
                      coverImage={rec.book.coverImage}
                      accentColor={rec.book.accentColor}
                      compact
                      className="w-24 aspect-[3/4]"
                    />
                  </Link>

                  <div className="flex-1 min-w-0 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#425A4B] bg-[#F6FAF7] px-2 py-0.5 rounded border border-[#D7E5DC]">
                          {rec.code}
                        </span>
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold ${meta.bg} ${meta.color} ${meta.border}`}
                        >
                          {meta.label}
                        </span>
                        {isOverdue && (
                          <span className="rounded-full bg-rose-600 px-2.5 py-0.5 text-xs font-bold text-white">
                            Quá hạn trả!
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-slate-400">
                        Tạo lúc {formatDateTime(rec.createdAt)}
                      </span>
                    </div>

                    <div>
                      <Link
                        href={`/books/${rec.book.id}`}
                        className="font-editorial text-lg font-bold text-[#0B3B22] hover:text-[#008F39]"
                      >
                        {rec.book.title}
                      </Link>
                      <p className="text-xs text-[#425A4B]">
                        {rec.book.author} • {rec.book.shelfLocation}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#425A4B]">
                      <span>
                        Thời hạn: <strong>{rec.durationDays} ngày</strong>
                      </span>
                      {rec.pickupDate && (
                        <span>
                          Ngày hẹn lấy: <strong>{formatDate(rec.pickupDate)}</strong>
                        </span>
                      )}
                      {rec.borrowDate && (
                        <span>
                          Ngày nhận sách: <strong>{formatDate(rec.borrowDate)}</strong>
                        </span>
                      )}
                      {rec.dueDate && (
                        <span className={isOverdue ? "text-rose-700 font-bold" : ""}>
                          Hạn trả: <strong>{formatDate(rec.dueDate)}</strong>
                        </span>
                      )}
                      {rec.returnedAt && (
                        <span className="text-emerald-700">
                          Đã trả ngày: <strong>{formatDate(rec.returnedAt)}</strong>
                        </span>
                      )}
                    </div>

                    {(rec.memberNote || rec.adminNote) && (
                      <div className="rounded-xl bg-[#F6FAF7] p-3 text-xs space-y-1 text-[#425A4B]">
                        {rec.memberNote && (
                          <p className="whitespace-pre-line">
                            <strong>Ghi chú của bạn:</strong> {rec.memberNote}
                          </p>
                        )}
                        {rec.adminNote && (
                          <p className="text-[#0B3B22]">
                            <strong>Phản hồi Ban Chủ nhiệm:</strong> {rec.adminNote}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Action buttons */}
                    <div className="flex flex-wrap gap-2.5 pt-1">
                      {rec.status === "BORROWED" && (
                        <button
                          type="button"
                          disabled={actionBusy}
                          onClick={() => {
                            setReturnTarget(rec);
                            setReturnNote("");
                          }}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#008F39] px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#006E2C]"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          Đăng ký trả sách
                        </button>
                      )}
                      {rec.status === "PENDING" && (
                        <button
                          type="button"
                          disabled={actionBusy}
                          onClick={() => handleCancelBorrow(rec)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          Hủy yêu cầu mượn
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      ) : tab === "orders" ? (
        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="rounded-2xl border border-[#D7E5DC] bg-white p-12 text-center space-y-3">
              <ShoppingBag className="mx-auto h-10 w-10 text-slate-300" />
              <p className="font-editorial text-lg font-bold text-[#0B3B22]">
                Bạn chưa có đơn hàng nào
              </p>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-xl bg-[#008F39] px-4 py-2.5 text-sm font-bold text-white"
              >
                Ghé Cửa hàng Móc khóa &amp; Lì xì
              </Link>
            </div>
          ) : (
            orders.map((ord) => {
              const meta = ORDER_STATUS_META[ord.orderStatus] || ORDER_STATUS_META.PENDING;
              return (
                <div
                  key={ord.id}
                  className="rounded-2xl border border-[#D7E5DC] bg-white p-5 shadow-2xs space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAF3ED] pb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-sm font-bold text-[#0B3B22]">
                        #{ord.orderCode}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${meta.bg} ${meta.color} ${meta.border}`}
                      >
                        {meta.label}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          ord.paymentStatus === "PAID"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-800"
                        }`}
                      >
                        {ord.paymentStatus === "PAID"
                          ? "Đã thanh toán"
                          : "Chưa thanh toán"}
                      </span>
                    </div>
                    <span className="text-xs text-slate-400">
                      {formatDateTime(ord.createdAt)}
                    </span>
                  </div>

                  <div className="space-y-1.5 text-sm">
                    {ord.items.map((item) => (
                      <div key={item.id} className="flex justify-between gap-2">
                        <span className="text-[#0B3B22]">
                          {item.productName}{" "}
                          <span className="text-[#425A4B]">× {item.quantity}</span>
                        </span>
                        <span className="font-semibold text-[#0B3B22]">
                          {formatVND(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EAF3ED] pt-3">
                    <div className="text-xs text-[#425A4B]">
                      Nhận hàng: <strong>{ord.deliveryAddress}</strong>
                    </div>
                    <div className="flex items-center gap-3">
                      {ord.paymentMethod === "VIETQR" &&
                        ord.paymentStatus !== "PAID" &&
                        ord.orderStatus !== "CANCELLED" && (
                          <button
                            type="button"
                            onClick={() => setQrOrder(ord)}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[#E8F6ED] border border-[#008F39]/30 px-3 py-1.5 text-xs font-bold text-[#006E2C] hover:bg-[#E8F6ED]"
                          >
                            <QrCode className="h-3.5 w-3.5" />
                            Hiện mã VietQR
                          </button>
                        )}
                      <span className="text-base font-extrabold text-[#008F39]">
                        {formatVND(ord.totalAmount)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {registrations.length === 0 ? (
            <div className="sm:col-span-2 rounded-2xl border border-[#D7E5DC] bg-white p-12 text-center space-y-3">
              <CalendarDays className="mx-auto h-10 w-10 text-slate-300" />
              <p className="font-editorial text-lg font-bold text-[#0B3B22]">
                Bạn chưa đăng ký sự kiện nào
              </p>
              <Link
                href="/events"
                className="inline-flex items-center gap-2 rounded-xl bg-[#008F39] px-4 py-2.5 text-sm font-bold text-white"
              >
                Xem lịch sự kiện CLB
              </Link>
            </div>
          ) : (
            registrations.map((reg) => (
              <Link
                key={reg.id}
                href={`/events/${reg.event.slug}`}
                className="flex gap-4 rounded-2xl border border-[#D7E5DC] bg-white p-4 shadow-2xs hover:shadow-md transition"
              >
                <img
                  src={reg.event.coverImage}
                  alt={reg.event.title}
                  className="h-24 w-28 rounded-xl object-cover shrink-0 bg-[#E4F0E8]"
                />
                <div className="min-w-0 flex-1 space-y-1">
                  <span className="text-[11px] font-bold uppercase text-[#008F39]">
                    {reg.event.category}
                  </span>
                  <h3 className="font-editorial text-base font-bold text-[#0B3B22] line-clamp-2">
                    {reg.event.title}
                  </h3>
                  <p className="text-xs text-[#425A4B] flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    {formatDate(reg.event.eventDate)}
                  </p>
                  <p className="text-xs text-[#425A4B] flex items-center gap-1 truncate">
                    <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{reg.event.location}</span>
                  </p>
                </div>
              </Link>
            ))
          )}
        </div>
      )}

      {/* Return Book Modal */}
      {returnTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B3B22]/50 backdrop-blur-[2px]">
          <form
            onSubmit={handleRequestReturn}
            className="animate-modal-pop w-full max-w-md rounded-2xl border border-[#D7E5DC] bg-white p-6 shadow-2xl space-y-4"
          >
            <h3 className="font-editorial text-xl font-bold text-[#0B3B22]">
              Đăng ký trả sách
            </h3>
            <p className="text-sm text-[#425A4B]">
              Cuốn sách: <strong className="text-[#0B3B22]">{returnTarget.book.title}</strong> ({returnTarget.code})
            </p>
            <div>
              <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                Lịch hẹn mang trả tại Phòng 412, Tầng 4, Tòa S9 mới (Thứ 7 &amp; Chủ Nhật)
              </label>
              <textarea
                rows={3}
                required
                value={returnNote}
                onChange={(e) => setReturnNote(e.target.value)}
                placeholder="VD: Sáng Thứ 7 tuần này mình mang trả tại Phòng 412 tầng 4 S9 mới ạ."
                className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3.5 py-2.5 text-sm focus:border-[#008F39] focus:bg-white focus:outline-none"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setReturnTarget(null)}
                className="rounded-xl border border-[#C4D9CC] px-4 py-2 text-sm font-semibold text-[#425A4B] hover:bg-[#F6FAF7]"
              >
                Đóng
              </button>
              <button
                type="submit"
                disabled={actionBusy}
                className="rounded-xl bg-[#008F39] px-4 py-2 text-sm font-bold text-white hover:bg-[#006E2C] disabled:opacity-60"
              >
                {actionBusy ? "Đang gửi..." : "Gửi lịch hẹn trả"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* VietQR Modal */}
      {qrOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B3B22]/50 backdrop-blur-[2px]">
          <div className="animate-modal-pop w-full max-w-sm rounded-2xl border border-[#D7E5DC] bg-white p-6 shadow-2xl space-y-4 text-center">
            <h3 className="font-editorial text-lg font-bold text-[#0B3B22]">
              Quét mã VietQR — #{qrOrder.orderCode}
            </h3>
            <img
              src={buildVietQRUrl(qrOrder.totalAmount, `CLB SACH ${qrOrder.orderCode}`)}
              alt="VietQR"
              className="mx-auto w-60 rounded-xl border border-[#D7E5DC]"
            />
            <p className="text-xs text-[#425A4B]">
              Số tiền: <strong className="text-[#008F39]">{formatVND(qrOrder.totalAmount)}</strong> • Nội dung:{" "}
              <strong className="font-mono text-[#0B3B22]">CLB SACH {qrOrder.orderCode}</strong>
            </p>
            <button
              type="button"
              onClick={() => setQrOrder(null)}
              className="w-full rounded-xl bg-[#0B3B22] py-2.5 text-sm font-bold text-white"
            >
              Đóng
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
