import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

const bookSchema = z.object({
  code: z.string().trim().min(2, "Mã sách là bắt buộc"),
  title: z.string().trim().min(2, "Tên sách là bắt buộc"),
  author: z.string().trim().min(2, "Tác giả là bắt buộc"),
  category: z.string().trim().min(2, "Thể loại là bắt buộc"),
  publisher: z.string().trim().optional().default(""),
  publishYear: z.coerce.number().int().min(1900).max(2100).optional().nullable(),
  pages: z.coerce.number().int().min(1).max(10000).optional().nullable(),
  description: z.string().trim().optional().default(""),
  coverImage: z.string().trim().optional().default(""),
  accentColor: z.string().trim().optional().default("#0B3B22"),
  totalCopies: z.coerce.number().int().min(1).max(200).default(1),
  availableCopies: z.coerce.number().int().min(0).max(200).optional(),
  shelfLocation: z.string().trim().optional().default("Tủ A1 - Phòng 412, Tầng 4, S9 mới"),
  featured: z.boolean().optional().default(false),
});

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const q = (searchParams.get("q") || "").trim().toLowerCase();
    const category = (searchParams.get("category") || "").trim();
    const availableOnly = searchParams.get("available") === "true";
    const featuredOnly = searchParams.get("featured") === "true";

    const books = await prisma.book.findMany({
      where: {
        ...(category && category !== "ALL" ? { category } : {}),
        ...(availableOnly ? { availableCopies: { gt: 0 } } : {}),
        ...(featuredOnly ? { featured: true } : {}),
      },
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    });

    const filtered = q
      ? books.filter(
          (b) =>
            b.title.toLowerCase().includes(q) ||
            b.author.toLowerCase().includes(q) ||
            b.code.toLowerCase().includes(q) ||
            b.category.toLowerCase().includes(q)
        )
      : books;

    return NextResponse.json({ books: filtered });
  } catch (err) {
    console.error("GET /api/books error:", err);
    return NextResponse.json(
      { error: "Không thể tải danh sách đầu sách." },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin();
    const body = await req.json();
    const parsed = bookSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Dữ liệu sách không hợp lệ" },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const existing = await prisma.book.findUnique({ where: { code: data.code } });
    if (existing) {
      return NextResponse.json(
        { error: `Mã sách "${data.code}" đã tồn tại.` },
        { status: 409 }
      );
    }

    const avail =
      data.availableCopies !== undefined
        ? Math.min(data.availableCopies, data.totalCopies)
        : data.totalCopies;

    const book = await prisma.book.create({
      data: {
        ...data,
        publishYear: data.publishYear ?? null,
        pages: data.pages ?? null,
        availableCopies: avail,
      },
    });

    revalidatePath("/");
    revalidatePath("/books");
    return NextResponse.json({ book }, { status: 201 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg === "UNAUTHORIZED")
      return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });
    if (msg === "FORBIDDEN")
      return NextResponse.json({ error: "Chỉ Ban Chủ nhiệm mới có quyền thực hiện." }, { status: 403 });
    console.error("POST /api/books error:", err);
    return NextResponse.json({ error: "Lỗi khi thêm sách mới." }, { status: 500 });
  }
}
