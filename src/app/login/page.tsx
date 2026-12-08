"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { LogIn, AlertCircle, KeyRound } from "lucide-react";
import { useApp } from "@/components/Providers";

function LoginFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/account";
  const { refreshUser, toast } = useApp();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const doLogin = async (loginEmail: string, loginPass: string) => {
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPass }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Đăng nhập thất bại.");
        return;
      }
      await refreshUser();
      toast(`Chào mừng ${data.user.fullName} quay lại!`);
      if (data.user.role === "ADMIN" && nextPath === "/account") {
        router.push("/admin");
      } else {
        router.push(nextPath);
      }
      router.refresh();
    } catch {
      setError("Lỗi kết nối máy chủ.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    doLogin(email, password);
  };

  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <div className="rounded-3xl border border-[#D7E5DC] bg-white p-7 sm:p-8 shadow-sm space-y-6">
        <div className="text-center space-y-2">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white p-1 shadow-sm ring-2 ring-[#FACC15]">
            <img
              src="/images/club-logo.png"
              alt="Logo CLB BAM HVKTQS"
              className="h-full w-full object-contain"
            />
          </div>
          <h1 className="font-editorial text-2xl font-bold text-[#0B3B22]">
            Đăng nhập thành viên CLB
          </h1>
          <p className="text-xs sm:text-sm text-[#425A4B]">
            Đăng nhập để mượn sách, hẹn trả sách và theo dõi đơn hàng gây quỹ.
          </p>
        </div>

        {error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#0B3B22] mb-1">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tenban@mta.edu.vn"
              className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3.5 py-2.5 text-sm focus:border-[#008F39] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0B3B22] mb-1">
              Mật khẩu
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3.5 py-2.5 text-sm focus:border-[#008F39] focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#008F39] py-3 text-sm font-bold text-white shadow-sm hover:bg-[#006E2C] disabled:opacity-60"
          >
            <LogIn className="h-4 w-4" />
            {submitting ? "Đang đăng nhập..." : "Đăng nhập"}
          </button>
        </form>

        {/* Quick Demo Accounts */}
        <div className="rounded-2xl border border-[#D7E5DC] bg-[#F6FAF7] p-4 space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#425A4B] inline-flex items-center gap-1.5">
            <KeyRound className="h-3.5 w-3.5 text-[#008F39]" />
            Tài khoản trải nghiệm nhanh
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={submitting}
              onClick={() => doLogin("hv.nguyenminh@mta.edu.vn", "Member@123")}
              className="rounded-xl border border-[#B6D2C0] bg-white px-3 py-2 text-xs font-bold text-[#0B3B22] hover:border-[#008F39] hover:text-[#008F39] transition"
            >
              Vào vai Thành viên
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={() => doLogin("admin@bnamta.edu.vn", "Admin@123")}
              className="rounded-xl border border-[#0B3B22] bg-[#0B3B22] px-3 py-2 text-xs font-bold text-white hover:bg-[#14532D] transition"
            >
              Vào vai Admin CLB
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-[#425A4B]">
          Chưa có tài khoản bạn đọc?{" "}
          <Link href="/register" className="font-bold text-[#008F39] hover:underline">
            Đăng ký ngay
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center text-sm text-[#425A4B]">Đang tải...</div>
      }
    >
      <LoginFormInner />
    </Suspense>
  );
}
