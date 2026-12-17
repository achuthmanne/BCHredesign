import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Banknote,
  BedDouble,
  Clock,
  Coffee,
  CreditCard,
  ExternalLink,
  FileCheck2,
  HeartPulse,
  Languages,
  Mail,
  PhoneCall,
  Plane,
  ShieldPlus,
  Smartphone,
  Tv,
  UserCheck,
  Utensils,
} from 'lucide-react';
import { DepartmentAccordion, type AccordionSectionItem } from '../components/DepartmentAccordion';

const INTERNATIONAL_GALLERY = [
  {
    src: '/images/international/facility-1.jpg',
    alt: 'International Patients Wing Corridor & Lounge',
  },
  {
    src: '/images/international/facility-2.jpg',
    alt: 'International Patients Dedicated Reception Desk',
  },
  {
    src: '/images/international/facility-3.jpg',
    alt: 'International Patients Waiting & Dining Lounge',
  },
  {
    src: '/images/international/facility-4.jpg',
    alt: 'International Patients Private Suite Room',
  },
];

const TYPING_FACILITIES = [
  'Airport Transfers',
  'International News Channels',
  'Visa Assistance',
  'Personal Assistance',
  'Affordable accommodation',
  'Nursing Service',
  '24-Hour Medical Assistance',
  'Comprehensive Cancer care',
  'Five Star Room Facility',
  'Continental Food',
  'Local Sim card',
  'Affordable and Reasonable Charges',
  'ATM facility',
  'Language Interpreter',
  'Room with Coffee maker, Microwave Oven, Refrigerator',
];

const FACILITY_CARDS = [
  { label: 'Airport Transfers', icon: Plane },
  { label: 'International News Channels', icon: Tv },
  { label: 'Visa Assistance', icon: FileCheck2 },
  { label: 'Personal Assistance', icon: UserCheck },
  { label: 'Affordable accommodation', icon: BedDouble },
  { label: 'Nursing Service', icon: HeartPulse },
  { label: '24-Hour Medical Assistance', icon: Clock },
  { label: 'Comprehensive Cancer care', icon: ShieldPlus },
  { label: 'Five Star Room Facility', icon: BedDouble },
  { label: 'Continental Food', icon: Utensils },
  { label: 'Local Sim card', icon: Smartphone },
  { label: 'Affordable and Reasonable Charges', icon: Banknote },
  { label: 'ATM facility', icon: CreditCard },
  { label: 'Language Interpreter', icon: Languages },
  { label: 'Room with Coffee maker, Microwave Oven, Refrigerator', icon: Coffee },
];

