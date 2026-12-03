import type { Translation } from "@/locales/fr";
import { SectionHeading } from "./SectionHeading";
type AboutMeta = Translation["pages"]["about"];

export function CommandmentsSection({ page, commandments }: { page: AboutMeta; commandments: string[] }) {
  return (
    <section>
      <SectionHeading title={page.commandmentsIntro} />
      <ol className="mt-8 grid gap-3 sm:grid-cols-2">
        {commandments.map((commandment, index) => (
          <li key={`${index}-${commandment.slice(0, 20)}`} className="flex gap-4 rounded-xl border border-neutral-200 p-4 sm:p-5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-neutral-950 text-sm font-bold text-white">{index + 1}</span>
            <p className="self-center text-sm leading-6 text-neutral-700">{commandment}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
