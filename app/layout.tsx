import type { Metadata } from "next";
import { Barlow, Archivo } from "next/font/google";
import "./globals.css";

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://evercrest.estates"),
  title: {
    default: "Evercrest Estates — Homes Unlike Anything Else",
    template: "%s · Evercrest Estates",
  },
  description:
    "Evercrest Estates designs and delivers one-of-a-kind private residences from a blank page — no templates, no repeated floorplans, no shortcuts.",
  keywords: [
    "luxury real estate",
    "bespoke homes",
    "private residences",
    "custom estates",
    "architectural design",
    "Evercrest Estates",
  ],
  authors: [{ name: "Evercrest Estates" }],
  creator: "Evercrest Estates",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Evercrest Estates",
    title: "Evercrest Estates — Homes Unlike Anything Else",
    description:
      "One-of-a-kind private residences, designed and delivered start to finish.",
    url: "/",
    locale: "en_US",
    images: [
      {
        url: "/properties/listing-1.jpg",
        width: 1200,
        height: 1500,
        alt: "A modern Evercrest Estates residence",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Evercrest Estates — Homes Unlike Anything Else",
    description:
      "One-of-a-kind private residences, designed and delivered start to finish.",
    images: ["/properties/listing-1.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${barlow.variable} ${archivo.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white">{children}</body>
    </html>
  );
}
