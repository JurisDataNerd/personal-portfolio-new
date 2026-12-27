import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = site.url.replace(/\/$/, "");

  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
      images: [`${baseUrl}${site.portrait.src}`],
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
      images: site.projects.items.map((item) => `${baseUrl}${item.image}`),
    },
  ];

  site.projects.items.forEach((item) => {
    routes.push({
      url: `${baseUrl}${item.href}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
      images: [
        `${baseUrl}${item.image}`,
        ...item.gallery.map((img) => `${baseUrl}${img}`),
      ],
    });
  });

  return routes;
}
