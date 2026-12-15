import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DONORS_LIST } from '../data/donors';

export function DonorMarquee() {
  const loopItems = [...DONORS_LIST, ...DONORS_LIST];

  return (
    <section
      className="w-full bg-white py-8 sm:py-10 overflow-hidden"
      aria-label="Esteemed Donors"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
          Our Esteemed Donors &amp; Supporters
        </h2>

        <Link
          to="/donate"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9B56B7] hover:underline shrink-0"
        >
          <span>View All {DONORS_LIST.length} Donors &amp; Donate</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Smooth Continuous Horizontal Auto-Scrolling Donor Pills */}
      <div className="relative w-full overflow-hidden">
        <div className="animate-donor-marquee items-center gap-3 py-1">
          {loopItems.map((donor, idx) => (
            <div
              key={`${donor.name}-${idx}`}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#9B56B7]/30 bg-white px-5 py-2 shrink-0 hover:border-[#9B56B7] hover:bg-[#F7EFFB] transition-colors"
            >
              <span className="h-2 w-2 rounded-full bg-[#9B56B7] shrink-0" aria-hidden="true" />
              <span className="text-sm font-medium text-slate-800 whitespace-nowrap">
                {donor.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
