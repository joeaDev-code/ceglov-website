import Link from "next/link";
import type { Translation } from "@/locales/fr";

type DepartmentsPageContent = Translation["pages"]["departments"];

export function DepartmentsCallToAction({ page }: { page: DepartmentsPageContent }) {
  return (
    <section className="bg-white px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-2xl border border-[#870D20]/15 bg-[#F7F4F0] p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-12">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl font-semibold leading-tight text-[#650817] sm:text-4xl">{page.ctaTitle}</h2>
          <p className="mt-4 leading-7 text-[#5B5558]">{page.ctaDescription}</p>
        </div>
        <Link href="/programme" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-md bg-[#870D20] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#650817] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#870D20] focus-visible:ring-offset-2">
          {page.ctaLabel}
        </Link>
      </div>
    </section>
  );
}
