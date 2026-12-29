"use client";

import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    id: "custom",
    title: "تفصيل",
    description: "خدمة تفصيل خاصة على مقاسكِ بأدق التفاصيل وأجود الخامات.",
    image: "/images/3.webp",
    link: "/branches/tailoring",
  },
  {
    id: "wedding",
    title: "زفاف",
    description: "فساتين زفاف فاخرة بتصاميم خالدة تليق بيومكِ الأجمل.",
    image: "/images/2.webp",
    link: "/branches/wedding",
  },
  {
    id: "soiree",
    title: "سواريه",
    description: "فساتين سهرة راقية تناسب أرقى المناسبات بلمسة عصرية.",
    image: "/images/1.webp",
    link: "/branches/soiree",
  },
];

export function Categories() {
  return (
    <section className="py-16 md:py-24 flex flex-col items-center bg-white w-full mt-24 md:mt-0">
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
            <div
              key={category.id}
              className="bg-white border border-(--color-border) rounded-[24px] overflow-hidden p-px shadow-[0px_24px_60px_-38px_rgba(120,90,30,0.2)] flex flex-col group cursor-pointer"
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
              <div
                className="bg-white border-t border-(--color-primary) flex flex-col gap-4 px-6 py-6 rounded-b-[23px] flex-1 justify-between"
                dir="rtl"
              >
                <div className="flex flex-col gap-2">
                  <h3 className="font-serif font-semibold text-xl md:text-2xl text-(--color-foreground) text-right">
                    {category.title}
                  </h3>
                  <p className="font-sans font-medium text-sm md:text-base text-(--color-foreground-muted) max-w-[90%] md:max-w-2/3">
                    {category.description}
                  </p>
                </div>

                <Link
                  href={category.link}
                  className="flex items-end justify-end gap-1 group/link mt-2"
                >
                  <span className="font-sans font-bold text-sm md:text-base text-(--color-primary-active)">
                    عرض جميع الفروع
                  </span>
                  <ChevronLeft className="w-5 h-5 text-(--color-primary) transition-transform group-hover/link:-translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
