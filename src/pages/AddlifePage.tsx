import { ExternalLink } from 'lucide-react';

const FACILITIES = [
  'Trance Zone, Yoga & Meditation',
  'Fitness Zone – Cardio Zone, Strength Zone, Power Zone, Aerobics & Tranze Zone',
  'Spa: Steam, Jacuzzi',
  'Naturopathy',
  'Ayurveda',
];

const TEAM_ROLES = [
  'lifestyle consultants',
  'Certified Fitness instructors',
  'Yoga Instructors',
  'Ayurvedic doctors',
  'Naturopathy doctors',
  'Masseurs',
];

export function AddlifePage() {
  return (
    <div className="bg-white text-slate-900">
      <section className="w-full bg-white py-8 sm:py-12" aria-label="Addlife">
        <div className="w-full px-4 sm:px-8 lg:px-12 space-y-10">
          {/* Header with Addlife Title & Logo */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 border-b border-slate-200 pb-6">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
              Addlife
            </h1>

            <div className="shrink-0 bg-white">
              <img
                src="/images/addlife-logo.png"
                alt="Addlife Logo"
                className="h-20 sm:h-24 w-auto object-contain"
              />
            </div>
          </div>

          {/* Overview Copy */}
          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-700">
            <p>
              addlife is not just another run off the mill fitness centre you come across; we focus
              on holistic approach to health &amp; help you achieve perfect harmony between mind and
              body to cope with the sustained daily pressure of the competitive world in an effective
              manner.
            </p>
            <p>
              Our dedicated outlet Prakruthi, a crown jewel in our stable of offerings, disseminates
              medical treatment based on Nature cure. An excellent world class state-of-the-art
              facility set on a sprawling 10,000 sq.ft in the midst of scenic &amp; lush green up
              market area Banjara Hills. Its proximity to KBR National Park makes it an ideal to
              clinch a prominent place among the prominent Nature Cure Centres in India.
            </p>
            <p>
              Its exotic ambience &amp; top class facilities such as Circular Jet, Spinal Water Jets
              and Underwater massages, well equipped Nutrition Lab, Demonstration Kitchen and
              well-stocked Nature stores are of international standards, unique and one of its kind
              in the country.
            </p>
          </div>

          {/* Facilities & Qualified Team Grid */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Facilities */}
            <div className="rounded-none border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
              <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900">
                We provide you the best of facilities
              </h2>
              <ul className="space-y-2.5 text-sm sm:text-base text-slate-700">
                {FACILITIES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Qualified Team */}
            <div className="rounded-none border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
              <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900">
                We boast of the following team of qualified, skilled, experienced &amp; committed
                professionals who are proven experts in their fields &amp; committed to
                compassionate healing touch.
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm sm:text-base text-slate-700">
                {TEAM_ROLES.map((role) => (
                  <li key={role} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Closing Note & External Link */}
          <div className="space-y-4 border-t border-slate-200 pt-8 text-sm sm:text-base leading-relaxed text-slate-700">
            <p>
              We provide the best of Nature Cure therapies that is on par with the best in the world
              &amp; the treatments are administered are under strict guidance and supervision of
              dedicated and experienced team of Naturopathy Doctors, Dieticians and Masseurs. Our
              therapies imbibe in itself the healing power of the five elements of nature (Vayu,
              Prithvi, Jal, Agni and Aakash) to treat various ailments to work up a sea change in
              your life.
            </p>
            <p>
              We remain your best bet to uplift your health quality to a higher status, there is
              nothing quite likes us, we are &amp; remain something different.
            </p>

            <div className="pt-2">
              <a
                href="http://www.addlife.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-none bg-[#9B56B7] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#8342A0]"
              >
                For more Details…
                <ExternalLink className="h-4 w-4 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
