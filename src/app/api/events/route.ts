import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { slugify } from "@/lib/format";

const eventSchema = z.object({
  title: z.string().trim().min(3, "Tiêu đề sự kiện là bắt buộc"),
  category: z.string().trim().default("Hoạt động CLB"),
  summary: z.string().trim().min(10, "Tóm tắt sự kiện quá ngắn"),
  content: z.string().trim().min(10, "Nội dung chi tiết là bắt buộc"),
  coverImage: z.string().trim().optional().default("/images/event-bookfair.jpg"),
  eventDate: z.string().min(1, "Vui lòng chọn ngày diễn ra"),
  endTime: z.string().trim().optional().default(""),
  location: z.string().trim().min(2, "Vui lòng nhập địa điểm"),
  status: z.enum(["UPCOMING", "ONGOING", "PAST"]).default("UPCOMING"),
  maxParticipants: z.coerce.number().int().min(1).max(5000).optional().nullable(),
  featured: z.boolean().optional().default(false),
  facebookPostUrl: z
    .string()
    .trim()
    .optional()
    .default("https://www.facebook.com/sachvahanhdongHVKTQS"),
});

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");
    const featured = searchParams.get("featured") === "true";

    const events = await prisma.event.findMany({
      where: {
        ...(status && status !== "ALL" ? { status } : {}),
        ...(featured ? { featured: true } : {}),
      },
      include: {
        _count: { select: { registrations: true } },
      },
      orderBy: [{ eventDate: "asc" }],
    });

    return NextResponse.json({ events });
  } catch (err) {
    console.error("GET /api/events error:", err);
    return NextResponse.json({ error: "Không thể tải danh sách sự kiện." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin();
    const body = await req.json();
    const parsed = eventSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Dữ liệu sự kiện không hợp lệ" },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const baseSlug = slugify(data.title) || "su-kien-clb";
    const uniqueSlug = `${baseSlug}-${Date.now().toString().slice(-4)}`;

    const event = await prisma.event.create({
      data: {
        slug: uniqueSlug,
        title: data.title,
        category: data.category,
        summary: data.summary,
        content: data.content,
        coverImage: data.coverImage || "/images/event-bookfair.jpg",
        eventDate: new Date(data.eventDate),
        endTime: data.endTime,
        location: data.location,
        status: data.status,
        maxParticipants: data.maxParticipants ?? null,
        featured: data.featured,
        facebookPostUrl:
          data.facebookPostUrl || "https://www.facebook.com/sachvahanhdongHVKTQS",
      },
    });

    revalidatePath("/");
    revalidatePath("/events");
    return NextResponse.json({ event }, { status: 201 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg === "UNAUTHORIZED")
      return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });
    if (msg === "FORBIDDEN")
      return NextResponse.json({ error: "Không có quyền." }, { status: 403 });
    console.error("POST /api/events error:", err);
    return NextResponse.json({ error: "Lỗi tạo sự kiện mới." }, { status: 500 });
  }
}
