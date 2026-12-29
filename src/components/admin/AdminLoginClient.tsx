"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ExternalLink,
  Eye,
  EyeOff,
  Lock,
  Mail,
} from "lucide-react";

export function AdminLoginClient() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password) {
      setError("أدخل البريد الإلكتروني وكلمة المرور للمتابعة.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        cache: "no-store",
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "البريد الإلكتروني أو كلمة المرور غير صحيحة.");
        setLoading(false);
        return;
      }

      window.location.assign("/admin");
    } catch {
      setError("تعذر الاتصال بالخادم. حاول مرة أخرى.");
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen min-h-dvh bg-white grid grid-cols-1 lg:grid-cols-2 p-4 sm:p-6 lg:p-8 gap-6"
      dir="rtl"
    >
      {/* Right Column (RTL): Login Form */}
      <div className="flex flex-col justify-between px-2 sm:px-8 lg:px-12 py-4">
        {/* Top Row: Logo + Back to Site */}
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-11 h-11 relative rounded-[8px] overflow-hidden shrink-0">
              <Image
                src="/brand-logo.png"
                alt="Wedding Dresses"
                fill
                sizes="44px"
                className="object-cover"
              />
            </div>
            <span className="font-serif font-medium text-[20px] text-(--color-foreground)">
              Wedding Dresses
            </span>
          </Link>

          <Link
            href="/"
            className="bg-white border border-[#e4d5bc] hover:bg-(--color-background-alt) h-[40px] px-4 rounded-full inline-flex items-center justify-center gap-2 text-[#805817] font-sans font-bold text-[14px] transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            <span>العودة للموقع</span>
          </Link>
        </div>

        {/* Center Form */}
        <div className="w-full max-w-[440px] mx-auto py-12 flex flex-col gap-6">
          <div className="flex flex-col gap-1.5 text-right">
            <span className="font-sans font-bold text-[15px] text-[#936a23]">
              لوحة الإدارة
            </span>
            <h1 className="font-sans font-bold text-3xl sm:text-[38px] text-(--color-foreground)">
              تسجيل الدخول
            </h1>
            <p className="font-sans text-[16px] text-(--color-foreground-muted)">
              سجّل الدخول لإدارة الفساتين وكتالوجات الفروع.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
            {/* Email Field */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="admin-email"
                className="font-sans font-bold text-[15px] text-(--color-foreground)"
              >
                البريد الإلكتروني
              </label>
              <div
                className={`h-[52px] rounded-[12px] border px-4 flex items-center gap-3 bg-white transition-colors ${
                  error
                    ? "border-[#b43136]"
                    : "border-(--color-border) focus-within:border-[#936a23]"
                }`}
              >
                <Mail className="w-5 h-5 text-(--color-foreground-muted) shrink-0" />
                <input
                  id="admin-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="username"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  className="w-full min-w-0 flex-1 bg-transparent outline-none font-sans text-[16px] text-(--color-foreground) placeholder:text-(--color-foreground-muted) text-right"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="admin-password"
                className="font-sans font-bold text-[15px] text-(--color-foreground)"
              >
                كلمة المرور
              </label>
              <div
                className={`h-[52px] rounded-[12px] border px-4 flex items-center gap-3 bg-white transition-colors ${
                  error
                    ? "border-[#b43136]"
                    : "border-(--color-border) focus-within:border-[#936a23]"
                }`}
              >
                <Lock className="w-5 h-5 text-(--color-foreground-muted) shrink-0" />
                <input
                  id="admin-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="أدخل كلمة المرور"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  className="w-full min-w-0 flex-1 bg-transparent outline-none font-sans text-[16px] text-(--color-foreground) placeholder:text-(--color-foreground-muted) text-right"
                />
                <button
                  type="button"
                  aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
                  aria-pressed={showPassword}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="p-1.5 rounded-md text-(--color-foreground-muted) hover:text-(--color-foreground) hover:bg-neutral-100 transition-colors cursor-pointer shrink-0 z-10"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Error Banner */}
            {error && (
              <div
                role="alert"
                className="bg-[#fff1ef] border border-[#f5c8c4] text-[#b43136] rounded-[12px] px-4 py-3 flex items-center gap-2.5 font-sans font-medium text-[15px]"
              >
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="mt-1 bg-[#936a23] hover:bg-[#7b571b] disabled:opacity-60 text-white h-[54px] rounded-full flex items-center justify-center gap-2 font-sans font-bold text-[17px] transition-colors cursor-pointer"
            >
              <span>{loading ? "جاري الدخول..." : "تسجيل الدخول"}</span>
              <ArrowLeft className="w-5 h-5" />
            </button>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center font-sans text-[13px] text-(--color-foreground-muted)">
          Wedding Dresses © {new Date().getFullYear()}
        </p>
      </div>

      {/* Left Column (RTL): Bridal Hero Photo */}
      <div className="hidden lg:block relative rounded-[24px] overflow-hidden min-h-[600px] bg-(--color-background-alt)">
        <Image
          src="/images/admin-login.png"
          alt="Wedding Dresses Admin"
          fill
          priority
          sizes="50vw"
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}
