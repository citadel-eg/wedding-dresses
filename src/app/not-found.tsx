"use client";

import Link from "next/link";
import { FileQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center bg-background-alt">
      <div className="bg-white p-6 rounded-full shadow-lg mb-6 text-primary">
        <FileQuestion className="size-16" />
      </div>
      <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
        الصفحة غير موجودة
      </h2>
      <p className="font-sans text-foreground-muted mb-8 max-w-md text-lg">
        عذراً، لم نتمكن من العثور على الصفحة التي تبحثين عنها. ربما تم نقلها أو حذفها.
      </p>
      <Link href="/">
        <Button className="font-sans h-14 px-8 rounded-full text-base font-medium bg-primary hover:bg-primary-active transition-colors">
          العودة للصفحة الرئيسية
        </Button>
      </Link>
    </div>
  );
}
