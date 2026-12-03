import type { Translation } from "@/locales/fr";
type AboutMeta = Translation["pages"]["about"];

export function MissionSection({ page }: { page: AboutMeta }) {
  return (
    <section className="overflow-hidden rounded-3xl border border-[#870D20]/15 bg-[#F7F4F0] px-6 py-10 text-[#242124] sm:px-10 sm:py-14 lg:px-14">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#870D20]">{page.missionTitle}</p>
      <p className="mt-5 max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">“{page.mission}”</p>
      <div aria-hidden="true" className="mt-8 h-1 w-20 rounded-full bg-[#870D20]" />
    </section>
  );
}
