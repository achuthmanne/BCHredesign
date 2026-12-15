import { useState } from 'react';
import { Heart, CheckCircle2, Phone } from 'lucide-react';
import { DONORS_LIST, type DonorEntry } from '../data/donors';

const CATEGORIES: Array<'All' | DonorEntry['category']> = [
  'All',
  'Trust & Foundation',
  'Healthcare & Technology',
  'Philanthropist',
  'Banking & Corporate',
];

const IMPACT_TIERS = [
  { amount: '₹5,000', label: 'Diagnostic & Biopsy Support', detail: 'Covers PET-CT / lab pathology for an indigent patient' },
  { amount: '₹25,000', label: 'Chemotherapy Cycle Aid', detail: 'Sponsors systemic oncology medication & day-care support' },
  { amount: '₹1,00,000', label: 'Pediatric / Radiation Grant', detail: 'Supports precision radiotherapy or childhood leukemia care' },
];

export function DonatePage() {
  const [activeCategory, setActiveCategory] = useState<'All' | DonorEntry['category']>('All');
  const [selectedTier, setSelectedTier] = useState(IMPACT_TIERS[1].amount);
  const [submitted, setSubmitted] = useState(false);

  const visibleDonors =
    activeCategory === 'All'
      ? DONORS_LIST
      : DONORS_LIST.filter((d) => d.category === activeCategory);

  return (
    <div className="w-full bg-white text-slate-900">
      {/* Header Banner */}
      <section className="w-full border-b border-slate-200 bg-white px-4 py-10 sm:px-8 sm:py-14 lg:px-12">
        <div className="max-w-4xl space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7EFFB] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#9B56B7]">
            <Heart className="h-3.5 w-3.5" strokeWidth={2.2} />
            <span>How You Can Help</span>
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-slate-900 leading-tight">
            Standing Together for Free &amp; Accessible Cancer Care
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            As a non-profit humanitarian trust, every contribution directly strengthens subsidized
            surgery, radiation therapy, pediatric oncology, and free treatment through our Social
            Work Department.
          </p>
        </div>
      </section>

      {/* Contribution & Social Work Contact */}
      <section className="w-full px-4 py-10 sm:px-8 lg:px-12 border-b border-slate-200">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-xl font-semibold text-slate-900">Choose Your Care Impact</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {IMPACT_TIERS.map((tier) => {
                const isSelected = selectedTier === tier.amount;
                return (
                  <button
                    key={tier.amount}
                    type="button"
                    onClick={() => {
                      setSelectedTier(tier.amount);
                      setSubmitted(false);
                    }}
                    className={`rounded-2xl border p-5 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#9B56B7] bg-[#9B56B7] text-white'
                        : 'border-slate-200 bg-white hover:border-[#9B56B7]/50'
                    }`}
                  >
                    <div className="font-sharp-num text-2xl font-semibold">{tier.amount}</div>
                    <div className="mt-1.5 text-sm font-semibold">{tier.label}</div>
                    <p
                      className={`mt-1 text-xs leading-relaxed ${
                        isSelected ? 'text-white/85' : 'text-slate-500'
                      }`}
                    >
                      {tier.detail}
                    </p>
                  </button>
                );
              })}
            </div>

            {submitted ? (
              <div className="flex items-start gap-3 rounded-2xl border border-[#9B56B7]/40 bg-[#F7EFFB] p-5 text-slate-900">
                <CheckCircle2 className="h-5 w-5 text-[#9B56B7] shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-[#9B56B7]">
                    Thank you for pledging {selectedTier} toward patient care!
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    Our Trust Office &amp; Social Work team will share 80G tax-exemption receipt
                    and official bank transfer details. Call{' '}
                    <span className="font-semibold text-slate-900">040 - 2355 1235</span> for
                    immediate assistance.
                  </p>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setSubmitted(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#9B56B7] px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-[#8342A0] transition-colors cursor-pointer"
              >
                <Heart className="h-4 w-4" strokeWidth={2.2} />
                <span>Pledge {selectedTier} Contribution</span>
              </button>
            )}
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[#9B56B7]/30 bg-white p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9B56B7]">
                Social Work &amp; Endowment Desk
              </span>
              <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
                Direct Hospital Trust Office
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                For institutional CSR grants, equipment endowments, or patient sponsorship inquiries,
                reach our Social Work &amp; Administration office directly.
              </p>
            </div>

            <div className="space-y-2 border-t border-slate-200 pt-4 text-sm">
              <a
                href="tel:04023551235"
                className="inline-flex items-center gap-2 font-semibold text-[#9B56B7] hover:underline"
              >
                <Phone className="h-4 w-4" />
                <span className="font-sharp-num text-base tracking-wide">
                  040 - 2355 1235 (Extn: 2469)
                </span>
              </a>
              <div className="text-slate-600">
                Road No. 10, Banjara Hills, Hyderabad &ndash; 500034
              </div>
              <div className="text-slate-600">Email: info@basavatarakam.org</div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 22-Donor Honor Roll */}
      <section className="w-full px-4 py-12 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9B56B7]">
              Roll of Honour
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 mt-1">
              Esteemed Donors &amp; Supporters ({DONORS_LIST.length})
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#9B56B7] text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-[#9B56B7] hover:text-[#9B56B7]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleDonors.map((donor, idx) => (
            <div
              key={donor.name}
              className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 hover:border-[#9B56B7]/50 transition-colors"
            >
              <div className="flex items-start gap-3">
                <span className="font-sharp-num flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F7EFFB] text-xs font-semibold text-[#9B56B7]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <div className="text-sm font-semibold text-slate-900 leading-snug">
                    {donor.name}
                  </div>
                  <div className="text-xs text-[#9B56B7] mt-0.5">{donor.category}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
