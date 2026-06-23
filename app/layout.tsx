import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const siteUrl = "https://pawsandtails.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Paws & Tails Chennai | Premium Pet Shop – Puppies, Kittens, Birds & Fish",
    template: "%s | Paws & Tails Chennai",
  },
  description:
    "Chennai's most trusted pet marketplace. Find vet-checked puppies, healthy kittens, exotic birds, and aquarium fish from caring breeders. Visit Paws & Tails for your perfect companion.",
  keywords: [
    "pet shop chennai",
    "puppies in chennai",
    "kittens in chennai",
    "birds for sale chennai",
    "aquarium fish chennai",
    "pet store chennai",
    "buy puppies chennai",
    "persian cat chennai",
    "golden retriever chennai",
    "vet checked pets chennai",
  ],
  authors: [{ name: "Paws & Tails Chennai" }],
  creator: "Paws & Tails Chennai",
  publisher: "Paws & Tails Chennai",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Paws & Tails Chennai",
    title: "Paws & Tails Chennai | Premium Pet Shop – Puppies, Kittens, Birds & Fish",
    description:
      "Chennai's most trusted pet marketplace. Vet-checked puppies, kittens, exotic birds and aquarium fish from caring breeders.",
    images: [
      {
        url: `${siteUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Paws & Tails Chennai – Premium Pet Marketplace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Paws & Tails Chennai | Premium Pet Shop",
    description:
      "Chennai's most trusted pet marketplace. Vet-checked puppies, kittens, exotic birds and aquarium fish.",
    images: [`${siteUrl}/og-image.jpg`],
    creator: "@pawsandtailschn",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "PetStore",
  name: "Paws & Tails Chennai",
  description:
    "Chennai's premium pet marketplace offering vet-checked puppies, kittens, exotic birds, and aquarium fish.",
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  image: `${siteUrl}/og-image.jpg`,
  telephone: "+91-98765-43210",
  email: "hello@pawsandtails.in",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Chennai",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    postalCode: "600001",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "13.0827",
    longitude: "80.2707",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "11:00",
      closes: "18:00",
    },
  ],
  priceRange: "₹₹",
  currenciesAccepted: "INR",
  paymentAccepted: "Cash, Credit Card, UPI",
  areaServed: {
    "@type": "City",
    name: "Chennai",
  },
  sameAs: ["https://www.instagram.com/pawsandtailschennai"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="theme-color" content="#FFA600" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-[#FAFAED] text-[#111111] antialiased">
        {children}
      </body>
    </html>
  );
}
