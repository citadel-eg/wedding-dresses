"use client";

import { useState, useRef, useEffect } from "react";
import { Check, ChevronDown } from "lucide-react";

export interface AdminSelectOption {
  value: string;
  label: string;
}

interface AdminSelectProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: AdminSelectOption[];
  placeholder?: string;
  leadingIcon?: React.ReactNode;
}

export function AdminSelect({
  id,
  value,
  onChange,
  options,
  placeholder = "اختر...",
  leadingIcon,
}: AdminSelectProps) {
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
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${open ? "z-[999]" : "z-auto"}`}
      dir="rtl"
    >
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full h-[48px] rounded-[12px] border bg-white px-4 flex items-center justify-between gap-2.5 font-sans text-[15px] transition-colors cursor-pointer ${
          open
            ? "border-[#936a23] ring-2 ring-[#936a23]/15"
            : "border-(--color-border) hover:border-[#c9a24b]"
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {leadingIcon && <span className="shrink-0">{leadingIcon}</span>}
          <span
            className={`truncate ${
              selectedOption
                ? "text-(--color-foreground) font-medium"
                : "text-(--color-foreground-muted)"
            }`}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-(--color-foreground-muted) shrink-0 transition-transform duration-200 ${
            open ? "rotate-180 text-[#936a23]" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute right-0 left-0 top-full mt-2 bg-white border border-[#eee8df] rounded-[14px] shadow-[0px_16px_44px_rgba(42,38,33,0.14)] p-1.5 z-[9999] max-h-64 overflow-y-auto flex flex-col gap-0.5"
        >
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
                className={`w-full text-right px-3.5 py-2.5 rounded-[10px] font-sans text-[15px] flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                  isSelected
                    ? "bg-(--color-background-alt) text-[#805817] font-bold"
                    : "text-(--color-foreground) hover:bg-[#faf9f6] font-medium"
                }`}
              >
                <span className="truncate">{option.label}</span>
                {isSelected && (
                  <Check className="w-4 h-4 text-[#936a23] shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
