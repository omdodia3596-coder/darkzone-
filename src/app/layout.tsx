import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://darkzone.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "DARKZONE TECHNOLOGIES LTD. | Technology Equipment Trading",
    template: "%s | DARKZONE TECHNOLOGIES LTD.",
  },
  description:
    "Established in 2016. High-end technology equipment trading, procurement and structured valuation across India. Specializing in aerial systems, cinema cameras, optics, gimbals, and broadcast production hardware.",
  keywords: [
    "Darkzone Technologies",
    "technology equipment trading India",
    "drone trading",
    "cinema camera procurement",
    "pre-owned photography equipment",
    "enterprise drone valuation",
    "DJI enterprise trading",
  ],
  authors: [{ name: "DARKZONE TECHNOLOGIES LTD." }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#ffffff",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "DARKZONE TECHNOLOGIES LTD.",
      url: siteUrl,
      email: "darkzone.techn@gmail.com",
      foundingDate: "2016",
      description:
        "Pan India technology equipment trading company specializing in aerial systems, cinema cameras, optics, gimbals, and video production hardware.",
      areaServed: {
        "@type": "Country",
        name: "India",
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#service`,
      name: "DARKZONE Equipment Trading Desk",
      parentOrganization: {
        "@id": `${siteUrl}/#organization`,
      },
      serviceType: "Technology Equipment Trading & Valuation",
      areaServed: "IN",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full scroll-smooth`} data-scroll-behavior="smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-gray-900 selection:bg-gray-900 selection:text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
