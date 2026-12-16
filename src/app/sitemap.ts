import type { MetadataRoute } from "next"
import { navigation, site } from "@/content/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", ...navigation.map((n) => n.href)]
  return routes.map((path) => ({
    url: new URL(path, site.url).toString(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }))
}
