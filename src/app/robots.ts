import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/seo";

/** Open to every crawler, AI crawlers included. Design explorations stay out. */
export default function robots(): MetadataRoute.Robots {
    return {
        rules: { userAgent: "*", allow: "/", disallow: ["/explore", "/md/"] },
        sitemap: `${siteUrl}/sitemap.xml`,
    };
}
