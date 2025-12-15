import type { Metadata } from "next";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://sobrancelhas.exemplo.br";

const siteName = "Clínica de Transplante de Sobrancelhas";
const city = "Goiânia";

const defaultTitle = `Transplante de Sobrancelhas em ${city} | ${siteName}`;
const defaultDescription =
  "Transplante de sobrancelhas definitivo em Goiânia, com fios naturais, desenho personalizado e técnica minimamente invasiva.";

export const marketingMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: defaultTitle,
  description: defaultDescription,
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName,
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Resultado natural de transplante de sobrancelhas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/og-image.jpg"],
  },
};

export function getLocalBusinessJsonLd() {
  const telephone = process.env.NEXT_PUBLIC_CLINIC_PHONE ?? "+55-62-0000-0000";
  const name = siteName;
  const url = siteUrl;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name,
    url,
    image: `${url}/og-image.jpg`,
    telephone,
    priceRange: "$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rua Exemplo, 123",
      addressLocality: city,
      addressRegion: "GO",
      postalCode: "74000-000",
      addressCountry: "BR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -16.6869,
      longitude: -49.2648,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],
        opens: "09:00",
        closes: "19:00",
      },
    ],
    sameAs: [
      "https://www.instagram.com/",
      "https://www.facebook.com/",
      "https://g.page/",
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "120",
    },
    areaServed: {
      "@type": "City",
      name: city,
    },
  };

  return JSON.stringify(jsonLd);
}


