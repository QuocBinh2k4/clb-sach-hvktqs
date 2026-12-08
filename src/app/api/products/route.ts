import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser, requireAdmin } from "@/lib/auth";
import { slugify } from "@/lib/format";

const productSchema = z.object({
  name: z.string().trim().min(2, "Tên sản phẩm là bắt buộc"),
  category: z.enum(["KEYCHAIN", "LIXI", "COMBO"]).default("KEYCHAIN"),
  price: z.coerce.number().int().min(1000, "Giá bán không hợp lệ"),
  originalPrice: z.coerce.number().int().min(1000).optional().nullable(),
  description: z.string().trim().min(5, "Mô tả sản phẩm là bắt buộc"),
  image: z.string().trim().min(1, "Ảnh sản phẩm là bắt buộc"),
  stock: z.coerce.number().int().min(0).default(20),
  badge: z.string().trim().optional().default(""),
  featured: z.boolean().optional().default(false),
  active: z.boolean().optional().default(true),
});

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const featured = searchParams.get("featured") === "true";
    const includeInactive = searchParams.get("includeInactive") === "true";

    let showAll = false;
    if (includeInactive) {
      const user = await getCurrentUser();
      showAll = user?.role === "ADMIN";
    }

    const products = await prisma.product.findMany({
      where: {
        ...(showAll ? {} : { active: true }),
        ...(category && category !== "ALL" ? { category } : {}),
        ...(featured ? { featured: true } : {}),
      },
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    });

    return NextResponse.json({ products });
  } catch (err) {
    console.error("GET /api/products error:", err);
    return NextResponse.json({ error: "Không thể tải sản phẩm." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin();
    const body = await req.json();
    const parsed = productSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Dữ liệu sản phẩm không hợp lệ" },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const baseSlug = slugify(data.name) || "san-pham-clb";
    const slug = `${baseSlug}-${Date.now().toString().slice(-4)}`;

    const product = await prisma.product.create({
      data: {
        slug,
        name: data.name,
        category: data.category,
        price: data.price,
        originalPrice: data.originalPrice ?? null,
        description: data.description,
        image: data.image,
        stock: data.stock,
        badge: data.badge,
        featured: data.featured,
        active: data.active,
      },
    });

    revalidatePath("/");
    revalidatePath("/shop");
    return NextResponse.json({ product }, { status: 201 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg === "UNAUTHORIZED")
      return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });
    if (msg === "FORBIDDEN")
      return NextResponse.json({ error: "Không có quyền." }, { status: 403 });
    console.error("POST /api/products error:", err);
    return NextResponse.json({ error: "Lỗi thêm sản phẩm." }, { status: 500 });
  }
}
