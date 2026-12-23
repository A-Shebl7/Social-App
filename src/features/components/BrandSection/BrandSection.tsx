const stats = [
  { value: "2012", label: "Founded" },
  { value: "40K+", label: "Graduates" },
  { value: "50+", label: "Partner Companies" },
  { value: "5", label: "Branches" },
  { value: "20", label: "Diplomas Available" },
];

export default function BrandSection() {
  return (
    <div className="w-full">
      <h1 className="text-6xl font-extrabold text-[#00298d]">Route Posts</h1>
      <p className="mt-4 text-2xl text-slate-800">
        Connect with friends and the world around you on Route Posts.
      </p>

      <div className="mt-8 rounded-3xl border border-indigo-100 bg-white/70 p-5 shadow-sm">
        <p className="text-xs font-bold tracking-[0.2em] text-[#00298d]">
          ABOUT ROUTE ACADEMY
        </p>
        <h2 className="mt-2 text-lg font-bold text-slate-900">
          Egypt's Leading IT Training Center Since 2012
        </h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          Route Academy is the premier IT training center in Egypt, established
          in 2012. We specialize in delivering high-quality training courses in
          programming, web development, and application development. We've
          identified the unique challenges people may face when learning new
          technology and made efforts to overcome them.
        </p>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-indigo-100 bg-blue-50/60 px-3 py-2"
            >
              <p className="font-bold text-[#00298d]">{s.value}</p>
              <p className="text-[11px] font-semibold uppercase text-slate-600">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}