import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const regSchema = z.object({
  fullName: z.string().trim().min(2, "Vui lòng nhập họ tên"),
  studentCode: z.string().trim().optional().default(""),
  unit: z.string().trim().optional().default(""),
  phone: z.string().trim().min(9, "Vui lòng nhập số điện thoại hợp lệ"),
  email: z.string().trim().email("Email không hợp lệ").optional().or(z.literal("")),
  note: z.string().trim().max(300).optional().default(""),
});

export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const user = await getCurrentUser();
    const body = await req.json();
    const parsed = regSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Thông tin đăng ký chưa hợp lệ." },
        { status: 400 }
      );
    }

    const event = await prisma.event.findFirst({
      where: { OR: [{ id }, { slug: id }] },
      include: { _count: { select: { registrations: true } } },
    });
    if (!event) {
      return NextResponse.json({ error: "Không tìm thấy sự kiện." }, { status: 404 });
    }
    if (event.status === "PAST") {
      return NextResponse.json({ error: "Sự kiện này đã kết thúc." }, { status: 400 });
    }
    if (
      event.maxParticipants &&
      event._count.registrations >= event.maxParticipants
    ) {
      return NextResponse.json(
        { error: "Sự kiện đã đủ số lượng người đăng ký." },
        { status: 409 }
      );
    }

    const existing = await prisma.eventRegistration.findFirst({
      where: {
        eventId: event.id,
        phone: parsed.data.phone,
      },
    });
    if (existing) {
      return NextResponse.json(
        { error: "Số điện thoại này đã đăng ký tham gia sự kiện rồi!" },
        { status: 409 }
      );
    }

    const registration = await prisma.eventRegistration.create({
      data: {
        eventId: event.id,
        userId: user?.id ?? null,
        fullName: parsed.data.fullName,
        studentCode: parsed.data.studentCode,
        unit: parsed.data.unit,
        phone: parsed.data.phone,
        email: parsed.data.email || "",
        note: parsed.data.note,
      },
    });

    return NextResponse.json({ registration }, { status: 201 });
  } catch (err) {
    console.error("POST /api/events/[id]/register error:", err);
    return NextResponse.json(
      { error: "Không thể đăng ký sự kiện lúc này." },
      { status: 500 }
    );
  }
}
