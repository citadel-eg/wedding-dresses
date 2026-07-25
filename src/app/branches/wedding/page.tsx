import { BranchPage } from "@/components/branches/BranchPage";

export const metadata = {
  title: "فساتين زفاف | Wedding Dresses",
  description: "أحدث صيحات فساتين الزفاف بأفضل الخامات.",
};

import { weddingBranches } from "@/data/branches";

export default async function WeddingBranchesPage(props: {
  searchParams?: Promise<{ location?: string }>;
}) {
  const searchParams = await props.searchParams;
  const location = searchParams?.location;

  const branches = [...weddingBranches];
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
      heroTitle="فروع الزفاف"
      heroDescription="أحدث صيحات فساتين الزفاف بأفضل الخامات."
      heroImage="/images/branches/2.webp"
      socialLinks={{
        instagram:
          "https://www.instagram.com/mohamed_emara.official?igsh=MWRyZ3BmbWhvN3d2MQ==",
        facebook: "https://www.facebook.com/share/19ew9j8G9Z/?mibextid=wwXIfr",
        tiktok:
          "https://www.tiktok.com/@wedding_dresses_bridal?_r=1&_t=ZS-983daF6jU4C",
      }}
      sectionTag="الفروع المتاحة"
      sectionTitle="فساتين زفاف"
      sectionDescription="اعثري على أقرب فرع فساتين زفاف إليكِ وتواصلي معه مباشرةً."
      branches={branches}
      searchLocation={location}
    />
  );
}
