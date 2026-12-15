const COLLABORATORS = [
  {
    name: 'Grande International Hospital',
    country: 'Nepal',
    logo: '/images/collaborators/grande.png',
  },
  {
    name: 'Case Hospital',
    country: 'Uganda',
    logo: '/images/collaborators/case-hospital.png',
  },
  {
    name: 'ADK Hospital',
    country: 'Maldives',
    logo: '/images/collaborators/adk-hospital.png',
  },
  {
    name: 'SCC Medical Partner',
    country: 'Global Care',
    logo: '/images/collaborators/scc.png',
  },
  {
    name: 'A&K Global Health',
    country: 'International',
    logo: '/images/collaborators/ak-global.png',
  },
];

export function CollaboratorsSection() {
  return (
    <section className="w-full bg-white py-10 sm:py-12" aria-label="Our Collaborators">
      <div className="w-full px-4 sm:px-8 lg:px-12 space-y-6">
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
          Our Collaborators
        </h2>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {COLLABORATORS.map((partner) => (
            <div
              key={partner.name}
              className="flex flex-col items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-5 text-center hover:border-[#9B56B7]/50 transition-colors"
            >
              <div className="flex h-16 w-full items-center justify-center">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  loading="lazy"
                  className="max-h-14 max-w-full w-auto h-auto object-contain"
                />
              </div>

              <div className="space-y-0.5">
                <div className="text-xs sm:text-sm font-medium text-slate-800 leading-snug">
                  {partner.name}
                </div>
                <div className="text-[11px] font-medium text-[#9B56B7]">{partner.country}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
