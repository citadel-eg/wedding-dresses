"use client";

import { Scissors, Sparkles, Palette, Users, Star, Map } from "lucide-react";

const features = [
  {
    id: 1,
    title: "خدمة تفصيل",
    description: "تفصيل خاص يبرز جمالكِ بأدق التفاصيل.",
    icon: <Scissors className="w-6 h-6 text-(--color-primary)" />,
  },
  {
    id: 2,
    title: "خامات فاخرة",
    description: "أجود الأقمشة المختارة بعناية فائقة.",
    icon: <Sparkles className="w-6 h-6 text-(--color-primary)" />,
  },
  {
    id: 3,
    title: "أحدث التصاميم",
    description: "تشكيلات تواكب آخر صيحات الموضة العالمية.",
    icon: <Palette className="w-6 h-6 text-(--color-primary)" />,
  },
  {
    id: 4,
    title: "فريق متخصص",
    description: "مستشارات أزياء لمساعدتكِ في كل خطوة.",
    icon: <Users className="w-6 h-6 text-(--color-primary)" />,
  },
  {
    id: 5,
    title: "تجربة قياس خاصة",
    description: "أجواء راقية وخصوصية تامة أثناء القياس.",
    icon: <Star className="w-6 h-6 text-(--color-primary)" />,
  },
  {
    id: 6,
    title: "أكثر من فرع",
    description: "فروع منتشرة لتصلي إلينا بكل سهولة.",
    icon: <Map className="w-6 h-6 text-(--color-primary)" />,
  },
];

export function Features() {
  return (
    <section id="why-us" className="py-16 md:py-24 flex flex-col items-center bg-(--color-background-alt) w-full scroll-mt-20">
      <div className="container 2xl:max-w-360 mx-auto px-6 lg:px-12 flex flex-col gap-10 md:gap-14">
        {/* Section Heading */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-3">
            <div className="w-8 h-px bg-(--color-primary)" />
            <span className="font-sans text-(--color-primary) uppercase text-lg md:text-xl text-center">
              لماذا نحن
            </span>
            <div className="w-8 h-px bg-(--color-primary)" />
          </div>
          <h2 className="font-serif font-semibold text-3xl md:text-5xl text-(--color-foreground) text-center">
            تجربة استثنائية تستحقينها
          </h2>
          <p className="font-sans text-sm md:text-base text-(--color-foreground-muted) text-center mt-2 px-4 md:px-0">
            نهتم بأدق التفاصيل لنمنحكِ إطلالة لا تُنسى.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="bg-white border border-(--color-border) rounded-3xl p-6 md:p-8 flex flex-col gap-4 md:gap-6 items-start hover:scale-105 md:hover:scale-105 transition-transform duration-500"
            >
              {/* Icon Container */}
              <div className="bg-[#f7efe3] w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center shrink-0">
                {feature.icon}
              </div>

              {/* Content */}
              <div className="flex flex-col gap-2 items-start w-full">
                <h3 className="font-serif font-semibold text-xl md:text-2xl text-(--color-foreground) text-right">
                  {feature.title}
                </h3>
                <p className="font-sans text-sm md:text-base text-(--color-foreground-muted) text-right">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
