import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/sv-admin",
    },
    sitemap: "https://sri-vijay-digital-marketing.vercel.app/sitemap.xml",
  };
}
