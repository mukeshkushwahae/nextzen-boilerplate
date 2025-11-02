import type { Metadata, Viewport } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://yourdomain.com";

export const defaultSEO = {
  title: "NextZen Boilerplate – Performance Meets Simplicity",
  description:
    "A clean and modern starter template built with Next.js 15+, Tailwind CSS v4+ and TypeScript. It is fully SEO-ready, performance-optimized and easy to customize.",
  keywords: [
    "nextjs",
    "tailwindcss",
    "typescript",
    "starter",
    "boilerplate",
    "nextjs-boilerplate",
    "seo",
    "frontend",
    "react"
  ],
  siteName: "NextZen Boilerplate",
  twitterHandle: "@yourtwitter",
  image: `${siteUrl}/images/og-image.jpg`,
};

export function getPageSEO({
  title,
  description,
  path = "",
  image,
  robots,
}: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  robots?: {
    index?: boolean;
    follow?: boolean;
    googleBot?: {
      index?: boolean;
      follow?: boolean;
    };
  };
}): Metadata {
  const pageTitle = title
    ? `${title} - ${defaultSEO.siteName}`
    : defaultSEO.title;
  const pageDescription = description || defaultSEO.description;
  const pageUrl = `${siteUrl}${path}`;
  const pageImage = image || defaultSEO.image;

  return {
    title: pageTitle,
    description: pageDescription,
    applicationName: defaultSEO.siteName,
    generator: "Next.js",
    keywords: defaultSEO.keywords,
    authors: [
      {
        name: "Mukesh Kushwaha",
        url: "https://github.com/mukeshkushwahae",
      },
    ],
    creator: "Mukesh Kushwaha",
    icons: {
      shortcut: "/assets/images/favicon.ico",
      icon: [
        { url: "/assets/images/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/assets/images/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      ],
      apple: "/assets/images/apple-touch-icon.png",
    },
    robots: robots ?? {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
    category: "tools",
    verification: {
      google: "your_google_site_verification_code", // Replace with your Google verification code
      yandex: "your_yandex_site_verification_code", // Replace with Yandex verification code
      yahoo: "your_yahoo_site_verification_code", // Replace with Yahoo verification code
      other: {
        bing: "your_bing_site_verification_code", // Replace with Bing verification code
      },
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: pageUrl,
      siteName: defaultSEO.siteName,
      title: pageTitle,
      description: pageDescription,
      images: [
        {
          url: pageImage,
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: defaultSEO.twitterHandle,
      creator: defaultSEO.twitterHandle,
      title: pageTitle,
      description: pageDescription,
      images: [pageImage],
    },
    alternates: {
      canonical: pageUrl,
    },
  };
};

export function getDefaultViewport(): Viewport {
  return {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    themeColor: "#10b981",
  };
}