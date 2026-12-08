import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";

const actionSchema = z.object({
  action: z.enum([
    "CANCEL",
    "REQUEST_RETURN",
    "APPROVE",
    "REJECT",
    "CONFIRM_RETURN",
    "EXTEND",
  ]),
  note: z.string().trim().max(400).optional(),
});

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const user = await requireUser();
    const { id } = await context.params;
    const body = await req.json();
    const parsed = actionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Hành động không hợp lệ." }, { status: 400 });
    }

    const { action, note } = parsed.data;
    const isAdmin = user.role === "ADMIN";

    const updated = await prisma.$transaction(async (tx) => {
      const record = await tx.borrowRecord.findUnique({
        where: { id },
        include: { book: true },
      });
      if (!record) throw new Error("NOT_FOUND");

      if (action === "CANCEL") {
        if (record.userId !== user.id && !isAdmin) throw new Error("FORBIDDEN");
        if (record.status !== "PENDING") throw new Error("INVALID_STATE");

        await tx.book.update({
          where: { id: record.bookId },
          data: {
            availableCopies: Math.min(
              record.book.totalCopies,
              record.book.availableCopies + 1
            ),
          },
        });

        return tx.borrowRecord.update({
          where: { id },
          data: {
            status: "CANCELLED",
            memberNote: note
              ? `${record.memberNote}\n[Hủy]: ${note}`.trim()
              : record.memberNote,
          },
        });
      }

      if (action === "REQUEST_RETURN") {
        if (record.userId !== user.id && !isAdmin) throw new Error("FORBIDDEN");
        if (record.status !== "BORROWED") throw new Error("INVALID_STATE");

        return tx.borrowRecord.update({
          where: { id },
          data: {
            status: "RETURN_REQUESTED",
            returnRequestedAt: new Date(),
            memberNote: note
              ? `${record.memberNote}\n[Hẹn trả]: ${note}`.trim()
              : record.memberNote,
          },
        });
      }

      // Admin-only actions
      if (!isAdmin) throw new Error("FORBIDDEN");

      if (action === "APPROVE") {
        if (record.status !== "PENDING") throw new Error("INVALID_STATE");
        const now = new Date();
        const dueDate = new Date(now.getTime() + record.durationDays * 86400000);
        return tx.borrowRecord.update({
          where: { id },
          data: {
            status: "BORROWED",
            borrowDate: now,
            dueDate,
            adminNote: note || record.adminNote || "Đã duyệt và bàn giao sách.",
          },
        });
      }

      if (action === "REJECT") {
        if (record.status !== "PENDING") throw new Error("INVALID_STATE");
        await tx.book.update({
          where: { id: record.bookId },
          data: {
            availableCopies: Math.min(
              record.book.totalCopies,
              record.book.availableCopies + 1
            ),
          },
        });
        return tx.borrowRecord.update({
          where: { id },
          data: {
            status: "REJECTED",
            adminNote: note || "Yêu cầu chưa được duyệt.",
          },
        });
      }

      if (action === "CONFIRM_RETURN") {
        if (!["BORROWED", "RETURN_REQUESTED"].includes(record.status)) {
          throw new Error("INVALID_STATE");
        }
        await tx.book.update({
          where: { id: record.bookId },
          data: {
            availableCopies: Math.min(
              record.book.totalCopies,
              record.book.availableCopies + 1
            ),
          },
        });
        return tx.borrowRecord.update({
          where: { id },
          data: {
            status: "RETURNED",
            returnedAt: new Date(),
            adminNote: note || record.adminNote || "Đã xác nhận trả sách nguyên vẹn.",
          },
        });
      }

      if (action === "EXTEND") {
        if (record.status !== "BORROWED") throw new Error("INVALID_STATE");
        const base = record.dueDate ? new Date(record.dueDate) : new Date();
        const nextDue = new Date(base.getTime() + 7 * 86400000);
        return tx.borrowRecord.update({
          where: { id },
          data: {
            dueDate: nextDue,
            durationDays: record.durationDays + 7,
            adminNote: note || "Đã gia hạn thêm 7 ngày.",
          },
        });
      }

      throw new Error("INVALID_STATE");
    });

    revalidatePath("/");
    revalidatePath("/books");
    return NextResponse.json({ record: updated });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg === "UNAUTHORIZED")
      return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });
    if (msg === "FORBIDDEN")
      return NextResponse.json({ error: "Không có quyền thực hiện." }, { status: 403 });
    if (msg === "NOT_FOUND")
      return NextResponse.json({ error: "Không tìm thấy phiếu mượn." }, { status: 404 });
    if (msg === "INVALID_STATE")
      return NextResponse.json(
        { error: "Trạng thái phiếu mượn không phù hợp để thực hiện thao tác này." },
        { status: 400 }
      );
    console.error("PATCH /api/borrows/[id] error:", err);
    return NextResponse.json({ error: "Lỗi cập nhật phiếu mượn." }, { status: 500 });
  }
}
