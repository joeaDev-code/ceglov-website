import { SectionHeading } from "./SectionHeading";
type FaithItem = { title: string; description: string };

export function FaithSection({ title, description, faith }: { title: string; description: string; faith: FaithItem[] }) {
  return (
    <section>
      <SectionHeading title={title} description={description} />
      <div className="mt-8 divide-y divide-neutral-200 rounded-2xl border border-neutral-200">
        {faith.map((item, index) => (
          <details key={item.title} className="group p-5 sm:p-6" open={index === 0}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-neutral-950 marker:content-none">
              <span>{item.title}</span>
              <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-lg transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="max-w-4xl pt-4 leading-7 text-neutral-600">{item.description}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
