import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "دليل المخزن والترقيم | لوحة الإدارة",
  robots: { index: false, follow: false },
};

const STEPS = [
  {
    title: "١   رقّمي كل قطعة على حدة",
    body: "ثبّتي بطاقة الكود على الفستان. لو فيه نسختين من نفس الموديل، ادي كل واحدة كود مختلف.",
  },
  {
    title: "٢   رقّمي أماكن التخزين",
    body: "الحرف للمنطقة، والرقم للستاند. رتّبي الشماعات بالأرقام من اليمين للشمال في كل ستاند.",
  },
  {
    title: "٣   ابحثي بكود الرسالة",
    body: "انسخي كود الفستان من واتساب لخانة البحث. طابقي صورة الفستان وكوده مع البطاقة قبل تأكيد التوفر للعميلة.",
  },
];

export default function AdminWarehouseGuidePage() {
  return (
    <div
      className="container 2xl:max-w-360 mx-auto px-4 sm:px-6 lg:px-12 py-10 md:py-12 flex flex-col gap-10"
      dir="rtl"
    >
      {/* Intro Heading */}
      <div className="flex flex-col gap-3 text-right">
        <h1 className="font-sans font-bold text-3xl sm:text-4xl md:text-[42px] text-(--color-foreground)">
          من رسالة واتساب إلى مكان الفستان
        </h1>
        <p className="font-sans text-[17px] md:text-[20px] text-(--color-foreground-muted)">
          لكل قطعة كود ثابت، ولكل مكان رقم مستقل. لو اتغيّر مكان القطعة، حدّثي
          الفرع والستاند والشماعة فقط.
        </p>
      </div>

      {/* Piece Card (Right) + 3 Organization Steps (Left) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Piece Card */}
        <section className="lg:col-span-5 bg-white border border-[#eee8df] rounded-[24px] p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="relative w-[190px] sm:w-[210px] aspect-3/4 rounded-[18px] overflow-hidden shrink-0 bg-(--color-background-alt)">
              <Image
                src="/images/1.webp"
                alt="ساتان زمردي"
                fill
                sizes="210px"
                className="object-cover object-top"
              />
            </div>

            <div className="flex flex-col gap-2 text-right flex-1">
              <span className="font-sans font-medium text-[15px] text-(--color-foreground-muted)">
                بطاقة الفستان
              </span>
              <h2 className="font-sans font-bold text-[28px] text-(--color-foreground)">
                ساتان زمردي
              </h2>
              <p
                className="font-sans font-bold text-[34px] text-[#936a23] tracking-wide"
                dir="ltr"
              >
                WD-1042
              </p>
              <span className="font-sans font-medium text-[16px] text-(--color-foreground-muted)">
                سواريه · المشاية
              </span>
            </div>
          </div>

          <div className="h-px bg-[#eee8df] w-full" />

          <div className="flex flex-col gap-2 text-right">
            <span className="font-sans font-medium text-[15px] text-(--color-foreground-muted)">
              الموقع الحالي في المخزن
            </span>
            <p className="font-sans font-bold text-[26px] sm:text-[30px] text-(--color-foreground)">
              ستاند A-03 / شماعة 12
            </p>
            <span className="font-sans text-[15px] text-(--color-foreground-muted)">
              الموقع والسعر للإدارة فقط.
            </span>
          </div>
        </section>

        {/* 3 Steps */}
        <section className="lg:col-span-7 flex flex-col justify-between gap-5">
          {STEPS.map((step) => (
            <div
              key={step.title}
              className="bg-white border border-[#eee8df] rounded-[20px] px-7 py-7 flex flex-col gap-3 flex-1 justify-center text-right"
            >
              <h3 className="font-sans font-bold text-[22px] text-(--color-foreground)">
                {step.title}
              </h3>
              <p className="font-sans text-[17px] leading-[28px] text-(--color-foreground-muted)">
                {step.body}
              </p>
            </div>
          ))}
        </section>
      </div>

      {/* Demo Data Notice */}
      <section className="bg-(--color-background-alt) border border-[#e9decb] rounded-[20px] px-7 py-7 flex flex-col gap-2 text-right">
        <h3 className="font-sans font-bold text-[21px] text-(--color-foreground)">
          بيانات النسخة التجريبية
        </h3>
        <p className="font-sans text-[16px] md:text-[17px] text-(--color-foreground-muted)">
          الصور والأوزان والأسعار والأكواد أمثلة للتجربة. الأرقام والعناوين من
          التصميم الأصلي. التوفر يتأكد مع الفرع عبر واتساب.
        </p>
      </section>
    </div>
  );
}
