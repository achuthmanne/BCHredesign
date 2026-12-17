import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Globe, PhoneCall, QrCode, X } from 'lucide-react';

const LAUNCH_GALLERY = [
  {
    src: '/images/cancer-risk/launch-1.jpg',
    alt: 'World Cancer Day – Unveiling of Cancer Risk Assessment WebApp Banner at BIACH&RI',
  },
  {
    src: '/images/cancer-risk/launch-2.jpg',
    alt: 'Chairman Shri Nandamuri Balakrishna Launching the Cancer Risk Assessment WebApp',
  },
  {
    src: '/images/cancer-risk/launch-3.jpg',
    alt: 'Launch Ceremony of Cancer Risk Assessment WebApp on 4th February World Cancer Day',
  },
];

export function CancerRiskAssessmentPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % LAUNCH_GALLERY.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + LAUNCH_GALLERY.length) % LAUNCH_GALLERY.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  return (
    <div className="w-full bg-white text-slate-900">
      <section
        className="w-full bg-white pt-8 pb-14 sm:pt-10 sm:pb-20"
        aria-label="Cancer Risk Assessment WebApp"
      >
        <div className="w-full px-4 sm:px-8 lg:px-12 space-y-12">
          {/* Page Header */}
          <div className="border-b border-slate-200 pb-4">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
              Cancer Risk Assessment WebApp
            </h1>
          </div>

          {/* Redesigned Institutional QR Banner */}
          <div className="rounded-none border border-slate-200 bg-white overflow-hidden">
            {/* Top Hospital & Accreditation Strip */}
            <div className="border-b border-slate-200 bg-white px-5 py-4 sm:px-8 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src="/images/esmo-logo.png"
                  alt="ESMO Designated Centres"
                  className="h-10 sm:h-12 w-auto object-contain"
                />
                <img
                  src="/images/nabh-badge.jpg"
                  alt="NABH Accredited"
                  className="h-10 sm:h-12 w-auto object-contain"
                />
                <img
                  src="/images/footer-logo-mark.png"
                  alt="BIACH&RI"
                  className="h-10 sm:h-12 w-auto object-contain"
                />
              </div>

              <div className="hidden lg:block text-center px-4">
                <div className="text-sm font-bold tracking-tight text-[#1E3A5F]">
                  BASAVATARAKAM INDO-AMERICAN CANCER HOSPITAL AND RESEARCH INSTITUTE
                </div>
                <div className="text-xs text-slate-600 mt-0.5">
                  Promoted by Smt. Nandamuri Basavataraka Ramarao Memorial Cancer Foundation
                </div>
                <div className="text-[11px] text-slate-500">
                  Road No 10, Banjara Hills, Hyderabad - 500034, India &bull; Tel: 91-40-2355 1235 /
                  2360 7944
                </div>
              </div>

              <img
                src="/images/25-years-badge.jpg"
                alt="25 Years of Excellence in Cancer Care"
                className="h-12 w-12 sm:h-14 sm:w-14 rounded-full object-contain shrink-0"
              />
            </div>

            {/* Banner Main Grid: Left Copy + Right Scannable QR Card */}
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 px-6 py-8 sm:px-10 sm:py-12 bg-gradient-to-br from-white via-[#F7EFFB]/35 to-white">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-none border border-[#9B56B7]/30 bg-[#F7EFFB] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#9B56B7]">
                  <QrCode className="h-4 w-4 shrink-0" />
                  <span>World Cancer Day Initiative</span>
                </div>

                <div className="space-y-3">
                  <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#9B56B7] leading-tight">
                    Cancer Risk Assessment WebApp
                  </h2>
                  <p className="font-editorial italic text-2xl sm:text-3xl font-semibold text-slate-900">
                    Assess Your Cancer Risk Today
                  </p>
                  <p className="text-base sm:text-lg font-semibold text-[#9B56B7]">
                    Know Your Risk &ndash; Choose Prevention &ndash; Live Healthy.
                  </p>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-slate-600 max-w-2xl">
                  Scan the official BIACH&amp;RI QR code using your smartphone camera to access the
                  Cancer Risk Assessment WebApp and take a proactive step toward early detection and
                  cancer prevention.
                </p>

                {/* Helpline & Website Strip */}
                <div className="border-t border-slate-200 pt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold text-slate-800">
                  <div className="inline-flex items-center gap-2">
                    <PhoneCall className="h-4 w-4 text-[#9B56B7] shrink-0" />
                    <a href="tel:180042536666" className="hover:text-[#9B56B7] transition-colors">
                      1800 4253 6666
                    </a>
                    <span className="text-slate-300">|</span>
                    <a href="tel:7729800800" className="hover:text-[#9B56B7] transition-colors">
                      7729 800 800
                    </a>
                  </div>

                  <a
                    href="https://www.basavatarakam.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#1E3A5F] hover:text-[#9B56B7] transition-colors"
                  >
                    <Globe className="h-4 w-4 text-[#9B56B7] shrink-0" />
                    <span>www.basavatarakam.org</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Live Coded Scan Here QR Card + Realistic Transparent 3D Purple Cancer Ribbon */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center py-4 gap-4">
                <div className="relative flex items-center justify-center w-full max-w-[440px] pt-2 pb-12 px-4 sm:px-8">
                  {/* Live Coded Pure White QR Scanner Card */}
                  <div className="relative z-10 rounded-none border border-[#9B56B7]/35 bg-white p-6 pb-14 sm:p-8 sm:pb-16 flex flex-col items-center gap-4 w-full max-w-[290px]">
                    <span className="inline-block rounded-full bg-[#9B56B7] px-6 py-1.5 text-sm sm:text-base font-semibold text-white tracking-wide">
                      Scan Here
                    </span>

                    <div className="p-2 bg-white border border-slate-200">
                      <img
                        src="/images/cancer-risk/qr-scanner.png"
                        alt="Scan QR Code to open Basavatarakam Cancer Risk Assessment WebApp"
                        className="h-44 w-44 sm:h-48 sm:w-48 object-contain block"
                      />
                    </div>
                  </div>

                  {/* Authentic Realistic 3D Satin Purple Cancer Ribbon Overlay */}
                  <img
                    src="/images/cancer-risk/purple-ribbon-clean.png"
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 inset-x-0 z-20 w-full h-auto object-contain select-none"
                  />
                </div>

                <span className="text-xs font-medium text-slate-500 text-center">
                  Open camera &amp; scan to assess your cancer risk
                </span>
              </div>
            </div>
          </div>

          {/* Launch Event Photos */}
          <div className="space-y-5 border-t border-slate-200 pt-10">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
                World Cancer Day Launch Gallery
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Launch of the Cancer Risk Assessment WebApp by Honourable Chairman Shri Nandamuri
                Balakrishna garu on World Cancer Day (4th February).
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {LAUNCH_GALLERY.map((photo, idx) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group block overflow-hidden rounded-none bg-slate-100 aspect-[4/3] w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9B56B7]"
                  aria-label={`View launch photo ${idx + 1}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Cancer Risk Assessment Launch Photo"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-none bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((prev) =>
                prev === null
                  ? 0
                  : (prev - 1 + LAUNCH_GALLERY.length) % LAUNCH_GALLERY.length
              );
            }}
            aria-label="Previous photo"
            className="absolute left-3 sm:left-6 flex h-11 w-11 items-center justify-center rounded-none bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % LAUNCH_GALLERY.length));
            }}
            aria-label="Next photo"
            className="absolute right-3 sm:right-6 flex h-11 w-11 items-center justify-center rounded-none bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <div
            className="max-w-5xl max-h-[85vh] flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={LAUNCH_GALLERY[lightboxIndex].src}
              alt={LAUNCH_GALLERY[lightboxIndex].alt}
              className="max-h-[78vh] w-auto object-contain rounded-none"
            />
            <div className="text-center text-xs sm:text-sm text-white/85">
              {LAUNCH_GALLERY[lightboxIndex].alt} ({lightboxIndex + 1} / {LAUNCH_GALLERY.length})
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
