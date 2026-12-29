"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ExternalLink, LogOut, BookOpen } from "lucide-react";

export function AdminTopbar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <header
      className="bg-white border-b border-(--color-border) sticky top-0 z-40"
      dir="rtl"
    >
      <div className="container 2xl:max-w-360 mx-auto px-4 sm:px-6 lg:px-12 h-20 flex items-center justify-between gap-4">
        {/* Right Side: Brand + Section Links */}
        <div className="flex items-center gap-6">
          <Link href="/admin" className="flex items-center gap-2.5 shrink-0">
            <div className="w-11 h-11 relative rounded-[8px] overflow-hidden shrink-0">
              <Image
                src="/brand-logo.png"
                alt="Wedding Dresses"
                fill
                sizes="44px"
                className="object-cover"
              />
            </div>
            <span className="font-serif font-medium text-[20px] text-(--color-foreground) hidden sm:inline whitespace-nowrap">
              Wedding Dresses
            </span>
          </Link>

          <nav className="flex items-center gap-5">
            <Link
              href="/admin"
              className={`font-sans font-bold text-[15px] sm:text-[17px] transition-colors ${
                pathname === "/admin" || pathname.startsWith("/admin/dresses")
                  ? "text-[#936a23]"
                  : "text-(--color-foreground-muted) hover:text-[#936a23]"
              }`}
            >
              إدارة الفساتين
            </Link>
            <Link
              href="/admin/branches"
              className={`font-sans font-bold text-[15px] sm:text-[17px] transition-colors ${
                pathname.startsWith("/admin/branches")
                  ? "text-[#936a23]"
                  : "text-(--color-foreground-muted) hover:text-[#936a23]"
              }`}
            >
              إدارة الفروع
            </Link>
            <Link
              href="/admin/guide"
              className={`inline-flex items-center gap-1.5 font-sans font-medium text-[15px] transition-colors ${
                pathname === "/admin/guide"
                  ? "text-[#936a23] font-bold"
                  : "text-(--color-foreground-muted) hover:text-[#936a23]"
              }`}
            >
              <BookOpen className="w-4 h-4 hidden sm:inline" />
              <span>دليل المخزن</span>
            </Link>
          </nav>
        </div>

        {/* Left Side: Back to Site + Logout */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/"
            className="bg-white border border-[#e4d5bc] hover:bg-(--color-background-alt) h-[40px] px-4 rounded-full inline-flex items-center justify-center gap-2 text-[#805817] font-sans font-bold text-[14px] transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            <span className="hidden sm:inline">العودة للموقع</span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="bg-white border border-(--color-border) hover:bg-neutral-50 h-[40px] px-4 rounded-full inline-flex items-center justify-center gap-2 text-(--color-foreground-muted) hover:text-(--color-foreground) font-sans font-medium text-[14px] transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>خروج</span>
          </button>
        </div>
      </div>
    </header>
  );
}
