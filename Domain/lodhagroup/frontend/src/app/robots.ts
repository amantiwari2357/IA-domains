import type { MetadataRoute } from "next";
import AppInfo from "@/utils/web-meta";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            disallow: ["/api/"],
        },
        sitemap: `${AppInfo.mainUrl}/sitemap.xml`,
    };
}
