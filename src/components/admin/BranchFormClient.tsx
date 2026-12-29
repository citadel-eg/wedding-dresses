"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle } from "lucide-react";
import { AdminSelect } from "@/components/admin/AdminSelect";
import type { BranchCategory, CatalogBranch } from "@/types/catalog";

interface BranchFormClientProps {
  mode: "create" | "edit";
  initialBranch?: CatalogBranch;
}

export function BranchFormClient({
  mode,
  initialBranch,
}: BranchFormClientProps) {
  const router = useRouter();

  const [name, setName] = useState(initialBranch?.name ?? "");
  const [shortName, setShortName] = useState(initialBranch?.short_name ?? "");
  const [category, setCategory] = useState<"" | BranchCategory>(
    initialBranch?.category ?? "",
  );
  const [city, setCity] = useState(initialBranch?.city ?? "");
  const [address, setAddress] = useState(initialBranch?.address ?? "");
  const [phone, setPhone] = useState(initialBranch?.phone ?? "");
  const [whatsapp, setWhatsapp] = useState(initialBranch?.whatsapp ?? "");
  const [hours, setHours] = useState(
    initialBranch?.hours ?? "يومياً من 1م حتى 10 م",
  );
  const [googleMapsUrl, setGoogleMapsUrl] = useState(
    initialBranch?.google_maps_url ?? "",
  );

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !category || !city.trim() || !address.trim() || !phone.trim()) {
      setError(
        "يرجى إكمال الحقول المطلوبة (اسم الفرع، القسم، المدينة، العنوان، رقم الهاتف).",
      );
      return;
    }

    setSaving(true);
    try {
      const endpoint =
        mode === "edit" && initialBranch
          ? `/api/admin/branches/${initialBranch.id}`
          : "/api/admin/branches";

      const res = await fetch(endpoint, {
        method: mode === "edit" ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          short_name: (shortName.trim() || `${name.trim()}، ${city.trim()}`),
          category,
          city: city.trim(),
          address: address.trim(),
          phone: phone.trim(),
          whatsapp: (whatsapp.trim() || phone.trim()),
          hours: hours.trim() || "يومياً من 1م حتى 10 م",
          google_maps_url: googleMapsUrl.trim(),
          is_active: initialBranch?.is_active ?? true,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "تعذر حفظ بيانات الفرع.");
        setSaving(false);
        return;
      }

      router.push("/admin/branches");
      router.refresh();
    } catch {
      setError("حدث خطأ في الاتصال. حاول مرة أخرى.");
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="container 2xl:max-w-360 mx-auto px-4 sm:px-6 lg:px-12 py-8 md:py-10 flex flex-col gap-6"
      dir="rtl"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="font-sans font-bold text-3xl md:text-[38px] text-(--color-foreground)">
          {mode === "edit" ? "تعديل بيانات الفرع" : "إضافة فرع جديد"}
        </h1>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/branches"
            className="bg-white border border-[#e4d5bc] hover:bg-(--color-background-alt) h-[48px] px-8 rounded-full inline-flex items-center justify-center font-sans font-bold text-[15px] text-[#805817] transition-colors"
          >
            إلغاء
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="bg-[#936a23] hover:bg-[#7b571b] disabled:opacity-60 text-white h-[48px] px-8 rounded-full inline-flex items-center justify-center font-sans font-bold text-[15px] transition-colors cursor-pointer shadow-xs"
          >
            {saving ? "جاري الحفظ..." : "حفظ ونشر"}
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="bg-[#fff1ef] border border-[#f5c8c4] text-[#b43136] rounded-[14px] px-4 py-3.5 flex items-center gap-2.5 font-sans font-medium text-[15px]"
        >
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Main Details Card */}
      <section className="bg-white border border-[#eee8df] rounded-[20px] p-6 md:p-7 flex flex-col gap-5">
        <h2 className="font-sans font-bold text-[20px] md:text-[22px] text-(--color-foreground)">
          البيانات الأساسية للفرع
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="branch-name"
              className="font-sans font-bold text-[14px] text-(--color-foreground)"
            >
              اسم الفرع
            </label>
            <input
              id="branch-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="مثال، فرع المشاية"
              className="h-[48px] rounded-[12px] border border-(--color-border) px-4 font-sans text-[15px] outline-none focus:border-[#936a23]"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="branch-short-name"
              className="font-sans font-bold text-[14px] text-(--color-foreground)"
            >
              الاسم المختصر في الكتالوج
            </label>
            <input
              id="branch-short-name"
              type="text"
              value={shortName}
              onChange={(e) => setShortName(e.target.value)}
              placeholder="مثال، المشاية، المنصورة"
              className="h-[48px] rounded-[12px] border border-(--color-border) px-4 font-sans text-[15px] outline-none focus:border-[#936a23]"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="branch-category"
              className="font-sans font-bold text-[14px] text-(--color-foreground)"
            >
              القسم
            </label>
            <AdminSelect
              id="branch-category"
              value={category}
              onChange={(val) => setCategory(val as "" | BranchCategory)}
              placeholder="اختاري القسم"
              options={[
                { value: "soiree", label: "سواريه" },
                { value: "wedding", label: "زفاف" },
                { value: "tailoring", label: "تفصيل" },
              ]}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="branch-city"
              className="font-sans font-bold text-[14px] text-(--color-foreground)"
            >
              المدينة / المحافظة
            </label>
            <input
              id="branch-city"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="مثال، المنصورة"
              className="h-[48px] rounded-[12px] border border-(--color-border) px-4 font-sans text-[15px] outline-none focus:border-[#936a23]"
            />
          </div>

          <div className="sm:col-span-2 flex flex-col gap-2">
            <label
              htmlFor="branch-address"
              className="font-sans font-bold text-[14px] text-(--color-foreground)"
            >
              العنوان التفصيلي
            </label>
            <input
              id="branch-address"
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="مثال، شارع المشاية السفلية أمام مسجد الصديق"
              className="h-[48px] rounded-[12px] border border-(--color-border) px-4 font-sans text-[15px] outline-none focus:border-[#936a23]"
            />
          </div>
        </div>
      </section>

      {/* Contact & Map Card */}
      <section className="bg-white border border-[#eee8df] rounded-[20px] p-6 md:p-7 flex flex-col gap-5">
        <h2 className="font-sans font-bold text-[20px] md:text-[22px] text-(--color-foreground)">
          التواصل والموقع على الخريطة
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="branch-phone"
              className="font-sans font-bold text-[14px] text-(--color-foreground)"
            >
              رقم الهاتف
            </label>
            <input
              id="branch-phone"
              type="text"
              dir="ltr"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="01019008692"
              className="h-[48px] rounded-[12px] border border-(--color-border) px-4 font-sans text-[15px] text-right outline-none focus:border-[#936a23]"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="branch-whatsapp"
              className="font-sans font-bold text-[14px] text-(--color-foreground)"
            >
              رقم واتساب (مع كود الدولة)
            </label>
            <input
              id="branch-whatsapp"
              type="text"
              dir="ltr"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="201019008692"
              className="h-[48px] rounded-[12px] border border-(--color-border) px-4 font-sans text-[15px] text-right outline-none focus:border-[#936a23]"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="branch-hours"
              className="font-sans font-bold text-[14px] text-(--color-foreground)"
            >
              مواعيد العمل
            </label>
            <input
              id="branch-hours"
              type="text"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              placeholder="يومياً من 1م حتى 10 م"
              className="h-[48px] rounded-[12px] border border-(--color-border) px-4 font-sans text-[15px] outline-none focus:border-[#936a23]"
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-3 flex flex-col gap-2">
            <label
              htmlFor="branch-maps"
              className="font-sans font-bold text-[14px] text-(--color-foreground)"
            >
              رابط خرائط Google
            </label>
            <input
              id="branch-maps"
              type="url"
              dir="ltr"
              value={googleMapsUrl}
              onChange={(e) => setGoogleMapsUrl(e.target.value)}
              placeholder="https://maps.app.goo.gl/..."
              className="h-[48px] rounded-[12px] border border-(--color-border) px-4 font-sans text-[15px] text-right outline-none focus:border-[#936a23]"
            />
            <span className="font-sans text-[13px] text-(--color-foreground-muted)">
              يتم استخراج الإحداثيات (خط العرض والطول) تلقائيًا من رابط خرائط
              Google لحساب أقرب فرع للعميلة.
            </span>
          </div>
        </div>
      </section>
    </form>
  );
}
