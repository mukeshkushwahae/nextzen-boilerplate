import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://yourdomain.com";
  const today = new Date().toISOString().split("T")[0];

  return [
    {
      url: `${siteUrl}/`,
      lastModified: today,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${siteUrl}/about-us/`,
      lastModified: today,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}/contact-us/`,
      lastModified: today,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}/cookie-policy/`,
      lastModified: today,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${siteUrl}/terms-of-service/`,
      lastModified: today,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${siteUrl}/privacy-policy/`,
      lastModified: today,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${siteUrl}/disclaimer/`,
      lastModified: today,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${siteUrl}/dmca-policy/`,
      lastModified: today,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];
}