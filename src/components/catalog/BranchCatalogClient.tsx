"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  MapPin,
  Phone,
  PhoneCall,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { DressCard } from "@/components/catalog/DressCard";
import { PriceSortSelect } from "@/components/catalog/PriceSortSelect";
import type { CatalogBranch, Dress, PriceSort } from "@/types/catalog";

interface BranchCatalogClientProps {
  branch: CatalogBranch;
  dresses: Dress[];
}

export function BranchCatalogClient({
  branch,
  dresses,
}: BranchCatalogClientProps) {
  const [priceSort, setPriceSort] = useState<PriceSort>("default");

  const sortedDresses = useMemo(() => {
    if (priceSort === "price_asc") {
      return [...dresses].sort((a, b) => a.price - b.price);
    }
    if (priceSort === "price_desc") {
      return [...dresses].sort((a, b) => b.price - a.price);
    }
    return dresses;
  }, [dresses, priceSort]);

  const categorySubtitle =
    branch.category === "wedding"
      ? "فساتين زفاف للإيجار"
      : branch.category === "tailoring"
        ? "خدمة التفصيل الخاصة"
        : "فساتين سواريه للإيجار";

  const cleanPhone = branch.whatsapp.replace(/[^\d]/g, "");
  const whatsappUrl = `https://wa.me/${cleanPhone}`;
  const telUrl = `tel:+${cleanPhone}`;

  return (
    <div className="bg-white min-h-screen w-full" dir="rtl">
      <div className="container 2xl:max-w-360 mx-auto px-4 sm:px-6 lg:px-12 pb-20 flex flex-col">
        {/* Top Navigation Row */}
        <div className="h-[76px] flex items-center justify-between gap-4">
          <Link
            href="/dresses"
            className="bg-white border border-(--color-primary) h-[46px] px-[18px] rounded-[24px] inline-flex items-center justify-center gap-2 text-[#805817] font-sans font-bold text-[15px] sm:text-[16px] hover:bg-(--color-background-alt) transition-colors"
          >
            <ArrowRight className="w-[19px] h-[19px]" />
            <span>العودة لكل الفساتين</span>
          </Link>

          <Link
            href="/branches"
            className="font-sans font-medium text-[15px] sm:text-[16px] text-[#805817] hover:underline"
          >
            عرض كل الفروع
          </Link>
        </div>

        {/* Branch Info Banner */}
        <section className="bg-(--color-background-alt) rounded-[20px] px-6 md:px-9 py-6 md:py-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          {/* Right Side: Branch Title & Address */}
          <div className="flex flex-col gap-1 text-right">
            <span className="font-sans font-medium text-[17px] text-[#805817]">
              {categorySubtitle}
            </span>
            <h1 className="font-sans font-bold text-3xl md:text-[34px] leading-[1.4] text-(--color-foreground)">
              {branch.name}
            </h1>
            <p className="font-sans font-medium text-[17px] md:text-[18px] text-[#635f66]">
              {branch.address}
            </p>
          </div>

          {/* Left Side: Hours, Phone & Action Buttons */}
          <div className="flex flex-col items-start lg:items-end gap-4 w-full lg:w-auto">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <div className="flex items-center gap-2 text-(--color-foreground-muted)">
                <Clock className="w-4 h-4 text-(--color-primary) shrink-0" />
                <span className="font-sans text-[14px]">{branch.hours}</span>
              </div>
              <a
                href={telUrl}
                className="flex items-center gap-2 text-(--color-foreground) hover:text-(--color-primary) transition-colors"
              >
                <Phone className="w-[17px] h-[17px] text-(--color-primary) shrink-0" />
                <span className="font-sans font-medium text-[17px]" dir="ltr">
                  {branch.phone}
                </span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-(--color-primary) hover:bg-(--color-primary-active) text-white h-[40px] px-5 rounded-full inline-flex items-center justify-center gap-2 font-sans font-bold text-[12px] tracking-[0.36px] transition-colors flex-1 sm:flex-none"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>واتساب</span>
              </a>
              <a
                href={branch.google_maps_url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border border-(--color-primary) text-(--color-primary-active) hover:bg-[#f7efe3] h-[40px] px-5 rounded-full inline-flex items-center justify-center gap-2 font-sans text-[12px] tracking-[0.36px] transition-colors flex-1 sm:flex-none"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>خرائط Google</span>
              </a>
              <a
                href={telUrl}
                className="bg-white border border-(--color-primary) text-(--color-primary-active) hover:bg-[#f7efe3] h-[40px] px-5 rounded-full inline-flex items-center justify-center gap-2 font-sans text-[12px] tracking-[0.36px] transition-colors flex-1 sm:flex-none"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>اتصال مباشر</span>
              </a>
            </div>
          </div>
        </section>

        {/* Branch Catalog Section */}
        <section className="mt-8 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-sans font-bold text-2xl md:text-[29px] text-(--color-foreground)">
              كتالوج الفرع
            </h2>
            {sortedDresses.length > 0 && (
              <PriceSortSelect value={priceSort} onChange={setPriceSort} />
            )}
          </div>

          {sortedDresses.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {sortedDresses.map((dress) => (
                <DressCard key={dress.id} dress={dress} />
              ))}
            </div>
          ) : (
            <div className="min-h-[300px] flex flex-col items-center justify-center gap-4 text-center py-12">
              <p className="font-sans font-bold text-2xl text-(--color-foreground)">
                لا توجد فساتين مضافة لهذا الفرع حاليًا
              </p>
              <Link
                href="/dresses"
                className="bg-(--color-primary) hover:bg-(--color-primary-active) text-white font-sans font-bold text-[16px] h-[48px] px-8 rounded-full inline-flex items-center justify-center transition-colors"
              >
                عرض كل الفساتين
              </Link>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
