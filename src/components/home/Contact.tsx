"use client";

import { MapPin } from "lucide-react";
import { BranchModalTrigger } from "@/components/modals/BranchModalTrigger";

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
          </div>
        </div>
      </div>
    </section>
  );
}
