"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ImageOff, MapPin } from "lucide-react";
import type { Dress } from "@/types/catalog";

interface DressCardProps {
  dress: Dress;
}

export function DressCard({ dress }: DressCardProps) {
  const coverImage = dress.images[0] || null;
  const categoryLabel = dress.category === "wedding" ? "زفاف" : "سواريه";

  return (
    <Link
      href={`/dresses/${dress.id}`}
      dir="rtl"
      className="bg-white border border-(--color-border) rounded-[20px] overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-[0px_20px_50px_-30px_rgba(120,90,30,0.3)] hover:border-(--color-primary)/60"
    >
      {/* Dress Image */}
      <div className="relative w-full aspect-318/420 overflow-hidden bg-(--color-background-alt)">
        {coverImage ? (
          <Image
            src={coverImage}
            alt={`${dress.name} - فساتين ${categoryLabel}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-(--color-foreground-muted)">
            <ImageOff className="w-8 h-8 opacity-50" />
            <span className="font-sans text-sm">لا توجد صورة</span>
          </div>
        )}
        <span className="absolute top-4 left-4 bg-white border border-(--color-primary) text-[#815e22] h-8 min-w-[82px] px-3 rounded-full flex items-center justify-center font-sans font-medium text-[15px] shadow-xs">
          {categoryLabel}
        </span>
      </div>

      {/* Dress Details */}
      <div className="px-4 pt-3 pb-4 flex flex-col gap-1 text-right">
        <h3 className="font-sans font-bold text-[22px] md:text-[23px] leading-[1.45] text-(--color-foreground) truncate">
          {dress.name}
        </h3>
        <p className="font-sans font-medium text-[16px] leading-[24px] text-(--color-foreground-muted)">
          من {dress.weight_min} إلى {dress.weight_max} كجم
        </p>
        <div className="flex items-center justify-between gap-2 mt-1">
          <div className="flex items-center gap-1.5 min-w-0">
            <MapPin className="w-4 h-4 text-(--color-primary) shrink-0" />
            <span className="font-sans font-medium text-[15px] leading-[23px] text-[#815e22] truncate">
              {dress.branch.short_name}
            </span>
          </div>
          <ArrowLeft className="w-4 h-4 text-[#815e22] shrink-0 transition-transform duration-200 group-hover:-translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
