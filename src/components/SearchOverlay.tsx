import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Building2,
  CalendarCheck,
  HeartHandshake,
  Search,
  Stethoscope,
  X,
} from 'lucide-react';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

interface SearchRecord {
  title: string;
  subtitle: string;
  category: 'Department' | 'Cancer Care' | 'Doctors' | 'Patient Care' | 'Academics & Info';
  to: string;
}

const SEARCH_RECORDS: SearchRecord[] = [
  { title: 'Surgical Oncology & Robotic Surgery', subtitle: '9 modular OTs, organ-preserving & minimally invasive surgery', category: 'Department', to: '/departments?dept=surgical' },
  { title: 'Medical Oncology, Immunotherapy & BMT', subtitle: 'Targeted therapy, chemo suites & HEPA-filtered stem cell transplant', category: 'Department', to: '/departments?dept=medical' },
  { title: 'Radiation Oncology & Radiosurgery', subtitle: '6 Linear Accelerators, Novalis Tx BrainLab, Tomotherapy & Versa HD', category: 'Department', to: '/departments?dept=radiation' },
  { title: 'Nuclear Medicine & In-House Cyclotron', subtitle: 'Whole-body PET-CT, Gallium-68 DOTANOC, SPECT & theranostics', category: 'Department', to: '/departments?dept=nuclear' },
  { title: 'Radiology, Interventional Oncology & NABL Labs', subtitle: '3T MRI, TACE/RFA, molecular pathology & 24×7 blood bank', category: 'Department', to: '/departments?dept=support' },
  { title: 'Oncoanaesthesiology, Pain & Palliative Care', subtitle: 'ESMO Designated Centre for integrated supportive oncology', category: 'Department', to: '/departments?dept=support' },
  { title: 'Breast Cancer Clinic & Oncoplastic Care', subtitle: 'Digital mammography, breast conservation & reconstruction', category: 'Cancer Care', to: '/departments?dept=surgical' },
  { title: 'Head & Neck Cancer', subtitle: 'Oral, laryngeal & thyroid oncology with microvascular reconstruction', category: 'Cancer Care', to: '/departments?dept=surgical' },
  { title: 'GI, Hepatobiliary & Colorectal Cancer', subtitle: 'Robotic GI resections, HIPEC & liver-directed interventions', category: 'Cancer Care', to: '/departments?dept=surgical' },
  { title: 'Lung & Thoracic Oncology', subtitle: 'EGFR/ALK molecular profiling, VATS surgery & 4D-gated SBRT', category: 'Cancer Care', to: '/departments?dept=medical' },
  { title: 'Gynecologic & Uro-Oncology', subtitle: '3D MRI-guided brachytherapy, robotic pelvic & prostate care', category: 'Cancer Care', to: '/departments?dept=radiation' },
  { title: 'Pediatric Oncology & Leukemia Care', subtitle: 'Child-friendly cancer protocols & BMT survivorship follow-up', category: 'Cancer Care', to: '/departments?dept=medical' },
  { title: 'Find an Oncologist / Doctor Directory', subtitle: 'Search consultants by department, specialty & consultation hours', category: 'Doctors', to: '/doctors' },
  { title: 'Book Online Appointment & Second Opinion', subtitle: 'OPD visits, Multidisciplinary Tumor Board & video consults', category: 'Patient Care', to: '/book-appointment' },
  { title: 'Free & Subsidized Cancer Treatment', subtitle: 'Social Work Department assistance • 040-2355 1235 (Extn: 2469)', category: 'Patient Care', to: '/patient-care' },
  { title: 'International Patients Desk', subtitle: 'Dedicated coordinator, visa invitation letters & travel stay', category: 'Patient Care', to: '/international-patients' },
  { title: 'Cancer Risk Assessment WebApp', subtitle: 'Quick preventive cancer screening awareness check', category: 'Patient Care', to: '/cancer-risk-assessment' },
  { title: 'Addlife – Holistic & Alternative Medicine', subtitle: 'Integrative Ayurveda & Naturopathy supportive wellness', category: 'Patient Care', to: '/addlife' },
  { title: 'Academics (DNB, Nursing & Paramedical)', subtitle: 'Super-specialty training, College of Nursing & fellowships', category: 'Academics & Info', to: '/academics' },
  { title: 'Research & Development (R&D)', subtitle: 'Clinical trials, epidemiology registries & translational research', category: 'Academics & Info', to: '/research' },
  { title: 'About BIACH&RI, Leadership & 25 Years', subtitle: 'Founded June 22, 2000 • NABH, NABL & ESMO accredited trust', category: 'Academics & Info', to: '/about' },
  { title: 'How You Can Help / Donate', subtitle: 'Support free cancer care for underprivileged patients', category: 'Academics & Info', to: '/donate' },
];

