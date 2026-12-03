type Department = {
  id: string;
  name: string;
  description: string;
  points: string[];
  note: string;
};

export function DepartmentsGrid({
  departments,
  pointsTitle,
}: {
  departments: Department[];
  pointsTitle: string;
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {departments.map((department, index) => (
        <article key={department.id} className="group rounded-2xl border border-[#242124]/10 bg-white p-6 transition duration-200 hover:border-[#870D20]/35 hover:shadow-[0_14px_35px_rgba(101,8,23,0.08)] sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            <span className="font-serif text-3xl text-[#870D20]/30 transition-colors group-hover:text-[#870D20]">{String(index + 1).padStart(2, "0")}</span>
            <span aria-hidden="true" className="h-px w-12 bg-[#C5A46D] transition-all group-hover:w-16" />
          </div>
          <h3 className="font-serif text-2xl font-semibold leading-snug text-[#650817]">{department.name}</h3>
          <p className="mt-3 text-sm leading-7 text-[#5B5558]">{department.description}</p>
          {department.points.length > 0 && (
            <div className="mt-6 border-t border-[#242124]/10 pt-5">
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#870D20]">{pointsTitle}</h4>
              <ul className="mt-3 space-y-3">
                {department.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-6 text-[#4F494C]">
                    <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5A46D]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {department.note.trim() !== "" && <p className="mt-5 border-l-2 border-[#C5A46D] pl-4 text-sm italic leading-6 text-[#6F686B]">{department.note}</p>}
        </article>
      ))}
    </div>
  );
}
