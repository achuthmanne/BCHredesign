import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

interface TestimonialItem {
  id: string;
  category: 'Patient Stories' | 'Written Testimonials' | "Doctor's Speak";
  message: string;
  author: string;
  context: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    category: 'Patient Stories',
    message:
      'When I was diagnosed, my family had lost all hope. The doctors at Basavatarakam explained every step with patience, and the Social Work department stood beside us like family throughout my recovery.',
    author: 'Smt. Padmavathi K.',
    context: 'Breast Cancer Survivor • Warangal',
  },
  {
    id: 't2',
    category: 'Patient Stories',
    message:
      'From the Tumor Board planning to my radiation sessions on Novalis Tx, I never felt treated as just a case number. Today I am back to teaching and living a normal, healthy life.',
    author: 'Sri Ramesh Babu G.',
    context: 'Head & Neck Oncology • Vijayawada',
  },
  {
    id: 't3',
    category: 'Patient Stories',
    message:
      'Coming from Nepal for our son’s treatment was overwhelming, but our international care coordinator handled everything from hospital registration to his BMT recovery with remarkable warmth.',
    author: 'Family of Master Aarav',
    context: 'Pediatric Oncology & BMT • Kathmandu',
  },
  {
    id: 't4',
    category: 'Written Testimonials',
    message:
      'Clean wards, punctual radiation slots, and genuinely compassionate nurses who smile even during late night ICU rounds. Basavatarakam proves world-class cancer care need not be unaffordable.',
    author: 'Sri Venkata Narayana R.',
    context: 'GI Oncology Care • Guntur',
  },
  {
    id: 't5',
    category: 'Written Testimonials',
    message:
      'I received my second opinion within 48 hours and started minimally invasive robotic surgery the very next week. Every department communicates seamlessly under one roof.',
    author: 'Mrs. Deepthi Menon',
    context: 'Gynec Oncology • Hyderabad',
  },
  {
    id: 't6',
    category: 'Written Testimonials',
    message:
      'Our gratitude goes beyond words for the free treatment support provided through the trust. May this institution continue giving life and dignity to thousands more families.',
    author: 'Sri Mallikarjun Rao T.',
    context: 'Radiation Oncology • Khammam',
  },
  {
    id: 't7',
    category: "Doctor's Speak",
    message:
      'Every complex patient case is discussed jointly across Surgical, Medical, and Radiation Oncologists in our Tumor Board — ensuring organ preservation and the highest evidence-based cure rates.',
    author: 'Surgical Oncology Faculty',
    context: 'Multidisciplinary Tumor Board • BIACH&RI',
  },
  {
    id: 't8',
    category: "Doctor's Speak",
    message:
      'Combining our in-house Cyclotron PET-CT, 6 Linear Accelerators, and HEPA-filtered BMT suites allows us to deliver international protocols without delays for any patient.',
    author: 'Radiation & Medical Oncology Team',
    context: 'Comprehensive Cancer Care • Hyderabad',
  },
  {
    id: 't9',
    category: "Doctor's Speak",
    message:
      'As an ESMO Designated Centre of Integrated Oncology and Palliative Care, we focus not only on treating disease, but on protecting every patient’s comfort, nutrition, and peace of mind.',
    author: 'Palliative & Supportive Care Unit',
    context: 'ESMO Designated Care • BIACH&RI',
  },
];

const TABS: Array<'Patient Stories' | 'Written Testimonials' | "Doctor's Speak"> = [
  'Patient Stories',
  'Written Testimonials',
  "Doctor's Speak",
];

export function TestimonialsBand() {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('Patient Stories');
  const [activeIndex, setActiveIndex] = useState(0);

  const visibleItems = TESTIMONIALS.filter((item) => item.category === activeTab);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % visibleItems.length);
  }, [visibleItems.length]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + visibleItems.length) % visibleItems.length);
  }, [visibleItems.length]);

  useEffect(() => {
    setActiveIndex(0);
  }, [activeTab]);

  useEffect(() => {
    const timer = window.setInterval(handleNext, 3800);
    return () => window.clearInterval(timer);
  }, [activeIndex, handleNext]);

  return (
    <section
      className="w-full bg-[#9B56B7] text-white py-10 sm:py-14"
      aria-label="Patient and Doctor Testimonials"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 space-y-8">
        {/* Clean Centered Filter Tabs (No Section Title) */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-white text-[#9B56B7]'
                    : 'border border-white/50 text-white hover:bg-white/15'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* One-by-One Smooth Auto-Scrolling Message Carousel */}
        <div className="relative mx-auto max-w-4xl">
          <div className="overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-700 ease-in-out will-change-transform"
              style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
            >
              {visibleItems.map((item) => (
                <article
                  key={item.id}
                  className="w-full shrink-0 bg-white px-6 py-8 sm:px-12 sm:py-10 text-center text-slate-900"
                >
                  <div className="mx-auto max-w-2xl space-y-4">
                    <div className="flex justify-center">
                      <Quote className="h-7 w-7 text-[#9B56B7]/40" />
                    </div>
                    <p className="text-base sm:text-lg leading-relaxed text-slate-700">
                      &ldquo;{item.message}&rdquo;
                    </p>
                    <div className="pt-2">
                      <div className="text-sm sm:text-base font-semibold text-slate-900">
                        {item.author}
                      </div>
                      <div className="text-xs font-medium text-[#9B56B7] mt-0.5">
                        {item.context}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Left / Right Subtle White Arrows */}
          <button
            type="button"
            onClick={handlePrev}
            className="absolute -left-2 sm:-left-12 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full text-white/85 hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="absolute -right-2 sm:-right-12 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full text-white/85 hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Clean Active Slide Progress Bar */}
          <div className="mt-5 flex justify-center">
            <div className="h-[2px] w-28 sm:w-36 bg-white/30 overflow-hidden">
              <div
                className="h-full bg-white transition-all duration-500 ease-out"
                style={{ width: `${((activeIndex + 1) / visibleItems.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
