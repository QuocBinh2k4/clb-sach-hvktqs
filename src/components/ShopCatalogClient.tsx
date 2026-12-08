"use client";

import React, { useMemo, useState } from "react";
import { Gift, Sparkles } from "lucide-react";
import { ProductCard, type ProductDTO } from "./ProductCard";

const TABS = [
  { id: "ALL", label: "Tất cả sản phẩm" },
  { id: "KEYCHAIN", label: "Móc khóa CLB" },
  { id: "LIXI", label: "Bao lì xì Tết" },
  { id: "COMBO", label: "Combo tiết kiệm" },
];

export function ShopCatalogClient({ products }: { products: ProductDTO[] }) {
  const [activeTab, setActiveTab] = useState("ALL");

  const filtered = useMemo(() => {
    if (activeTab === "ALL") return products;
    return products.filter((p) => p.category === activeTab);
  }, [products, activeTab]);

  return (
    <div className="space-y-8">
      {/* Fundraiser Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B3B22] via-[#14532D] to-[#0B3B22] border-b-4 border-[#FACC15] p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 animate-fade-up">
        <div className="pointer-events-none absolute -top-20 -right-12 h-64 w-64 rounded-full bg-[#FACC15]/15 blur-3xl animate-aurora" />
        <div className="relative space-y-2 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F6ED]0/20 border border-[#FACC15]/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FACC15]">
            <Sparkles className="h-3.5 w-3.5" />
            100% Lợi nhuận gây quỹ Tủ sách HVKTQS
          </span>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold">
            Mua móc khóa &amp; lì xì đẹp — Góp sách hay cho Học viện
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Đặt hàng trực tuyến cực nhanh, hỗ trợ thanh toán quét mã <strong>VietQR</strong> hoặc nhận trực tiếp &amp; thanh toán tại Phòng 412, Tầng 4, Tòa S9 mới (hoạt động Thứ 7 &amp; Chủ Nhật).
          </p>
        </div>
        <div className="flex items-center gap-3 rounded-2xl bg-white/10 border border-white/15 px-5 py-4 shrink-0">
          <Gift className="h-8 w-8 text-[#FACC15] shrink-0" />
          <div>
            <p className="text-xs uppercase tracking-wider text-[#FACC15] font-bold">
              Ưu đãi sinh viên MTA
            </p>
            <p className="text-sm font-semibold">
              Tặng kèm Bookmark CLB cho đơn từ 50.000đ
            </p>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-2.5">
        {TABS.map((tab) => {
          const count =
            tab.id === "ALL"
              ? products.length
              : products.filter((p) => p.category === tab.id).length;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                activeTab === tab.id
                  ? "bg-[#008F39] text-white shadow-sm"
                  : "border border-[#D7E5DC] bg-white text-[#0B3B22] hover:border-[#008F39] hover:text-[#008F39]"
              }`}
            >
              {tab.label}{" "}
              <span className="ml-1 opacity-80 text-xs">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#D7E5DC] bg-white py-16 text-center text-sm text-[#425A4B]">
          Hiện chưa có sản phẩm trong danh mục này.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
