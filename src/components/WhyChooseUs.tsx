import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Award,
  BedDouble,
  Cpu,
  Globe2,
  Microscope,
  Radiation,
  X,
} from 'lucide-react';

interface VerticalStat {
  kind: 'single' | 'dual' | 'text';
  targetA?: number;
  suffixA?: string;
  targetB?: number;
  suffixB?: string;
  text?: string;
  label: string;
  icon: typeof Award;
}

const VERTICAL_STATS: VerticalStat[] = [
  {
    kind: 'single',
    targetA: 25,
    suffixA: '+',
    label: 'YEARS OF EXCELLENCE',
    icon: Award,
  },
  {
    kind: 'single',
    targetA: 500,
    suffixA: '+',
    label: 'DEDICATED CANCER BEDS',
    icon: BedDouble,
  },
  {
    kind: 'dual',
    targetA: 9,
    suffixA: ' OTs · ',
    targetB: 5,
    suffixB: ' ICUs',
    label: '4 SURGICAL & 1 MEDICAL ICU + BMT UNIT',
    icon: Activity,
  },
  {
    kind: 'single',
    targetA: 6,
    suffixA: '+ Linacs',
    label: 'NOVALIS TX · TOMOTHERAPY · VERSA HD',
    icon: Radiation,
  },
  {
    kind: 'text',
    text: 'In-House',
    label: 'CYCLOTRON · PET-CT · DOTANOC · SPECT',
    icon: Microscope,
  },
  {
    kind: 'text',
    text: 'Tumor Board',
    label: 'MULTIDISCIPLINARY & INTERNATIONAL CARE',
    icon: Globe2,
  },
];

function AnimatedStatValue({
  stat,
  active,
}: {
  stat: VerticalStat;
  active: boolean;
}) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!active) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setProgress(1);
      return;
    }

    let frameId = 0;
    const duration = 1300;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Smooth ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(eased);
      if (t < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [active]);

  if (stat.kind === 'text') {
    return <span>{stat.text}</span>;
  }

  if (stat.kind === 'dual') {
    const valA = Math.round((stat.targetA ?? 0) * progress);
    const valB = Math.round((stat.targetB ?? 0) * progress);
    return (
      <span>
        {valA}
        {stat.suffixA}
        {valB}
        {stat.suffixB}
      </span>
    );
  }

  const val = Math.round((stat.targetA ?? 0) * progress);
  return (
    <span>
      {val}
      {stat.suffixA}
    </span>
  );
}

const FULL_CAPABILITIES = [
  'Nonprofit Trust Cancer Hospital offering world-class cancer treatment at affordable prices.',
  'Team of highly qualified and experienced oncologists and specialist clinicians across Surgical, Medical, Radiation, and Pediatric Oncology.',
  'In-house nuclear & imaging facilities including PET-CT with Cyclotron, SPECT, whole-body DOTANOC PET Scan, and Gamma Camera Scan.',
  '9 modern operation theaters, 4 Surgical ICUs, 1 Medical ICU, and a state-of-the-art HEPA-filtered Bone Marrow Transplantation (BMT) unit.',
  '6 Linear Accelerators plus 1 Varian Novalis Tx RapidArc with VMAT & BrainLab, exclusive Big Bore CT for simulation & 4D planning, Tomotherapy, Elekta Versa HD, Brachytherapy, and IORT.',
  'Complete spectrum of radiotherapy procedures: 3D Conformal Therapy (3D-CRT), IMRT, IGRT, Stereotactic Radiosurgery (SRS), Stereotactic Body Radiation Therapy (SBRT), SRT, and Intra-Operative Radiotherapy.',
  'Dedicated coordinating Senior Medical Oncologist to track international patient admissions, treatment, and discharge.',
  'Multidisciplinary Tumor Board collaboratively reviewing every complex case before initiating treatment.',
];

