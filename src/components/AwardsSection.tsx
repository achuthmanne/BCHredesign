import { useEffect, useRef, useState } from 'react';
import { Award, ExternalLink, Medal, ShieldCheck, Trophy } from 'lucide-react';

interface AwardHighlight {
  kind: 'rank' | 'text';
  target?: number;
  ordinal?: string;
  year?: number;
  text?: string;
  label: string;
  icon: typeof Award;
}

const LEFT_AWARD_METRICS: AwardHighlight[] = [
  {
    kind: 'rank',
    target: 2,
    ordinal: 'nd',
    year: 2023,
    label: 'BEST CANCER HOSPITAL · OUTLOOK SURVEY',
    icon: Trophy,
  },
  {
    kind: 'rank',
    target: 6,
    ordinal: 'th',
    year: 2022,
    label: 'BEST CANCER HOSPITAL · THE WEEK SURVEY',
    icon: Award,
  },
  {
    kind: 'rank',
    target: 6,
    ordinal: 'th',
    year: 2021,
    label: 'BEST CANCER HOSPITAL · THE WEEK SURVEY',
    icon: Medal,
  },
  {
    kind: 'text',
    text: 'NABH',
    label: 'ACCREDITED HOSPITAL QUALITY STANDARDS',
    icon: ShieldCheck,
  },
  {
    kind: 'text',
    text: 'NABL',
    label: 'ACCREDITED MOLECULAR & PATHOLOGY LABS',
    icon: ShieldCheck,
  },
  {
    kind: 'text',
    text: 'ESMO',
    label: 'DESIGNATED INTEGRATED ONCOLOGY CENTRE',
    icon: Award,
  },
];

const AWARDS_LINKS = [
  {
    title:
      '2nd Best Cancer Hospital in Hyderabad, India - By The Outlook Magazine Best Hospitals in India Survey 2023',
    href: 'https://induscancer.com/wp-content/uploads/2017/02/ICICI-Lombard.png',
    badge: 'Outlook 2023',
  },
  {
    title:
      '6th Best Cancer Hospital in Hyderabad, India - By The Week Magazine Best Hospitals in India Survey 2022',
    href: 'https://induscancer.com/wp-content/uploads/2017/02/award1.png',
    badge: 'The Week 2022',
  },
  {
    title:
      '6th Best Cancer Hospital in Hyderabad, India - By The Week Magazine Best Hospitals in India Survey 2021',
    href: 'https://basavatarakam.org/wp-content/uploads/2017/01/Indo-GlobalHealthcareSummitExpo2015.pdf',
    badge: 'The Week 2021',
  },
];

