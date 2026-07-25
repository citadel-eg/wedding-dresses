import { BranchPage } from "@/components/branches/BranchPage";

export const metadata = {
  title: "سواريه | Wedding Dresses",
  description: "فساتين سواريه مميزة تناسب جميع مناسباتك.",
};

import { soireeBranches } from "@/data/branches";

export default async function SoireeBranchesPage(props: {
  searchParams?: Promise<{ location?: string }>;
}) {
  const searchParams = await props.searchParams;
  const location = searchParams?.location;

  const branches = [...soireeBranches];
  if (location) {
    branches.sort((a, b) => {
      if (a.city === location && b.city !== location) return -1;
      if (a.city !== location && b.city === location) return 1;
      return 0;
    });
  }

  return (
    <BranchPage
      heroTag="Soirée & Second Look"
      heroTitle="سواريه والسكندلوك"
      heroDescription="فساتين سواريه مميزة تناسب جميع مناسباتك."
      heroImage="/images/branches/1.webp"
      socialLinks={{
        instagram:
          "https://www.instagram.com/wedding_dresses_soiree?igsh=MW1tN2dmeTFqdmg5Zg%3D%3D&utm_source=qr",
        facebook: "https://www.facebook.com/share/195wREEs3Q/?mibextid=wwXIfr",
        tiktok:
          "https://www.tiktok.com/@wedding_dresses_soire?_r=1&_t=ZS-983dN3A99a0",
        whatsapp: "http://wa.me/201039304444",
      }}
      sectionTag="الفروع المتاحة"
      sectionTitle="سواريه والسكندلوك"
      sectionDescription="اعثري على أقرب فرع إليكِ وتواصلي معه مباشرةً."
      branches={branches}
      searchLocation={location}
    />
  );
}
