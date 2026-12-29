import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Wedding Dresses | فساتين الزفاف والسواريه",
    short_name: "WeddingDresses",
    description:
      "اكتشفي فستان أحلامكِ معنا. نقدم مجموعة راقية من فساتين السواريه والزفاف والتفصيل بأدق التفاصيل وأجود الخامات.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#b89047",
    icons: [
      {
        src: "/icon.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/brand-logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
