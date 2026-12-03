import type { Translation } from "@/locales/fr";
import { SectionHeading } from "./SectionHeading";
type AboutMeta = Translation["pages"]["about"];

export function ChurchIdentity({ page }: { page: AboutMeta }) {
  return (
    <section aria-labelledby="church-identity-title">
      <SectionHeading title={page.identityTitle} />
      <dl className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {page.identity.map((item) => (
          <div key={item.label} className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 sm:p-6">
            <dt className="text-xs font-bold uppercase tracking-[0.14em] text-neutral-500">{item.label}</dt>
            <dd className="mt-2 text-base font-semibold leading-7 text-neutral-900">{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
