import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

const updateOrderSchema = z.object({
  paymentStatus: z.enum(["UNPAID", "PAID"]).optional(),
  orderStatus: z
    .enum(["PENDING", "CONFIRMED", "READY", "COMPLETED", "CANCELLED"])
    .optional(),
  note: z.string().trim().max(400).optional(),
});

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await context.params;
    const body = await req.json();
    const parsed = updateOrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Dữ liệu cập nhật không hợp lệ." }, { status: 400 });
    }

    const updated = await prisma.$transaction(async (tx) => {
      const existing = await tx.order.findUnique({
        where: { id },
        include: { items: true },
      });
      if (!existing) throw new Error("NOT_FOUND");

      // Restore stock if cancelling an uncancelled order
      if (
        parsed.data.orderStatus === "CANCELLED" &&
        existing.orderStatus !== "CANCELLED"
      ) {
        for (const item of existing.items) {
          await tx.product.update({
            where: { id: item.productId },
            data: { stock: { increment: item.quantity } },
          });
        }
      }

      return tx.order.update({
        where: { id },
        data: parsed.data,
        include: { items: true },
      });
    });

    revalidatePath("/");
    revalidatePath("/shop");
    return NextResponse.json({ order: updated });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg === "UNAUTHORIZED")
      return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });
    if (msg === "FORBIDDEN")
      return NextResponse.json({ error: "Không có quyền." }, { status: 403 });
    if (msg === "NOT_FOUND")
      return NextResponse.json({ error: "Không tìm thấy đơn hàng." }, { status: 404 });
    console.error("PATCH /api/orders/[id] error:", err);
    return NextResponse.json({ error: "Lỗi cập nhật đơn hàng." }, { status: 500 });
  }
}
