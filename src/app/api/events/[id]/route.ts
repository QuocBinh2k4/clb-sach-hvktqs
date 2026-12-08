import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser, requireAdmin } from "@/lib/auth";

const updateEventSchema = z.object({
  title: z.string().trim().min(3).optional(),
  category: z.string().trim().optional(),
  summary: z.string().trim().min(5).optional(),
  content: z.string().trim().min(5).optional(),
  coverImage: z.string().trim().optional(),
  eventDate: z.string().optional(),
  endTime: z.string().trim().optional(),
  location: z.string().trim().optional(),
  status: z.enum(["UPCOMING", "ONGOING", "PAST"]).optional(),
  maxParticipants: z.coerce.number().int().min(1).max(5000).optional().nullable(),
  featured: z.boolean().optional(),
  facebookPostUrl: z.string().trim().optional(),
});

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const user = await getCurrentUser();
    const isAdmin = user?.role === "ADMIN";

    const event = await prisma.event.findFirst({
      where: { OR: [{ id }, { slug: id }] },
      include: {
        _count: { select: { registrations: true } },
        ...(isAdmin
          ? {
              registrations: {
                orderBy: { createdAt: "desc" },
              },
            }
          : {}),
      },
    });

    if (!event) {
      return NextResponse.json({ error: "Không tìm thấy sự kiện." }, { status: 404 });
    }

    revalidatePath("/");
    revalidatePath("/events");
    return NextResponse.json({ event });
  } catch (err) {
    console.error("GET /api/events/[id] error:", err);
    return NextResponse.json({ error: "Lỗi tải sự kiện." }, { status: 500 });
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
    const parsed = updateEventSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Dữ liệu không hợp lệ" },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const event = await prisma.event.update({
      where: { id },
      data: {
        ...data,
        ...(data.eventDate ? { eventDate: new Date(data.eventDate) } : {}),
      },
    });

    revalidatePath("/");
    revalidatePath("/events");
    return NextResponse.json({ event });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg === "UNAUTHORIZED")
      return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });
    if (msg === "FORBIDDEN")
      return NextResponse.json({ error: "Không có quyền." }, { status: 403 });
    console.error("PATCH /api/events/[id] error:", err);
    return NextResponse.json({ error: "Lỗi cập nhật sự kiện." }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await context.params;
    await prisma.event.delete({ where: { id } });
    revalidatePath("/");
    revalidatePath("/events");
    return NextResponse.json({ ok: true });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg === "UNAUTHORIZED")
      return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });
    if (msg === "FORBIDDEN")
      return NextResponse.json({ error: "Không có quyền." }, { status: 403 });
    console.error("DELETE /api/events/[id] error:", err);
    return NextResponse.json({ error: "Lỗi xóa sự kiện." }, { status: 500 });
  }
}
