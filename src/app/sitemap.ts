import type { MetadataRoute } from "next";
import { projects, site } from "@/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...projects.map((p) => `/work/${p.slug}/`)].map((path) => ({ url: new URL(path, site.url).href }));
}
