import type { MetadataRoute } from "next";
import { servicePages } from "@/data/service-pages";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/about", "/services", "/work", "/contact", "/privacy-policy", "/terms"];
  const services = Object.values(servicePages).map(({ slug }) => "/services/" + slug);
  return [...pages, ...services].map((path) => ({ url: siteUrl(path) }));
}
