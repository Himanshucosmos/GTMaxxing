import type { MetadataRoute } from "next";
import { CURRICULUM } from "@/data/curriculum";
import { GLOSSARY } from "@/data/glossary";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://gtmaxxing.org";
const LAST_MOD = new Date("2026-12-28T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/curriculum",
    "/faq",
    "/tools",
    "/tools/funnel-calculator",
    "/tools/email-linter",
    "/tools/infra-calculator",
    "/tools/metric-diagnoser",
    "/tools/stack-picker",
    "/vault",
    "/projects",
    "/prompts",
    "/glossary",
    "/certificate",
    "/sponsors",
    "/changelog",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: LAST_MOD,
    changeFrequency:
      route === "/vault" || route === "/projects" || route === "/faq" ? "weekly" : "monthly",
    priority:
      route === ""
        ? 1.0
        : route === "/curriculum" || route === "/tools" || route === "/faq"
          ? 0.9
          : 0.8,
  }));

  const moduleEntries: MetadataRoute.Sitemap = CURRICULUM.map((mod) => ({
    url: `${BASE_URL}/learn/${mod.slug}`,
    lastModified: LAST_MOD,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const glossaryEntries: MetadataRoute.Sitemap = GLOSSARY.map((term) => ({
    url: `${BASE_URL}/glossary/${term.id}`,
    lastModified: LAST_MOD,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticEntries, ...moduleEntries, ...glossaryEntries];
}
