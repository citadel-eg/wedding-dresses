import type { Metadata } from "next";
import Image from "next/image";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "حجز موعد | احجزي موعدكِ الخاص",
  description:
    "احجزي موعدكِ الخاص لاستشارة خبراء الأزياء وتجربة فساتين الزفاف والسواريه بأرقى الفروع في القاهرة والمنصورة والزقازيق.",
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: "حجز موعد | Wedding Dresses",
    description: "احجزي موعدكِ الخاص لاستشارة خبراء الأزياء وتجربة أجمل الفساتين.",
    url: `${SITE_URL}/contact`,
    locale: "ar_EG",
    type: "website",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 630,
        alt: "حجز موعد فساتين زفاف وسواريه - Wedding Dresses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "حجز موعد | Wedding Dresses",
    description: "احجزي موعدكِ الخاص لاستشارة خبراء الأزياء وتجربة أجمل الفساتين.",
    images: ["/images/hero.jpg"],
  },
};

export default function Contact() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "الرئيسية",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "حجز موعد",
        item: `${SITE_URL}/contact`,
      },
    ],
  };

  return (
    <div className="flex flex-col w-full bg-[#fafafa]">
      <JsonLd data={breadcrumbSchema} />
      
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6 max-w-5xl">
          
          <div className="bg-white shadow-xl shadow-neutral-200/50 flex flex-col md:flex-row overflow-hidden">
            
            {/* Image Side */}
            <div className="w-full md:w-1/2 relative min-h-100">
              <Image 
                src="https://images.unsplash.com/photo-1596455607563-ad6193f76b17?q=80&w=1000&auto=format&fit=crop" 
                alt="Bridal Appointment - حجز موعد فساتين زفاف"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              <div className="absolute inset-0 bg-neutral-900/20"></div>
              <div className="absolute bottom-10 left-10 text-white right-10">
                <h3 className="font-serif text-3xl mb-2">فستان أحلامكِ بانتظاركِ</h3>
                <p className="text-sm text-white/80 leading-relaxed">احجزي جلسة خاصة لمدة 90 دقيقة مع أفضل مصممي ومستشاري الأزياء لدينا.</p>
              </div>
            </div>

            {/* Form Side */}
            <div className="w-full md:w-1/2 p-10 md:p-16 flex flex-col justify-center">
              <h1 className="font-serif text-3xl text-neutral-900 mb-2">احجزي موعداً</h1>
              <p className="text-sm text-neutral-500 mb-8">قومي بملء النموذج أدناه وسيتواصل معكِ فريقنا خلال 24 ساعة.</p>
              
              <form className="flex flex-col gap-5">
                <div className="grid grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs tracking-widest text-neutral-600 uppercase">الاسم الأول</label>
                    <input type="text" className="border-b border-neutral-300 py-2 focus:outline-none focus:border-neutral-900 bg-transparent transition-colors" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs tracking-widest text-neutral-600 uppercase">اسم العائلة</label>
                    <input type="text" className="border-b border-neutral-300 py-2 focus:outline-none focus:border-neutral-900 bg-transparent transition-colors" />
                  </div>
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="text-xs tracking-widest text-neutral-600 uppercase">البريد الإلكتروني</label>
                  <input type="email" className="border-b border-neutral-300 py-2 focus:outline-none focus:border-neutral-900 bg-transparent transition-colors" />
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="text-xs tracking-widest text-neutral-600 uppercase">رقم الهاتف</label>
                  <input type="tel" className="border-b border-neutral-300 py-2 focus:outline-none focus:border-neutral-900 bg-transparent transition-colors" />
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="text-xs tracking-widest text-neutral-600 uppercase">الفرع المفضل</label>
                  <select className="border-b border-neutral-300 py-2 focus:outline-none focus:border-neutral-900 bg-transparent text-neutral-700 transition-colors appearance-none rounded-none">
                    <option>فرع القاهرة (التجمع الخامس)</option>
                    <option>فرع المنصورة (المشاية السفلية VIP)</option>
                    <option>فرع الزقازيق</option>
                  </select>
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="text-xs tracking-widest text-neutral-600 uppercase">تاريخ الزفاف / المناسبة</label>
                  <input type="date" className="border-b border-neutral-300 py-2 focus:outline-none focus:border-neutral-900 bg-transparent text-neutral-700 transition-colors" />
                </div>

                <button type="button" className="mt-6 bg-neutral-900 text-white py-4 text-xs tracking-widest uppercase hover:bg-neutral-800 transition-colors shadow-lg hover:shadow-xl">
                  تأكيد طلب الموعد
                </button>
              </form>
            </div>
            
          </div>
          
        </div>
      </section>
      
    </div>
  );
}
