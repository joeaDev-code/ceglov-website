import type { Translation } from "@/locales/fr";

type DepartmentsPageContent = Translation["pages"]["departments"];

export function DepartmentsHero({ page }: { page: DepartmentsPageContent }) {
  return (
    <section className="relative isolate overflow-hidden border-b border-[#870D20]/10 bg-white">
      <div aria-hidden="true" className="absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full border-[40px] border-[#870D20]/[0.06] sm:h-96 sm:w-96" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <nav aria-label={page.breadcrumb} className="mb-8 text-sm text-[#6F686B]">
          <a href="/" className="transition-colors hover:text-[#870D20]">Accueil</a>
          <span aria-hidden="true" className="mx-2 text-[#C5A46D]">/</span>
          <span className="text-[#870D20]">L’Église</span>
          <span aria-hidden="true" className="mx-2 text-[#C5A46D]">/</span>
          <span aria-current="page" className="font-medium text-[#242124]">{page.breadcrumb}</span>
        </nav>
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-[#870D20]">{page.eyebrow}</p>
        <h1 className="max-w-4xl font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#650817] sm:text-5xl lg:text-7xl">
          {page.title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-[#5B5558] sm:text-xl">{page.intro}</p>
        <div className="mt-8 h-1 w-20 rounded-full bg-[#C5A46D]" />
      </div>
    </section>
  );
}
