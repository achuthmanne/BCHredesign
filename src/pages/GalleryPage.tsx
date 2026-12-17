import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface GalleryAlbum {
  id: string;
  title: string;
  images: string[];
}

const GALLERY_ALBUMS: GalleryAlbum[] = [
  {
    id: 'memorable-chapter-silver-jubilee',
    title: 'A Memorable Chapter in Our Silver Jubilee Celebrations',
    images: [
      '/images/gallery/memorable-chapter-1.jpg',
      '/images/gallery/memorable-chapter-2.jpg',
      '/images/gallery/memorable-chapter-3.jpg',
      '/images/gallery/memorable-chapter-4.jpg',
      '/images/gallery/memorable-chapter-5.jpg',
      '/images/gallery/memorable-chapter-6.jpg',
      '/images/gallery/memorable-chapter-7.jpg',
      '/images/gallery/memorable-chapter-8.jpg',
      '/images/gallery/memorable-chapter-9.jpg',
    ],
  },
  {
    id: 'silver-jubilee-25-years',
    title: 'Silver Jubilee Celebrations – 25 Years of Excellence in Cancer Care',
    images: [
      '/images/gallery/silver-jubilee-1.jpg',
      '/images/gallery/silver-jubilee-2.jpg',
    ],
  },
  {
    id: 'national-doctors-day-2026',
    title: "National Doctors' Day Celebrations 2026",
    images: [
      '/images/gallery/doctors-day-2026-1.jpg',
      '/images/gallery/doctors-day-2026-2.jpg',
      '/images/gallery/doctors-day-2026-3.jpg',
    ],
  },
];

export function GalleryPage() {
  const [selectedAlbumId, setSelectedAlbumId] = useState<string>('all');
  const [lightbox, setLightbox] = useState<{ albumId: string; index: number } | null>(null);

  const visibleAlbums =
    selectedAlbumId === 'all'
      ? GALLERY_ALBUMS
      : GALLERY_ALBUMS.filter((album) => album.id === selectedAlbumId);

  const activeLightboxAlbum = lightbox
    ? GALLERY_ALBUMS.find((a) => a.id === lightbox.albumId) ?? null
    : null;

  useEffect(() => {
    if (!lightbox || !activeLightboxAlbum) return;
    const total = activeLightboxAlbum.images.length;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') {
        setLightbox((prev) => (prev ? { ...prev, index: (prev.index + 1) % total } : null));
      }
      if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index - 1 + total) % total } : null
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox, activeLightboxAlbum]);

  return (
    <div className="w-full bg-white text-slate-900">
      <section className="w-full bg-white pt-8 pb-14 sm:pt-10 sm:pb-20" aria-label="Gallery">
        <div className="w-full px-4 sm:px-8 lg:px-12 space-y-8">
          {/* Header */}
          <div className="border-b border-slate-200 pb-5 space-y-4">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
              Gallery
            </h1>

            {/* Album Filter Tabs */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Gallery Albums">
              <button
                type="button"
                role="tab"
                aria-selected={selectedAlbumId === 'all'}
                onClick={() => setSelectedAlbumId('all')}
                className={`rounded-none border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  selectedAlbumId === 'all'
                    ? 'border-[#9B56B7] bg-[#9B56B7] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-[#9B56B7] hover:text-[#9B56B7]'
                }`}
              >
                All Albums
              </button>

              {GALLERY_ALBUMS.map((album) => {
                const isActive = selectedAlbumId === album.id;
                return (
                  <button
                    key={album.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedAlbumId(album.id)}
                    className={`rounded-none border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer text-left ${
                      isActive
                        ? 'border-[#9B56B7] bg-[#9B56B7] text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-[#9B56B7] hover:text-[#9B56B7]'
                    }`}
                  >
                    {album.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Album Sections */}
          <div className="space-y-12">
            {visibleAlbums.map((album) => (
              <div key={album.id} className="space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-l-4 border-[#9B56B7] pl-4">
                  <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900">
                    {album.title}
                  </h2>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {album.images.length} Photos
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {album.images.map((src, idx) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setLightbox({ albumId: album.id, index: idx })}
                      className="group block overflow-hidden rounded-none bg-slate-100 aspect-[4/3] w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9B56B7]"
                      aria-label={`View photo ${idx + 1} from ${album.title}`}
                    >
                      <img
                        src={src}
                        alt={`${album.title} – Photo ${idx + 1}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightbox && activeLightboxAlbum && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxAlbum.title}
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Close lightbox"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-none bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {activeLightboxAlbum.images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  const total = activeLightboxAlbum.images.length;
                  setLightbox((prev) =>
                    prev ? { ...prev, index: (prev.index - 1 + total) % total } : null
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
                  const total = activeLightboxAlbum.images.length;
                  setLightbox((prev) =>
                    prev ? { ...prev, index: (prev.index + 1) % total } : null
                  );
                }}
                aria-label="Next photo"
                className="absolute right-3 sm:right-6 flex h-11 w-11 items-center justify-center rounded-none bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div
            className="max-w-5xl max-h-[85vh] flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeLightboxAlbum.images[lightbox.index]}
              alt={`${activeLightboxAlbum.title} – Photo ${lightbox.index + 1}`}
              className="max-h-[78vh] w-auto object-contain rounded-none"
            />
            <div className="text-center text-xs sm:text-sm text-white/85">
              {activeLightboxAlbum.title} ({lightbox.index + 1} / {activeLightboxAlbum.images.length})
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
