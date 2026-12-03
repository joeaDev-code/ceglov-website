import type { Translation } from "@/locales/fr";
import { DepartmentsHero } from "./DepartmentsHero";
import { DepartmentsGrid } from "./DepartmentsGrid";
import { DepartmentsCallToAction } from "./DepartmentsCallToAction";

export function DepartmentsPage({ t }: { t: Translation }) {
  const page = t.pages.departments;

  return (
    <main id="main-content" className="min-h-screen bg-white text-[#242124]">
      <DepartmentsHero page={page} />
      <section className="bg-[#F7F4F0] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-3xl sm:mb-14">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#870D20]">
              {page.pointsTitle}
            </p>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#650817] sm:text-4xl">
              {page.title}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[#5B5558] sm:text-lg">
              {page.intro}
            </p>
          </div>
          <DepartmentsGrid departments={page.items} pointsTitle={page.pointsTitle} />
        </div>
      </section>
      <DepartmentsCallToAction page={page} />
    </main>
  );
}
