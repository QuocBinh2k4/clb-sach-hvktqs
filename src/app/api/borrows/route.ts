import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";

const createBorrowSchema = z.object({
  bookId: z.string().min(1, "Vui lòng chọn sách"),
  durationDays: z.coerce.number().int().min(7).max(30).default(14),
  pickupDate: z.string().optional(),
  memberNote: z.string().trim().max(400).optional().default(""),
});

export async function GET(req: Request) {
  try {
    const user = await requireUser();
    const { searchParams } = new URL(req.url);
    const scope = searchParams.get("scope");
    const status = searchParams.get("status");

    const isAdminAll = scope === "all" && user.role === "ADMIN";

    const records = await prisma.borrowRecord.findMany({
      where: {
        ...(isAdminAll ? {} : { userId: user.id }),
        ...(status && status !== "ALL" ? { status } : {}),
      },
      include: {
        book: {
          select: {
            id: true,
            code: true,
            title: true,
            author: true,
            category: true,
            coverImage: true,
            accentColor: true,
            shelfLocation: true,
          },
        },
        user: {
          select: {
            id: true,
            fullName: true,
            email: true,
            studentCode: true,
            unit: true,
            phone: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ records });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Vui lòng đăng nhập." }, { status: 401 });
    }
    console.error("GET /api/borrows error:", err);
    return NextResponse.json(
      { error: "Không thể tải danh sách mượn trả." },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const user = await requireUser();
    const body = await req.json();
    const parsed = createBorrowSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Thông tin mượn sách không hợp lệ." },
        { status: 400 }
      );
    }

    const { bookId, durationDays, pickupDate, memberNote } = parsed.data;

    const record = await prisma.$transaction(async (tx) => {
      const book = await tx.book.findUnique({ where: { id: bookId } });
      if (!book) {
        throw new Error("BOOK_NOT_FOUND");
      }
      if (book.availableCopies <= 0) {
        throw new Error("OUT_OF_STOCK");
      }

      const activeSameBook = await tx.borrowRecord.findFirst({
        where: {
          userId: user.id,
          bookId,
          status: { in: ["PENDING", "BORROWED", "RETURN_REQUESTED"] },
        },
      });
      if (activeSameBook) {
        throw new Error("ALREADY_BORROWING");
      }

      const activeCount = await tx.borrowRecord.count({
        where: {
          userId: user.id,
          status: { in: ["PENDING", "BORROWED", "RETURN_REQUESTED"] },
        },
      });
      if (activeCount >= 3) {
        throw new Error("BORROW_LIMIT");
      }

      await tx.book.update({
        where: { id: bookId },
        data: { availableCopies: { decrement: 1 } },
      });

      const randomSuffix = Math.floor(10000 + Math.random() * 90000);
      const code = `MS-${randomSuffix}`;

      return tx.borrowRecord.create({
        data: {
          code,
          userId: user.id,
          bookId,
          status: "PENDING",
          durationDays,
          pickupDate: pickupDate ? new Date(pickupDate) : new Date(Date.now() + 86400000),
          memberNote,
        },
        include: {
          book: true,
        },
      });
    });

    revalidatePath("/");
    revalidatePath("/books");
    revalidatePath(`/books/${bookId}`);
    return NextResponse.json({ record }, { status: 201 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg === "UNAUTHORIZED")
      return NextResponse.json(
        { error: "Vui lòng đăng nhập tài khoản thành viên để đăng ký mượn sách." },
        { status: 401 }
      );
    if (msg === "BOOK_NOT_FOUND")
      return NextResponse.json({ error: "Không tìm thấy đầu sách này." }, { status: 404 });
    if (msg === "OUT_OF_STOCK")
      return NextResponse.json(
        { error: "Sách hiện đã được mượn hết. Vui lòng quay lại sau!" },
        { status: 409 }
      );
    if (msg === "ALREADY_BORROWING")
      return NextResponse.json(
        { error: "Bạn đang mượn hoặc đã đăng ký mượn cuốn sách này rồi." },
        { status: 409 }
      );
    if (msg === "BORROW_LIMIT")
      return NextResponse.json(
        { error: "Mỗi thành viên được mượn tối đa 3 cuốn sách cùng lúc." },
        { status: 400 }
      );

    console.error("POST /api/borrows error:", err);
    return NextResponse.json(
      { error: "Không thể gửi yêu cầu mượn sách lúc này." },
      { status: 500 }
    );
  }
}
