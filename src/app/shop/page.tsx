import React from "react";
import { Gift } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { ShopCatalogClient } from "@/components/ShopCatalogClient";
import { OrnatePageBanner } from "@/components/ClubOrnaments";

export const revalidate = 60;

export default async function ShopPage() {
  const products = await prisma.product.findMany({
    where: { active: true },
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <OrnatePageBanner
        eyebrow="Cửa hàng Gây quỹ Tủ sách BAM HVKTQS"
        title="Móc khóa 60 năm & Bao Lì Xì Độc quyền"
        subtitle="100% lợi nhuận từ các ấn phẩm lưu niệm được đóng góp trực tiếp để mua sách mới cho tủ sách miễn phí tại Phòng 412, Tầng 4, Tòa S9 mới. Hỗ trợ VietQR & nhận trực tiếp vào Thứ 7, Chủ Nhật."
        rightSlot={
          <div className="flex items-center gap-3 rounded-2xl border border-[#FACC15]/45 bg-white/10 px-5 py-3.5 backdrop-blur-xs">
            <Gift className="h-8 w-8 text-[#FACC15] shrink-0" />
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#FACC15]">
                Quà tặng bạn đọc MTA
              </p>
              <p className="text-sm font-bold text-white">
                Tặng Bookmark BAM cho đơn từ 50.000đ
              </p>
            </div>
          </div>
        }
      />

      <ShopCatalogClient products={products} />
    </div>
  );
}
