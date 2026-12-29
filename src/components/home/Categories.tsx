"use client";

import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    id: "soiree",
    title: "سواريه",
    description: "فساتين سهرة راقية تناسب أرقى المناسبات بلمسة عصرية.",
    cta: "عرض جميع الفروع",
    image: "/images/1.webp",
    link: "/branches/soiree",
  },
  {
    id: "wedding",
    title: "زفاف",
    description: "فساتين زفاف فاخرة بتصاميم خالدة تليق بيومكِ الأجمل.",
    cta: "عرض جميع الفروع",
    image: "/images/2.webp",
    link: "/branches/wedding",
  },
  {
    id: "custom",
    title: "تفصيل",
    description: "خدمة تفصيل خاصة على مقاسكِ بأدق التفاصيل وأجود الخامات.",
    cta: "تفاصيل الفرع",
    image: "/images/3.webp",
    link: "/branches/tailoring",
  },
];

export function Categories() {
  return (
    <section
      className="py-16 md:py-24 flex flex-col items-center bg-white w-full mt-24 md:mt-0"
      dir="rtl"
    >
      <div className="container 2xl:max-w-360 mx-auto px-6 lg:px-12 flex flex-col gap-10 md:gap-14">
        {/* Section Heading */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-3">
            <div className="w-8 h-px bg-(--color-primary)" />
            <span className="font-sans text-(--color-primary) uppercase text-lg md:text-xl text-center">
              مجموعاتنا
            </span>
            <div className="w-8 h-px bg-(--color-primary)" />
          </div>
          <h2 className="font-serif font-semibold text-3xl md:text-5xl text-(--color-foreground) text-center">
            اختاري ما يناسب مناسبتكِ
          </h2>
          <p className="font-sans text-sm md:text-base text-(--color-foreground-muted) text-center mt-2 px-4 md:px-0">
            ثلاث مجموعات مصممة بعناية لتلبي كل تفاصيل إطلالتكِ — اضغطي لعرض جميع
            الفروع.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={category.link}
              className="bg-white border border-(--color-border) rounded-[24px] overflow-hidden p-px shadow-[0px_24px_60px_-38px_rgba(120,90,30,0.2)] flex flex-col group transition-all hover:border-(--color-primary)/60"
            >
              {/* Image Container */}
              <div className="h-64 md:h-80 relative w-full overflow-hidden rounded-t-[23px]">
                <Image
                  src={category.image}
                  alt={`فساتين ${category.title} - Wedding Dresses`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content Container */}
              <div className="bg-white border-t border-(--color-primary) flex flex-col gap-4 px-6 py-6 rounded-b-[23px] flex-1 justify-between text-right">
                <div className="flex flex-col gap-2">
                  <h3 className="font-serif font-semibold text-xl md:text-2xl text-(--color-foreground)">
                    {category.title}
                  </h3>
                  <p className="font-sans font-medium text-sm md:text-base text-(--color-foreground-muted)">
                    {category.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 mt-2">
                  <span className="font-sans font-bold text-sm md:text-base text-(--color-primary-active)">
                    {category.cta}
                  </span>
                  <ArrowLeft className="w-4 h-4 text-(--color-primary-active) transition-transform group-hover:-translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
