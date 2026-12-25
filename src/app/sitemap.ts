import type { MetadataRoute } from "next";
import { projects, site } from "@/content";
import { posts } from "@/lib/posts";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/work/",
    ...projects.map((p) => `/work/${p.slug}/`),
    "/writing/",
    ...posts.map((p) => `/writing/${p.slug}/`),
    "/cv/",
  ];
  return paths.map((path) => ({ url: new URL(path, site.url).href }));
}
