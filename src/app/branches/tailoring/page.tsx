import { BranchPage } from "@/components/branches/BranchPage";

export const metadata = {
  title: "فروع تفصيل | Wedding Dresses",
  description: "خدمة تفصيل خاصة على مقاسكِ بأدق التفاصيل وأجود الخامات.",
};

import { tailoringBranches } from "@/data/branches";

export default async function TailoringBranchesPage(props: {
  searchParams?: Promise<{ location?: string }>;
}) {
  const searchParams = await props.searchParams;
  const location = searchParams?.location;

  const branches = [...tailoringBranches];
  if (location) {
    branches.sort((a, b) => {
      if (a.city === location && b.city !== location) return -1;
      if (a.city !== location && b.city === location) return 1;
      return 0;
    });
  }

  return (
    <BranchPage
      heroTag="Wedding Dresses"
      heroTitle="تفصيل"
      heroDescription="خدمة تفصيل خاصة على مقاسكِ بأدق التفاصيل وأجود الخامات."
      heroImage="/images/branches/3.webp"
      socialLinks={{
        instagram:
          "https://www.instagram.com/nada_salah_couture?igsh=MXFrbDhuYWw5OXh3YQ==",
        facebook: "https://www.facebook.com/share/1K4JqgApgt/?mibextid=wwXIfr",
        tiktok:
          "https://www.tiktok.com/@nada_salah_eissa?_r=1&_t=ZS-983dliTC4qz",
        whatsapp: "http://wa.me/201005152373",
      }}
      sectionTag="الفروع المتاحة"
      sectionTitle="التفصيل"
      sectionDescription="اعثري على أقرب فرع تفصيل إليكِ وتواصلي معه مباشرةً."
      branches={branches}
      searchLocation={location}
    />
  );
}
