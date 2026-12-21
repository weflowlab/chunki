import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { getNotices } from "@/lib/data";
import { SITE } from "@/lib/site";

const STATIC_PATHS = [
  "/",
  "/about",
  "/about/certificates",
  "/about/location",
  "/products",
  "/projects",
  "/courts",
  "/notices",
  "/downloads",
  "/contact",
  "/privacy",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const notices = await getNotices();
  return [
    ...STATIC_PATHS.map((path) => ({ url: new URL(path, SITE.url).href })),
    ...products.map((p) => ({ url: new URL(`/products/${p.slug}`, SITE.url).href })),
    ...notices.map((n) => ({ url: new URL(`/notices/${n.id}`, SITE.url).href, lastModified: n.createdAt })),
  ];
}
