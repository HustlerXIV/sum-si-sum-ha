import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  const routes = [
    "/th",
    "/th/wheel",
    "/th/number",
    "/th/drink-wheel",
    "/en",
    "/en/wheel",
    "/en/number",
    "/en/drink-wheel",
  ];

  const now = new Date();

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: route === "/th" || route === "/en" ? 1 : 0.8,
  }));
}
