import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/ChurchLayout";
import { LanguageInitializer } from "@/components/LanguageInitializer";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CEGLOV | Chapelle Évangélique Gloire et Victoire",
  description:
    "Découvrez la Chapelle Évangélique Gloire et Victoire, sa vision, ses ministères et les horaires de ses cultes à Abidjan et à Agboville.",
  openGraph: {
    title: "CEGLOV | Chapelle Évangélique Gloire et Victoire",
    description:
      "Découvrez la Chapelle Évangélique Gloire et Victoire, sa vision, ses ministères et les horaires de ses cultes à Abidjan et à Agboville.",
    type: "website",
    siteName: "CEGLOV",
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: "/favicon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${cormorantGaramond.variable} ${inter.variable}`}
    >
      <body className={inter.className}>
        <LanguageInitializer />
      <Header />
        {children}</body>
    </html>
  );
}