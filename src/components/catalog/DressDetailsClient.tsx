"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ImageOff,
  MapPin,
  Ruler,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { DressCard } from "@/components/catalog/DressCard";
import { buildDressWhatsAppUrl } from "@/lib/catalog";
import type { Dress } from "@/types/catalog";

interface DressDetailsClientProps {
  dress: Dress;
  relatedDresses: Dress[];
}

const THUMB_LABELS = ["الإطلالة الكاملة", "الظهر", "الخامة"];

export function DressDetailsClient({
  dress,
  relatedDresses,
}: DressDetailsClientProps) {
  const router = useRouter();
  const galleryImages = dress.images.filter(Boolean);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeImage = galleryImages[activeIndex] ?? galleryImages[0] ?? null;
  const rentalLabel =
    dress.category === "wedding" ? "زفاف للإيجار" : "سواريه للإيجار";
  const whatsappUrl = buildDressWhatsAppUrl(dress);

  return (
    <div className="bg-white min-h-screen w-full" dir="rtl">
      <div className="container max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-20 flex flex-col">
        {/* Back Button Row */}
        <div className="h-[76px] flex items-center justify-start">
          <button
            type="button"
            onClick={() => {
              if (window.history.length > 1) {
                router.back();
              } else {
                router.push("/dresses");
              }
            }}
            className="bg-white border border-(--color-primary) h-[42px] px-5 rounded-full inline-flex items-center justify-center gap-2 text-(--color-primary) font-sans font-medium text-[14px] hover:bg-(--color-background-alt) transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة للنتائج</span>
          </button>
        </div>

        {/* Main Hero: Gallery (Right in RTL) + Info (Left in RTL) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-2">
          {/* Interactive Photo Gallery */}
          <div className="lg:col-span-6 flex flex-col-reverse sm:flex-row gap-4 items-start">
            {/* Thumbnails Column */}
            {galleryImages.length > 1 && (
              <div className="flex sm:flex-col gap-3 w-full sm:w-[96px] shrink-0 overflow-x-auto sm:overflow-visible">
                {galleryImages.map((imgUrl, index) => {
                  const isActive = index === activeIndex;
                  const label = THUMB_LABELS[index] ?? `صورة ${index + 1}`;
                  return (
                    <button
                      key={`${imgUrl}-${index}`}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-label={label}
                      className={`bg-white rounded-[16px] p-[5px] h-[110px] w-[84px] sm:h-[126px] sm:w-[96px] shrink-0 cursor-pointer transition-all ${
                        isActive
                          ? "border-2 border-[#805817]"
                          : "border border-[#eee8df] hover:border-(--color-primary)"
                      }`}
                    >
                      <div className="relative w-full h-full rounded-[12px] overflow-hidden bg-(--color-background-alt)">
                        <Image
                          src={imgUrl}
                          alt={`${dress.name} - ${label}`}
                          fill
                          sizes="96px"
                          className="object-cover object-top"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Main Displayed Image */}
            <div className="relative flex-1 w-full aspect-498/664 rounded-[22px] overflow-hidden bg-(--color-background-alt)">
              {activeImage ? (
                <Image
                  src={activeImage}
                  alt={`${dress.name} - ${THUMB_LABELS[activeIndex] ?? "صورة الفستان"}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 500px"
                  className="object-cover object-top"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-(--color-foreground-muted)">
                  <ImageOff className="w-12 h-12 opacity-40" />
                  <span className="font-sans text-base">لا توجد صورة للفستان</span>
                </div>
              )}
            </div>
          </div>

          {/* Dress Info & WhatsApp Inquiry */}
          <div className="lg:col-span-6 flex flex-col gap-[22px] text-right lg:pt-4">
            {/* Title, Badge & Description */}
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-4">
                <h1 className="font-sans font-bold text-3xl sm:text-4xl md:text-[42px] leading-[1.35] text-(--color-foreground)">
                  {dress.name}
                </h1>
                <span className="bg-(--color-background-alt) text-[#805817] h-[36px] px-5 rounded-[22px] inline-flex items-center justify-center font-sans font-medium text-[16px]">
                  {rentalLabel}
                </span>
              </div>

              {dress.description && (
                <p className="font-sans text-[18px] md:text-[20px] leading-[30px] text-[#635f66]">
                  {dress.description}
                </p>
              )}
            </div>

            {/* Approximate Weight Card */}
            <div className="bg-(--color-background-alt) rounded-[16px] px-5 py-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-(--color-foreground)">
                <Ruler className="w-[23px] h-[23px] text-[#805817] shrink-0" />
                <span className="font-sans font-medium text-[18px]">
                  الوزن التقريبي
                </span>
              </div>
              <span className="font-sans font-bold text-[19px] md:text-[20px] text-(--color-foreground)">
                من {dress.weight_min} إلى {dress.weight_max} كجم
              </span>
            </div>

            {/* WhatsApp CTA */}
            <div className="flex flex-col items-center gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#106348] hover:bg-[#0c503a] text-white h-[64px] w-full rounded-[32px] flex items-center justify-center gap-2.5 font-sans font-bold text-[19px] md:text-[21px] transition-colors shadow-sm"
              >
                <WhatsAppIcon className="w-6 h-6 shrink-0" />
                <span>اسألي عن التوفر على واتساب</span>
              </a>
              <p className="font-sans text-[15px] md:text-[16px] text-[#635f66] text-center">
                هتفتح محادثة مع الفرع برسالة جاهزة فيها كود الفستان.
              </p>
            </div>

            {/* Divider */}
            <div className="h-px bg-[#eee8df] w-full" />

            {/* Branch Info & Actions */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-[23px] h-[23px] text-[#805817] shrink-0" />
                <h2 className="font-sans font-bold text-[21px] md:text-[22px] text-(--color-foreground)">
                  {dress.branch.name}، {dress.branch.city}
                </h2>
              </div>
              <p className="font-sans font-medium text-[17px] text-[#635f66]">
                {dress.branch.address}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 pt-2">
                <Link
                  href={`/branch/${dress.branch.slug}`}
                  className="sm:col-span-7 bg-white border border-[#e4d5bc] hover:bg-(--color-background-alt) h-[48px] px-5 rounded-[24px] inline-flex items-center justify-center gap-2 text-[#805817] font-sans font-bold text-[16px] md:text-[17px] transition-colors"
                >
                  <span>تصفّحي كتالوج الفرع</span>
                  <ArrowLeft className="w-[19px] h-[19px]" />
                </Link>
                <a
                  href={dress.branch.google_maps_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:col-span-5 bg-white border border-[#e4d5bc] hover:bg-(--color-background-alt) h-[48px] px-5 rounded-[24px] inline-flex items-center justify-center gap-2 text-[#805817] font-sans font-bold text-[16px] transition-colors"
                >
                  <MapPin className="w-[19px] h-[19px]" />
                  <span>عرض الخريطة</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Related Dresses Section */}
        {relatedDresses.length > 0 && (
          <section className="mt-16 flex flex-col gap-6">
            <div className="h-px bg-[#eee8df] w-full" />

            <div className="flex items-center justify-between gap-4">
              <h2 className="font-sans font-bold text-2xl md:text-[32px] text-(--color-foreground)">
                فساتين ممكن تعجبك
              </h2>
              <Link
                href="/dresses"
                className="inline-flex items-center gap-1.5 text-[#805817] font-sans font-bold text-[17px] hover:underline"
              >
                <span>كل الفساتين</span>
                <ArrowLeft className="w-5 h-5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedDresses.map((item) => (
                <DressCard key={item.id} dress={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
