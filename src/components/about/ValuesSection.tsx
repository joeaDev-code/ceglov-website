import { SectionHeading } from "./SectionHeading";
type Value = { title: string; description: string };

export function ValuesSection({ title, description, values }: { title: string; description: string; values: Value[] }) {
  return (
    <section>
      <SectionHeading title={title} description={description} />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {values.map((value, index) => (
          <article key={value.title} className="rounded-2xl bg-neutral-50 p-6 ring-1 ring-neutral-200/80">
            <span className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#C5A46D]/25 text-sm font-bold text-[#870D20]">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="text-lg font-bold text-neutral-950">{value.title}</h3>
            <p className="mt-3 text-sm leading-7 text-neutral-600">{value.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
