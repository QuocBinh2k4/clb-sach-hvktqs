import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  try {
    await requireAdmin();

    const [
      booksAgg,
      booksCount,
      pendingBorrows,
      activeBorrows,
      returnRequestedBorrows,
      overdueBorrows,
      upcomingEvents,
      membersCount,
      orders,
    ] = await Promise.all([
      prisma.book.aggregate({
        _sum: { totalCopies: true, availableCopies: true },
      }),
      prisma.book.count(),
      prisma.borrowRecord.count({ where: { status: "PENDING" } }),
      prisma.borrowRecord.count({ where: { status: "BORROWED" } }),
      prisma.borrowRecord.count({ where: { status: "RETURN_REQUESTED" } }),
      prisma.borrowRecord.count({
        where: {
          status: { in: ["BORROWED", "RETURN_REQUESTED"] },
          dueDate: { lt: new Date() },
        },
      }),
      prisma.event.count({ where: { status: { in: ["UPCOMING", "ONGOING"] } } }),
      prisma.user.count({ where: { role: "MEMBER" } }),
      prisma.order.findMany({
        where: { orderStatus: { not: "CANCELLED" } },
        select: { totalAmount: true, paymentStatus: true, orderStatus: true },
      }),
    ]);

    const totalRevenue = orders
      .filter((o) => o.paymentStatus === "PAID" || o.orderStatus === "COMPLETED")
      .reduce((sum, o) => sum + o.totalAmount, 0);

    const pendingOrders = orders.filter((o) => o.orderStatus === "PENDING").length;

    return NextResponse.json({
      stats: {
        booksCount,
        totalCopies: booksAgg._sum.totalCopies || 0,
        availableCopies: booksAgg._sum.availableCopies || 0,
        pendingBorrows,
        activeBorrows,
        returnRequestedBorrows,
        overdueBorrows,
        upcomingEvents,
        membersCount,
        totalOrders: orders.length,
        pendingOrders,
        totalRevenue,
      },
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg === "UNAUTHORIZED")
      return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });
    if (msg === "FORBIDDEN")
      return NextResponse.json({ error: "Không có quyền." }, { status: 403 });
    console.error("GET /api/admin/stats error:", err);
    return NextResponse.json({ error: "Lỗi tải thống kê." }, { status: 500 });
  }
}
