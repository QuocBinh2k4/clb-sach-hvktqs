import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser, requireUser } from "@/lib/auth";
import { buildVietQRUrl } from "@/lib/format";

const createOrderSchema = z.object({
  customerName: z.string().trim().min(2, "Vui lòng nhập họ tên người nhận"),
  studentCode: z.string().trim().optional().default(""),
  unit: z.string().trim().optional().default(""),
  phone: z.string().trim().min(9, "Số điện thoại không hợp lệ"),
  deliveryMethod: z.enum(["PICKUP_CLUB", "DELIVERY"]).default("PICKUP_CLUB"),
  deliveryAddress: z.string().trim().optional().default(""),
  paymentMethod: z.enum(["VIETQR", "COD"]).default("VIETQR"),
  note: z.string().trim().max(400).optional().default(""),
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        quantity: z.coerce.number().int().min(1).max(50),
      })
    )
    .min(1, "Giỏ hàng đang trống"),
});

export async function GET(req: Request) {
  try {
    const user = await requireUser();
    const { searchParams } = new URL(req.url);
    const scope = searchParams.get("scope");
    const isAdminAll = scope === "all" && user.role === "ADMIN";

    const orders = await prisma.order.findMany({
      where: isAdminAll ? {} : { userId: user.id },
      include: {
        items: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ orders });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg === "UNAUTHORIZED")
      return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });
    console.error("GET /api/orders error:", err);
    return NextResponse.json({ error: "Không thể tải đơn hàng." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    const body = await req.json();
    const parsed = createOrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Thông tin đơn hàng không hợp lệ." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    if (data.deliveryMethod === "DELIVERY" && data.deliveryAddress.length < 5) {
      return NextResponse.json(
        { error: "Vui lòng nhập địa chỉ giao hàng chi tiết." },
        { status: 400 }
      );
    }

    const order = await prisma.$transaction(async (tx) => {
      const productIds = data.items.map((i) => i.productId);
      const products = await tx.product.findMany({
        where: { id: { in: productIds }, active: true },
      });

      const productMap = new Map(products.map((p) => [p.id, p]));
      let totalAmount = 0;
      const lineItems: {
        productId: string;
        productName: string;
        unitPrice: number;
        quantity: number;
      }[] = [];

      for (const reqItem of data.items) {
        const prod = productMap.get(reqItem.productId);
        if (!prod) throw new Error("PRODUCT_NOT_FOUND");
        if (prod.stock < reqItem.quantity) {
          throw new Error(`OUT_OF_STOCK:${prod.name}`);
        }
        totalAmount += prod.price * reqItem.quantity;
        lineItems.push({
          productId: prod.id,
          productName: prod.name,
          unitPrice: prod.price,
          quantity: reqItem.quantity,
        });
      }

      for (const item of lineItems) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }

      const orderCode = `BNA${Math.floor(10000 + Math.random() * 90000)}`;
      return tx.order.create({
        data: {
          orderCode,
          userId: user?.id ?? null,
          customerName: data.customerName,
          studentCode: data.studentCode,
          unit: data.unit,
          phone: data.phone,
          deliveryMethod: data.deliveryMethod,
          deliveryAddress:
            data.deliveryMethod === "PICKUP_CLUB"
              ? "Phòng 412, Tầng 4, Tòa S9 mới — HVKTQS (Hoạt động Thứ 7 & Chủ Nhật)"
              : data.deliveryAddress,
          paymentMethod: data.paymentMethod,
          paymentStatus: "UNPAID",
          orderStatus: "PENDING",
          totalAmount,
          note: data.note,
          items: {
            create: lineItems,
          },
        },
        include: { items: true },
      });
    });

    const vietqrUrl = buildVietQRUrl(order.totalAmount, `CLB SACH ${order.orderCode}`);
    revalidatePath("/");
    revalidatePath("/shop");
    return NextResponse.json({ order, vietqrUrl }, { status: 201 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg === "PRODUCT_NOT_FOUND")
      return NextResponse.json(
        { error: "Một số sản phẩm trong giỏ không còn khả dụng." },
        { status: 404 }
      );
    if (msg.startsWith("OUT_OF_STOCK:"))
      return NextResponse.json(
        { error: `Sản phẩm "${msg.split(":")[1]}" không đủ số lượng trong kho.` },
        { status: 409 }
      );
    console.error("POST /api/orders error:", err);
    return NextResponse.json({ error: "Không thể tạo đơn hàng lúc này." }, { status: 500 });
  }
}
