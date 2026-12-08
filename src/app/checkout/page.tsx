"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  QrCode,
  Truck,
  Store,
  Copy,
  ShoppingBag,
  AlertCircle,
  Wallet,
} from "lucide-react";
import { useApp } from "@/components/Providers";
import { CLUB_INFO, formatVND } from "@/lib/format";

type CreatedOrderResult = {
  order: {
    id: string;
    orderCode: string;
    customerName: string;
    phone: string;
    deliveryMethod: string;
    deliveryAddress: string;
    paymentMethod: string;
    totalAmount: number;
    items: {
      id: string;
      productName: string;
      unitPrice: number;
      quantity: number;
    }[];
  };
  vietqrUrl: string;
};

export default function CheckoutPage() {
  const { user, cart, cartTotal, clearCart, toast } = useApp();

  const [customerName, setCustomerName] = useState("");
  const [studentCode, setStudentCode] = useState("");
  const [unit, setUnit] = useState("");
  const [phone, setPhone] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState<"PICKUP_CLUB" | "DELIVERY">(
    "PICKUP_CLUB"
  );
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"VIETQR" | "COD">("VIETQR");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<CreatedOrderResult | null>(null);

  useEffect(() => {
    if (user) {
      setCustomerName((v) => v || user.fullName);
      setStudentCode((v) => v || user.studentCode);
      setUnit((v) => v || user.unit);
      setPhone((v) => v || user.phone);
    }
  }, [user]);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard?.writeText(text);
    toast(`Đã sao chép ${label}`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (cart.length === 0) {
      setError("Giỏ hàng của bạn đang trống.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          studentCode,
          unit,
          phone,
          deliveryMethod,
          deliveryAddress,
          paymentMethod,
          note,
          items: cart.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Không thể đặt hàng lúc này.");
        return;
      }
      setResult(data);
      clearCart();
      toast(`Đặt hàng thành công! Mã đơn: ${data.order.orderCode}`);
    } catch {
      setError("Lỗi kết nối máy chủ.");
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    const { order, vietqrUrl } = result;
    const transferContent = `CLB SACH ${order.orderCode}`;
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#D7E5DC] bg-white p-6 sm:p-10 shadow-sm space-y-8">
          <div className="text-center space-y-3">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0B3B22]">
              Đặt hàng ủng hộ CLB thành công!
            </h1>
            <p className="text-sm text-[#425A4B]">
              Cảm ơn <strong>{order.customerName}</strong> đã đóng góp vào Quỹ Tủ Sách Học Viện! Mã đơn hàng của bạn là{" "}
              <span className="font-mono font-bold text-[#008F39] bg-[#E8F6ED] px-2.5 py-0.5 rounded-lg border border-[#008F39]/30">
                {order.orderCode}
              </span>
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Payment / VietQR panel */}
            {order.paymentMethod === "VIETQR" ? (
              <div className="rounded-2xl border border-[#008F39]/30 bg-[#E8F6ED] p-5 space-y-4">
                <div className="flex items-center gap-2 text-[#006E2C] font-bold text-sm">
                  <QrCode className="h-5 w-5" />
                  Quét mã VietQR để chuyển khoản nhanh
                </div>
                <div className="mx-auto max-w-[240px] overflow-hidden rounded-2xl border border-[#D7E5DC] bg-white p-2 shadow-xs">
                  <img
                    src={vietqrUrl}
                    alt={`Mã VietQR đơn hàng ${order.orderCode}`}
                    className="w-full h-auto rounded-xl"
                  />
                </div>
                <div className="space-y-2 text-xs bg-white rounded-xl p-3.5 border border-[#D7E5DC]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#425A4B]">Ngân hàng</span>
                    <strong className="text-[#0B3B22]">{CLUB_INFO.vietqrBank} Bank</strong>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#425A4B]">Số tài khoản</span>
                    <button
                      type="button"
                      onClick={() => handleCopy(CLUB_INFO.vietqrAccount, "số tài khoản")}
                      className="inline-flex items-center gap-1 font-mono font-bold text-[#0B3B22] hover:text-[#008F39]"
                    >
                      {CLUB_INFO.vietqrAccount} <Copy className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#425A4B]">Chủ tài khoản</span>
                    <strong className="text-[#0B3B22] text-right">
                      {CLUB_INFO.vietqrAccountName}
                    </strong>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#425A4B]">Số tiền</span>
                    <strong className="text-[#008F39] text-sm">
                      {formatVND(order.totalAmount)}
                    </strong>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#EAF3ED]">
                    <span className="text-[#425A4B]">Nội dung CK</span>
                    <button
                      type="button"
                      onClick={() => handleCopy(transferContent, "nội dung chuyển khoản")}
                      className="inline-flex items-center gap-1 font-mono font-bold text-[#008F39]"
                    >
                      {transferContent} <Copy className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-[#D7E5DC] bg-[#F6FAF7] p-6 space-y-3">
                <div className="flex items-center gap-2 font-bold text-[#0B3B22]">
                  <Wallet className="h-5 w-5 text-[#008F39]" />
                  Thanh toán tiền mặt khi nhận hàng
                </div>
                <p className="text-sm text-[#425A4B] leading-relaxed">
                  Bạn đã chọn thanh toán tiền mặt số tiền{" "}
                  <strong className="text-[#008F39]">{formatVND(order.totalAmount)}</strong> khi nhận sản phẩm. Ban Chủ nhiệm CLB sẽ liên hệ qua số{" "}
                  <strong>{order.phone}</strong> để hẹn nhận đơn sớm nhất!
                </p>
              </div>
            )}

            {/* Order Summary */}
            <div className="rounded-2xl border border-[#D7E5DC] bg-[#F6FAF7] p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <h2 className="font-sans text-xs font-bold uppercase tracking-wider text-[#008F39]">
                  Chi tiết đơn hàng
                </h2>
                <div className="space-y-2 text-sm">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex justify-between gap-2">
                      <span className="text-[#0B3B22]">
                        {item.productName}{" "}
                        <span className="text-[#425A4B]">× {item.quantity}</span>
                      </span>
                      <span className="font-semibold text-[#0B3B22] shrink-0">
                        {formatVND(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-[#C4D9CC] pt-3 flex justify-between font-bold text-base text-[#0B3B22]">
                  <span>Tổng cộng</span>
                  <span className="text-[#008F39]">{formatVND(order.totalAmount)}</span>
                </div>
                <div className="border-t border-[#C4D9CC] pt-3 text-xs text-[#425A4B] space-y-1">
                  <p>
                    <strong>Hình thức nhận:</strong>{" "}
                    {order.deliveryMethod === "PICKUP_CLUB"
                      ? "Nhận tại Phòng 412, Tầng 4, Tòa S9 mới (Thứ 7 & Chủ Nhật)"
                      : "Giao hàng tận nơi"}
                  </p>
                  <p>
                    <strong>Địa chỉ:</strong> {order.deliveryAddress}
                  </p>
                  <p>
                    <strong>SĐT liên hệ:</strong> {order.phone}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-2">
                {user && (
                  <Link
                    href="/account"
                    className="flex-1 rounded-xl bg-[#0B3B22] py-2.5 text-center text-sm font-bold text-white hover:bg-[#14532D]"
                  >
                    Theo dõi đơn hàng
                  </Link>
                )}
                <Link
                  href="/shop"
                  className="flex-1 rounded-xl border border-[#0B3B22] py-2.5 text-center text-sm font-bold text-[#0B3B22] hover:bg-white"
                >
                  Tiếp tục mua sắm
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center space-y-4">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8F6ED] text-[#008F39]">
          <ShoppingBag className="h-8 w-8" />
        </div>
        <h1 className="font-editorial text-2xl font-bold text-[#0B3B22]">
          Giỏ hàng của bạn đang trống
        </h1>
        <p className="text-sm text-[#425A4B]">
          Hãy chọn thêm móc khóa hoặc bao lì xì gây quỹ của CLB trước khi thanh toán nhé!
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 rounded-xl bg-[#008F39] px-5 py-3 text-sm font-bold text-white hover:bg-[#006E2C]"
        >
          Quay lại Cửa hàng CLB
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/shop"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#425A4B] hover:text-[#008F39] mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Quay lại Cửa hàng Gây quỹ
      </Link>

      <h1 className="font-editorial text-3xl font-bold text-[#0B3B22] mb-8">
        Đặt hàng &amp; Thanh toán
      </h1>

      <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Left: Form */}
        <div className="lg:col-span-7 space-y-6">
          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {error}
            </div>
          )}

          <div className="rounded-2xl border border-[#D7E5DC] bg-white p-6 space-y-4 shadow-2xs">
            <h2 className="font-editorial text-lg font-bold text-[#0B3B22]">
              1. Thông tin người nhận
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                  Họ và tên *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Nguyễn Quang Minh"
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
              <div>
                <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                  Mã Học viên / Sinh viên
                </label>
                <input
                  type="text"
                  value={studentCode}
                  onChange={(e) => setStudentCode(e.target.value)}
                  placeholder="2215xxxx (nếu là HV/SV MTA)"
                  className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3.5 py-2.5 text-sm focus:border-[#008F39] focus:bg-white focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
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
            </div>
          </div>

          <div className="rounded-2xl border border-[#D7E5DC] bg-white p-6 space-y-4 shadow-2xs">
            <h2 className="font-editorial text-lg font-bold text-[#0B3B22]">
              2. Hình thức nhận hàng
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setDeliveryMethod("PICKUP_CLUB")}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                  deliveryMethod === "PICKUP_CLUB"
                    ? "border-[#008F39] bg-[#E8F6ED] ring-1 ring-[#008F39]"
                    : "border-[#C4D9CC] bg-[#F6FAF7] hover:bg-white"
                }`}
              >
                <Store className="h-5 w-5 text-[#008F39] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-[#0B3B22]">
                    Nhận tại Phòng CLB (412 S9 mới)
                  </p>
                  <p className="text-xs text-[#425A4B] mt-0.5">
                    Miễn phí — Tầng 4, Tòa S9 mới (Thứ 7 &amp; Chủ Nhật)
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setDeliveryMethod("DELIVERY")}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                  deliveryMethod === "DELIVERY"
                    ? "border-[#008F39] bg-[#E8F6ED] ring-1 ring-[#008F39]"
                    : "border-[#C4D9CC] bg-[#F6FAF7] hover:bg-white"
                }`}
              >
                <Truck className="h-5 w-5 text-[#008F39] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-[#0B3B22]">
                    Giao hàng tận nơi
                  </p>
                  <p className="text-xs text-[#425A4B] mt-0.5">
                    Giao nội bộ khu KTX / quanh Học viện
                  </p>
                </div>
              </button>
            </div>

            {deliveryMethod === "DELIVERY" && (
              <div>
                <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                  Địa chỉ giao hàng chi tiết *
                </label>
                <input
                  type="text"
                  required
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="Số phòng KTX / Tòa nhà / Địa chỉ cụ thể..."
                  className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3.5 py-2.5 text-sm focus:border-[#008F39] focus:bg-white focus:outline-none"
                />
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-[#D7E5DC] bg-white p-6 space-y-4 shadow-2xs">
            <h2 className="font-editorial text-lg font-bold text-[#0B3B22]">
              3. Phương thức thanh toán
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPaymentMethod("VIETQR")}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                  paymentMethod === "VIETQR"
                    ? "border-[#008F39] bg-[#E8F6ED] ring-1 ring-[#008F39]"
                    : "border-[#C4D9CC] bg-[#F6FAF7] hover:bg-white"
                }`}
              >
                <QrCode className="h-5 w-5 text-[#008F39] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-[#0B3B22]">
                    Chuyển khoản VietQR
                  </p>
                  <p className="text-xs text-[#425A4B] mt-0.5">
                    Hiện mã QR tự điền số tiền &amp; mã đơn
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("COD")}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                  paymentMethod === "COD"
                    ? "border-[#008F39] bg-[#E8F6ED] ring-1 ring-[#008F39]"
                    : "border-[#C4D9CC] bg-[#F6FAF7] hover:bg-white"
                }`}
              >
                <Wallet className="h-5 w-5 text-[#008F39] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-[#0B3B22]">
                    Tiền mặt khi nhận hàng
                  </p>
                  <p className="text-xs text-[#425A4B] mt-0.5">
                    Thanh toán trực tiếp tại Phòng 412 S9 mới (T7 &amp; CN)
                  </p>
                </div>
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                Ghi chú đơn hàng (tùy chọn)
              </label>
              <textarea
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ví dụ: Mình ghé Phòng 412 S9 mới nhận vào sáng Thứ 7 hoặc Chủ Nhật..."
                className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3.5 py-2.5 text-sm focus:border-[#008F39] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="rounded-2xl border border-[#D7E5DC] bg-white p-6 space-y-5 shadow-sm">
            <h2 className="font-editorial text-lg font-bold text-[#0B3B22]">
              Đơn hàng của bạn ({cart.reduce((s, i) => s + i.quantity, 0)} sản phẩm)
            </h2>

            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div
                  key={item.productId}
                  className="flex items-center gap-3 pb-3 border-b border-[#EAF3ED] last:border-0 last:pb-0"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-14 rounded-xl object-cover shrink-0 bg-[#E4F0E8]"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#0B3B22] line-clamp-1">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#425A4B]">
                      {formatVND(item.price)} × {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-bold text-[#0B3B22] shrink-0">
                    {formatVND(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2 border-t border-[#D7E5DC] pt-4 text-sm">
              <div className="flex justify-between text-[#425A4B]">
                <span>Tạm tính</span>
                <span>{formatVND(cartTotal)}</span>
              </div>
              <div className="flex justify-between text-[#425A4B]">
                <span>Phí nhận tại CLB</span>
                <span className="text-emerald-700 font-semibold">Miễn phí</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-[#0B3B22] pt-2 border-t border-[#EAF3ED]">
                <span>Tổng thanh toán</span>
                <span className="text-xl text-[#008F39]">{formatVND(cartTotal)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-[#008F39] py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-700/20 transition hover:bg-[#006E2C] disabled:opacity-60"
            >
              {submitting ? "Đang tạo đơn hàng..." : "Xác nhận đặt hàng"}
            </button>

            <p className="text-center text-[11px] text-[#425A4B]">
              Toàn bộ doanh thu gây quỹ được công khai minh bạch cho Tủ sách CLB Sách và Hành động HVKTQS.
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}
