"use client";

import { MapPin } from "lucide-react";
import Link from "next/link";
import { BranchModalTrigger } from "@/components/modals/BranchModalTrigger";

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const TiktokIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const WhatsappIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

export function Contact() {
  return (
    <section className="w-full py-0 md:py-24 flex flex-col items-center">
      <div className="container 2xl:max-w-360 mx-auto px-0 md:px-6 lg:px-12 w-full">
        <div className="relative w-full h-112.5 md:h-125 lg:h-131.75 rounded-none md:rounded-[24px] overflow-hidden shadow-lg">
          {/* Background Image */}
          <div className="absolute inset-0">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url('/images/contact-bg.webp')` }}
            />
          </div>

          {/* Overlay */}
          <div className="absolute inset-0 bg-[#151515]/40" />

          {/* Content */}
          <div
            className="absolute inset-0 flex flex-col gap-8 md:gap-10 items-center justify-center p-6 md:p-10 lg:p-20"
            dir="rtl"
          >
            {/* Section Heading */}
            <div className="flex flex-col gap-2 items-center">
              <div className="flex gap-3 items-center">
                <div className="bg-white h-px w-8" />
                <p className="font-sans font-bold text-lg md:text-xl text-center text-white uppercase">
                  تواصلي معنا
                </p>
                <div className="bg-white h-px w-8" />
              </div>
              <h2 className="font-serif font-semibold text-3xl md:text-5xl text-center text-white">
                جاهزة لبدء رحلتك؟
              </h2>
              <p className="font-sans font-medium md:font-bold text-sm md:text-base text-center text-white mt-1">
                سنساعدك فى الوصول لأقرب فرع يناسب احتياجك.
              </p>
            </div>

            {/* Form / Actions */}
            <div className="flex flex-col md:flex-row gap-4 md:gap-2 items-center justify-center w-full">
              <BranchModalTrigger>
                <button className="bg-(--color-primary) hover:bg-(--color-primary-active) transition-colors h-14 md:h-16 rounded-2xl md:rounded-full flex gap-2 items-center justify-center px-6 w-full md:w-auto cursor-pointer">
                  <MapPin className="w-5 h-5 text-white" />
                  <span className="font-sans font-bold text-sm md:text-base text-white">
                    اعثر على أقرب فرع
                  </span>
                </button>
              </BranchModalTrigger>
            </div>

            {/* Footer Text */}
            <p className="font-sans font-medium text-lg md:text-xl text-center text-white pt-2">
              أكثر من 50,000 عروس اختارتنا.
            </p>

            {/* Social Icons Group */}
            <div className="flex gap-4 items-center">
              <Link
                href="https://www.facebook.com/share/19ew9j8G9Z/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 md:w-10.5 md:h-10.5 rounded-full border border-white flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <FacebookIcon className="w-4 h-4 md:w-5 md:h-5 text-white" />
              </Link>
              <Link
                href="http://wa.me/201030107299"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 md:w-10.5 md:h-10.5 rounded-full border border-white flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <WhatsappIcon className="w-4 h-4 md:w-5 md:h-5 text-white" />
              </Link>
              <Link
                href="https://www.tiktok.com/@wedding_dresses_bridal?_r=1&_t=ZS-983daF6jU4C"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 md:w-10.5 md:h-10.5 rounded-full border border-white flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <TiktokIcon className="w-4 h-4 md:w-5 md:h-5 text-white" />
              </Link>
              <Link
                href="https://www.instagram.com/mohamed_emara.official?igsh=MWRyZ3BmbWhvN3d2MQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 md:w-10.5 md:h-10.5 rounded-full border border-white flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <InstagramIcon className="w-4 h-4 md:w-5 md:h-5 text-white" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
