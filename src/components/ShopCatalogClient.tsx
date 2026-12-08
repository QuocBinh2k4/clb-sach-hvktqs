"use client";

import React, { useMemo, useState } from "react";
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
      {/* Ornate Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D4A017]/35 bg-white p-3 shadow-xs">
        <div className="flex flex-wrap items-center gap-2">
          {TABS.map((tab) => {
            const count =
              tab.id === "ALL"
                ? products.length
                : products.filter((p) => p.category === tab.id).length;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-xl px-4 py-2 text-sm font-bold transition-all active:scale-95 ${
                  active
                    ? "bg-[#072917] text-[#FACC15] shadow-sm ring-1 ring-[#FACC15]/50"
                    : "bg-[#F5F9F6] text-[#082D1A] border border-[#D2E2D8] hover:border-[#008F39] hover:text-[#008F39]"
                }`}
              >
                {tab.label}{" "}
                <span className="ml-1 opacity-80 text-xs">({count})</span>
              </button>
            );
          })}
        </div>
        <p className="px-2 text-xs font-medium text-[#3F5849]">
          Hiển thị <strong className="text-[#082D1A]">{filtered.length}</strong> sản phẩm gây quỹ
        </p>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#D2E2D8] bg-white py-16 text-center text-sm text-[#3F5849]">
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
