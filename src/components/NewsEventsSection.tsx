import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface NewsUpdate {
  id: string;
  title: string;
  tag: string;
  tagColor: 'red' | 'green';
  image?: string;
  details: string;
}

const UPDATES: NewsUpdate[] = [
  {
    id: 'tomotherapy',
    title: 'Tomotherapy facility is available',
    tag: 'NEW',
    tagColor: 'red',
    image: '/images/tomotherapy.jpg',
    details:
      'Helical Tomotherapy delivers 360-degree CT-guided precision radiation therapy at Basavatarakam Cancer Hospital, sculpting radiation doses accurately to tumors while protecting surrounding healthy organs.',
  },
  {
    id: 'robotic-surgery',
    title: 'Robotic surgery facility is available',
    tag: 'NEW',
    tagColor: 'red',
    image: '/images/robotic-surgery.jpg',
    details:
      'Equipped with the Da Vinci Surgical System across our modular operating suites for minimally invasive uro-oncology, gynecologic, GI, and thoracic cancer surgeries.',
  },
  {
    id: 'mammography-3d',
    title: '3D Digital Mammography (Tomosynthesis) & VABB available',
    tag: 'NEW',
    tagColor: 'red',
    image: '/images/mammography-3d.jpg',
    details:
      'First comprehensive 3D Digital Mammography (Tomosynthesis) with 3D Mammography Biopsy, Contrast Mammography & Vacuum Assisted Breast Biopsy (VABB) in India.',
  },
  {
    id: 'hansa-survey',
    title: 'The Week – Hansa Research Survey Rating',
    tag: 'SURVEY',
    tagColor: 'green',
    image: '/images/hansa-survey.jpg',
    details:
      'Ranked among India’s top oncology centers in The Week–Hansa Research National Oncology Survey alongside NABH, NABL, and ESMO Designated Integrated Oncology accreditations.',
  },
  {
    id: 'best-management',
    title: 'Best Management Awards & Silver Jubilee Excellence',
    tag: 'AWARD',
    tagColor: 'green',
    details:
      'Celebrating 25 years of non-profit humanitarian oncology leadership, serving 500+ beds with comprehensive Surgical, Medical, Radiation & BMT care.',
  },
];

const TAG_CLASSES: Record<NewsUpdate['tagColor'], string> = {
  red: 'bg-red-600 text-white',
  green: 'bg-emerald-600 text-white',
};

export function NewsEventsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedItem, setSelectedItem] = useState<NewsUpdate | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % UPDATES.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [activeIndex]);

  const current = UPDATES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + UPDATES.length) % UPDATES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % UPDATES.length);
  };

  return (
    <section
      className="w-full bg-white py-5 sm:py-6"
      aria-label="News and Upcoming Events"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 space-y-3">
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
          News &amp; Events
        </h2>

        {/* Single Horizontal News Box */}
        <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 sm:px-6 sm:py-3.5">
          {/* Auto-Changing Title + Contextual Red/Green Tag */}
          <button
            type="button"
            onClick={() => setSelectedItem(current)}
            className="flex min-w-0 flex-1 items-center gap-2.5 text-left group cursor-pointer"
          >
            <span
              className={`shrink-0 rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${TAG_CLASSES[current.tagColor]}`}
            >
              {current.tag}
            </span>
            <span className="truncate text-sm sm:text-base font-medium text-slate-900 group-hover:text-[#9B56B7] transition-colors">
              {current.title}
            </span>
          </button>

          {/* Right Minimal Arrows */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-[#F7EFFB] hover:text-[#9B56B7] transition-colors cursor-pointer"
              aria-label="Previous update"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-[#F7EFFB] hover:text-[#9B56B7] transition-colors cursor-pointer"
              aria-label="Next update"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Click-to-Open Info Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-900/50 px-4 py-6"
          onClick={() => setSelectedItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
        >
          <div
            className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#F7EFFB] px-3 py-0.5 text-xs font-semibold text-[#9B56B7]">
                  News &amp; Events
                </span>
                <span
                  className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${TAG_CLASSES[selectedItem.tagColor]}`}
                >
                  {selectedItem.tag}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                aria-label="Close details"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {selectedItem.image && (
              <div className="overflow-hidden bg-white">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full max-h-80 rounded-none object-contain bg-white"
                />
              </div>
            )}

            <h3 className="text-xl font-semibold text-slate-900 leading-snug">
              {selectedItem.title}
            </h3>

            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              {selectedItem.details}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
