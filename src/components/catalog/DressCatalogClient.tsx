"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { ChevronDown, FilterX, ArrowLeft, XCircle } from "lucide-react";
import { DressCard } from "@/components/catalog/DressCard";
import { PriceSortSelect } from "@/components/catalog/PriceSortSelect";
import { dressMatchesWeightRange } from "@/lib/catalog";
import {
  WEIGHT_RANGES,
  type CatalogBranch,
  type Dress,
  type DressCategory,
  type PriceSort,
} from "@/types/catalog";

interface DressCatalogClientProps {
  dresses: Dress[];
  branches: CatalogBranch[];
  initialCategory?: "all" | DressCategory;
  initialBranchSlug?: string;
  initialWeightId?: string;
}

function formatArabicDressCount(count: number): string {
  if (count === 0) return "لا توجد نتائج";
  if (count === 1) return "فستان واحد";
  if (count === 2) return "فستانان";
  if (count >= 3 && count <= 10) return `${count} فساتين`;
  return `${count} فستان`;
}

export function DressCatalogClient({
  dresses,
  branches,
  initialCategory = "all",
  initialBranchSlug = "",
  initialWeightId = "",
}: DressCatalogClientProps) {
  const [category, setCategory] = useState<"all" | DressCategory>(
    initialCategory,
  );
  const [selectedBranchSlug, setSelectedBranchSlug] =
    useState<string>(initialBranchSlug);
  const [selectedWeightId, setSelectedWeightId] =
    useState<string>(initialWeightId);
  const [priceSort, setPriceSort] = useState<PriceSort>("default");

  const [isBranchMenuOpen, setIsBranchMenuOpen] = useState(false);
  const [isWeightMenuOpen, setIsWeightMenuOpen] = useState(false);

  const branchMenuRef = useRef<HTMLDivElement>(null);
  const weightMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        branchMenuRef.current &&
        !branchMenuRef.current.contains(e.target as Node)
      ) {
        setIsBranchMenuOpen(false);
      }
      if (
        weightMenuRef.current &&
        !weightMenuRef.current.contains(e.target as Node)
      ) {
        setIsWeightMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedBranch = useMemo(
    () => branches.find((b) => b.slug === selectedBranchSlug) ?? null,
    [branches, selectedBranchSlug],
  );

  const selectedWeight = useMemo(
    () => WEIGHT_RANGES.find((w) => w.id === selectedWeightId) ?? null,
    [selectedWeightId],
  );

  const baseFilteredWithoutWeight = useMemo(() => {
    return dresses.filter((dress) => {
      if (category !== "all" && dress.category !== category) return false;
      if (selectedBranchSlug && dress.branch.slug !== selectedBranchSlug) {
        return false;
      }
      return true;
    });
  }, [dresses, category, selectedBranchSlug]);

  const filteredDresses = useMemo(() => {
    let list = baseFilteredWithoutWeight;

    if (selectedWeight) {
      list = list.filter((dress) =>
        dressMatchesWeightRange(dress, selectedWeight.min, selectedWeight.max),
      );
    }

    if (priceSort === "price_asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (priceSort === "price_desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [baseFilteredWithoutWeight, selectedWeight, priceSort]);

  const clearAllFilters = () => {
    setCategory("all");
    setSelectedBranchSlug("");
    setSelectedWeightId("");
    setPriceSort("default");
    setIsBranchMenuOpen(false);
    setIsWeightMenuOpen(false);
  };

  const pageTitle = selectedWeight
    ? "فساتين تناسب وزنك"
    : category === "soiree"
      ? "فساتين سواريه"
      : category === "wedding"
        ? "فساتين زفاف"
        : "كل الفساتين";

  const rentalBranches = useMemo(
    () => branches.filter((b) => b.category !== "tailoring"),
    [branches],
  );

  return (
    <div className="bg-white min-h-screen w-full" dir="rtl">
      <div className="container 2xl:max-w-360 mx-auto px-4 sm:px-6 lg:px-12 pt-10 md:pt-[52px] pb-20 flex flex-col gap-4">
        {/* Heading Section */}
        <div className="flex flex-col items-center justify-center gap-1 text-center">
          <div className="flex items-center justify-center gap-3.5">
            <span className="w-8 h-px bg-(--color-primary)" />
            <span className="font-serif font-medium text-[18px] leading-[27px] text-(--color-primary-active)">
              مجموعات الإيجار
            </span>
            <span className="w-8 h-px bg-(--color-primary)" />
          </div>
          <h1 className="font-sans font-bold text-3xl sm:text-4xl md:text-[42px] leading-[1.5] text-(--color-foreground)">
            {pageTitle}
          </h1>
        </div>

        {/* Filter Bar */}
        <div className="bg-(--color-background-alt) rounded-[20px] p-4 md:px-5 md:py-[18px] flex flex-col lg:flex-row items-stretch lg:items-center gap-3 lg:gap-[18px]">
          {/* Category Pills */}
          <div className="flex items-center gap-3 shrink-0">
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
                  onClick={() => setCategory(tab.value)}
                  className={`h-[52px] flex-1 lg:w-[104px] rounded-[26px] font-sans text-[17px] cursor-pointer transition-colors ${
                    isActive
                      ? "bg-(--color-primary) text-white font-bold"
                      : "bg-white border border-(--color-primary) text-[#815e22] font-medium hover:bg-[#f7efe3]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Branch Dropdown */}
          <div
            ref={branchMenuRef}
            className={`relative flex-1 min-w-0 ${isBranchMenuOpen ? "z-[999]" : "z-auto"}`}
          >
            <button
              type="button"
              onClick={() => {
                setIsBranchMenuOpen((prev) => !prev);
                setIsWeightMenuOpen(false);
              }}
              className="w-full bg-white border border-(--color-border) h-[52px] rounded-[12px] px-4 flex items-center justify-between gap-3 cursor-pointer hover:border-(--color-primary) transition-colors"
            >
              <span className="font-sans font-medium text-[17px] text-(--color-foreground) truncate">
                {selectedBranch ? selectedBranch.name : "كل الفروع"}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-(--color-foreground-muted) shrink-0 transition-transform ${
                  isBranchMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isBranchMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-full sm:w-[370px] bg-white rounded-[18px] shadow-[0px_20px_60px_rgba(42,38,33,0.14)] border border-[#eee8df] p-4 z-[9999] flex flex-col gap-2.5">
                <div className="flex items-center justify-between pb-1">
                  <p className="font-sans font-bold text-[19px] text-(--color-foreground)">
                    اختاري الفرع
                  </p>
                  {selectedBranchSlug && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedBranchSlug("");
                        setIsBranchMenuOpen(false);
                      }}
                      className="text-sm font-sans font-medium text-[#805817] hover:underline cursor-pointer"
                    >
                      كل الفروع
                    </button>
                  )}
                </div>

                <div className="flex flex-col gap-2 max-h-80 overflow-y-auto">
                  {rentalBranches.map((branch) => {
                    const isSelected = selectedBranchSlug === branch.slug;
                    return (
                      <button
                        key={branch.slug}
                        type="button"
                        onClick={() => {
                          setSelectedBranchSlug(branch.slug);
                          setIsBranchMenuOpen(false);
                        }}
                        className={`h-[46px] rounded-[23px] px-[18px] flex items-center justify-between cursor-pointer transition-colors ${
                          isSelected
                            ? "bg-(--color-primary) text-white"
                            : "bg-(--color-background-alt) text-[#805817] hover:bg-[#f2e6d3]"
                        }`}
                      >
                        <span className="font-sans font-medium text-[17px] truncate">
                          {branch.name}
                        </span>
                        <ArrowLeft className="w-[17px] h-[17px] shrink-0" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Weight Range Dropdown */}
          <div
            ref={weightMenuRef}
            className={`relative flex-1 min-w-0 ${isWeightMenuOpen ? "z-[999]" : "z-auto"}`}
          >
            <button
              type="button"
              onClick={() => {
                setIsWeightMenuOpen((prev) => !prev);
                setIsBranchMenuOpen(false);
              }}
              className="w-full bg-white border border-(--color-border) h-[52px] rounded-[12px] px-4 flex items-center justify-between gap-3 cursor-pointer hover:border-(--color-primary) transition-colors"
            >
              <span className="font-sans font-medium text-[17px] text-(--color-foreground) truncate">
                {selectedWeight ? selectedWeight.label : "نطاق الوزن"}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-(--color-foreground-muted) shrink-0 transition-transform ${
                  isWeightMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isWeightMenuOpen && (
              <div className="absolute right-0 lg:left-0 lg:right-auto top-full mt-2 w-full sm:w-[420px] bg-white rounded-[18px] shadow-[0px_20px_60px_rgba(42,38,33,0.14)] border border-[#eee8df] px-[18px] py-5 z-[9999] flex flex-col gap-2">
                <div className="flex items-center justify-between pb-1">
                  <p className="font-sans font-bold text-[21px] text-(--color-foreground)">
                    اختاري نطاق الوزن
                  </p>
                  <button
                    type="button"
                    aria-label="إغلاق"
                    onClick={() => setIsWeightMenuOpen(false)}
                    className="text-(--color-foreground-muted) hover:text-(--color-foreground) cursor-pointer"
                  >
                    <XCircle className="w-6 h-6" />
                  </button>
                </div>

                {WEIGHT_RANGES.map((range) => {
                  const matchCount = baseFilteredWithoutWeight.filter((dress) =>
                    dressMatchesWeightRange(dress, range.min, range.max),
                  ).length;
                  const isSelected = selectedWeightId === range.id;

                  return (
                    <button
                      key={range.id}
                      type="button"
                      onClick={() => {
                        setSelectedWeightId(range.id);
                        setIsWeightMenuOpen(false);
                      }}
                      className={`h-[45px] rounded-[12px] px-[17px] flex items-center justify-between cursor-pointer transition-colors ${
                        isSelected
                          ? "bg-(--color-primary) text-white"
                          : "bg-(--color-background-alt) hover:bg-[#f2e6d3]"
                      }`}
                    >
                      <span
                        className={`font-sans font-bold text-[17px] ${
                          isSelected ? "text-white" : "text-[#805817]"
                        }`}
                      >
                        {range.label}
                      </span>
                      <span
                        className={`font-sans font-medium text-[15px] ${
                          isSelected ? "text-white/90" : "text-[#635f66]"
                        }`}
                      >
                        {formatArabicDressCount(matchCount)}
                      </span>
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => {
                    setSelectedWeightId("");
                    setIsWeightMenuOpen(false);
                  }}
                  className="mt-1 bg-white border border-[#e4d5bc] h-[44px] rounded-[22px] flex items-center justify-center gap-2 text-[#805817] font-sans font-bold text-[16px] hover:bg-(--color-background-alt) transition-colors cursor-pointer"
                >
                  <FilterX className="w-[19px] h-[19px]" />
                  <span>مسح الاختيار</span>
                </button>
              </div>
            )}
          </div>

          {/* Clear Filters Button */}
          <button
            type="button"
            onClick={clearAllFilters}
            className="bg-white border border-[#e4d5bc] h-[52px] lg:w-[150px] px-4 rounded-[12px] flex items-center justify-center gap-2 text-[#805817] font-sans font-bold text-[16px] hover:bg-[#f7efe3] transition-colors shrink-0 cursor-pointer"
          >
            <FilterX className="w-5 h-5" />
            <span>مسح الفلاتر</span>
          </button>
        </div>

        {/* Count, Weight Note & Price Sort */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-sans font-medium text-[17px] text-[#382f25]">
              {filteredDresses.length} فستان
            </span>
            {selectedWeight && (
              <span className="font-sans text-[15px] text-(--color-foreground-muted)">
                الوزن تقريبي، والمقاس بيتأكد في البروفة.
              </span>
            )}
          </div>

          {filteredDresses.length > 0 && (
            <PriceSortSelect value={priceSort} onChange={setPriceSort} />
          )}
        </div>

        {/* Dress Cards Grid OR Empty State */}
        {filteredDresses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
            {filteredDresses.map((dress) => (
              <DressCard key={dress.id} dress={dress} />
            ))}
          </div>
        ) : (
          <div className="min-h-[420px] flex flex-col items-center justify-center gap-4 text-center py-16">
            <h2 className="font-sans font-bold text-2xl md:text-[32px] text-(--color-foreground)">
              مفيش فساتين مطابقة حاليًا
            </h2>
            <p className="font-sans font-medium text-lg md:text-[20px] text-(--color-foreground-muted)">
              جرّبي تغيير الوزن أو استعرضي كل الفساتين.
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="mt-2 bg-(--color-primary) hover:bg-(--color-primary-active) text-white font-sans font-bold text-[17px] h-[56px] w-[290px] max-w-full rounded-[28px] transition-colors cursor-pointer"
            >
              عرض كل الفساتين
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
