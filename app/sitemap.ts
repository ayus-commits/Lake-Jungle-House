import type { MetadataRoute } from "next";

const routes = ["", "/rooms", "/dining", "/experiences", "/attractions", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `https://lakejunglehouse.com${route}`,
    lastModified: new Date("2026-06-09"),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8
  }));
}
