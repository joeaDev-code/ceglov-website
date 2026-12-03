export function SectionHeading({ title, description, eyebrow }: { title: string; description?: string; eyebrow?: string }) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#870D20]">{eyebrow}</p> : null}
      <h2 className="text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">{title}</h2>
      {description ? <p className="mt-4 leading-7 text-neutral-600">{description}</p> : null}
    </div>
  );
}
