import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

const updateProductSchema = z.object({
  name: z.string().trim().min(2).optional(),
  category: z.enum(["KEYCHAIN", "LIXI", "COMBO"]).optional(),
  price: z.coerce.number().int().min(1000).optional(),
  originalPrice: z.coerce.number().int().min(1000).optional().nullable(),
  description: z.string().trim().min(5).optional(),
  image: z.string().trim().optional(),
  stock: z.coerce.number().int().min(0).optional(),
  badge: z.string().trim().optional(),
  featured: z.boolean().optional(),
  active: z.boolean().optional(),
});

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await context.params;
    const body = await req.json();
    const parsed = updateProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Dữ liệu không hợp lệ" },
        { status: 400 }
      );
    }

    const product = await prisma.product.update({
      where: { id },
      data: parsed.data,
    });
    revalidatePath("/");
    revalidatePath("/shop");
    return NextResponse.json({ product });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg === "UNAUTHORIZED")
      return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });
    if (msg === "FORBIDDEN")
      return NextResponse.json({ error: "Không có quyền." }, { status: 403 });
    console.error("PATCH /api/products/[id] error:", err);
    return NextResponse.json({ error: "Lỗi cập nhật sản phẩm." }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await context.params;
    const orderCount = await prisma.orderItem.count({ where: { productId: id } });
    if (orderCount > 0) {
      // Soft-hide instead of breaking order history
      await prisma.product.update({ where: { id }, data: { active: false } });
      revalidatePath("/");
      revalidatePath("/shop");
      return NextResponse.json({ ok: true, archived: true });
    }
    await prisma.product.delete({ where: { id } });
    revalidatePath("/");
    revalidatePath("/shop");
    return NextResponse.json({ ok: true });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg === "UNAUTHORIZED")
      return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });
    if (msg === "FORBIDDEN")
      return NextResponse.json({ error: "Không có quyền." }, { status: 403 });
    console.error("DELETE /api/products/[id] error:", err);
    return NextResponse.json({ error: "Lỗi xóa sản phẩm." }, { status: 500 });
  }
}
