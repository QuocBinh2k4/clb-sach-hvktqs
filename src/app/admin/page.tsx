"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  BookOpen,
  ClipboardList,
  CalendarDays,
  ShoppingBag,
  AlertTriangle,
  Wallet,
  LogIn,
  RefreshCw,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { useApp } from "@/components/Providers";
import {
  CornerFiligree,
  LotusRosetteWatermark,
} from "@/components/ClubOrnaments";
import { AnimatedCounter, SpotlightCard } from "@/components/MotionPrimitives";
import { formatVND } from "@/lib/format";
import {
  AdminBorrowsTab,
  type AdminBorrowDTO,
} from "@/components/admin/AdminBorrowsTab";
import { AdminBooksTab } from "@/components/admin/AdminBooksTab";
import {
  AdminEventsTab,
  type AdminEventDTO,
} from "@/components/admin/AdminEventsTab";
import {
  AdminShopTab,
  type AdminOrderDTO,
  type AdminProductDTO,
} from "@/components/admin/AdminShopTab";
import type { BookDTO } from "@/components/BooksCatalogClient";

type AdminStats = {
  booksCount: number;
  totalCopies: number;
  availableCopies: number;
  pendingBorrows: number;
  activeBorrows: number;
  returnRequestedBorrows: number;
  overdueBorrows: number;
  upcomingEvents: number;
  membersCount: number;
  totalOrders: number;
  pendingOrders: number;
  totalRevenue: number;
};

