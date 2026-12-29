"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Search, MapPin, Store } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { governorates, cities } from "egydata";

const EGYPT_LOCATIONS = Array.from(
  new Set([
    ...governorates.getAll().map((g: { name: string; code: string }) => g.name),
    ...governorates
      .getAll()
      .flatMap((g: { name: string; code: string }) =>
        cities.getByGovernorate(g.code).map((c: { name: string }) => c.name),
      ),
  ]),
);

export function Hero() {
  const router = useRouter();
  const [location, setLocation] = useState("");
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [branchType, setBranchType] = useState<string>("");

  const handleSearch = () => {
    let type = "wedding";
    if (branchType === "فساتين زفاف") type = "wedding";
    if (branchType === "فساتين سواريه") type = "soiree";
    if (branchType === "تفصيل") type = "tailoring";

    let url = `/branches/${type}`;
    if (location.trim()) {
      url += `?location=${encodeURIComponent(location.trim())}`;
    }
    router.push(url);
  };

  return (
    <section className="relative z-20 w-full pt-10 px-6 lg:px-12 pb-32 md:pb-24 flex flex-col items-center">
      <div className="container 2xl:max-w-360 mx-auto w-full relative">
        {/* Hero Background & Overlay */}
        <div className="relative w-full min-h-110 h-[732.594px] shrink-0 self-stretch rounded-3xl overflow-hidden shadow-lg">
          <Image
            src="/images/hero.jpg"
            alt="فساتين زفاف وسواريه وتفصيل فاخرة - Wedding Dresses"
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-linear-to-l from-black/60 via-black/30 to-transparent" />

          {/* Hero Content */}
          <div className="absolute inset-0 p-6 md:p-12 lg:p-20 flex flex-col justify-center items-start gap-4 md:gap-6">
            <div className="bg-(--color-primary) text-white px-4 md:px-5 py-2 rounded-full font-serif text-xs md:text-sm uppercase flex items-center justify-center">
              Wedding Dresses
            </div>

            <h1 className="font-serif font-semibold text-4xl md:text-5xl lg:text-[62px] text-white text-right w-full md:max-w-2xl lg:max-w-200 leading-tight">
              رحلة فستان أحلامكِ تبدأ من هنا
            </h1>

            <p className="font-sans font-medium text-lg md:text-xl lg:text-2xl text-white text-right w-full md:max-w-2xl lg:max-w-200 leading-relaxed">
              مجموعة راقية من فساتين السواريه والزفاف والتفصيل، بخامات فاخرة
              ولمسة عصرية. اعثري على أقرب فرع إليكِ خلال ثوانٍ.
            </p>
          </div>
        </div>

        {/* Floating Search Card */}
        <div className="absolute -bottom-30 md:-bottom-16 left-1/2 -translate-x-1/2 w-full max-w-5xl z-30 px-4 md:px-0">
          <div
            className="bg-white/95 backdrop-blur-sm border border-(--color-border) rounded-3xl p-6 md:p-8 shadow-[0px_30px_80px_0px_rgba(120,90,30,0.1)]"
            dir="rtl"
          >
            <div className="flex flex-col md:flex-row gap-4 items-end">
              {/* Location Select (Searchable) */}
              <div className="flex flex-col gap-2 items-start w-full md:flex-2">
                <label className="font-sans font-bold text-primary-active text-sm">
                  الموقع
                </label>
                <div
                  className="relative w-full"
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) {
                      setIsLocationOpen(false);
                    }
                  }}
                >
                  <div className="bg-[#fffefb] border border-(--color-border) h-14 rounded-2xl w-full flex items-center px-4 gap-3">
                    <MapPin className="w-5 h-5 text-(--color-foreground-muted) shrink-0" />
                    <input
                      type="text"
                      placeholder="ابحث عن مدينة أو محافظة..."
                      value={location}
                      onChange={(e) => {
                        setLocation(e.target.value);
                        setIsLocationOpen(true);
                      }}
                      onFocus={() => setIsLocationOpen(true)}
                      onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                      className="bg-transparent border-none outline-none w-full text-right font-sans text-(--color-foreground) placeholder:text-(--color-foreground-muted) min-w-0"
                      dir="rtl"
                    />
                  </div>

                  {isLocationOpen && (
                    <div
                      className="absolute top-full mt-2 w-full bg-white border border-(--color-border) rounded-2xl shadow-lg z-[9999] flex flex-col overflow-hidden max-h-60 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none"
                      dir="rtl"
                      data-lenis-prevent
                    >
                      {EGYPT_LOCATIONS.filter((loc) =>
                        loc.includes(location.trim()),
                      ).map((loc) => (
                        <div
                          key={loc}
                          onMouseDown={(e) => {
                            // Prevent onBlur from firing by stopping default behavior if needed,
                            // but simply setting state here will work since mousedown fires before blur.
                            e.preventDefault();
                            setLocation(loc);
                            setIsLocationOpen(false);
                          }}
                          className="px-4 py-3 hover:bg-[#f7efe3] hover:text-(--color-primary) cursor-pointer text-right font-sans transition-colors border-b border-(--color-border) last:border-0"
                        >
                          {loc}
                        </div>
                      ))}
                      {EGYPT_LOCATIONS.filter((loc) =>
                        loc.includes(location.trim()),
                      ).length === 0 && (
                        <div className="p-4 text-center font-sans text-(--color-foreground-muted)">
                          لا توجد نتائج
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Branch Type Select */}
              <div className="flex flex-col gap-2 items-start w-full md:flex-1">
                <label className="font-sans font-bold text-primary-active text-sm">
                  نوع الفرع
                </label>
                <Select
                  value={branchType || undefined}
                  onValueChange={(val) => setBranchType(val || "")}
                >
                  <SelectTrigger className="bg-[#fffefb] border border-(--color-border) h-14! rounded-2xl w-full flex items-center px-4 gap-3 font-sans font-medium text-(--color-foreground-muted) hover:bg-[#fffefb]">
                    <div className="flex items-center gap-3">
                      <Store className="w-5 h-5 text-(--color-foreground-muted) shrink-0" />
                      <SelectValue placeholder="اختر نوع الفرع" />
                    </div>
                  </SelectTrigger>
                  <SelectContent dir="rtl" alignItemWithTrigger={false}>
                    <SelectItem
                      value="فساتين زفاف"
                      className="font-sans text-right cursor-pointer"
                    >
                      فساتين زفاف
                    </SelectItem>
                    <SelectItem
                      value="فساتين سواريه"
                      className="font-sans text-right cursor-pointer"
                    >
                      فساتين سواريه
                    </SelectItem>
                    <SelectItem
                      value="تفصيل"
                      className="font-sans text-right cursor-pointer"
                    >
                      تفصيل
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSearch}
                disabled={!location.trim() || !branchType}
                className={`transition-colors h-14 md:h-16 px-6 rounded-2xl md:rounded-full w-full md:w-auto flex items-center justify-center gap-2 shadow-sm text-white mt-2 md:mt-0 ${
                  !location.trim() || !branchType
                    ? "bg-primary/50 cursor-not-allowed"
                    : "bg-(--color-primary) hover:bg-(--color-primary-active) cursor-pointer"
                }`}
              >
                <Search className="w-5 h-5" />
                <span className="font-sans font-bold text-base whitespace-nowrap">
                  اعرض الفروع
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
