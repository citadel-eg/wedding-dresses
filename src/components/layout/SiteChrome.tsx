"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

  if (isAdminRoute) {
    return (
      <main className="flex-1 w-full flex flex-col relative">{children}</main>
    );
  }

  return (
    <>
      <Header />
      <main className="flex-1 w-full flex flex-col relative">{children}</main>
      <Footer />
    </>
  );
}
