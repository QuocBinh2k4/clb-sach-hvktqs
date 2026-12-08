"use client";

import React from "react";
import Link from "next/link";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  Gift,
  Sparkles,
} from "lucide-react";
import { useApp } from "./Providers";
import { formatVND } from "@/lib/format";

const FREE_GIFT_THRESHOLD = 50000;

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartTotal,
    cartOpen,
    setCartOpen,
    updateCartQty,
    removeFromCart,
  } = useApp();

  if (!cartOpen) return null;

  const progressPct = Math.min(100, Math.round((cartTotal / FREE_GIFT_THRESHOLD) * 100));
  const remainingForGift = Math.max(0, FREE_GIFT_THRESHOLD - cartTotal);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0B3B22]/50 backdrop-blur-[3px] transition-opacity"
        onClick={() => setCartOpen(false)}
      />

      {/* Slide-in Panel */}
      <aside className="animate-slide-in-right relative z-10 flex h-full w-full max-w-md flex-col bg-[#F6FAF7] shadow-2xl border-l border-[#D7E5DC]">
        <div className="flex items-center justify-between border-b border-[#D7E5DC] bg-[#0B3B22] px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#FACC15]" />
            <h2 className="font-editorial text-lg font-bold text-white">
              Giỏ hàng gây quỹ ({cartCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="rounded-lg p-1.5 text-emerald-200 hover:bg-white/10 hover:text-white transition"
            aria-label="Đóng giỏ hàng"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Gift Progress Bar */}
        {cart.length > 0 && (
          <div className="bg-white border-b border-[#D7E5DC] px-5 py-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold">
              {remainingForGift > 0 ? (
                <span className="inline-flex items-center gap-1.5 text-[#0B3B22]">
                  <Gift className="h-4 w-4 text-[#008F39]" />
                  Mua thêm <strong className="text-[#008F39]">{formatVND(remainingForGift)}</strong> nhận Bookmark CLB!
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-[#008F39] font-bold">
                  <Sparkles className="h-4 w-4 text-[#EAB308]" />
                  Tuyệt vời! Bạn được tặng kèm Bookmark độc quyền BAM!
                </span>
              )}
              <span className="text-[11px] font-bold text-[#425A4B]">{progressPct}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#E4F2E8]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#008F39] to-[#FACC15] transition-all duration-500 ease-out"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-5 space-y-3.5">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8F6ED] text-[#008F39] ring-2 ring-[#FACC15]/50">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <p className="font-editorial text-lg font-bold text-[#0B3B22]">
                Giỏ hàng đang trống
              </p>
              <p className="mt-1 text-sm text-[#425A4B] max-w-xs">
                Hãy ủng hộ Quỹ Tủ Sách CLB bằng những chiếc móc khóa độc quyền và bao lì xì Tết nhé!
              </p>
              <Link
                href="/shop"
                onClick={() => setCartOpen(false)}
                className="btn-shimmer mt-5 inline-flex items-center gap-2 rounded-xl bg-[#008F39] px-5 py-2.5 text-sm font-bold text-white shadow-md hover:bg-[#006E2C]"
              >
                Khám phá Cửa hàng
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.productId}
                className="flex gap-3.5 rounded-2xl border border-[#D7E5DC] bg-white p-3.5 shadow-2xs transition hover:border-[#008F39]/40"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-20 w-20 rounded-xl object-cover shrink-0 bg-[#E4F0E8]"
                />
                <div className="flex flex-1 flex-col justify-between min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#0B3B22] line-clamp-2 font-sans">
                      {item.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.productId)}
                      className="text-slate-400 hover:text-rose-600 p-0.5 transition"
                      aria-label="Xóa sản phẩm"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-sm font-bold text-[#008F39]">
                      {formatVND(item.price)}
                    </span>
                    <div className="inline-flex items-center rounded-lg border border-[#C4D9CC] bg-[#F6FAF7]">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.productId, item.quantity - 1)}
                        className="p-1.5 text-[#0B3B22] hover:text-[#008F39] transition"
                        aria-label="Giảm số lượng"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-7 text-center text-xs font-bold text-[#0B3B22]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.productId, item.quantity + 1)}
                        className="p-1.5 text-[#0B3B22] hover:text-[#008F39] transition"
                        aria-label="Tăng số lượng"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-[#D7E5DC] bg-white p-5 space-y-4 shadow-[0_-8px_24px_-12px_rgba(11,59,34,0.12)]">
            <div className="rounded-xl bg-[#E8F6ED] border border-[#008F39]/25 px-3.5 py-2.5 text-xs text-[#065F46]">
              100% lợi nhuận từ cửa hàng được đóng góp vào <strong>Quỹ Tủ Sách Học Viện</strong> để mua thêm đầu sách mới miễn phí cho sinh viên.
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[#425A4B]">Tạm tính</span>
              <span className="text-xl font-extrabold text-[#0B3B22]">
                {formatVND(cartTotal)}
              </span>
            </div>
            <Link
              href="/checkout"
              onClick={() => setCartOpen(false)}
              className="btn-shimmer flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#008F39] to-[#00702C] py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-700/20 transition hover:shadow-lg active:scale-[0.98]"
            >
              Tiến hành đặt hàng &amp; VietQR
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
