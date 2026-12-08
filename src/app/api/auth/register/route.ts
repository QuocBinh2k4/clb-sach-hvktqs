import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { createSession, hashPassword } from "@/lib/auth";

const registerSchema = z.object({
  fullName: z.string().trim().min(2, "Vui lòng nhập họ tên đầy đủ"),
  email: z.string().trim().email("Email không hợp lệ").toLowerCase(),
  password: z.string().min(6, "Mật khẩu cần tối thiểu 6 ký tự"),
  studentCode: z.string().trim().min(2, "Vui lòng nhập mã học viên / sinh viên"),
  unit: z.string().trim().min(2, "Vui lòng nhập lớp / đại đội / đơn vị"),
  phone: z.string().trim().min(9, "Số điện thoại không hợp lệ"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Dữ liệu không hợp lệ" },
        { status: 400 }
      );
    }

    const { fullName, email, password, studentCode, unit, phone } = parsed.data;
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "Email này đã được đăng ký tài khoản." },
        { status: 409 }
      );
    }

    const user = await prisma.user.create({
      data: {
        email,
        passwordHash: hashPassword(password),
        fullName,
        studentCode,
        unit,
        phone,
        role: "MEMBER",
      },
      select: {
        id: true,
        email: true,
        fullName: true,
        studentCode: true,
        unit: true,
        phone: true,
        role: true,
        createdAt: true,
      },
    });

    await createSession(user.id);
    return NextResponse.json({ user }, { status: 201 });
  } catch (err) {
    console.error("Register error:", err);
    return NextResponse.json(
      { error: "Không thể đăng ký tài khoản lúc này." },
      { status: 500 }
    );
  }
}
