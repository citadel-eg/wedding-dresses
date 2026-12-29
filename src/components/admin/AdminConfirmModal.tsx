"use client";

import Image from "next/image";
import { ImageOff, Pause, Play, Trash2, XCircle } from "lucide-react";
import type { Dress } from "@/types/catalog";

interface AdminConfirmModalProps {
  mode: "pause" | "resume" | "delete";
  dress: Dress;
  loading?: boolean;
  error?: string | null;
  onCancel: () => void;
  onConfirm: () => void;
}

export function AdminConfirmModal({
  mode,
  dress,
  loading = false,
  error = null,
  onCancel,
  onConfirm,
}: AdminConfirmModalProps) {
  const isDelete = mode === "delete";
  const isResume = mode === "resume";

  const title = isDelete
    ? "حذف الفستان؟"
    : isResume
      ? "إعادة عرض الفستان؟"
      : "إيقاف العرض مؤقتًا؟";

  const description = isDelete
    ? "هيتم حذف الفستان وصوره من المخزون والكتالوج. لو عايز تخفيه لفترة، اختار الإيقاف المؤقت بدل الحذف."
    : isResume
      ? "الفستان هيظهر تاني في كتالوج الفرع ونتائج البحث فورًا."
      : "الفستان هيختفي من كتالوج الفرع ونتائج البحث. بياناته هتفضل محفوظة وتقدر تعرضه تاني في أي وقت.";

  const confirmLabel = isDelete
    ? "حذف نهائي"
    : isResume
      ? "إعادة النشر"
      : "إيقاف مؤقت";

  const coverImage = dress.images[0] || null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onCancel}
      dir="rtl"
    >
      <div
        className="bg-white border border-[#eee8df] rounded-[22px] shadow-[0px_16px_48px_rgba(41,33,26,0.18)] w-full max-w-[528px] px-6 sm:px-7 py-6 flex flex-col gap-[18px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Row */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${
                isDelete
                  ? "bg-[#fff1ef] text-[#b43136]"
                  : isResume
                    ? "bg-[#e9f7ef] text-[#106348]"
                    : "bg-(--color-background-alt) text-[#936a23]"
              }`}
            >
              {isDelete ? (
                <Trash2 className="w-[22px] h-[22px]" />
              ) : isResume ? (
                <Play className="w-[22px] h-[22px]" />
              ) : (
                <Pause className="w-[22px] h-[22px]" />
              )}
            </div>
            <h2 className="font-sans font-bold text-[22px] sm:text-[24px] text-(--color-foreground)">
              {title}
            </h2>
          </div>

          <button
            type="button"
            aria-label="إغلاق"
            onClick={onCancel}
            className="text-(--color-foreground-muted) hover:text-(--color-foreground) cursor-pointer p-1"
          >
            <XCircle className="w-6 h-6" />
          </button>
        </div>

        {/* Dress Preview Box */}
        <div className="bg-[#faf9f6] rounded-[14px] px-4 py-3 flex items-center gap-3.5">
          <div className="relative w-[60px] h-[80px] rounded-[9px] overflow-hidden shrink-0 bg-white flex items-center justify-center">
            {coverImage ? (
              <Image
                src={coverImage}
                alt={dress.name}
                fill
                sizes="60px"
                className="object-cover object-top"
              />
            ) : (
              <ImageOff className="w-5 h-5 text-(--color-foreground-muted) opacity-50" />
            )}
          </div>
          <div className="flex flex-col gap-1 min-w-0 text-right">
            <p className="font-sans font-bold text-[20px] text-(--color-foreground) truncate">
              {dress.name}
            </p>
            <p className="font-sans font-medium text-[16px] text-[#65616b] truncate">
              {dress.branch.name.replace(/^فرع\s+/, "")} · {dress.code}
            </p>
          </div>
        </div>

        {/* Message */}
        <p className="font-sans font-medium text-[16px] sm:text-[17px] leading-[25px] text-[#65616b] text-right">
          {description}
        </p>

        {error && (
          <p className="bg-[#fff1ef] text-[#b43136] text-sm font-sans font-medium px-3.5 py-2.5 rounded-[10px]">
            {error}
          </p>
        )}

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 pt-1">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="bg-white border border-(--color-border) hover:bg-neutral-50 h-[50px] rounded-[25px] font-sans font-bold text-[17px] text-(--color-foreground) transition-colors cursor-pointer"
          >
            إلغاء
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className={`h-[50px] rounded-[25px] font-sans font-bold text-[17px] text-white inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60 ${
              isDelete
                ? "bg-[#b43136] hover:bg-[#99272b]"
                : isResume
                  ? "bg-[#106348] hover:bg-[#0c503a]"
                  : "bg-[#936a23] hover:bg-[#7b571b]"
            }`}
          >
            {isDelete ? (
              <Trash2 className="w-[19px] h-[19px]" />
            ) : isResume ? (
              <Play className="w-[19px] h-[19px]" />
            ) : (
              <Pause className="w-[19px] h-[19px]" />
            )}
            <span>{loading ? "جاري التنفيذ..." : confirmLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
