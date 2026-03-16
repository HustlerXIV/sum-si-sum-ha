import type { Metadata } from "next";

export type SeoInput = {
  locale: "th" | "en";
  path: string;
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
};

const APP_NAME = "Sum-Si-Sum-Ha";
const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export function getBaseUrl() {
  return new URL(BASE_URL);
}

export function buildMetadata({
  locale,
  path,
  title,
  description,
  keywords = [],
  image = "/og/default-og.jpg",
}: SeoInput): Metadata {
  const baseUrl = getBaseUrl();
  const canonical = new URL(path, baseUrl).toString();

  const otherLocale = locale === "th" ? "en" : "th";
  const otherPath = path.replace(`/${locale}`, `/${otherLocale}`);

  const languages: Record<string, string> = {
    [locale]: canonical,
    [otherLocale]: new URL(otherPath, baseUrl).toString(),
    "x-default": new URL(
      `/${locale === "th" ? "th" : "en"}`,
      baseUrl,
    ).toString(),
  };

  return {
    metadataBase: baseUrl,
    title,
    description,
    keywords,
    applicationName: APP_NAME,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      type: "website",
      locale: locale === "th" ? "th_TH" : "en_US",
      url: canonical,
      siteName: APP_NAME,
      title,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
    category: "utilities",
  };
}
