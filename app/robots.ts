
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin/",
        "/api/",
        "/aulavirtual/",
      ],
    },
    sitemap: "https://academia-menteabierta.com/sitemap.xml",
    host: "https://academia-menteabierta.com",
  };
}
