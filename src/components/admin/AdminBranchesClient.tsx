"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  ExternalLink,
  FilterX,
  MapPin,
  Pause,
  Pencil,
  Play,
  Plus,
  Search,
  Trash2,
  XCircle,
} from "lucide-react";
import type { BranchCategory, CatalogBranch } from "@/types/catalog";

interface AdminBranchesClientProps {
  initialBranches: CatalogBranch[];
}

function getCategoryLabel(cat: BranchCategory): string {
  if (cat === "wedding") return "زفاف";
  if (cat === "tailoring") return "تفصيل";
  return "سواريه";
}

export function AdminBranchesClient({
  initialBranches,
}: AdminBranchesClientProps) {
  const [branches, setBranches] = useState<CatalogBranch[]>(initialBranches);
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState<"all" | BranchCategory>("all");

  const [modalState, setModalState] = useState<{
    mode: "pause" | "resume" | "delete";
    branch: CatalogBranch;
  } | null>(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  const filteredBranches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return branches.filter((b) => {
      if (category !== "all" && b.category !== category) return false;
      if (q) {
        const hay =
          `${b.name} ${b.short_name} ${b.city} ${b.address} ${b.phone}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [branches, category, searchQuery]);

  const handleConfirm = async () => {
    if (!modalState) return;
    setModalLoading(true);
    setModalError(null);
    const { mode, branch } = modalState;

    try {
      if (mode === "delete") {
        const res = await fetch(`/api/admin/branches/${branch.id}`, {
          method: "DELETE",
        });
        const data = await res.json();
        if (!res.ok) {
          setModalError(data.error || "تعذر حذف الفرع.");
          setModalLoading(false);
          return;
        }
        setBranches((prev) => prev.filter((item) => item.id !== branch.id));
      } else {
        const nextActive = mode === "resume";
        const res = await fetch(`/api/admin/branches/${branch.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ is_active: nextActive }),
        });
        const data = await res.json();
        if (!res.ok) {
          setModalError(data.error || "تعذر تحديث حالة الفرع.");
          setModalLoading(false);
          return;
        }
        setBranches((prev) =>
          prev.map((item) =>
            item.id === branch.id ? { ...item, is_active: nextActive } : item,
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
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1 text-right">
          <h1 className="font-sans font-bold text-3xl md:text-[38px] text-(--color-foreground)">
            إدارة الفروع
          </h1>
          <p className="font-sans text-[15px] md:text-[16px] text-(--color-foreground-muted)">
            أضيفي أو عدّلي عناوين الفروع وأرقام التواصل. التغييرات تظهر فورًا
            على الموقع.
          </p>
        </div>

        <Link
          href="/admin/branches/new"
          className="bg-[#936a23] hover:bg-[#7b571b] text-white h-[50px] px-7 rounded-full inline-flex items-center justify-center gap-2 font-sans font-bold text-[16px] transition-colors shrink-0 shadow-xs"
        >
          <Plus className="w-5 h-5" />
          <span>إضافة فرع جديد</span>
        </Link>
      </div>

      {/* Main White Card */}
      <div className="bg-white border border-[#eee8df] rounded-[20px] shadow-[0px_12px_40px_-28px_rgba(42,38,33,0.12)]">
        {/* Filters */}
        <div className="p-5 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-5 flex flex-col gap-2">
            <label
              htmlFor="admin-branch-search"
              className="font-sans font-bold text-[14px] text-(--color-foreground)"
            >
              البحث باسم الفرع أو المدينة أو العنوان
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-(--color-foreground-muted) absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="admin-branch-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="مثال، المشاية أو التجمع الخامس..."
                className="w-full h-[48px] rounded-[12px] border border-(--color-border) pr-10 pl-4 font-sans text-[15px] text-(--color-foreground) placeholder:text-(--color-foreground-muted) outline-none focus:border-[#936a23]"
              />
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-2">
            <span className="font-sans font-bold text-[14px] text-(--color-foreground)">
              القسم
            </span>
            <div className="h-[48px] bg-[#faf9f6] border border-[#eee8df] rounded-[12px] p-1 grid grid-cols-4 gap-1">
              {(
                [
                  { value: "all", label: "الكل" },
                  { value: "soiree", label: "سواريه" },
                  { value: "wedding", label: "زفاف" },
                  { value: "tailoring", label: "تفصيل" },
                ] as const
              ).map((tab) => {
                const isActive = category === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setCategory(tab.value)}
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

          <div className="lg:col-span-2 flex justify-end">
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setCategory("all");
              }}
              className="w-full bg-white border border-[#e4d5bc] hover:bg-(--color-background-alt) text-[#805817] h-[48px] px-4 rounded-[12px] inline-flex items-center justify-center gap-2 font-sans font-bold text-[14px] cursor-pointer transition-colors"
            >
              <FilterX className="w-4 h-4" />
              <span>مسح الفلاتر</span>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] border-collapse text-right">
            <thead>
              <tr className="bg-(--color-background-alt) border-y border-[#eee8df] text-[#805817] font-sans font-bold text-[14px]">
                <th className="py-3.5 px-5">الفرع والقسم</th>
                <th className="py-3.5 px-4">المدينة والعنوان</th>
                <th className="py-3.5 px-4">الهاتف وواتساب</th>
                <th className="py-3.5 px-4 text-center">مواعيد العمل</th>
                <th className="py-3.5 px-4 text-center">حالة العرض</th>
                <th className="py-3.5 px-5 text-center">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f2ece4]">
              {filteredBranches.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="py-16 text-center font-sans text-(--color-foreground-muted) text-[16px]"
                  >
                    لا توجد فروع مطابقة للبحث.
                  </td>
                </tr>
              ) : (
                filteredBranches.map((branch) => {
                  const isActive = branch.is_active !== false;
                  return (
                    <tr
                      key={branch.id}
                      className="hover:bg-[#fcfaf7] transition-colors"
                    >
                      <td className="py-4 px-5">
                        <div className="flex flex-col gap-0.5">
                          <span className="font-sans font-bold text-[16px] text-(--color-foreground)">
                            {branch.name}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="bg-(--color-background-alt) text-[#805817] text-[12px] font-sans font-bold px-2.5 py-0.5 rounded-full">
                              {getCategoryLabel(branch.category)}
                            </span>
                            {branch.category !== "tailoring" && (
                              <Link
                                href={`/branch/${branch.slug}`}
                                target="_blank"
                                className="inline-flex items-center gap-1 text-[12px] text-(--color-foreground-muted) hover:text-[#936a23]"
                              >
                                <span>عرض الكتالوج</span>
                                <ExternalLink className="w-3 h-3" />
                              </Link>
                            )}
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-4 max-w-[300px]">
                        <div className="flex flex-col gap-0.5">
                          <span className="font-sans font-bold text-[14px] text-(--color-foreground) inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-[#936a23] shrink-0" />
                            {branch.city}
                          </span>
                          <span className="font-sans text-[13px] text-(--color-foreground-muted) line-clamp-2">
                            {branch.address}
                          </span>
                        </div>
                      </td>

                      <td className="py-4 px-4">
                        <div className="flex flex-col text-[14px] font-sans">
                          <span
                            className="font-bold text-(--color-foreground) text-right"
                            dir="ltr"
                          >
                            {branch.phone}
                          </span>
                          <span
                            className="text-[12px] text-(--color-foreground-muted) text-right"
                            dir="ltr"
                          >
                            WA: {branch.whatsapp}
                          </span>
                        </div>
                      </td>

                      <td className="py-4 px-4 text-center font-sans text-[13px] text-(--color-foreground-muted)">
                        {branch.hours}
                      </td>

                      <td className="py-4 px-4 text-center">
                        {isActive ? (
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

                      <td className="py-4 px-5">
                        <div className="flex items-center justify-center gap-2">
                          <Link
                            href={`/admin/branches/${branch.id}/edit`}
                            aria-label={`تعديل ${branch.name}`}
                            title="تعديل"
                            className="w-9 h-9 rounded-full border border-(--color-border) bg-white hover:bg-neutral-50 text-(--color-foreground) inline-flex items-center justify-center transition-colors"
                          >
                            <Pencil className="w-4 h-4" />
                          </Link>

                          <button
                            type="button"
                            onClick={() =>
                              setModalState({
                                mode: isActive ? "pause" : "resume",
                                branch,
                              })
                            }
                            className="h-9 px-3.5 rounded-full border border-[#e4d5bc] bg-white hover:bg-(--color-background-alt) text-[#805817] inline-flex items-center justify-center gap-1.5 font-sans font-bold text-[13px] cursor-pointer transition-colors"
                          >
                            {isActive ? (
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
                              setModalState({ mode: "delete", branch })
                            }
                            aria-label={`حذف ${branch.name}`}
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
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => {
            setModalState(null);
            setModalError(null);
          }}
        >
          <div
            className="bg-white border border-[#eee8df] rounded-[22px] shadow-[0px_16px_48px_rgba(41,33,26,0.18)] w-full max-w-[500px] px-6 py-6 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-sans font-bold text-[22px] text-(--color-foreground)">
                {modalState.mode === "delete"
                  ? "حذف الفرع؟"
                  : modalState.mode === "resume"
                    ? "إعادة نشر الفرع؟"
                    : "إيقاف عرض الفرع مؤقتًا؟"}
              </h2>
              <button
                type="button"
                aria-label="إغلاق"
                onClick={() => {
                  setModalState(null);
                  setModalError(null);
                }}
                className="text-(--color-foreground-muted) hover:text-(--color-foreground) cursor-pointer"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            <div className="bg-[#faf9f6] rounded-[14px] px-4 py-3 text-right">
              <p className="font-sans font-bold text-[18px] text-(--color-foreground)">
                {modalState.branch.name}
              </p>
              <p className="font-sans text-[14px] text-[#65616b]">
                {modalState.branch.city} ·{" "}
                {getCategoryLabel(modalState.branch.category)}
              </p>
            </div>

            <p className="font-sans text-[15px] text-[#65616b]">
              {modalState.mode === "delete"
                ? "سيتم حذف الفرع نهائيًا. لا يمكن حذف فرع مرتبط بفساتين — استخدم الإيقاف المؤقت بدلًا من الحذف."
                : modalState.mode === "resume"
                  ? "سيظهر الفرع مرة أخرى على الموقع وفي قوائم الفروع."
                  : "سيختفي الفرع من الموقع مؤقتًا ويمكنك إعادة نشره في أي وقت."}
            </p>

            {modalError && (
              <p className="bg-[#fff1ef] text-[#b43136] text-sm font-sans font-medium px-3.5 py-2.5 rounded-[10px]">
                {modalError}
              </p>
            )}

            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  setModalState(null);
                  setModalError(null);
                }}
                disabled={modalLoading}
                className="bg-white border border-(--color-border) hover:bg-neutral-50 h-[48px] rounded-full font-sans font-bold text-[16px] text-(--color-foreground) cursor-pointer"
              >
                إلغاء
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                disabled={modalLoading}
                className={`h-[48px] rounded-full font-sans font-bold text-[16px] text-white cursor-pointer disabled:opacity-60 ${
                  modalState.mode === "delete"
                    ? "bg-[#b43136] hover:bg-[#99272b]"
                    : modalState.mode === "resume"
                      ? "bg-[#106348] hover:bg-[#0c503a]"
                      : "bg-[#936a23] hover:bg-[#7b571b]"
                }`}
              >
                {modalLoading
                  ? "جاري التنفيذ..."
                  : modalState.mode === "delete"
                    ? "حذف نهائي"
                    : modalState.mode === "resume"
                      ? "إعادة النشر"
                      : "إيقاف مؤقت"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
