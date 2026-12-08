import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";

export async function GET() {
  try {
    const user = await requireUser();
    const registrations = await prisma.eventRegistration.findMany({
      where: {
        OR: [{ userId: user.id }, { phone: user.phone }],
      },
      include: {
        event: {
          select: {
            id: true,
            slug: true,
            title: true,
            category: true,
            eventDate: true,
            endTime: true,
            location: true,
            status: true,
            coverImage: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ registrations });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg === "UNAUTHORIZED")
      return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });
    console.error("GET /api/account/registrations error:", err);
    return NextResponse.json({ error: "Lỗi tải sự kiện đã đăng ký." }, { status: 500 });
  }
}