export default function AdminDashboardPage() {
  const { user, authLoading, toast } = useApp();
  const [tab, setTab] = useState<"borrows" | "books" | "events" | "shop">("borrows");
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState<AdminStats | null>(null);
  const [borrows, setBorrows] = useState<AdminBorrowDTO[]>([]);
  const [books, setBooks] = useState<BookDTO[]>([]);
  const [events, setEvents] = useState<AdminEventDTO[]>([]);
  const [products, setProducts] = useState<AdminProductDTO[]>([]);
  const [orders, setOrders] = useState<AdminOrderDTO[]>([]);

  const loadAll = useCallback(async () => {
    if (!user || user.role !== "ADMIN") return;
    setLoading(true);
    try {
      const [sRes, bRes, bkRes, eRes, pRes, oRes] = await Promise.all([
        fetch("/api/admin/stats", { cache: "no-store" }),
        fetch("/api/borrows?scope=all", { cache: "no-store" }),
        fetch("/api/books", { cache: "no-store" }),
        fetch("/api/events", { cache: "no-store" }),
        fetch("/api/products?includeInactive=true", { cache: "no-store" }),
        fetch("/api/orders?scope=all", { cache: "no-store" }),
      ]);

      if (sRes.ok) setStats((await sRes.json()).stats);
      if (bRes.ok) setBorrows((await bRes.json()).records || []);
      if (bkRes.ok) setBooks((await bkRes.json()).books || []);
      if (eRes.ok) setEvents((await eRes.json()).events || []);
      if (pRes.ok) setProducts((await pRes.json()).products || []);
      if (oRes.ok) setOrders((await oRes.json()).orders || []);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user?.role === "ADMIN") {
      loadAll();
    } else if (!authLoading) {
      setLoading(false);
    }
  }, [user, authLoading, loadAll]);

  if (!authLoading && (!user || user.role !== "ADMIN")) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center space-y-4 animate-fade-up">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white p-1.5 shadow-md ring-2 ring-[#FACC15]">
          <img
            src="/images/club-logo.png"
            alt="Logo BAM"
            className="h-full w-full object-contain"
          />
        </div>
        <h1 className="font-editorial text-2xl font-bold text-[#0B3B22]">
          Khu vực dành riêng cho Ban Chủ nhiệm CLB
        </h1>
        <p className="text-sm text-[#425A4B]">
          Vui lòng đăng nhập bằng tài khoản Quản trị viên (Admin) để quản lý tủ sách, duyệt mượn trả, đăng sự kiện và xử lý đơn hàng cửa hàng.
        </p>
        <Link
          href="/login?next=/admin"
          className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-[#008F39] px-5 py-3 text-sm font-bold text-white shadow-md hover:bg-[#006E2C]"
        >
          <LogIn className="h-4 w-4" />
          Đăng nhập Admin CLB
        </Link>
      </div>
    );
  }

  const availPct =
    stats && stats.totalCopies > 0
      ? Math.round((stats.availableCopies / stats.totalCopies) * 100)
      : 0;
  const actionQueueCount =
    (stats?.pendingBorrows || 0) + (stats?.returnRequestedBorrows || 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-7">
      {/* Executive Dark Forest Green Hero Banner with Ornate Filigree */}
      <div className="relative overflow-hidden rounded-3xl bg-emerald-lattice p-6 sm:p-8 text-white shadow-xl border-2 border-[#082D1A] border-b-4 border-b-[#FACC15] animate-fade-up">
        <CornerFiligree color="rgba(250, 204, 21, 0.55)" size={24} inset="inset-3" />
        <LotusRosetteWatermark className="pointer-events-none absolute -right-14 -top-14 h-64 w-64 text-[#FACC15]/12 animate-slow-spin" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-[#008F39]/25 blur-3xl animate-aurora-reverse" />

        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white p-1 shadow-lg ring-2 ring-[#FACC15] shrink-0">
              <img
                src="/images/club-logo.png"
                alt="Logo BAM HVKTQS"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-[#FACC15]/40 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#FACC15]">
                <span className="h-2 w-2 rounded-full bg-[#FACC15] animate-pulse" />
                Ban Chủ nhiệm — BAM HVKTQS
              </div>
              <h1 className="mt-1.5 font-editorial text-2xl sm:text-3xl font-bold text-white">
                Trung tâm Quản trị CLB Sách &amp; Hành động
              </h1>
              <p className="text-xs sm:text-sm text-emerald-100/80 mt-0.5">
                Điều hành tủ sách miễn phí, duyệt phiếu mượn trả, quảng bá sự kiện &amp; doanh thu gây quỹ trực tuyến.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              href="/"
              className="rounded-xl bg-white/10 border border-white/20 px-4 py-2.5 text-xs font-bold text-white backdrop-blur-xs hover:bg-white/20 transition"
            >
              Xem trang chủ →
            </Link>
            <button
              type="button"
              onClick={loadAll}
              className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-[#FACC15] px-4 py-2.5 text-xs font-extrabold text-[#0B3B22] shadow-md hover:bg-[#FDE047] transition active:scale-95"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
              Làm mới dữ liệu
            </button>
          </div>
        </div>
      </div>

      {/* 4 Interactive Spotlight KPI Cards */}
      {stats && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 animate-fade-up" style={{ animationDelay: "90ms" }}>
          {/* KPI 1: Tủ sách */}
          <SpotlightCard
            className="card-elevated rounded-2xl border border-[#D7E5DC] bg-white p-5 shadow-xs"
            glowColor="rgba(0, 143, 57, 0.14)"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#425A4B]">
                Tủ sách CLB
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E8F6ED] text-[#008F39]">
                <BookOpen className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 font-editorial text-2xl sm:text-3xl font-bold text-[#0B3B22]">
              <AnimatedCounter value={stats.booksCount} suffix=" đầu sách" />
            </p>
            <div className="mt-3 space-y-1.5">
              <div className="flex justify-between text-xs text-[#425A4B]">
                <span>
                  Còn sẵn <strong className="text-[#008F39]">{stats.availableCopies}</strong> / {stats.totalCopies} bản
                </span>
                <span className="font-bold text-[#0B3B22]">{availPct}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#EAF3ED]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#008F39] to-emerald-400 transition-all duration-700"
                  style={{ width: `${availPct}%` }}
                />
              </div>
            </div>
          </SpotlightCard>

          {/* KPI 2: Cần xử lý */}
          <SpotlightCard
            className="card-elevated rounded-2xl border border-[#FACC15]/70 bg-gradient-to-br from-white to-[#FEFCE8] p-5 shadow-xs"
            glowColor="rgba(234, 179, 8, 0.2)"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-900">
                Cần xử lý Mượn / Trả
              </span>
              <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[#FEF3C7] text-amber-800">
                <ClipboardList className="h-4 w-4" />
                {actionQueueCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-500 opacity-75" />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-amber-600" />
                  </span>
                )}
              </span>
            </div>
            <p className="mt-3 font-editorial text-2xl sm:text-3xl font-bold text-amber-950">
              <AnimatedCounter value={actionQueueCount} suffix=" phiếu" />
            </p>
            <p className="mt-3 text-xs font-medium text-amber-900/90 flex items-center gap-2">
              <span className="rounded-md bg-white/80 px-2 py-0.5 border border-amber-200">
                {stats.pendingBorrows} chờ duyệt
              </span>
              <span className="rounded-md bg-white/80 px-2 py-0.5 border border-amber-200">
                {stats.returnRequestedBorrows} hẹn trả
              </span>
            </p>
          </SpotlightCard>

          {/* KPI 3: Đang cho mượn */}
          <SpotlightCard
            className="card-elevated rounded-2xl border border-[#D7E5DC] bg-white p-5 shadow-xs"
            glowColor="rgba(11, 59, 34, 0.12)"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#425A4B]">
                Đang lưu hành
              </span>
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                  stats.overdueBorrows > 0
                    ? "bg-rose-50 text-rose-600"
                    : "bg-emerald-50 text-emerald-700"
                }`}
              >
                <AlertTriangle className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 font-editorial text-2xl sm:text-3xl font-bold text-[#0B3B22]">
              <AnimatedCounter value={stats.activeBorrows} suffix=" quyển" />
            </p>
            <p className="mt-3 text-xs text-[#425A4B]">
              Quá hạn:{" "}
              <strong
                className={stats.overdueBorrows > 0 ? "text-rose-600" : "text-emerald-700"}
              >
                {stats.overdueBorrows} phiếu
              </strong>{" "}
              • <strong>{stats.membersCount}</strong> thành viên
            </p>
          </SpotlightCard>

          {/* KPI 4: Quỹ Cửa hàng */}
          <SpotlightCard
            className="card-elevated rounded-2xl border border-[#008F39]/35 bg-gradient-to-br from-white to-[#E8F6ED] p-5 shadow-xs"
            glowColor="rgba(0, 143, 57, 0.2)"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#006E2C]">
                Quỹ Cửa hàng CLB
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#008F39] text-[#FACC15] shadow-xs">
                <Wallet className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 font-editorial text-2xl sm:text-3xl font-bold text-[#008F39]">
              <AnimatedCounter value={stats.totalRevenue} formatter={formatVND} />
            </p>
            <p className="mt-3 text-xs font-medium text-[#065F46] flex items-center gap-1.5">
              <TrendingUp className="h-3.5 w-3.5 text-[#008F39]" />
              {stats.totalOrders} đơn hàng ({stats.pendingOrders} chờ xác nhận)
            </p>
          </SpotlightCard>
        </div>
      )}

      {/* Sleek Segmented Tab Bar */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-[#D7E5DC] bg-white p-2 shadow-2xs">
        {[
          {
            id: "borrows" as const,
            label: "Duyệt Mượn & Trả sách",
            badge: actionQueueCount,
            icon: ClipboardList,
          },
          {
            id: "books" as const,
            label: "Quản lý Đầu sách",
            badge: books.length,
            icon: BookOpen,
          },
          {
            id: "events" as const,
            label: "Sự kiện & Quảng bá CLB",
            badge: events.length,
            icon: CalendarDays,
          },
          {
            id: "shop" as const,
            label: "Cửa hàng Móc khóa & Lì xì",
            badge: orders.length,
            icon: ShoppingBag,
          },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`flex-1 min-w-[190px] inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-all duration-200 active:scale-[0.98] ${
                active
                  ? "bg-[#0B3B22] text-white shadow-md ring-1 ring-[#FACC15]/60"
                  : "bg-transparent text-[#0B3B22] hover:bg-[#ECF5EF]"
              }`}
            >
              <Icon className={`h-4 w-4 ${active ? "text-[#FACC15]" : "text-[#008F39]"}`} />
              <span>{item.label}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-extrabold ${
                  active
                    ? "bg-[#008F39] text-[#FACC15]"
                    : "bg-[#E8F6ED] text-[#006E2C]"
                }`}
              >
                {item.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Tab Panel — Instant zero-remount tab switching */}
      <div>
        {loading && !stats ? (
          <div className="rounded-2xl border border-[#D7E5DC] bg-white py-20 text-center text-sm text-[#425A4B] flex flex-col items-center gap-3">
            <Sparkles className="h-7 w-7 text-[#008F39] animate-spin" />
            Đang tải bảng điều khiển quản trị...
          </div>
        ) : (
          <>
            <div className={tab === "borrows" ? "block" : "hidden"}>
              <AdminBorrowsTab records={borrows} onRefresh={loadAll} toast={toast} />
            </div>
            <div className={tab === "books" ? "block" : "hidden"}>
              <AdminBooksTab books={books} onRefresh={loadAll} toast={toast} />
            </div>
            <div className={tab === "events" ? "block" : "hidden"}>
              <AdminEventsTab events={events} onRefresh={loadAll} toast={toast} />
            </div>
            <div className={tab === "shop" ? "block" : "hidden"}>
              <AdminShopTab
                products={products}
                orders={orders}
                onRefresh={loadAll}
                toast={toast}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
