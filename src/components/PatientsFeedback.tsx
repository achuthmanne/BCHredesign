import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';

interface FeedbackVideo {
  id: string;
  thumbnail: string;
}

const VIDEOS: FeedbackVideo[] = [
  {
    id: 'VjpVrZsMiUU',
    thumbnail: 'https://i.ytimg.com/vi/VjpVrZsMiUU/sddefault.jpg',
  },
  {
    id: 'MqfGf_EhNEM',
    thumbnail: 'https://i.ytimg.com/vi/MqfGf_EhNEM/maxresdefault.jpg',
  },
  {
    id: 'EgphNoJh_VQ',
    thumbnail: 'https://i.ytimg.com/vi/EgphNoJh_VQ/maxresdefault.jpg',
  },
  {
    id: 'XVylBbI6ANo',
    thumbnail: 'https://i.ytimg.com/vi/XVylBbI6ANo/maxresdefault.jpg',
  },
];

function VideoCard({ video }: { video: FeedbackVideo }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video w-[85%] sm:w-[58%] lg:w-[39%] shrink-0 snap-start overflow-hidden rounded-none bg-slate-950">
      {playing ? (
        <iframe
          className="h-full w-full rounded-none"
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1&iv_load_policy=3&playsinline=1`}
          title="Patient Feedback Video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group relative block h-full w-full cursor-pointer focus:outline-none"
          aria-label="Play patient feedback video"
        >
          <img
            src={video.thumbnail}
            alt="Patient Feedback"
            loading="lazy"
            className="h-full w-full rounded-none object-cover scale-[1.03]"
          />

          <div
            className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/20 transition-colors"
            aria-hidden="true"
          />

          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-[#9B56B7] text-white transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#8342A0]">
            <Play className="h-4 w-4 sm:h-5 sm:w-5 fill-current ml-0.5" />
          </span>
        </button>
      )}
    </div>
  );
}

export function PatientsFeedback() {
  const railRef = useRef<HTMLDivElement>(null);

  const scrollRail = (dir: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    const step = Math.round(el.clientWidth * 0.42);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <section
      className="w-full bg-white py-10 sm:py-12"
      aria-label="Patients Feedback"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 space-y-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
            Patients Feedback
          </h2>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:border-[#9B56B7] hover:text-[#9B56B7] transition-colors cursor-pointer"
              aria-label="Scroll videos left"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:border-[#9B56B7] hover:text-[#9B56B7] transition-colors cursor-pointer"
              aria-label="Scroll videos right"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* ~2.5 Larger Videos Visible Per View (Smooth Snap Scroll) */}
        <div
          ref={railRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {VIDEOS.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </div>
    </section>
  );
}
