import React from "react";
import { ShoppingBag } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { ShopCatalogClient } from "@/components/ShopCatalogClient";

export const dynamic = "force-dynamic";

export default async function ShopPage() {
  const products = await prisma.product.findMany({
    where: { active: true },
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#008F39]">
          <ShoppingBag className="h-4 w-4" />
          Cửa hàng Gây quỹ CLB Sách &amp; Hành động HVKTQS
        </div>
        <h1 className="mt-1.5 font-editorial text-3xl sm:text-4xl font-bold text-[#0B3B22]">
          Móc khóa &amp; Bao Lì Xì Độc Quyền
        </h1>
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#425A4B]">
          Các ấn phẩm lưu niệm do chính thành viên CLB thiết kế để gây quỹ phát triển tủ sách và tổ chức sự kiện tại Học viện Kỹ thuật Quân sự.
        </p>
      </div>

      <ShopCatalogClient products={products} />
    </div>
  );
}