export function WhyChooseUs() {
  const [modalOpen, setModalOpen] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = statsRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="relative overflow-hidden w-full bg-white pt-10 sm:pt-14 pb-0"
      aria-label="Why Choose Us"
    >
      {/* Subtle Cancer Ribbon & Healing Blossom Background Watermark Sweeping Behind Text */}
      <svg
        viewBox="0 0 640 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none select-none absolute left-0 lg:left-[6%] top-1/2 -translate-y-1/2 h-[380px] sm:h-[480px] w-auto"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ribbonSoft" x1="20" y1="20" x2="540" y2="500" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9B56B7" stopOpacity="0.13" />
            <stop offset="55%" stopColor="#9B56B7" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#9B56B7" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ribbonStroke" x1="80" y1="20" x2="460" y2="480" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9B56B7" stopOpacity="0.14" />
            <stop offset="70%" stopColor="#9B56B7" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#9B56B7" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Graceful Soft Cancer Awareness Ribbon Sweeping Behind Left & Text */}
        <path
          d="M170 475C232 380 340 272 356 188C370 112 316 46 238 46C158 46 108 108 126 184C144 262 246 372 318 475"
          stroke="url(#ribbonStroke)"
          strokeWidth="44"
          strokeLinecap="round"
        />
        <path
          d="M170 475C232 380 340 272 356 188C370 112 316 46 238 46C158 46 108 108 126 184C144 262 246 372 318 475"
          stroke="url(#ribbonSoft)"
          strokeWidth="76"
          strokeLinecap="round"
        />

        {/* Delicate Healing Petal Curves Across Text Background */}
        <path
          d="M0 340C120 302 230 232 280 132C175 168 78 232 0 340Z"
          fill="url(#ribbonSoft)"
        />
        <path
          d="M10 445C155 402 310 326 425 215C285 268 145 340 10 445Z"
          fill="url(#ribbonSoft)"
        />
        <path
          d="M90 495C255 445 415 365 530 265C385 325 235 400 90 495Z"
          fill="url(#ribbonSoft)"
        />
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 lg:items-stretch">
          {/* LEFT: Why Choose Us Narrative + Read More Button */}
          <div className="lg:col-span-7 flex flex-col justify-center pb-8 lg:pb-12 space-y-5">
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-tight text-slate-900">
              Why Choose Us
            </h2>

            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-600 max-w-2xl">
              <p>
                As a non-profit trust cancer hospital, Basavatarakam Indo-American Cancer Hospital
                &amp; Research Institute delivers world-class oncology care at affordable prices —
                uniting highly qualified specialists across 9 operation theaters, 4 Surgical ICUs, 1
                Medical ICU, and a state-of-the-art Bone Marrow Transplantation (BMT) unit.
              </p>

              <p>
                Our clinical infrastructure pairs in-house Cyclotron PET-CT, SPECT, whole-body
                DOTANOC PET, and Gamma Camera diagnostics with 6 Linear Accelerators, Varian Novalis
                Tx with BrainLab, Helical Tomotherapy, Versa HD, Brachytherapy, and IORT. Every
                complex case is reviewed by a multidisciplinary Tumor Board, with a dedicated
                Senior Medical Oncologist guiding international patient journeys from admission to
                recovery.
              </p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="group inline-flex items-center justify-center gap-2.5 rounded-none bg-[#9B56B7] px-7 py-3.5 text-sm font-semibold tracking-wide text-white hover:bg-[#8342A0] transition-colors cursor-pointer"
              >
                <span>Read More</span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* RIGHT: Vertical Purple Stats Pillar (Closer Inward, Connects Cleanly Downward) */}
          <div className="lg:col-span-5 flex lg:justify-start" ref={statsRef}>
            <div className="relative w-full lg:max-w-[360px] bg-[#9B56B7] text-white px-7 py-8 sm:px-9 sm:py-10 ml-5 sm:ml-6">
              <div className="divide-y divide-white/25">
                {VERTICAL_STATS.map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className={`relative flex items-center gap-4 ${
                        idx === 0 ? 'pb-5' : idx === VERTICAL_STATS.length - 1 ? 'pt-5' : 'py-5'
                      }`}
                    >
                      {/* Circular Icon Badge Straddling Left Edge */}
                      <span
                        className="absolute -left-[50px] sm:-left-[58px] flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-[#8342A0] text-white shrink-0"
                        aria-hidden="true"
                      >
                        <Icon className="h-5 w-5" strokeWidth={2} />
                      </span>

                      <div className="pl-2 space-y-0.5">
                        <div className="font-sharp-num text-2xl sm:text-3xl font-bold tracking-tight text-white leading-none tabular-nums">
                          <AnimatedStatValue stat={stat} active={statsVisible} />
                        </div>
                        <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/90 leading-snug pt-1">
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full Clinical Capabilities Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-900/50 px-4 py-6"
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Why Choose Basavatarakam Cancer Hospital"
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#9B56B7] text-white shrink-0">
                  <Cpu className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">
                    Why Choose Basavatarakam Cancer Hospital
                  </h3>
                  <p className="text-xs text-[#9B56B7] font-medium">
                    NABH &bull; NABL &bull; ESMO Designated Cancer Centre
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <ul className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
              {FULL_CAPABILITIES.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-[#9B56B7] shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
