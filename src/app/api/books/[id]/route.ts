import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

const updateBookSchema = z.object({
  code: z.string().trim().min(2).optional(),
  title: z.string().trim().min(2).optional(),
  author: z.string().trim().min(2).optional(),
  category: z.string().trim().min(2).optional(),
  publisher: z.string().trim().optional(),
  publishYear: z.coerce.number().int().min(1900).max(2100).optional().nullable(),
  pages: z.coerce.number().int().min(1).max(10000).optional().nullable(),
  description: z.string().trim().optional(),
  coverImage: z.string().trim().optional(),
  accentColor: z.string().trim().optional(),
  totalCopies: z.coerce.number().int().min(1).max(200).optional(),
  availableCopies: z.coerce.number().int().min(0).max(200).optional(),
  shelfLocation: z.string().trim().optional(),
  featured: z.boolean().optional(),
});

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const book = await prisma.book.findUnique({
      where: { id },
      include: {
        _count: { select: { borrowRecords: true } },
      },
    });
    if (!book) {
      return NextResponse.json({ error: "Không tìm thấy sách." }, { status: 404 });
    }
    revalidatePath("/");
    revalidatePath("/books");
    revalidatePath(`/books/${id}`);
    return NextResponse.json({ book });
  } catch (err) {
    console.error("GET /api/books/[id] error:", err);
    return NextResponse.json({ error: "Lỗi tải thông tin sách." }, { status: 500 });
  }
}

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await context.params;
    const body = await req.json();
    const parsed = updateBookSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Dữ liệu không hợp lệ" },
        { status: 400 }
      );
    }

    const existing = await prisma.book.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Không tìm thấy sách." }, { status: 404 });
    }

    const data = parsed.data;
    const nextTotal = data.totalCopies ?? existing.totalCopies;
    const nextAvail =
      data.availableCopies !== undefined
        ? Math.min(data.availableCopies, nextTotal)
        : Math.min(existing.availableCopies, nextTotal);

    const book = await prisma.book.update({
      where: { id },
      data: {
        ...data,
        availableCopies: nextAvail,
      },
    });

    revalidatePath("/");
    revalidatePath("/books");
    revalidatePath(`/books/${id}`);
    return NextResponse.json({ book });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg === "UNAUTHORIZED")
      return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });
    if (msg === "FORBIDDEN")
      return NextResponse.json({ error: "Không có quyền." }, { status: 403 });
    console.error("PATCH /api/books/[id] error:", err);
    return NextResponse.json({ error: "Lỗi cập nhật sách." }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await context.params;
    await prisma.book.delete({ where: { id } });
    revalidatePath("/");
    revalidatePath("/books");
    return NextResponse.json({ ok: true });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg === "UNAUTHORIZED")
      return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });
    if (msg === "FORBIDDEN")
      return NextResponse.json({ error: "Không có quyền." }, { status: 403 });
    console.error("DELETE /api/books/[id] error:", err);
    return NextResponse.json({ error: "Lỗi xóa sách." }, { status: 500 });
  }
}
