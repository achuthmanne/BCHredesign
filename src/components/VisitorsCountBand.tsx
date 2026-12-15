import { useEffect, useRef, useState } from 'react';

const TARGET_COUNT = 342557;

export function VisitorsCountBand() {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setCount(TARGET_COUNT);
      return;
    }

    let frameId = 0;
    const duration = 1600;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(TARGET_COUNT * eased));
      if (t < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [started]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden py-12 sm:py-16"
      aria-label="Visitors Count"
    >
      {/* Background Hospital Image Twice Side-by-Side (Mirrored Seamlessly, Less Zoom) */}
      <div className="pointer-events-none absolute inset-0 grid grid-cols-2" aria-hidden="true">
        <img
          src="/images/visitors-bg.jpg"
          alt=""
          loading="lazy"
          className="h-full w-full rounded-none object-cover object-center"
        />
        <img
          src="/images/visitors-bg.jpg"
          alt=""
          loading="lazy"
          className="h-full w-full rounded-none object-cover object-center -scale-x-100"
        />
      </div>

      {/* Lighter Translucent Brand Purple Cover */}
      <div
        className="absolute inset-0 bg-[#9B56B7]/55"
        aria-hidden="true"
      />

      {/* Centered Count Content */}
      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 text-center text-white space-y-1.5">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.24em] text-white">
          Visitors Count
        </p>
        <div className="font-sharp-num text-3xl sm:text-5xl font-bold tracking-wider text-white tabular-nums">
          {count.toLocaleString('en-IN')}
        </div>
      </div>
    </section>
  );
}
