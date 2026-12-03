import type { Translation } from "@/locales/fr";
import { SectionHeading } from "./SectionHeading";
type AboutMeta = Translation["pages"]["about"];
type Pillar = Translation["pillars"][number];

export function VisionSection({ page, pillars }: { page: AboutMeta; pillars: Pillar[] }) {
  return (
    <section>
      <SectionHeading title={page.visionTitle} description={page.visionIntro} />
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {page.visionDetails.map((item, index) => {
          const pillar = pillars[index];
          return (
            <article key={`${item.letter}-${index}`} className="rounded-2xl border border-neutral-200 p-6 transition-colors hover:border-[#C5A46D] hover:bg-[#C5A46D]/10 sm:p-7">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#870D20] text-xl font-bold text-white">{item.letter}</span>
                <div>
                  <h3 className="text-lg font-bold text-neutral-950">{pillar?.title ?? `${page.visionTitle} ${index + 1}`}</h3>
                  <p className="mt-3 leading-7 text-neutral-600">{item.detail}</p>
                  {pillar?.references ? <p className="mt-4 border-t border-neutral-200 pt-3 text-sm font-medium text-[#870D20]">{pillar.references}</p> : null}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
