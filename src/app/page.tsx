import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Categories } from "@/components/home/Categories";
import { Features } from "@/components/home/Features";
import { Contact } from "@/components/home/Contact";

export const metadata: Metadata = {
  title: "Wedding Dresses | الصفحة الرئيسية",
  description: "اكتشفي فستان أحلامكِ معنا. نقدم مجموعة راقية من فساتين السواريه والزفاف والتفصيل.",
  openGraph: {
    title: "Wedding Dresses | فساتين زفاف وسواريه",
    description: "اكتشفي فستان أحلامكِ معنا. نقدم مجموعة راقية من فساتين السواريه والزفاف والتفصيل.",
    locale: "ar_SA",
    type: "website",
  },
};

export default function Home() {
  return (
    <div className="flex-1 flex flex-col items-center">
      <Hero />
      <Categories />
      <Features />
      <Contact />
    </div>
  );
}
