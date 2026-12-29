import Link from "next/link";
import { DressCard } from "@/components/catalog/DressCard";
import type { Dress } from "@/types/catalog";

interface FeaturedDressesProps {
  dresses: Dress[];
}

export function FeaturedDresses({ dresses }: FeaturedDressesProps) {
  if (dresses.length === 0) return null;

  return (
    <section
      className="py-12 md:py-16 flex flex-col items-center bg-white w-full"
      dir="rtl"
    >
      <div className="container 2xl:max-w-360 mx-auto px-6 lg:px-12 flex flex-col items-center gap-8 md:gap-10">
        {/* Section Heading */}
        <div className="flex flex-col items-center gap-1 text-center">
          <div className="flex items-center gap-3.5">
            <span className="w-8 h-px bg-(--color-primary)" />
            <span className="font-serif font-medium text-[18px] leading-[27px] text-(--color-primary-active)">
              فساتين للإيجار
            </span>
            <span className="w-8 h-px bg-(--color-primary)" />
          </div>
          <h2 className="font-sans font-bold text-3xl md:text-[42px] leading-[1.45] text-(--color-foreground)">
            اختيارات من مجموعاتنا
          </h2>
        </div>

        {/* 4-Card Row */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {dresses.slice(0, 4).map((dress) => (
            <DressCard key={dress.id} dress={dress} />
          ))}
        </div>

        {/* CTA Button */}
        <Link
          href="/dresses"
          className="bg-(--color-primary) hover:bg-(--color-primary-active) text-white font-sans font-bold text-[17px] h-[58px] w-[266px] max-w-full rounded-[29px] inline-flex items-center justify-center transition-colors shadow-xs"
        >
          تصفّحي كل الفساتين
        </Link>
      </div>
    </section>
  );
}