const PLAN_VISIT_ITEMS: AccordionSectionItem[] = [
  {
    id: 'step-1',
    title: 'First Step – Know about BIACH',
    content: (
      <p>
        Through our website (with facility to convert and read in your language) we have tried to
        provide you complete information about our hospitals, doctors and range of services.
        We&rsquo;ve also strived to answer your doubts and queries about why you should choose
        BIACH, India as your Cancer care destination. Do take time to find out who we are, where
        we are, what services we provide, and what our hospital facilities are.
      </p>
    ),
  },
  {
    id: 'step-2',
    title: 'Second Step – Choose Your Oncology Specialist',
    content: (
      <p>
        BIACH with its vast pool of internationally qualified doctors ensures that you get the best
        resource in each Cancer specialty to offer you the best possible treatment options. Our
        medical fraternity represents over 6 specialties Medical Oncology, Surgical Oncology,
        Radiation Oncology, Bone marrow Transplant -BMT, Palliative care and Pain Management.{' '}
        <Link to="/doctors" className="font-semibold text-[#9B56B7] hover:underline">
          Find a Doctor
        </Link>{' '}
        section in this website offering their profiles. We request you to fill in the request
        information form so that we can refer you to the appropriate doctor.
      </p>
    ),
  },
  {
    id: 'step-3',
    title: 'Third Step – Preliminary Medical Assessment (Within 24 Hours)',
    content: (
      <p>
        BIACH aims to respond to your query within 24 hours. Depending on the nature of the medical
        help required, the response could include requesting you for copies of investigation reports,
        your Medical advisor&rsquo;s observations for a preliminary assessment of your case and
        advice on medical procedure along with an affordable estimate/quote or if the concerned
        doctor feels that you need more investigations to assess, you will be advised accordingly.
      </p>
    ),
  },
  {
    id: 'step-4',
    title: 'Fourth Step – Your Travel Guidelines',
    content: (
      <div className="space-y-3">
        <p>
          If you are traveling to India for medical reasons, here are certain guidelines for
          planning your journey:
        </p>
        <ul className="space-y-2">
          {[
            'Assessment by your doctor on your fitness to travel in your medical condition.',
            'You should have already considered our hospital’s accreditation, awards and recognition, facility, cost affordability, attendants facility, and attached guest house at affordable cost.',
            'Find out about the procedure and compare your expectations with what’s achievable by the surgery. Also enquire about follow-up care needed, time required for recovery, physical therapy, etc.',
            'Please note that in most cases the final decisions on your treatment will be made only after the doctor meets you and examines you in person. It is possible that your doctor, upon examining you, may decide you are not fit for surgery, or recommends treatment different from what you planned.',
            'Certain documents must always be with you. Ensure that you carry copies of the same and keep the originals in a safe place when abroad.',
            'Records like X-Rays, MRIs, health histories, photographs, immunization records, prescriptions, and any other health records relevant to the surgery. Remember to carry all these medical reports and any medicines in your carry-on luggage.',
            'Credit cards, debit cards and travelers checks: Bring some local currency, travelers checks and one or two major credit cards and debit cards.',
            'Your Passport will be a valid proof of identity and make sure it will remain valid while you’re traveling. You need a minimum of 6 months validity to obtain VISA.',
          ].map((point) => (
            <li key={point} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9B56B7]" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    id: 'step-5',
    title: 'Fifth Step – While you are in India',
    content: (
      <p>
        The international patients division of BIACH can help organize your stay in affordable
        &amp; comfortable guest rooms prior and post your treatment if required according to your
        budget.
      </p>
    ),
  },
  {
    id: 'step-6',
    title: 'Sixth Step – To remember while you are at our hospital',
    content: (
      <div className="space-y-3">
        <p>
          <strong className="font-semibold text-slate-900">Registration at Hospital:</strong> You
          are required to produce your passport at the registration counter to get registered at our
          hospital. The hospital will maintain a copy of your passport (Photo page and visa page) in
          your hospital record. This is mandatory and is based on the directives from the Government
          of India.
        </p>
        <p>
          <strong className="font-semibold text-slate-900">Visa:</strong> If you are travelling on
          a medical visa, you are required to register at the Foreigners Regional Registration Office
          within 14 days of your arrival. The prescribed format for the same is available at the
          International Patients Service Desk. Patients from Pakistan and Bangladesh are required to
          register their arrival within 24 hours with the nearest Police Station/Commissioner&rsquo;s
          Office. Our staff will assist you at every step.
        </p>
        <p>
          <strong className="font-semibold text-slate-900">Payments:</strong> We accept all major
          credit cards like VISA, MASTER CARD, AMEX &amp; CIRRUS and Traveler&rsquo;s cheques. We
          also accept payment for In-patient services in the following currencies: USD, CAD, Euro,
          Pound Sterling, Omani Riyal, UAE Dirham, Kuwait Dinar, Saudi Riyal, Singapore Dollars etc.
          We also have a payment gateway on the website for select locations.
        </p>
        <p>
          <strong className="font-semibold text-slate-900">ATM &amp; Bank Facility:</strong> ATM
          &amp; Bank Facility are available in the hospital with facility to exchange international
          currencies and draw equivalent INDIAN Currency in the ATM.
        </p>
      </div>
    ),
  },
  {
    id: 'step-7',
    title: 'Seventh Step – Telangana Tourism',
    content: (
      <div className="space-y-3">
        <p>Explore tourist attractions and visitor information across Telangana &amp; Hyderabad.</p>
        <a
          href="http://www.telanganatourism.gov.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-none bg-[#9B56B7] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#8342A0]"
        >
          Click here to visit Telangana Tourism
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    ),
  },
  {
    id: 'more-details',
    title: 'For More Details – Contact International Wing',
    content: (
      <div className="space-y-3">
        <div className="font-semibold text-slate-900">Contact Emails:</div>
        <div className="flex flex-col gap-1.5">
          {[
            'gmbd@basavatarakam.org',
            'internationalwing@basavatarakam.org',
            'webadmin@basavatarakam.org',
          ].map((email) => (
            <a
              key={email}
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 font-semibold text-[#9B56B7] hover:underline w-fit"
            >
              <Mail className="h-4 w-4 shrink-0" />
              <span>{email}</span>
            </a>
          ))}
        </div>
        <div className="border border-slate-200 bg-slate-50 p-4 text-xs sm:text-sm text-slate-700">
          <strong className="font-semibold text-slate-900">Note:</strong> We have two Executives
          in the International Wing to take care of Arrivals and Facilitation of Visiting
          International Patients.
        </div>
      </div>
    ),
  },
];

function useTypewriter(phrases: string[], typingSpeed = 55, deletingSpeed = 30, pauseMs = 1500) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex] ?? '';

    if (!isDeleting && charIndex === currentPhrase.length) {
      const pauseTimer = setTimeout(() => setIsDeleting(true), pauseMs);
      return () => clearTimeout(pauseTimer);
    }

    if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
      return;
    }

    const stepTimer = setTimeout(
      () => {
        setCharIndex((prev) => prev + (isDeleting ? -1 : 1));
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(stepTimer);
  }, [charIndex, isDeleting, phraseIndex, phrases, typingSpeed, deletingSpeed, pauseMs]);

  return (phrases[phraseIndex] ?? '').slice(0, charIndex);
}

export function InternationalPatientsPage() {
  const typedText = useTypewriter(TYPING_FACILITIES);
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % INTERNATIONAL_GALLERY.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const currentSlide = INTERNATIONAL_GALLERY[slideIndex];

  return (
    <div className="w-full bg-white text-slate-900">
      <section
        className="w-full bg-white pt-8 pb-14 sm:pt-10 sm:pb-20"
        aria-label="International Patients"
      >
        <div className="w-full px-4 sm:px-8 lg:px-12 space-y-10">
          {/* Header + Helpline + Clean Inline Typewriter */}
          <div className="border-b border-slate-200 pb-6 space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                International Patients
              </h1>

              <a
                href="tel:7729800800"
                className="inline-flex items-center gap-2 rounded-none border border-[#9B56B7] bg-white px-4 py-2 text-sm sm:text-base font-semibold text-[#9B56B7] transition-colors hover:bg-[#9B56B7] hover:text-white w-fit"
              >
                <PhoneCall className="h-4 w-4 shrink-0" />
                <span>7729 800 800</span>
              </a>
            </div>

            <div
              className="min-h-[2.75rem] flex items-center text-lg sm:text-2xl font-semibold tracking-tight text-slate-800"
              aria-live="polite"
            >
              <span>
                Our Facilities Offer{' '}
                <span className="text-[#9B56B7]">{typedText}</span>
                <span
                  className="inline-block w-0.5 h-5 sm:h-6 bg-[#9B56B7] ml-1 align-middle animate-pulse"
                  aria-hidden="true"
                />
              </span>
            </div>
          </div>

          {/* Pure Borderless Panoramic Wing Slider (Zero Overlays on Image) */}
          <div
            className="w-full space-y-3"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <img
              src={currentSlide.src}
              alt={currentSlide.alt}
              className="w-full h-auto rounded-none block"
            />

            <div className="flex items-center justify-center gap-2">
              {INTERNATIONAL_GALLERY.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`View slide ${idx + 1}`}
                  className={`h-2 w-2 rounded-full transition-colors cursor-pointer ${
                    idx === slideIndex ? 'bg-[#9B56B7]' : 'bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Facilities Grid */}
          <div className="space-y-5">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
              Facilities
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {FACILITY_CARDS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-none border border-slate-200 bg-white p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-[#9B56B7] transition-colors"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-none bg-[#9B56B7] text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-sm sm:text-base font-semibold leading-snug text-slate-900">
                      {item.label}
                    </h3>
                  </div>
                );
              })}
            </div>
          </div>

          {/* How to Plan Your Visit */}
          <div className="space-y-6 border-t border-slate-200 pt-10">
            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
                How to Plan Your Visit
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                We understand that seeking medical treatment outside your home country can be a
                physically and emotionally exhausting experience and we know that it can be
                stressful too. The International Patient&rsquo;s Department at Basavatarakam Indo
                American Cancer Hospital-Hyderabad-India strives to ensure that you not only feel at
                home, but also go back to your country in good health and cheer.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                Following these steps would help you to visit us, get right diagnosis, take right
                treatment at affordable cost and go back with satisfaction and confidence.
              </p>
            </div>

            <DepartmentAccordion items={PLAN_VISIT_ITEMS} />
          </div>
        </div>
      </section>
    </div>
  );
}
