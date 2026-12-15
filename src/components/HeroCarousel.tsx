import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroSlide {
  src: string;
  alt: string;
  eyebrow: string;
  title: string;
  objectPosition: string;
}

const SLIDES: HeroSlide[] = [
  {
    src: '/images/hero/hero-doctors-team.jpg',
    alt: 'Basavatarakam Indo-American Cancer Hospital oncology faculty and doctors Silver Jubilee portrait',
    eyebrow: '25 Years Silver Jubilee',
    title: 'Silver Jubilee of Trust, Care, Transforming Lives & Spreading Hope',
    objectPosition: 'object-center',
  },
  {
    src: '/images/hero/hero-robotic-uro.jpg',
    alt: 'Grand inauguration of Da Vinci Intuitive Robot X and Robotic Uro-Oncology Live Operative Workshop',
    eyebrow: 'Robotic Surgery Excellence',
    title: 'Da Vinci Robot X — Advancing Minimally Invasive Uro-Oncology',
    objectPosition: 'object-[center_20%]',
  },
  {
    src: '/images/hero/hero-4.jpg',
    alt: 'Pediatric oncology care team, nurses, children and families at Basavatarakam',
    eyebrow: 'Pediatric Oncology Care',
    title: 'Care, Warmth & Hope for Every Child and Family',
    objectPosition: 'object-[center_35%]',
  },
  {
    src: '/images/hero/hero-child-care.jpg',
    alt: 'Chairman Sri Nandamuri Balakrishna with children from St. Jude India Child Care Centres',
    eyebrow: 'Compassion in Action',
    title: 'Standing Beside Every Child Through Treatment & Recovery',
    objectPosition: 'object-[center_18%]',
  },
  {
    src: '/images/hero/hero-5.jpg',
    alt: 'Statues of Late Sri N.T. Rama Rao and Smt. Nandamuri Basavatarakam',
    eyebrow: 'Founders & Inspiration',
    title: 'Founded in Memory of Smt. Nandamuri Basavatarakam by Sri N.T. Rama Rao',
    objectPosition: 'object-[center_20%]',
  },
];

const AUTO_SCROLL_MS = 3500;

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  // Continuous active auto-scroll (resets cleanly on manual arrow click)
  useEffect(() => {
    const timer = window.setInterval(nextSlide, AUTO_SCROLL_MS);
    return () => window.clearInterval(timer);
  }, [activeIndex, nextSlide]);

  return (
    <section
      className="w-full bg-white py-3 sm:py-4"
      aria-roledescription="carousel"
      aria-label="Basavatarakam Cancer Hospital highlights"
    >
      <div className="mx-auto w-full max-w-[1024px] px-4 lg:px-0">
        {/* Sharp-Edged Native-Resolution Frame (Max 1024px Wide = Zero Upscale Blur) */}
        <div className="relative overflow-hidden rounded-none bg-white">
          <div
            className="flex transition-transform duration-700 ease-in-out will-change-transform"
            style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
          >
            {SLIDES.map((slide, idx) => (
              <div
                key={slide.src}
                className="relative w-full shrink-0 h-[260px] sm:h-[420px] lg:h-[520px] max-h-[calc(100svh-10.5rem)]"
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  className={`h-full w-full rounded-none object-cover ${slide.objectPosition}`}
                />

                {/* Subtle Bottom Dark Vignette for Crisp White Text Readability */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 sm:h-40"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(15, 23, 42, 0.72) 0%, rgba(15, 23, 42, 0.28) 55%, transparent 100%)',
                  }}
                />

                {/* Pure White Editorial Text Only (Zero Purple on Photo) */}
                <div className="absolute inset-x-0 bottom-0 px-5 pb-8 sm:px-10 sm:pb-10">
                  <div className="max-w-3xl space-y-1">
                    <div className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] text-white/85">
                      {slide.eyebrow}
                    </div>
                    <p className="text-sm sm:text-xl lg:text-2xl font-medium text-white leading-snug">
                      {slide.title}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Transparent Edge Arrows (No Background / No Border) */}
          <button
            type="button"
            onClick={prevSlide}
            className="absolute left-1 sm:left-2 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center bg-transparent text-white/85 hover:text-white transition-colors cursor-pointer"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={2} />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            className="absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center bg-transparent text-white/85 hover:text-white transition-colors cursor-pointer"
            aria-label="Next slide"
          >
            <ChevronRight className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={2} />
          </button>

          {/* Clean Centered Active White Line */}
          <div
            className="pointer-events-none absolute bottom-3.5 left-1/2 -translate-x-1/2 h-[2px] w-28 sm:w-40 bg-white/35 overflow-hidden"
            aria-hidden="true"
          >
            <div
              className="h-full bg-white transition-all duration-500 ease-out"
              style={{ width: `${((activeIndex + 1) / SLIDES.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
