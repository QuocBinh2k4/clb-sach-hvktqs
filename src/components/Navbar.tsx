"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BookOpen,
  CalendarDays,
  ShoppingBag,
  ShieldCheck,
  User,
  LogOut,
  Menu,
  X,
  Home,
} from "lucide-react";
import { useApp } from "./Providers";

const NAV_LINKS = [
  { href: "/", label: "Trang chủ", icon: Home },
  { href: "/books", label: "Thư viện Sách", icon: BookOpen },
  { href: "/events", label: "Sự kiện CLB", icon: CalendarDays },
  { href: "/shop", label: "Cửa hàng Gây quỹ", icon: ShoppingBag },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, authLoading, logout, cartCount, setCartOpen } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = async () => {
    await logout();
    setMobileOpen(false);
    router.push("/");
    router.refresh();
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#D4A017]/35 bg-white/92 shadow-lg shadow-[#082D1A]/10 backdrop-blur-xl"
          : "border-b border-[#D4A017]/30 bg-[#F5F9F6]/95 backdrop-blur-md"
      }`}
    >
      {/* Fine gleaming gold-emerald top hairline bar */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#072917] via-[#FACC15] to-[#008F39]" />
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 gap-3">
        {/* Official Club Logo Brand */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-white p-0.5 shadow-sm ring-2 ring-[#FACC15] transition-all duration-300 group-hover:scale-108 group-hover:shadow-md group-hover:ring-[#008F39]">
            <img
              src="/images/club-logo.png"
              alt="Logo CLB Sách và Hành động HVKTQS - BAM"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="leading-tight">
            <p className="font-editorial text-base sm:text-lg font-bold tracking-tight text-[#0B3B22] group-hover:text-[#008F39] transition-colors">
              Sách &amp; Hành Động <span className="text-[#008F39]">BAM</span>
            </p>
            <p className="text-[11px] font-bold tracking-wider uppercase text-[#00702C]">
              Học viện Kỹ thuật Quân sự
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 shrink-0 rounded-2xl bg-[#ECF5EF]/75 p-1 border border-[#D7E5DC]/80">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={true}
                className={`whitespace-nowrap rounded-xl px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${
                  active
                    ? "bg-[#0B3B22] text-white shadow-sm"
                    : "text-[#0B3B22]/85 hover:bg-white hover:text-[#008F39]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          {user?.role === "ADMIN" && (
            <Link
              href="/admin"
              prefetch={true}
              className={`ml-0.5 whitespace-nowrap inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${
                pathname.startsWith("/admin")
                  ? "bg-gradient-to-r from-[#008F39] to-[#00702C] text-white shadow-sm ring-1 ring-[#FACC15]/70"
                  : "bg-[#FEF3C7] text-[#92400E] border border-[#FACC15]/70 hover:bg-[#FDE68A]"
              }`}
            >
              <ShieldCheck className="h-4 w-4 shrink-0" />
              Quản trị CLB
            </Link>
          )}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Cart Trigger */}
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative whitespace-nowrap inline-flex items-center gap-2 rounded-xl border border-[#C4D9CC] bg-white px-3 py-2 text-sm font-semibold text-[#0B3B22] shadow-2xs transition-all hover:border-[#008F39] hover:text-[#008F39] hover:shadow-sm active:scale-95"
            aria-label="Mở giỏ hàng"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Giỏ hàng</span>
            {cartCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#008F39] px-1.5 text-[11px] font-bold text-white ring-2 ring-[#FACC15]/80 animate-bounce">
                {cartCount}
              </span>
            )}
          </button>

          {/* User Auth */}
          {!authLoading && user ? (
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <Link
                href="/account"
                className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold transition-all active:scale-95 ${
                  pathname.startsWith("/account")
                    ? "border-[#0B3B22] bg-[#0B3B22] text-white shadow-xs"
                    : "border-[#C4D9CC] bg-white text-[#0B3B22] hover:border-[#008F39] hover:text-[#008F39]"
                }`}
              >
                <User className="h-4 w-4 shrink-0" />
                <span className="max-w-[125px] truncate">{user.fullName}</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                title="Đăng xuất"
                className="rounded-xl border border-[#C4D9CC] bg-white p-2 text-[#425A4B] transition-all hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 active:scale-95"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : !authLoading ? (
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <Link
                href="/login"
                className="whitespace-nowrap rounded-xl px-3.5 py-2 text-sm font-semibold text-[#0B3B22] transition hover:bg-[#E4F2E8]"
              >
                Đăng nhập
              </Link>
              <Link
                href="/register"
                className="btn-shimmer whitespace-nowrap rounded-xl bg-[#008F39] px-4 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-[#006E2C] active:scale-95"
              >
                Đăng ký
              </Link>
            </div>
          ) : null}

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden rounded-xl border border-[#C4D9CC] bg-white p-2 text-[#0B3B22]"
            aria-label="Mở menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden animate-fade-up border-t border-[#D7E5DC] bg-[#F6FAF7] px-4 py-4 space-y-2 shadow-xl">
          {NAV_LINKS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                  active
                    ? "bg-[#0B3B22] text-white"
                    : "text-[#0B3B22] hover:bg-[#E4F2E8]"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}

          {user?.role === "ADMIN" && (
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 rounded-xl bg-[#FEF3C7] px-3.5 py-2.5 text-sm font-semibold text-[#92400E]"
            >
              <ShieldCheck className="h-4 w-4" />
              Trang Quản trị CLB
            </Link>
          )}

          <div className="pt-2 border-t border-[#D7E5DC] flex flex-col gap-2">
            {user ? (
              <>
                <Link
                  href="/account"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 rounded-xl bg-white border border-[#C4D9CC] px-3.5 py-2.5 text-sm font-semibold text-[#0B3B22]"
                >
                  <User className="h-4 w-4" />
                  Tài khoản: {user.fullName}
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center gap-3 rounded-xl bg-rose-50 px-3.5 py-2.5 text-sm font-semibold text-rose-700"
                >
                  <LogOut className="h-4 w-4" />
                  Đăng xuất
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-[#0B3B22] py-2.5 text-center text-sm font-semibold text-[#0B3B22]"
                >
                  Đăng nhập
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl bg-[#008F39] py-2.5 text-center text-sm font-semibold text-white"
                >
                  Đăng ký
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
