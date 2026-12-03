import type { Translation } from "@/locales/fr";
import { SectionHeading } from "./SectionHeading";
type AboutMeta = Translation["pages"]["about"];

export function ChurchPresentation({ page }: { page: AboutMeta }) {
  return (
    <section className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <div>
        <SectionHeading title={page.presentationTitle} />
        <div aria-hidden="true" className="mt-6 h-1 w-16 rounded-full bg-[#C5A46D]" />
      </div>
      <div className="space-y-5 text-base leading-8 text-neutral-700">
        {page.presentation.map((paragraph, index) => <p key={`${index}-${paragraph.slice(0, 24)}`}>{paragraph}</p>)}
      </div>
    </section>
  );
}
