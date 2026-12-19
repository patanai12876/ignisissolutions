import type { Metadata } from "next";
import { site } from "@/data/site";

export const siteOrigin = new URL(site.url).origin;

export function siteUrl(path = "/") {
  return new URL(path, siteOrigin).toString();
}

export function pageSeo(path: string, title: string, description: string): Metadata {
  const fullTitle = title + " | " + site.name;
  const url = siteUrl(path);
  const image = siteUrl("/opengraph-image");
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_PK",
      siteName: site.name,
      title: fullTitle,
      description,
      url,
      images: [{ url: image, width: 1200, height: 630, alt: site.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": siteUrl("/#organization"),
  name: site.name,
  url: siteUrl(),
  logo: siteUrl("/brand/navbar%20logo.png"),
  description: site.description,
  email: site.email,
  telephone: site.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "280 N Block, Model Town",
    addressLocality: "Lahore",
    addressRegion: "Punjab",
    postalCode: "54700",
    addressCountry: "PK",
  },
  sameAs: site.socials.map(({ url }) => url),
};
