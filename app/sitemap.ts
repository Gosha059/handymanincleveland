import type { MetadataRoute } from "next";
import { posts, services } from "../lib/content";
import { siteUrl } from "../lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services/",
    "/prices/",
    ...services.map(({ slug }) => `/services/${slug}/`),
    "/contact/",
    "/blog/",
    ...posts.map(({ slug }) => `/blog/${slug}/`),
  ];
  return paths.map((path) => ({ url: siteUrl + path }));
}
