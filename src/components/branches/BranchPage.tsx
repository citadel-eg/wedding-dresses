"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Phone,
  Clock,
  PhoneCall,
  Map,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

export interface BranchData {
  id: string;
  type: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  hours: string;
  whatsappLink: string;
  googleMapsLink: string;
  phoneLink: string;
  catalogSlug?: string;
  lat?: number;
  lng?: number;
}

interface BranchPageProps {
  heroTag: string;
  heroTitle: string;
  heroDescription: string;
  heroImage: string;
  socialLinks: {
    instagram?: string;
    facebook?: string;
    tiktok?: string;
    whatsapp?: string;
  };
  sectionTag: string;
  sectionTitle: string;
  sectionDescription: string;
  branches: BranchData[];
  searchLocation?: string;
}

export function BranchPage({
  heroTag,
  heroTitle,
  heroDescription,
  heroImage,
  socialLinks,
  sectionTag,
  sectionTitle,
  sectionDescription,
  branches,
  searchLocation,
}: BranchPageProps) {
  return (
    <div className="flex flex-col min-h-screen bg-white" dir="rtl">
      {/* Hero Section */}
      <section className="relative w-full h-134.75 shrink-0 self-stretch overflow-hidden">
        <Image
          src={heroImage}
          alt={`${heroTitle} - Wedding Dresses`}
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-l from-black/70 via-black/30 to-transparent" />

        <div className="absolute inset-0 container 2xl:max-w-360 mx-auto px-6 lg:px-12 flex flex-col justify-center items-start text-white">
          <div className="bg-(--color-primary) px-5 py-2 rounded-full mb-4">
            <span className="font-serif text-[14px] uppercase tracking-wider">
              {heroTag}
            </span>
          </div>

          <h1 className="font-serif text-[48px] md:text-[60px] font-semibold mb-4">
            {heroTitle}
          </h1>

          <p className="font-sans font-medium text-[20px] md:text-[24px] text-white/85 max-w-114 leading-relaxed mb-6">
            {heroDescription}
          </p>

          <div className="flex gap-4 items-center">
            {socialLinks.facebook && (
              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                <Image
                  src="/images/icons/facebook.svg"
                  alt="Facebook"
                  width={42}
                  height={42}
                  className="w-10 h-10"
                />
              </a>
            )}{" "}
            {socialLinks.whatsapp && (
              <a
                href={socialLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                <Image
                  src="/images/icons/whatsapp.svg"
                  alt="WhatsApp"
                  width={42}
                  height={42}
                  className="w-10 h-10"
                />
              </a>
            )}
            {socialLinks.tiktok && (
              <a
                href={socialLinks.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                <Image
                  src="/images/icons/tiktok.svg"
                  alt="TikTok"
                  width={42}
                  height={42}
                  className="w-10 h-10"
                />
              </a>
            )}{" "}
            {socialLinks.instagram && (
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                <Image
                  src="/images/icons/instagram.svg"
                  alt="Instagram"
                  width={42}
                  height={42}
                  className="w-10 h-10"
                />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="w-full">
        <div className="bg-(--color-background-alt) border-b border-(--color-border) py-5">
          <div className="container 2xl:max-w-360 mx-auto px-6 lg:px-12 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/branches"
              className="flex items-center gap-2 border border-(--color-primary) text-[#805817] bg-white px-5 py-2.5 rounded-full hover:bg-[#f7efe3] transition-colors font-sans text-[14px] font-bold"
            >
              <ArrowRight className="w-4 h-4" />
              <span>تغيير نوع الفرع</span>
            </Link>
            <div className="flex items-center gap-1.5 text-(--color-foreground-muted)">
              <MapPin className="w-4 h-4 text-(--color-primary)" />
              <span className="font-sans text-[14px] font-medium">
                {branches.length === 1 ? "فرع واحد" : `${branches.length} فروع`}
              </span>
            </div>
          </div>
        </div>

        <div className="py-24 container 2xl:max-w-360 mx-auto px-6 lg:px-12 flex flex-col items-center">
          {/* Section Header */}
          <div className="flex flex-col items-center gap-2 mb-14 text-center">
            <div className="flex items-center gap-3">
              <div className="h-px w-8 bg-(--color-primary)" />
              <span className="font-sans text-[20px] text-(--color-primary) uppercase">
                {sectionTag}
              </span>
              <div className="h-px w-8 bg-(--color-primary)" />
            </div>
            <h2 className="font-serif text-[48px] font-semibold text-(--color-foreground)">
              {sectionTitle}
            </h2>
            <p className="font-sans text-[16px] text-(--color-foreground-muted)">
              {sectionDescription}
            </p>
          </div>

          {/* Branches Grid */}
          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {branches.map((branch) => (
              <div
                key={branch.id}
                className="bg-white border border-(--color-primary) rounded-[20px] p-4.25 flex flex-col gap-2 w-full"
                dir="ltr"
              >
                <div className="w-full">
                  <div className="flex flex-col gap-1 items-end justify-center w-full">
                    <div className="flex items-center justify-between w-full">
                      <div className="flex gap-2 items-center">
                        <div className="bg-[#f7efe3] text-(--color-primary) px-4 py-1.5 rounded-full font-sans text-[14px]">
                          {branch.type}
                        </div>
                        {searchLocation &&
                          (branch.city.includes(searchLocation) ||
                            searchLocation.includes(branch.city)) && (
                            <div className="bg-green-100 text-green-700 border border-green-200 px-3 py-1.5 rounded-full font-sans font-bold text-[12px]">
                              الأقرب إليك
                            </div>
                          )}
                      </div>
                      <h3
                        className="font-serif text-[24px] font-semibold text-(--color-foreground) text-right"
                        dir="rtl"
                      >
                        {branch.name}
                      </h3>
                    </div>

                    <div className="flex items-center justify-end gap-2 w-full text-(--color-foreground-muted)">
                      <span className="font-sans text-[16px] text-right">
                        {branch.city}
                      </span>
                      <MapPin className="w-4 h-4 shrink-0" />
                    </div>
                  </div>
                </div>

                <div className="border-t border-(--color-border) pt-2.25 pb-2 flex flex-col gap-2 mt-1">
                  <div className="flex items-center justify-end gap-2 text-(--color-foreground-muted)">
                    <span className="font-sans text-[14px] leading-relaxed text-right">
                      {branch.address}
                    </span>
                    <Map className="w-4 h-4 shrink-0" />
                  </div>
                  <div className="flex items-center justify-end gap-2 text-(--color-foreground-muted)">
                    <span
                      className="font-sans text-[14px] text-right"
                      dir="ltr"
                    >
                      {branch.phone}
                    </span>
                    <Phone className="w-4 h-4 shrink-0" />
                  </div>
                  <div className="flex items-center justify-end gap-2 text-(--color-foreground-muted)">
                    <span className="font-sans text-[14px] text-right">
                      {branch.hours}
                    </span>
                    <Clock className="w-4 h-4 shrink-0" />
                  </div>
                </div>

                <div className="flex items-center justify-center gap-2 mt-1 w-full">
                  <a
                    href={branch.phoneLink}
                    className="flex-1 flex items-center justify-center gap-2 border border-(--color-primary) text-(--color-primary) h-10 rounded-full hover:bg-(--color-background-alt) transition-colors font-sans text-[12px] tracking-0.09"
                  >
                    اتصال مباشر
                    <PhoneCall className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={branch.googleMapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 border border-(--color-primary) text-(--color-primary) h-10 rounded-full hover:bg-(--color-background-alt) transition-colors font-sans text-[12px] tracking-0.09"
                  >
                    خرائط Google
                    <MapPin className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={branch.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-(--color-primary) text-white h-10 rounded-full hover:bg-primary/90 transition-colors font-sans text-[12px] font-bold tracking-0.09"
                  >
                    واتساب
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  </a>
                </div>

                {branch.catalogSlug && (
                  <Link
                    href={`/branch/${branch.catalogSlug}`}
                    dir="rtl"
                    className="mt-1.5 w-full h-11 rounded-full border border-[#e4d5bc] bg-white hover:bg-(--color-background-alt) text-[#805817] flex items-center justify-center gap-2 font-sans font-bold text-[14px] transition-colors"
                  >
                    <span>عرض كتالوج الفرع</span>
                    <ArrowLeft className="w-4 h-4" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
