"use client";

import Link from "next/link";
import { MapPin, Menu, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { BranchModalTrigger } from "@/components/modals/BranchModalTrigger";

export function Header() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header
      className="bg-white border-b border-(--color-border) sticky top-0 z-50"
      dir="rtl"
    >
      <div className="container 2xl:max-w-360 mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        {/* Logo Section */}
        <Link
          href="/"
          className="flex items-center gap-3 lg:w-52 justify-start"
        >
          <div className="w-12 h-12 relative rounded-[8px] overflow-hidden flex items-center justify-center shrink-0">
            <Image
              src="/brand-logo.png"
              alt="Wedding Dresses Logo"
              fill
              sizes="48px"
              className="object-cover"
            />
          </div>
          <div className="text-[20px] font-serif font-medium text-(--color-foreground) whitespace-nowrap">
            Wedding Dresses
          </div>
        </Link>

        <nav className="hidden lg:flex flex-1 items-center justify-center gap-9">
          <Link
            href="/"
            className={cn(
              "font-serif text-[18px] transition-colors hover:text-(--color-primary)",
              pathname === "/"
                ? "text-(--color-primary-active) font-semibold"
                : "text-(--color-foreground-muted)",
            )}
          >
            الرئيسية
          </Link>
          <Link
            href="/dresses"
            className={cn(
              "font-serif text-[18px] transition-colors hover:text-(--color-primary)",
              pathname.startsWith("/dresses")
                ? "text-(--color-primary-active) font-semibold"
                : "text-(--color-foreground-muted)",
            )}
          >
            الفساتين
          </Link>
          <Link
            href="/branches"
            className={cn(
              "font-serif text-[18px] transition-colors hover:text-(--color-primary)",
              pathname.startsWith("/branches") ||
                pathname.startsWith("/branch/") ||
                pathname === "/store-placement"
                ? "text-(--color-primary-active) font-semibold"
                : "text-(--color-foreground-muted)",
            )}
          >
            الفروع
          </Link>
          <Link
            href="/why-us"
            className={cn(
              "font-serif text-[18px] transition-colors hover:text-(--color-primary)",
              pathname === "/why-us"
                ? "text-(--color-primary-active) font-semibold"
                : "text-(--color-foreground-muted)",
            )}
          >
            لماذا نحن
          </Link>
        </nav>

        {/* Left side (RTL context) - Action (Desktop) */}
        <div className="hidden lg:flex items-center justify-end w-52">
          <BranchModalTrigger>
            <button className="flex items-center gap-2 border border-(--color-primary) text-(--color-primary) px-6.25 py-2.75 rounded-full hover:bg-(--color-background-alt) transition-colors font-serif text-[14px] font-medium cursor-pointer">
              <MapPin className="w-4 h-4" />
              اعثري على فرع
            </button>
          </BranchModalTrigger>
        </div>

        {/* Hamburger Icon (Mobile) */}
        <button
          aria-label="فتح القائمة"
          className="lg:hidden text-(--color-foreground) p-2"
          onClick={() => setIsSidebarOpen(true)}
        >
          <Menu className="w-7 h-7" />
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-white z-50 transform transition-transform duration-300 ease-in-out lg:hidden flex flex-col ${
          isSidebarOpen ? "translate-x-0" : "translate-x-full"
        }`}
        dir="rtl"
      >
        <div className="p-6 flex items-center justify-between border-b border-(--color-border)">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 relative rounded-[8px] overflow-hidden flex items-center justify-center shrink-0">
              <Image
                src="/brand-logo.png"
                alt="Wedding Dresses Logo"
                fill
                sizes="40px"
                className="object-cover"
              />
            </div>
            <span className="font-serif font-medium text-lg">
              Wedding Dresses
            </span>
          </div>
          <button
            aria-label="إغلاق القائمة"
            onClick={() => setIsSidebarOpen(false)}
            className="text-(--color-foreground-muted) p-2 hover:bg-gray-100 rounded-full"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex flex-col gap-6 p-6">
          <Link
            href="/"
            onClick={() => setIsSidebarOpen(false)}
            className={cn(
              "font-serif text-lg transition-colors hover:text-(--color-primary)",
              pathname === "/"
                ? "text-(--color-primary-active) font-semibold"
                : "text-(--color-foreground)",
            )}
          >
            الرئيسية
          </Link>
          <Link
            href="/dresses"
            onClick={() => setIsSidebarOpen(false)}
            className={cn(
              "font-serif text-lg transition-colors hover:text-(--color-primary)",
              pathname.startsWith("/dresses")
                ? "text-(--color-primary-active) font-semibold"
                : "text-(--color-foreground)",
            )}
          >
            الفساتين
          </Link>
          <Link
            href="/branches"
            onClick={() => setIsSidebarOpen(false)}
            className={cn(
              "font-serif text-lg transition-colors hover:text-(--color-primary)",
              pathname.startsWith("/branches") ||
                pathname.startsWith("/branch/") ||
                pathname === "/store-placement"
                ? "text-(--color-primary-active) font-semibold"
                : "text-(--color-foreground)",
            )}
          >
            الفروع
          </Link>
          <Link
            href="/why-us"
            onClick={() => setIsSidebarOpen(false)}
            className={cn(
              "font-serif text-lg transition-colors hover:text-(--color-primary)",
              pathname === "/why-us"
                ? "text-(--color-primary-active) font-semibold"
                : "text-(--color-foreground)",
            )}
          >
            لماذا نحن
          </Link>

          <div className="mt-4 pt-6 border-t border-(--color-border)">
            <BranchModalTrigger>
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="flex items-center justify-center gap-2 w-full border border-(--color-primary) text-(--color-primary) px-6 py-3 rounded-full hover:bg-(--color-background-alt) transition-colors font-serif text-[16px] font-medium cursor-pointer"
              >
                <MapPin className="w-5 h-5" />
                اعثري على فرع
              </button>
            </BranchModalTrigger>
          </div>
        </nav>
      </div>
    </header>
  );
}
