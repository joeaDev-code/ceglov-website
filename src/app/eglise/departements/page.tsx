import type { Metadata } from "next";
import { fr } from "@/locales/fr";
import { DepartmentsPageClient } from "@/components/departments/DepartmentsPageClient";

export const metadata: Metadata = {
  title: fr.pages.departments.metaTitle,
  description: fr.pages.departments.metaDescription,
};

export default function DepartementsRoute() {
  return <DepartmentsPageClient />;
}
