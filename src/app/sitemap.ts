import type { MetadataRoute } from "next";
import { TREATMENTS } from "@/data/veridian";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://veridian-dental.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-01-15");

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: "monthly", priority: 1.0 },
    { url: `${SITE_URL}/treatments`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/cases`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/fees`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/clinicians`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/consultation`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/referrals`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/contact`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];

  const treatmentRoutes: MetadataRoute.Sitemap = TREATMENTS.map((t) => ({
    url: `${SITE_URL}/treatments/${t.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...treatmentRoutes];
}