function AnimatedRankValue({
  item,
  active,
}: {
  item: AwardHighlight;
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
    const duration = 1500;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Smooth ease-out quadratic so small ranks (2, 6) step clearly
      const eased = 1 - Math.pow(1 - t, 2);
      setProgress(eased);
      if (t < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [active]);

  if (item.kind === 'text') {
    return <span>{item.text}</span>;
  }

  const val = Math.max(0, Math.round((item.target ?? 0) * progress));
  const yearVal = item.year
    ? Math.round(2000 + (item.year - 2000) * progress)
    : null;

  return (
    <span className="inline-flex items-baseline gap-2.5">
      <span>
        {val}
        <sup className="text-base sm:text-lg font-semibold ml-0.5">{item.ordinal}</sup>
      </span>
      {yearVal !== null && (
        <span className="text-sm sm:text-base font-medium text-white/80">
          ({yearVal})
        </span>
      )}
    </span>
  );
}

export function AwardsSection() {
  const [visible, setVisible] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = barRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="relative overflow-hidden w-full bg-white pt-0 pb-10 sm:pb-14"
      aria-label="Awards During The Years"
    >
      {/* Soft Organic Botanical Calla Lily / Healing Blossom Watermark Behind Awards Text */}
      <svg
        viewBox="0 0 680 560"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none select-none absolute right-0 lg:right-[2%] top-1/2 -translate-y-1/2 h-[420px] sm:h-[520px] w-auto"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="lilyWashA" x1="650" y1="40" x2="180" y2="520" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9B56B7" stopOpacity="0.14" />
            <stop offset="55%" stopColor="#9B56B7" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#9B56B7" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lilyWashB" x1="560" y1="80" x2="120" y2="460" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9B56B7" stopOpacity="0.10" />
            <stop offset="70%" stopColor="#9B56B7" stopOpacity="0.03" />
            <stop offset="100%" stopColor="#9B56B7" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lilyStem" x1="480" y1="120" x2="310" y2="540" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9B56B7" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#9B56B7" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Graceful Sweeping Outer Petal */}
        <path
          d="M540 36C410 48 316 142 294 268C280 348 326 422 406 438C496 456 588 378 624 252C652 152 612 28 540 36Z"
          fill="url(#lilyWashA)"
        />

        {/* Inner Overlapping Soft Blossom Fold */}
        <path
          d="M495 110C372 138 265 224 214 342C190 398 222 456 292 464C378 474 474 398 526 286C564 204 552 97 495 110Z"
          fill="url(#lilyWashB)"
        />

        {/* Delicate Flowing Stem & Leaf Sweep */}
        <path
          d="M460 190C418 282 365 398 290 520"
          stroke="url(#lilyStem)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M645 315C520 330 392 385 280 485C392 462 522 412 645 315Z"
          fill="url(#lilyWashB)"
        />
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 lg:items-stretch">
          {/* LEFT: Vertical Purple Awards & Accreditations Pillar (Connects Top to Testimonials Band) */}
          <div className="lg:col-span-5 flex lg:justify-end" ref={barRef}>
            <div className="relative w-full lg:max-w-[360px] bg-[#9B56B7] text-white px-7 py-8 sm:px-9 sm:py-10 mr-5 sm:mr-6 lg:mr-0">
              <div className="divide-y divide-white/25">
                {LEFT_AWARD_METRICS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className={`relative flex items-center justify-between gap-4 ${
                        idx === 0 ? 'pb-5' : idx === LEFT_AWARD_METRICS.length - 1 ? 'pt-5' : 'py-5'
                      }`}
                    >
                      <div className="pr-4 space-y-0.5">
                        <div className="font-sharp-num text-2xl sm:text-3xl font-bold tracking-tight text-white leading-none tabular-nums">
                          <AnimatedRankValue item={item} active={visible} />
                        </div>
                        <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/90 leading-snug pt-1">
                          {item.label}
                        </div>
                      </div>

                      {/* Circular Icon Badge Straddling Right Edge */}
                      <span
                        className="absolute -right-[50px] sm:-right-[58px] flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-[#8342A0] text-white shrink-0"
                        aria-hidden="true"
                      >
                        <Icon className="h-5 w-5" strokeWidth={2} />
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: Awards During The Years Matter + Exact Links */}
          <div className="lg:col-span-7 flex flex-col justify-center pt-4 lg:pt-12 lg:pl-6 space-y-5">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-tight text-slate-900">
                Awards During The Years
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600 max-w-2xl">
                Consistent national recognition from leading healthcare surveys and clinical
                accreditation bodies reflects our unwavering commitment to quality oncology care.
              </p>
            </div>

            <div className="space-y-3 max-w-2xl">
              {AWARDS_LINKS.map((award) => (
                <a
                  key={award.href}
                  href={award.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-4 rounded-none border border-slate-200 bg-white/95 p-4 hover:border-[#9B56B7] hover:bg-[#F7EFFB]/40 transition-colors"
                >
                  <div className="space-y-1">
                    <span className="inline-block rounded-none bg-[#F7EFFB] px-2.5 py-0.5 text-[11px] font-semibold text-[#9B56B7]">
                      {award.badge}
                    </span>
                    <div className="text-sm font-medium text-slate-800 group-hover:text-[#9B56B7] leading-snug transition-colors">
                      {award.title}
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-[#9B56B7] shrink-0 mt-1 transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
