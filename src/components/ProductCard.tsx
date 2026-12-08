"use client";

import React, { useState } from "react";
import { ShoppingBag, Check, Sparkles } from "lucide-react";
import { useApp } from "./Providers";
import { CornerFiligree } from "./ClubOrnaments";
import { formatVND, PRODUCT_CATEGORY_LABELS } from "@/lib/format";

export type ProductDTO = {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  originalPrice: number | null;
  description: string;
  image: string;
  stock: number;
  badge: string;
};

export function ProductCard({ product }: { product: ProductDTO }) {
  const { addToCart, cart } = useApp();
  const [justAdded, setJustAdded] = useState(false);
  const inCartQty =
    cart.find((i) => i.productId === product.id)?.quantity || 0;
  const outOfStock = product.stock <= 0;

  const discountPct =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) * 100
        )
      : 0;

  const handleAdd = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      stock: product.stock,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 650);
  };

  return (
    <div className="group card-elevated relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#D2E2D8] bg-white shadow-sm hover:border-[#D4A017]/75">
      <div className="relative aspect-square overflow-hidden bg-[#ECF5EF]">
        <CornerFiligree color="rgba(250, 204, 21, 0.7)" size={18} inset="inset-2" />
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110"
        />
        <div className="book-sheen pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#072917]/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {product.badge && (
          <span className="absolute left-3 top-3 z-20 inline-flex items-center gap-1 rounded-full bg-[#008F39] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-md ring-1 ring-[#FACC15]/80">
            <Sparkles className="h-3 w-3 text-[#FACC15]" />
            {product.badge}
          </span>
        )}
        <span className="absolute right-3 top-3 z-20 rounded-full bg-[#072917]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#FACC15] backdrop-blur-xs border border-[#FACC15]/30">
          {PRODUCT_CATEGORY_LABELS[product.category] || product.category}
        </span>

        {discountPct > 0 && !outOfStock && (
          <span className="absolute left-3 bottom-3 z-20 rounded-lg bg-[#FACC15] px-2.5 py-0.5 text-[11px] font-extrabold text-[#072917] shadow-md">
            Tiết kiệm {discountPct}%
          </span>
        )}

        {outOfStock && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#072917]/65 backdrop-blur-[2px]">
            <span className="rounded-xl bg-white px-4 py-1.5 text-sm font-bold text-[#072917] shadow-lg">
              Tạm hết hàng
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-editorial text-lg font-bold text-[#082D1A] leading-snug line-clamp-2 group-hover:text-[#008F39] transition-colors">
          {product.name}
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-[#3F5849] line-clamp-2 flex-1">
          {product.description}
        </p>

        <div className="mt-4 pt-4 border-t border-[#EAF3ED] flex items-end justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-extrabold text-[#008F39]">
                {formatVND(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xs text-slate-400 line-through">
                  {formatVND(product.originalPrice)}
                </span>
              )}
            </div>
            <p className="text-[11px] text-[#3F5849] mt-0.5">
              Còn lại: <strong>{product.stock}</strong> sản phẩm
            </p>
          </div>

          <button
            type="button"
            disabled={outOfStock}
            onClick={handleAdd}
            className={`btn-shimmer inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-bold transition-all active:scale-95 shadow-xs ${
              justAdded ? "scale-105 ring-2 ring-[#FACC15]" : ""
            } ${
              outOfStock
                ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                : inCartQty > 0
                ? "bg-[#072917] text-[#FACC15] hover:bg-[#14532D]"
                : "bg-gradient-to-r from-[#008F39] to-[#00742E] text-white hover:shadow-md"
            }`}
          >
            {inCartQty > 0 ? (
              <>
                <Check className="h-4 w-4 text-[#FACC15]" />
                Trong giỏ ({inCartQty})
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" />
                Thêm giỏ
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
