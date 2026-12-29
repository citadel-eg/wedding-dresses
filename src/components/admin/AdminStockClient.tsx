"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpDown,
  FilterX,
  ImageOff,
  MapPin,
  Pause,
  Pencil,
  Play,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { AdminConfirmModal } from "@/components/admin/AdminConfirmModal";
import { AdminSelect } from "@/components/admin/AdminSelect";
import type { CatalogBranch, Dress, DressCategory } from "@/types/catalog";

interface AdminStockClientProps {
  initialDresses: Dress[];
  branches: CatalogBranch[];
}

type SortField = "created_at" | "price";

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

export function AdminStockClient({
  initialDresses,
  branches,
}: AdminStockClientProps) {
  const [dresses, setDresses] = useState<Dress[]>(initialDresses);
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState<"all" | DressCategory>("all");
  const [branchSlug, setBranchSlug] = useState("");
  const [sortField, setSortField] = useState<SortField>("created_at");
  const [sortAsc, setSortAsc] = useState(false);

  const [modalState, setModalState] = useState<{
    mode: "pause" | "resume" | "delete";
    dress: Dress;
  } | null>(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  const rentalBranches = useMemo(() => {
    return branches.filter((b) => {
      if (b.category === "tailoring") return false;
      if (category !== "all" && b.category !== category) return false;
      return true;
    });
  }, [branches, category]);

  const filteredDresses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = dresses.filter((dress) => {
      if (category !== "all" && dress.category !== category) return false;
      if (branchSlug && dress.branch.slug !== branchSlug) return false;
      if (q) {
        const matchesCode = dress.code.toLowerCase().includes(q);
        const matchesName = dress.name.toLowerCase().includes(q);
        const matchesBranch = dress.branch.name.toLowerCase().includes(q);
        if (!matchesCode && !matchesName && !matchesBranch) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortField === "price") {
        return sortAsc ? a.price - b.price : b.price - a.price;
      }
      const timeA = new Date(a.created_at).getTime();
      const timeB = new Date(b.created_at).getTime();
      return sortAsc ? timeA - timeB : timeB - timeA;
    });
  }, [dresses, category, branchSlug, searchQuery, sortField, sortAsc]);

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc((prev) => !prev);
    } else {
      setSortField(field);
      setSortAsc(field === "price");
    }
  };

  const resetFilters = () => {
    setSearchQuery("");
    setCategory("all");
    setBranchSlug("");
  };

  const handleConfirmAction = async () => {
    if (!modalState) return;
    setModalLoading(true);
    setModalError(null);

    const { mode, dress } = modalState;
    try {
      if (mode === "delete") {
        const res = await fetch(`/api/admin/dresses/${dress.id}`, {
          method: "DELETE",
        });
        const data = await res.json();
        if (!res.ok) {
          setModalError(data.error || "تعذر حذف الفستان.");
          setModalLoading(false);
          return;
        }
        setDresses((prev) => prev.filter((item) => item.id !== dress.id));
      } else {
        const nextActive = mode === "resume";
        const res = await fetch(`/api/admin/dresses/${dress.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ is_active: nextActive }),
        });
        const data = await res.json();
        if (!res.ok) {
          setModalError(data.error || "تعذر تحديث حالة الفستان.");
          setModalLoading(false);
          return;
        }
        setDresses((prev) =>
          prev.map((item) =>
            item.id === dress.id ? { ...item, is_active: nextActive } : item,
          ),
        );
      }

      setModalState(null);
      setModalLoading(false);
    } catch {
      setModalError("حدث خطأ في الاتصال. حاول مرة أخرى.");
      setModalLoading(false);
    }
  };

  return (
    <div
      className="container 2xl:max-w-360 mx-auto px-4 sm:px-6 lg:px-12 py-8 md:py-10 flex flex-col gap-7"
      dir="rtl"
    >
      {/* Page Title & Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1 text-right">
          <h1 className="font-sans font-bold text-3xl md:text-[38px] text-(--color-foreground)">
            إدارة الفساتين
          </h1>
          <p className="font-sans text-[15px] md:text-[16px] text-(--color-foreground-muted)">
            تحكّم في ظهور الفساتين على الموقع. الأسعار ومكان التخزين للإدارة
            فقط.
          </p>
        </div>

        <Link
          href="/admin/dresses/new"
          className="bg-[#936a23] hover:bg-[#7b571b] text-white h-[50px] px-7 rounded-full inline-flex items-center justify-center gap-2 font-sans font-bold text-[16px] transition-colors shrink-0 shadow-xs"
        >
          <Plus className="w-5 h-5" />
          <span>إضافة فستان جديد</span>
        </Link>
      </div>

      {/* Main White Card: Filters + Table */}
      <div className="bg-white border border-[#eee8df] rounded-[20px] shadow-[0px_12px_40px_-28px_rgba(42,38,33,0.12)]">
        {/* Filter Toolbar */}
        <div className="p-5 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          {/* Search by Code or Name */}
          <div className="lg:col-span-4 flex flex-col gap-2">
            <label
              htmlFor="admin-search"
              className="font-sans font-bold text-[14px] text-(--color-foreground)"
            >
              البحث بالكود أو اسم الفستان
            </label>
            <input
              id="admin-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="اكتب الكود الموجود في رسالة واتساب"
              className="h-[48px] rounded-[12px] border border-(--color-border) px-4 font-sans text-[15px] text-(--color-foreground) placeholder:text-(--color-foreground-muted) outline-none focus:border-[#936a23] transition-colors"
            />
          </div>

          {/* Type Segmented Tabs */}
          <div className="lg:col-span-3 flex flex-col gap-2">
            <span className="font-sans font-bold text-[14px] text-(--color-foreground)">
              نوع الفستان
            </span>
            <div className="h-[48px] bg-[#faf9f6] border border-[#eee8df] rounded-[12px] p-1 grid grid-cols-3 gap-1">
              {(
                [
                  { value: "all", label: "الكل" },
                  { value: "soiree", label: "سواريه" },
                  { value: "wedding", label: "زفاف" },
                ] as const
              ).map((tab) => {
                const isActive = category === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => {
                      setCategory(tab.value);
                      setBranchSlug("");
                    }}
                    className={`rounded-[9px] font-sans text-[14px] cursor-pointer transition-colors ${
                      isActive
                        ? "bg-[#936a23] text-white font-bold"
                        : "text-(--color-foreground) hover:bg-white font-medium"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Branch Filter Dropdown */}
          <div className="lg:col-span-3 flex flex-col gap-2">
            <label
              htmlFor="admin-branch-filter"
              className="font-sans font-bold text-[14px] text-(--color-foreground)"
            >
              تصفية حسب الفرع
            </label>
            <AdminSelect
              id="admin-branch-filter"
              value={branchSlug}
              onChange={setBranchSlug}
              placeholder="جميع فروع الإيجار"
              leadingIcon={<MapPin className="w-4 h-4 text-[#936a23]" />}
              options={[
                { value: "", label: "جميع فروع الإيجار" },
                ...rentalBranches.map((branch) => ({
                  value: branch.slug,
                  label: branch.name,
                })),
              ]}
            />
          </div>

          {/* Search & Reset Buttons */}
          <div className="lg:col-span-2 flex items-center gap-2">
            <button
              type="button"
              className="flex-1 bg-[#936a23] hover:bg-[#7b571b] text-white h-[48px] px-4 rounded-[12px] inline-flex items-center justify-center gap-2 font-sans font-bold text-[15px] cursor-pointer transition-colors"
            >
              <Search className="w-4 h-4" />
              <span>بحث</span>
            </button>
            <button
              type="button"
              onClick={resetFilters}
              aria-label="مسح الفلاتر"
              title="مسح الفلاتر"
              className="bg-white border border-[#e4d5bc] hover:bg-(--color-background-alt) text-[#805817] h-[48px] w-[48px] rounded-[12px] inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
            >
              <FilterX className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Dresses Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] border-collapse text-right">
            <thead>
              <tr className="bg-(--color-background-alt) border-y border-[#eee8df] text-[#805817] font-sans font-bold text-[14px]">
                <th className="py-3.5 px-5">الفستان والكود</th>
                <th className="py-3.5 px-4">الفرع</th>
                <th className="py-3.5 px-4 text-center">الوزن (كجم)</th>
                <th className="py-3.5 px-4 text-center">مكان التخزين</th>
                <th className="py-3.5 px-4 text-center">
                  <button
                    type="button"
                    onClick={() => toggleSort("price")}
                    className="inline-flex items-center gap-1 hover:underline cursor-pointer"
                  >
                    <span>سعر الإيجار</span>
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </th>
                <th className="py-3.5 px-4 text-center">
                  <button
                    type="button"
                    onClick={() => toggleSort("created_at")}
                    className="inline-flex items-center gap-1 hover:underline cursor-pointer"
                  >
                    <span>تاريخ الإضافة</span>
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </th>
                <th className="py-3.5 px-4 text-center">حالة العرض</th>
                <th className="py-3.5 px-5 text-center">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f2ece4]">
              {filteredDresses.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="py-16 text-center font-sans text-(--color-foreground-muted) text-[16px]"
                  >
                    لا توجد فساتين مطابقة لمعايير البحث الحالية.
                  </td>
                </tr>
              ) : (
                filteredDresses.map((dress) => {
                  const coverImage = dress.images[0] || null;
                  const categoryLabel =
                    dress.category === "wedding" ? "زفاف" : "سواريه";

                  return (
                    <tr
                      key={dress.id}
                      className="hover:bg-[#fcfaf7] transition-colors"
                    >
                      {/* Dress & Code */}
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3">
                          <div className="relative w-12 h-16 rounded-[10px] overflow-hidden shrink-0 bg-(--color-background-alt) flex items-center justify-center">
                            {coverImage ? (
                              <Image
                                src={coverImage}
                                alt={dress.name}
                                fill
                                sizes="48px"
                                className="object-cover object-top"
                              />
                            ) : (
                              <ImageOff className="w-4 h-4 text-(--color-foreground-muted) opacity-50" />
                            )}
                          </div>
                          <div className="flex flex-col">
                            <span className="font-sans font-bold text-[16px] text-(--color-foreground)">
                              {dress.name}
                            </span>
                            <span
                              className="font-sans text-[13px] text-(--color-foreground-muted)"
                              dir="ltr"
                            >
                              {dress.code}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Branch */}
                      <td className="py-4 px-4">
                        <div className="flex flex-col">
                          <span className="font-sans font-bold text-[15px] text-(--color-foreground)">
                            {dress.branch.name.replace(/^فرع\s+/, "")}
                          </span>
                          <span className="font-sans text-[13px] text-(--color-foreground-muted)">
                            {dress.branch.city} · {categoryLabel}
                          </span>
                        </div>
                      </td>

                      {/* Weight */}
                      <td className="py-4 px-4 text-center font-sans font-medium text-[15px] text-(--color-foreground)">
                        {dress.weight_min} - {dress.weight_max}
                      </td>

                      {/* Storage Location (Stand & Hanger) */}
                      <td className="py-4 px-4 text-center">
                        <div className="flex flex-col items-center">
                          <span
                            className="font-sans font-bold text-[14px] text-(--color-foreground)"
                            dir="ltr"
                          >
                            {dress.stand || "—"}
                          </span>
                          <span className="font-sans text-[13px] text-(--color-foreground-muted)">
                            {dress.hanger ? `شماعة ${dress.hanger}` : "—"}
                          </span>
                        </div>
                      </td>

                      {/* Rental Price */}
                      <td className="py-4 px-4 text-center font-sans font-bold text-[15px] text-(--color-foreground)">
                        {dress.price.toLocaleString("en-US")} ج.م
                      </td>

                      {/* Date Added */}
                      <td className="py-4 px-4 text-center font-sans text-[14px] text-(--color-foreground-muted)">
                        {formatArabicDate(dress.created_at)}
                      </td>

                      {/* Status */}
                      <td className="py-4 px-4 text-center">
                        {dress.is_active ? (
                          <span className="inline-flex items-center gap-1.5 bg-[#e9f7ef] text-[#106348] px-3.5 py-1 rounded-full font-sans font-bold text-[13px]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#106348]" />
                            منشور
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 bg-(--color-background-alt) text-[#936a23] px-3.5 py-1 rounded-full font-sans font-bold text-[13px]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#936a23]" />
                            متوقف
                          </span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-5">
                        <div className="flex items-center justify-center gap-2">
                          <Link
                            href={`/admin/dresses/${dress.id}/edit`}
                            aria-label={`تعديل ${dress.name}`}
                            title="تعديل"
                            className="w-9 h-9 rounded-full border border-(--color-border) bg-white hover:bg-neutral-50 text-(--color-foreground) inline-flex items-center justify-center transition-colors"
                          >
                            <Pencil className="w-4 h-4" />
                          </Link>

                          <button
                            type="button"
                            onClick={() =>
                              setModalState({
                                mode: dress.is_active ? "pause" : "resume",
                                dress,
                              })
                            }
                            className="h-9 px-3.5 rounded-full border border-[#e4d5bc] bg-white hover:bg-(--color-background-alt) text-[#805817] inline-flex items-center justify-center gap-1.5 font-sans font-bold text-[13px] cursor-pointer transition-colors"
                          >
                            {dress.is_active ? (
                              <>
                                <Pause className="w-3.5 h-3.5" />
                                <span>إيقاف</span>
                              </>
                            ) : (
                              <>
                                <Play className="w-3.5 h-3.5" />
                                <span>نشر</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              setModalState({ mode: "delete", dress })
                            }
                            aria-label={`حذف ${dress.name}`}
                            title="حذف"
                            className="w-9 h-9 rounded-full bg-[#fff1ef] hover:bg-[#ffe2de] text-[#b43136] inline-flex items-center justify-center cursor-pointer transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Confirmation Modal */}
      {modalState && (
        <AdminConfirmModal
          mode={modalState.mode}
          dress={modalState.dress}
          loading={modalLoading}
          error={modalError}
          onCancel={() => {
            setModalState(null);
            setModalError(null);
          }}
          onConfirm={handleConfirmAction}
        />
      )}
    </div>
  );
}
