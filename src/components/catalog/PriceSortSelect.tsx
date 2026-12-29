"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import type { PriceSort } from "@/types/catalog";

interface PriceSortSelectProps {
  value: PriceSort;
  onChange: (value: PriceSort) => void;
}

const SORT_OPTIONS: { value: PriceSort; label: string }[] = [
  { value: "default", label: "الترتيب الافتراضي" },
  { value: "price_asc", label: "الأقل سعرًا أولًا" },
  { value: "price_desc", label: "الأعلى سعرًا أولًا" },
];

export function PriceSortSelect({ value, onChange }: PriceSortSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const currentLabel =
    SORT_OPTIONS.find((opt) => opt.value === value)?.label ??
    "الترتيب الافتراضي";

  return (
    <div
      ref={containerRef}
      className={`relative ${open ? "z-[999]" : "z-auto"}`}
      dir="rtl"
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="bg-white border border-[#e4d4b9] h-[44px] w-[218px] rounded-[12px] px-4 flex items-center justify-between gap-2 text-[#79561f] font-sans font-medium text-[16px] cursor-pointer hover:border-(--color-primary) transition-colors"
      >
        <span className="truncate">{currentLabel}</span>
        <ChevronDown
          className={`w-5 h-5 text-[#79561f] shrink-0 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div className="absolute left-0 top-full mt-2 w-[218px] bg-white border border-[#eee8df] rounded-[14px] shadow-lg p-2 z-[9999] flex flex-col gap-1">
          {SORT_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                onChange(option.value);
                setOpen(false);
              }}
              className={`w-full text-right px-3 py-2.5 rounded-[10px] font-sans text-[15px] cursor-pointer transition-colors ${
                value === option.value
                  ? "bg-(--color-background-alt) text-[#805817] font-bold"
                  : "text-(--color-foreground) hover:bg-(--color-background-alt)/60 font-medium"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
