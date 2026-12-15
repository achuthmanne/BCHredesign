export function FoundersTribute() {
  return (
    <section
      className="w-full bg-white py-8 sm:py-12"
      aria-label="Founders Tribute"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <div className="rounded-2xl bg-slate-50/80 p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left: Sharp-Edged Founders Photo */}
            <div className="lg:col-span-5">
              <img
                src="/images/founders.jpg"
                alt="Late Sri Nandamuri Taraka Ramarao and Smt. Nandamuri Basavatarakam"
                loading="lazy"
                className="w-full h-56 sm:h-72 rounded-none object-cover object-top"
              />
            </div>

            {/* Right: Clean Calm Tribute (Zero Pills, Zero Purple Overuse) */}
            <div className="lg:col-span-7 space-y-3 lg:pl-6">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                In Loving Memory &amp; Inspiration
              </p>

              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 leading-snug">
                Late Sri. Nandamuri Taraka Ramarao &amp; Smt. Nandamuri Basavatarakam
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                Late Sri. Nandamuri Taraka Ramarao was the former Chief Minister of Andhra Pradesh
                and his wife, Smt. Nandamuri Basavatarakam, was an unfortunate victim of cancer — in
                whose loving memory this Hospital was built by the Smt. Nandamuri Basavataraka Rama
                Rao Memorial Cancer Foundation (NBTRCF) together with the Indo-American Cancer
                Organisation (USA).
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
