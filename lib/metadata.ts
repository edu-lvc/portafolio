import type { Metadata } from "next";
import type { Locale } from "@/content/types";
import { getContent } from "@/lib/i18n";
import { site } from "@/lib/site";

export function buildMetadata(locale: Locale): Metadata {
  const t = getContent(locale);
  const path = `/${locale}`;
  const image = `/${locale}/opengraph-image`;

  return {
    metadataBase: new URL(site.url),
    title: t.meta.title,
    description: t.meta.description,
    keywords: t.meta.keywords,
    authors: [{ name: site.name, url: site.github }],
    creator: site.name,
    publisher: site.name,
    category: "technology",
    alternates: {
      canonical: path,
      languages: {
        en: "/en",
        es: "/es",
        "x-default": "/en",
      },
    },
    openGraph: {
      type: "profile",
      siteName: t.meta.title,
      title: t.meta.title,
      description: t.meta.description,
      url: path,
      locale: locale === "en" ? "en_US" : "es_ES",
      alternateLocale: locale === "en" ? ["es_ES"] : ["en_US"],
      firstName: "Eduardo Felipe",
      lastName: "Jurado",
      username: "edu-lvc",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: t.meta.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
      images: [{ url: image, alt: t.meta.ogAlt }],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}
