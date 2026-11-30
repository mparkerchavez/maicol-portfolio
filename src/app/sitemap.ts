import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/case-studies";
import { siteUrl } from "@/content/seo";

export default function sitemap(): MetadataRoute.Sitemap {
    return [{ url: siteUrl }, ...caseStudies.map((c) => ({ url: `${siteUrl}/${c.slug}` }))];
}
