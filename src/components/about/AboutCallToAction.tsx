import Link from "next/link";
import type { Translation } from "@/locales/fr";
type AboutMeta = Translation["pages"]["about"];

export function AboutCallToAction({ page }: { page: AboutMeta }) {
  return (
    <section className="rounded-3xl border border-neutral-200 bg-neutral-50 px-6 py-10 sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
      <div className="max-w-2xl">
        <h2 className="text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">{page.ctaTitle}</h2>
        <p className="mt-4 leading-7 text-neutral-600">{page.ctaDescription}</p>
      </div>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
        <Link href="/programme" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#870D20] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#870D20]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#870D20] focus-visible:ring-offset-2">{page.ctaPrimary}</Link>
        <Link href="/departements" className="inline-flex min-h-12 items-center justify-center rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-semibold text-neutral-900 transition hover:border-[#870D20] hover:text-[#870D20] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#870D20] focus-visible:ring-offset-2">{page.ctaSecondary}</Link>
      </div>
    </section>
  );
}
