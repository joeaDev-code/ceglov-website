import type { Metadata } from "next";
import { fr } from "@/locales/fr";
import { AboutPageClient } from "@/components/about/AboutPageClient";

export const metadata: Metadata = {
  title: fr.pages.about.metaTitle,
  description: fr.pages.about.metaDescription,
};

export default function AProposPage() {
  return <AboutPageClient />;
}
