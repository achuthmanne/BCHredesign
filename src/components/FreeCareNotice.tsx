export function FreeCareNotice() {
  return (
    <section
      className="w-full bg-white py-6 sm:py-8"
      aria-label="Free cancer treatment for underprivileged patients"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <div className="rounded-2xl border border-[#9B56B7]/40 bg-white px-6 py-7 text-center sm:px-12 sm:py-9">
          <div className="mx-auto max-w-4xl space-y-3">
            {/* Purple Heart with Heartbeat ECG Line Design */}
            <div className="flex justify-center pb-1">
              <svg
                viewBox="0 0 64 56"
                className="h-11 w-12 sm:h-12 sm:w-14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M32 51.5C32 51.5 6 35.4 6 18.8C6 10.6 12.5 4.5 20.5 4.5C25.4 4.5 29.7 6.8 32 10.4C34.3 6.8 38.6 4.5 43.5 4.5C51.5 4.5 58 10.6 58 18.8C58 35.4 32 51.5 32 51.5Z"
                  fill="#9B56B7"
                />
                <path
                  d="M12.5 25.5H21.5L25.2 17.5L29.6 33.5L34.4 15L38.4 29.5L41.5 25.5H51.5"
                  stroke="#FFFFFF"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <h2 className="font-editorial italic text-2xl sm:text-[34px] font-semibold tracking-tight text-[#9B56B7] leading-snug">
              We have the facility to treat poor cancer patients free of cost.
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Please Contact Social Work Department &mdash; Basavatarakam Indo-American Cancer
              Hospital &amp; Research Institute
            </p>

            <div className="pt-1">
              <a
                href="tel:04023551235"
                className="inline-flex items-center text-sm sm:text-base font-medium text-slate-900 hover:text-[#9B56B7] transition-colors"
              >
                <span>
                  Ph No:{' '}
                  <span className="font-sharp-num text-base sm:text-lg font-semibold tracking-wider">
                    040 - 2355 1235
                  </span>{' '}
                  &bull; Extn:{' '}
                  <span className="font-sharp-num text-base sm:text-lg font-semibold tracking-wider">
                    2469
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
