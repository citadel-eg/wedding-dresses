"use client";

import { useState, useRef, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  ImagePlus,
  X,
} from "lucide-react";
import { AdminSelect } from "@/components/admin/AdminSelect";
import type { CatalogBranch, Dress, DressCategory } from "@/types/catalog";

interface DressFormClientProps {
  mode: "create" | "edit";
  branches: CatalogBranch[];
  initialDress?: Dress;
  suggestedCode?: string;
}

function formatArabicDate(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat("ar-EG", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(isoDate));
  } catch {
    return isoDate;
  }
}

export function DressFormClient({
  mode,
  branches,
  initialDress,
  suggestedCode = "WD-1054",
}: DressFormClientProps) {
  const router = useRouter();
  const singleFileInputRef = useRef<HTMLInputElement>(null);
  const multiFileInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState(initialDress?.name ?? "");
  const [category, setCategory] = useState<"" | DressCategory>(
    initialDress?.category ?? "",
  );
  const [weightMin, setWeightMin] = useState(
    initialDress ? String(initialDress.weight_min) : "",
  );
  const [weightMax, setWeightMax] = useState(
    initialDress ? String(initialDress.weight_max) : "",
  );
  const [description, setDescription] = useState(
    initialDress?.description ?? "",
  );

  const [branchId, setBranchId] = useState(initialDress?.branch_id ?? "");
  const [code, setCode] = useState(initialDress?.code ?? suggestedCode);
  const [stand, setStand] = useState(initialDress?.stand ?? "");
  const [hanger, setHanger] = useState(initialDress?.hanger ?? "");
  const [price, setPrice] = useState(
    initialDress ? String(initialDress.price) : "",
  );

  const [images, setImages] = useState<string[]>(initialDress?.images ?? []);
  const [coverIndex, setCoverIndex] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const rentalBranches = useMemo(
    () => branches.filter((b) => b.category !== "tailoring"),
    [branches],
  );

  const selectedBranch = useMemo(
    () => rentalBranches.find((b) => b.id === branchId) ?? null,
    [rentalBranches, branchId],
  );

  const handleFilesSelected = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setError(null);
    setUploading(true);

    const files = Array.from(fileList);
    try {
      const formData = new FormData();
      files.forEach((f) => formData.append("files", f));

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.urls) && data.urls.length > 0) {
          setImages((prev) => [...prev, ...data.urls]);
          setUploading(false);
          return;
        }
      }

      // Fallback local preview when Supabase Storage isn't configured yet
      const data = await res.json().catch(() => ({}));
      const localPreviews = await Promise.all(
        files.map(
          (file) =>
            new Promise<string>((resolve) => {
              const reader = new FileReader();
              reader.onload = () => resolve(String(reader.result));
              reader.readAsDataURL(file);
            }),
        ),
      );
      setImages((prev) => [...prev, ...localPreviews]);
      if (data.error) {
        setError(data.error);
      }
    } catch {
      setError("حدث خطأ أثناء رفع الصور.");
    } finally {
      setUploading(false);
      if (singleFileInputRef.current) singleFileInputRef.current.value = "";
      if (multiFileInputRef.current) multiFileInputRef.current.value = "";
    }
  };

  const removeImageAt = (index: number) => {
    setImages((prev) => {
      const next = prev.filter((_, idx) => idx !== index);
      if (coverIndex >= next.length) {
        setCoverIndex(Math.max(0, next.length - 1));
      } else if (index < coverIndex) {
        setCoverIndex((c) => Math.max(0, c - 1));
      }
      return next;
    });
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setError(null);

    if (!name.trim() || !category || !branchId || !code.trim()) {
      setError(
        "يرجى إدخال اسم الفستان، المجموعة، فرع الإيجار، وكود الفستان الثابت.",
      );
      return;
    }

    // Reorder images so the selected cover image is ALWAYS first (index 0)
    const orderedImages =
      images.length > 0 && coverIndex > 0 && coverIndex < images.length
        ? [
            images[coverIndex],
            ...images.filter((_, idx) => idx !== coverIndex),
          ]
        : images;

    setSaving(true);
    try {
      const endpoint =
        mode === "edit" && initialDress
          ? `/api/admin/dresses/${initialDress.id}`
          : "/api/admin/dresses";

      const res = await fetch(endpoint, {
        method: mode === "edit" ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: code.trim(),
          name: name.trim(),
          category,
          description: description.trim(),
          weight_min: Number(weightMin) || 50,
          weight_max: Number(weightMax) || 65,
          price: Number(price) || 0,
          stand: stand.trim(),
          hanger: hanger.trim(),
          branch_id: branchId,
          images: orderedImages,
          is_active: initialDress?.is_active ?? true,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "تعذر حفظ بيانات الفستان.");
        setSaving(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("حدث خطأ في الاتصال. حاول مرة أخرى.");
      setSaving(false);
    }
  };

  const activeCoverUrl = images[coverIndex] ?? images[0];
  const whatsappPreviewText =
    selectedBranch && name.trim()
      ? `السلام عليكم، هل فستان ${name.trim()} ( ${code.trim() || "WD-0000"} ) متاح للإيجار حاليًا في ${selectedBranch.name}؟`
      : null;

  return (
    <form
      onSubmit={handleSubmit}
      className="container 2xl:max-w-360 mx-auto px-4 sm:px-6 lg:px-12 py-8 md:py-10 flex flex-col gap-6"
      dir="rtl"
    >
      {/* Hidden File Inputs */}
      <input
        ref={singleFileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => handleFilesSelected(e.target.files)}
      />
      <input
        ref={multiFileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        className="hidden"
        onChange={(e) => handleFilesSelected(e.target.files)}
      />

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1 text-right">
          <h1 className="font-sans font-bold text-3xl md:text-[38px] text-(--color-foreground)">
            {mode === "edit" ? "تعديل الفستان" : "إضافة فستان"}
          </h1>
          {mode === "edit" && initialDress && (
            <div className="flex items-center gap-1.5 text-(--color-foreground-muted) font-sans text-[14px]">
              <Calendar className="w-4 h-4" />
              <span>تاريخ الإضافة · {formatArabicDate(initialDress.created_at)}</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin"
            className="bg-white border border-[#e4d5bc] hover:bg-(--color-background-alt) h-[48px] px-8 rounded-full inline-flex items-center justify-center font-sans font-bold text-[15px] text-[#805817] transition-colors"
          >
            إلغاء
          </Link>
          <button
            type="submit"
            disabled={saving || uploading}
            className="bg-[#936a23] hover:bg-[#7b571b] disabled:opacity-60 text-white h-[48px] px-8 rounded-full inline-flex items-center justify-center font-sans font-bold text-[15px] transition-colors cursor-pointer shadow-xs"
          >
            {saving ? "جاري الحفظ..." : "حفظ ونشر"}
          </button>
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div
          role="alert"
          className="bg-[#fff1ef] border border-[#f5c8c4] text-[#b43136] rounded-[14px] px-4 py-3.5 flex items-center gap-2.5 font-sans font-medium text-[15px]"
        >
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Top Grid: Customer-Facing Info (Right) + Photos (Left) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Right Card: Customer Info */}
        <section className="lg:col-span-8 bg-white border border-[#eee8df] rounded-[20px] p-6 md:p-7 flex flex-col gap-5">
          <h2 className="font-sans font-bold text-[20px] md:text-[22px] text-(--color-foreground)">
            بيانات تظهر للعميلة
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="dress-name"
                className="font-sans font-bold text-[14px] text-(--color-foreground)"
              >
                اسم الفستان
              </label>
              <input
                id="dress-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="مثال، ساتان زمردي"
                className="h-[48px] rounded-[12px] border border-(--color-border) px-4 font-sans text-[15px] text-(--color-foreground) placeholder:text-(--color-foreground-muted) outline-none focus:border-[#936a23]"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="dress-category"
                className="font-sans font-bold text-[14px] text-(--color-foreground)"
              >
                المجموعة
              </label>
              <AdminSelect
                id="dress-category"
                value={category}
                onChange={(val) => setCategory(val as "" | DressCategory)}
                placeholder="اختاري المجموعة"
                options={[
                  { value: "soiree", label: "سواريه" },
                  { value: "wedding", label: "زفاف" },
                ]}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="dress-weight-min"
                className="font-sans font-bold text-[14px] text-(--color-foreground)"
              >
                الوزن من (كجم)
              </label>
              <input
                id="dress-weight-min"
                type="number"
                min={30}
                max={200}
                value={weightMin}
                onChange={(e) => setWeightMin(e.target.value)}
                placeholder="مثال، 55"
                className="h-[48px] rounded-[12px] border border-(--color-border) px-4 font-sans text-[15px] text-(--color-foreground) placeholder:text-(--color-foreground-muted) outline-none focus:border-[#936a23]"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="dress-weight-max"
                className="font-sans font-bold text-[14px] text-(--color-foreground)"
              >
                الوزن إلى (كجم)
              </label>
              <input
                id="dress-weight-max"
                type="number"
                min={30}
                max={200}
                value={weightMax}
                onChange={(e) => setWeightMax(e.target.value)}
                placeholder="مثال، 65"
                className="h-[48px] rounded-[12px] border border-(--color-border) px-4 font-sans text-[15px] text-(--color-foreground) placeholder:text-(--color-foreground-muted) outline-none focus:border-[#936a23]"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 flex-1">
            <label
              htmlFor="dress-description"
              className="font-sans font-bold text-[14px] text-(--color-foreground)"
            >
              وصف الفستان
            </label>
            <textarea
              id="dress-description"
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="اكتبي تفاصيل القصة والخامة والتطريز"
              className="w-full rounded-[12px] border border-(--color-border) p-4 font-sans text-[15px] text-(--color-foreground) placeholder:text-(--color-foreground-muted) outline-none focus:border-[#936a23] resize-none flex-1"
            />
          </div>
        </section>

        {/* Left Card: Dress Photos + Primary Cover Selector */}
        <section className="lg:col-span-4 bg-white border border-[#eee8df] rounded-[20px] p-6 md:p-7 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-sans font-bold text-[20px] md:text-[22px] text-(--color-foreground)">
              صور الفستان
            </h2>
            {images.length > 0 && (
              <span className="font-sans text-[14px] text-(--color-foreground-muted)">
                {images.length} {images.length === 1 ? "صورة" : "صور"}
              </span>
            )}
          </div>

          {images.length === 0 ? (
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                handleFilesSelected(e.dataTransfer.files);
              }}
              className="flex-1 min-h-[320px] bg-(--color-background-alt) border border-dashed border-[#d9c39b] rounded-[16px] p-6 flex flex-col items-center justify-center gap-3 text-center"
            >
              <ImagePlus className="w-10 h-10 text-[#936a23]" />
              <p className="font-sans font-bold text-[18px] text-(--color-foreground)">
                اسحبي صورة أو أكثر هنا
              </p>
              <span className="font-sans text-[13px] text-(--color-foreground-muted)">
                JPG / PNG
              </span>

              <div className="flex flex-col gap-2.5 w-full max-w-[220px] pt-2">
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => singleFileInputRef.current?.click()}
                  className="bg-[#936a23] hover:bg-[#7b571b] text-white h-[44px] rounded-full font-sans font-bold text-[14px] cursor-pointer transition-colors"
                >
                  {uploading ? "جاري الرفع..." : "اختيار صورة واحدة"}
                </button>
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => multiFileInputRef.current?.click()}
                  className="bg-white border border-[#e4d5bc] hover:bg-[#f7efe3] text-[#805817] h-[44px] rounded-full font-sans font-bold text-[14px] cursor-pointer transition-colors"
                >
                  اختيار صور متعددة
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3.5">
              {/* Primary Cover Preview */}
              <div className="relative w-full max-w-[220px] aspect-3/4 rounded-[16px] overflow-hidden bg-(--color-background-alt) border border-[#eee8df]">
                {activeCoverUrl && (
                  <Image
                    src={activeCoverUrl}
                    alt="الصورة الرئيسية"
                    fill
                    unoptimized={activeCoverUrl.startsWith("data:")}
                    sizes="220px"
                    className="object-cover object-top"
                  />
                )}
              </div>

              <div className="inline-flex items-center gap-1.5 text-[#106348] font-sans font-bold text-[14px]">
                <CheckCircle2 className="w-4 h-4" />
                <span>الصورة الرئيسية</span>
              </div>

              {/* Thumbnails Strip + Add More */}
              <div className="flex flex-wrap items-center justify-center gap-2.5 w-full pt-1">
                {images.map((url, idx) => {
                  const isCover = idx === coverIndex;
                  return (
                    <div key={`${url}-${idx}`} className="relative group">
                      <button
                        type="button"
                        onClick={() => setCoverIndex(idx)}
                        className={`relative w-[58px] h-[74px] rounded-[10px] overflow-hidden block cursor-pointer transition-all ${
                          isCover
                            ? "ring-2 ring-[#936a23] ring-offset-2"
                            : "border border-[#eee8df] opacity-85 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={url}
                          alt={`صورة ${idx + 1}`}
                          fill
                          unoptimized={url.startsWith("data:")}
                          sizes="58px"
                          className="object-cover object-top"
                        />
                      </button>
                      <button
                        type="button"
                        aria-label="حذف الصورة"
                        onClick={() => removeImageAt(idx)}
                        className="absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full bg-[#b43136] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  );
                })}

                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => multiFileInputRef.current?.click()}
                  className="w-[58px] h-[74px] rounded-[10px] border border-dashed border-[#d9c39b] bg-(--color-background-alt) hover:bg-[#f2e6d3] text-[#805817] flex flex-col items-center justify-center gap-1 text-[12px] font-sans font-bold cursor-pointer transition-colors"
                >
                  <ImagePlus className="w-4 h-4" />
                  <span>إضافة</span>
                </button>
              </div>

              <p className="font-sans text-[13px] text-(--color-foreground-muted) text-center">
                اختاري صورة مصغّرة لتظهر أولًا في الكتالوج.
              </p>
            </div>
          )}
        </section>
      </div>

      {/* Bottom Card: Branch, Warehouse Location, Price & WhatsApp Preview */}
      <section className="bg-white border border-[#eee8df] rounded-[20px] p-6 md:p-7 flex flex-col gap-5">
        <h2 className="font-sans font-bold text-[20px] md:text-[22px] text-(--color-foreground)">
          الفرع وبيانات المخزن
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4">
          {/* Branch Select */}
          <div className="lg:col-span-4 flex flex-col gap-2">
            <label
              htmlFor="dress-branch"
              className="font-sans font-bold text-[14px] text-(--color-foreground)"
            >
              فرع الإيجار
            </label>
            <AdminSelect
              id="dress-branch"
              value={branchId}
              onChange={setBranchId}
              placeholder="اختاري فرع الإيجار"
              options={rentalBranches.map((b) => ({
                value: b.id,
                label: `${b.short_name} (${b.category === "wedding" ? "زفاف" : "سواريه"})`,
              }))}
            />
          </div>

          {/* Fixed Code */}
          <div className="lg:col-span-2 flex flex-col gap-2">
            <label
              htmlFor="dress-code"
              className="font-sans font-bold text-[14px] text-(--color-foreground)"
            >
              كود الفستان الثابت
            </label>
            <input
              id="dress-code"
              type="text"
              dir="ltr"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="WD-1054"
              className="h-[48px] rounded-[12px] border border-(--color-border) px-4 font-sans text-[15px] text-(--color-foreground) text-right outline-none focus:border-[#936a23]"
            />
          </div>

          {/* Stand */}
          <div className="lg:col-span-2 flex flex-col gap-2">
            <label
              htmlFor="dress-stand"
              className="font-sans font-bold text-[14px] text-(--color-foreground)"
            >
              الستاند
            </label>
            <input
              id="dress-stand"
              type="text"
              dir="ltr"
              value={stand}
              onChange={(e) => setStand(e.target.value)}
              placeholder="مثال، A-03"
              className="h-[48px] rounded-[12px] border border-(--color-border) px-4 font-sans text-[15px] text-(--color-foreground) text-right outline-none focus:border-[#936a23]"
            />
          </div>

          {/* Hanger */}
          <div className="lg:col-span-2 flex flex-col gap-2">
            <label
              htmlFor="dress-hanger"
              className="font-sans font-bold text-[14px] text-(--color-foreground)"
            >
              الشماعة
            </label>
            <input
              id="dress-hanger"
              type="text"
              value={hanger}
              onChange={(e) => setHanger(e.target.value)}
              placeholder="مثال، 12"
              className="h-[48px] rounded-[12px] border border-(--color-border) px-4 font-sans text-[15px] text-(--color-foreground) outline-none focus:border-[#936a23]"
            />
          </div>

          {/* Price */}
          <div className="lg:col-span-2 flex flex-col gap-2">
            <label
              htmlFor="dress-price"
              className="font-sans font-bold text-[14px] text-(--color-foreground)"
            >
              سعر الإيجار
            </label>
            <input
              id="dress-price"
              type="number"
              min={0}
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="بالجنيه"
              className="h-[48px] rounded-[12px] border border-(--color-border) px-4 font-sans text-[15px] text-(--color-foreground) outline-none focus:border-[#936a23]"
            />
          </div>
        </div>

        <p className="font-sans text-[13px] text-(--color-foreground-muted)">
          اسم الفرع يظهر في الكتالوج. الكود يُضاف تلقائيًا لرسالة واتساب. والسعر
          ومكان التخزين للإدارة فقط.
        </p>

        {/* Live WhatsApp Message Preview */}
        <div className="bg-(--color-background-alt) rounded-[14px] px-5 py-4 flex flex-col gap-1.5">
          <div className="flex items-center gap-2 font-sans font-bold text-[14px] text-[#936a23]">
            <span>معاينة رسالة واتساب</span>
            {selectedBranch && (
              <span dir="ltr" className="font-medium">
                · {selectedBranch.phone}
              </span>
            )}
          </div>
          <p className="font-sans font-medium text-[15px] text-(--color-foreground)">
            {whatsappPreviewText ||
              "اختاري الفرع واكتبي اسم الفستان لمعاينة الرسالة."}
          </p>
        </div>
      </section>
    </form>
  );
}
