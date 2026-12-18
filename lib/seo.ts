import type { Metadata } from "next";
import { brand, phone } from "./business";
import { services } from "./content";

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const baseUrl = process.env.SITE_URL || (productionHost ? `https://${productionHost}` : "http://localhost:3000");
export const siteUrl = new URL(baseUrl).origin;

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
}

export function pageMeta({
  title,
  description,
  path,
  image = "/images/handyman.webp",
  type = "website",
}: PageMetaOptions): Metadata {
  const url = new URL(path.endsWith("/") ? path : `${path}/`, siteUrl).href;
  const images = [new URL(image, siteUrl).href];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type, url, siteName: brand, locale: "en_US", title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export const businessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${siteUrl}/#business`,
  name: brand,
  url: `${siteUrl}/`,
  telephone: phone,
  image: `${siteUrl}/images/handyman.webp`,
  areaServed: { "@type": "City", name: "Cleveland, Ohio" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Handyman services",
    itemListElement: services.map(({ slug, title, summary }) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: title,
        description: summary,
        url: `${siteUrl}/services/${slug}/`,
      },
    })),
  },
};