const POPULAR_TERMS = [
  'Surgical Oncology',
  'Breast Cancer',
  'PET-CT',
  'Tomotherapy',
  'BMT',
  'Free Care',
  'International',
  'Doctors',
];

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setQuery('');
      document.body.style.overflow = 'hidden';
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return SEARCH_RECORDS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [query]);

  if (!open) return null;

  const handleGo = (to: string) => {
    onClose();
    navigate(to);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (results.length > 0) {
      handleGo(results[0].to);
    } else if (query.trim()) {
      handleGo(`/doctors?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col bg-white text-slate-900 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Full-page hospital search"
    >
      {/* Top Overlay Header */}
      <div className="w-full border-b border-slate-200 px-4 sm:px-8 lg:px-12">
        <div className="flex h-20 sm:h-24 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo.png"
              alt="Basavatarakam Cancer Hospital"
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-500">
              Press ESC to close
            </span>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-xl border border-[#9B56B7]/30 bg-[#F7EFFB] px-4 py-2.5 text-sm font-semibold text-[#9B56B7] hover:bg-[#9B56B7] hover:text-white transition-colors cursor-pointer"
              aria-label="Close search"
            >
              <span>Close</span>
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Full-Page Search Body */}
      <div className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-8 sm:py-16">
        <div className="space-y-3 mb-8">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-[#9B56B7]">
            Search Basavatarakam
          </span>
          <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-slate-900">
            Find Doctors, Cancer Care &amp; Services
          </h2>
        </div>

        {/* Large Editorial Search Input */}
        <form onSubmit={handleSubmit} className="relative">
          <div className="flex items-center rounded-2xl border-2 border-[#9B56B7]/40 bg-white px-4 py-2 sm:px-6 sm:py-3 focus-within:border-[#9B56B7] transition-colors">
            <Search className="h-6 w-6 text-[#9B56B7] shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type cancer type, doctor, PET-CT, BMT, or patient service..."
              className="w-full bg-transparent px-4 py-2 text-base sm:text-xl text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  inputRef.current?.focus();
                }}
                className="mr-2 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                aria-label="Clear search text"
              >
                <X className="h-5 w-5" />
              </button>
            )}
            <button
              type="submit"
              className="rounded-xl bg-[#9B56B7] px-6 py-3 text-sm sm:text-base font-semibold text-white hover:bg-[#8342A0] transition-colors shrink-0 cursor-pointer"
            >
              Search
            </button>
          </div>
        </form>

        {/* Popular Search Chips */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-500 mr-1">Popular:</span>
          {POPULAR_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                query.toLowerCase() === term.toLowerCase()
                  ? 'border-[#9B56B7] bg-[#9B56B7] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-[#9B56B7] hover:bg-[#F7EFFB] hover:text-[#9B56B7]'
              }`}
            >
              {term}
            </button>
          ))}
        </div>

        {/* Dynamic Results OR Default Quick Discover Grid */}
        {query.trim() ? (
          <div className="mt-10 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {results.length} {results.length === 1 ? 'Result' : 'Results'} for &ldquo;{query}&rdquo;
            </div>

            {results.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
                <p className="text-base font-medium text-slate-800">
                  No exact matches found for &ldquo;{query}&rdquo;.
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Try searching &ldquo;Surgical&rdquo;, &ldquo;Radiation&rdquo;, &ldquo;Breast&rdquo;, or browse our departments below.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {results.map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => handleGo(item.to)}
                    className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 text-left hover:border-[#9B56B7] hover:bg-[#F7EFFB]/50 transition-colors group cursor-pointer"
                  >
                    <div className="min-w-0">
                      <span className="inline-block rounded-full bg-[#F7EFFB] px-2.5 py-0.5 text-[11px] font-semibold text-[#9B56B7] mb-1.5">
                        {item.category}
                      </span>
                      <div className="text-base font-semibold text-slate-900 group-hover:text-[#9B56B7]">
                        {item.title}
                      </div>
                      <div className="text-xs text-slate-500 mt-1 line-clamp-1">
                        {item.subtitle}
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-[#9B56B7] shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <button
              type="button"
              onClick={() => handleGo('/book-appointment')}
              className="rounded-2xl border border-[#9B56B7]/25 bg-[#F7EFFB]/60 p-5 text-left hover:bg-[#9B56B7] hover:text-white transition-colors group cursor-pointer"
            >
              <CalendarCheck className="h-6 w-6 text-[#9B56B7] group-hover:text-white mb-3" />
              <div className="text-base font-semibold">Book Appointment</div>
              <div className="text-xs opacity-80 mt-1">OPD, Tumor Board &amp; Video Consult</div>
            </button>

            <button
              type="button"
              onClick={() => handleGo('/doctors')}
              className="rounded-2xl border border-slate-200 bg-white p-5 text-left hover:border-[#9B56B7] hover:bg-[#F7EFFB]/50 transition-colors group cursor-pointer"
            >
              <Stethoscope className="h-6 w-6 text-[#9B56B7] mb-3" />
              <div className="text-base font-semibold text-slate-900">Find a Doctor</div>
              <div className="text-xs text-slate-500 mt-1">Browse oncology specialists</div>
            </button>

            <button
              type="button"
              onClick={() => handleGo('/departments')}
              className="rounded-2xl border border-slate-200 bg-white p-5 text-left hover:border-[#9B56B7] hover:bg-[#F7EFFB]/50 transition-colors group cursor-pointer"
            >
              <Building2 className="h-6 w-6 text-[#9B56B7] mb-3" />
              <div className="text-base font-semibold text-slate-900">Departments</div>
              <div className="text-xs text-slate-500 mt-1">Surgical, Medical, Radiation &amp; BMT</div>
            </button>

            <button
              type="button"
              onClick={() => handleGo('/patient-care')}
              className="rounded-2xl border border-slate-200 bg-white p-5 text-left hover:border-[#9B56B7] hover:bg-[#F7EFFB]/50 transition-colors group cursor-pointer"
            >
              <HeartHandshake className="h-6 w-6 text-[#9B56B7] mb-3" />
              <div className="text-base font-semibold text-slate-900">Free Care &amp; Aid</div>
              <div className="text-xs text-slate-500 mt-1">Social Work Extn: 2469</div>
            </button>

            <button
              type="button"
              onClick={() => handleGo('/cancer-risk-assessment')}
              className="sm:col-span-2 lg:col-span-4 flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-6 py-4 text-left hover:border-[#9B56B7] hover:bg-[#F7EFFB]/40 transition-colors group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Activity className="h-5 w-5 text-[#9B56B7] shrink-0" />
                <div>
                  <div className="text-sm font-semibold text-slate-900">
                    Cancer Risk Assessment WebApp
                  </div>
                  <div className="text-xs text-slate-500">
                    Take a quick preventive cancer screening check
                  </div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#9B56B7]" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
