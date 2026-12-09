import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/projetos`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/off-market`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/parcerias`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/recrutamento`, changeFrequency: "monthly", priority: 0.6 },
  ];
}
