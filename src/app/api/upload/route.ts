import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { requireAdmin } from "@/lib/auth";

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);
const IS_SERVERLESS = Boolean(process.env.VERCEL);
const MAX_SIZE = IS_SERVERLESS ? 2 * 1024 * 1024 : 5 * 1024 * 1024;

export async function POST(req: Request) {
  try {
    await requireAdmin();
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { error: "Vui lòng chọn tệp hình ảnh." },
        { status: 400 }
      );
    }
    if (!ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: "Chỉ hỗ trợ định dạng JPG, PNG, WEBP hoặc GIF." },
        { status: 400 }
      );
    }
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        {
          error: IS_SERVERLESS
            ? "Dung lượng ảnh tối đa là 2MB trên máy chủ miễn phí."
            : "Dung lượng ảnh không được vượt quá 5MB.",
        },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // On Vercel serverless, filesystem is read-only — return Data URL to persist directly in Neon PostgreSQL
    if (IS_SERVERLESS) {
      const dataUrl = `data:${file.type};base64,${buffer.toString("base64")}`;
      return NextResponse.json({ url: dataUrl }, { status: 201 });
    }

    // Local / VPS mode: save to public/uploads/, fallback to Data URL if read-only
    try {
      const ext = path.extname(file.name).toLowerCase() || ".jpg";
      const safeBase =
        path
          .basename(file.name, ext)
          .replace(/[^a-zA-Z0-9_-]/g, "")
          .slice(0, 32) || "upload";
      const filename = `${Date.now()}-${safeBase}${ext}`;

      const uploadDir = path.join(process.cwd(), "public", "uploads");
      await mkdir(uploadDir, { recursive: true });
      await writeFile(path.join(uploadDir, filename), buffer);

      return NextResponse.json({ url: `/uploads/${filename}` }, { status: 201 });
    } catch {
      const dataUrl = `data:${file.type};base64,${buffer.toString("base64")}`;
      return NextResponse.json({ url: dataUrl }, { status: 201 });
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg === "UNAUTHORIZED")
      return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });
    if (msg === "FORBIDDEN")
      return NextResponse.json(
        { error: "Chỉ Ban Chủ nhiệm mới được tải ảnh lên." },
        { status: 403 }
      );
    console.error("POST /api/upload error:", err);
    return NextResponse.json({ error: "Không thể tải ảnh lên." }, { status: 500 });
  }
}
