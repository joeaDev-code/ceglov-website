import type { Translation } from "@/locales/fr";
type AboutMeta = Translation["pages"]["about"];

export function AboutHero({ page, churchLabel }: { page: AboutMeta; churchLabel: string }) {
  return (
    <section aria-labelledby="about-page-title" className="relative isolate overflow-hidden bg-neutral-950 text-white">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#870D20]/40 via-neutral-950 to-neutral-950" />
      <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10 sm:h-96 sm:w-96" />
      <div aria-hidden="true" className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-white/10 sm:h-64 sm:w-64" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        <nav aria-label={churchLabel} className="mb-8 text-sm text-neutral-300">
          <ol className="flex flex-wrap items-center gap-2">
            <li>{churchLabel}</li><li aria-hidden="true">/</li><li className="text-white">{page.breadcrumb}</li>
          </ol>
        </nav>
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-[#C5A46D]">{page.eyebrow}</p>
        <h1 id="about-page-title" className="max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">{page.title}</h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-neutral-300 sm:text-lg">{page.intro}</p>
        <div aria-hidden="true" className="mt-8 h-1 w-20 rounded-full bg-[#C5A46D]" />
      </div>
    </section>
  );
}
