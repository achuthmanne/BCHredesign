import { useState } from 'react';
import {
  AlertCircle,
  Baby,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Download,
  Droplets,
  FileText,
  Gift,
  Heart,
  Landmark,
  Mail,
  Microscope,
  PhoneCall,
  ShieldCheck,
  Stethoscope,
  Syringe,
  UserCheck,
  Utensils,
} from 'lucide-react';

const RAZORPAY_DONATE_URL = 'https://pages.razorpay.com/childhood-cancer-help';

const SECTION_80G_MODES = [
  'Cheque',
  'Demand draft',
  'Online Transfer (Net Banking, NEFT, RTGS ETC..)',
];

const WAYS_TO_DONATE = [
  {
    title: 'Foundation corpus fund',
    icon: Building2,
  },
  {
    title: 'Sponsor a treatment for a pediatric patient',
    icon: Baby,
  },
  {
    title: 'Sponsor a Chemotherapy Session',
    icon: Syringe,
  },
  {
    title: 'Sponsor Equipment',
    icon: Stethoscope,
  },
  {
    title: 'Sponsor a cancer screening package (men / women)',
    icon: ShieldCheck,
  },
  {
    title: 'Celebrate your special day at pediatric ward (birthday/anniversary)',
    icon: Gift,
  },
  {
    title: 'Sponsor a blood unit (random blood platelets)',
    icon: Droplets,
  },
  {
    title: 'Food Donation (Annadanam)',
    icon: Utensils,
  },
];

const WHY_DONATE_ITEMS = [
  {
    title: 'Support Free Treatment for Needy Cancer Patients',
    description:
      'Your donations will help provide free cancer treatment to poor and needy patients who cannot afford quality medical care. By contributing, you give them the chance to fight cancer with the best possible support.',
  },
  {
    title: 'Fund Cancer Awareness and Screening Programs',
    description:
      'The institute is committed to conducting Cancer Awareness and Screening Programs in AP, Telangana, and adjoining states. Your contributions will help these programs reach more people, especially women who are at a higher risk of breast and cervical cancer.',
  },
  {
    title: 'Make a Difference in the Lives of Cancer Patients',
    description:
      'Your small donation can have a big impact on the lives of cancer patients and their families. By supporting their treatment, you’re giving them hope, courage, and the opportunity to live a healthier life.',
  },
  {
    title: 'Improve Patient Care',
    description:
      'Cancer treatment can be physically, emotionally, and financially challenging for patients and their families. Your contributions will help us to provide vital support services, such as financial assistance, counseling, and educational resources to those in need.',
  },
  {
    title: 'Fund Cancer Research',
    description:
      'Your donations will contribute to groundbreaking research projects focused on discovering new treatments and therapies for various types of cancer. Continued research is essential for improving cancer survival rates and ultimately finding a cure.',
  },
];

const HOW_TO_DONATE_STEPS = [
  {
    step: '01',
    title: 'Choose your preferred payment method',
    description:
      'We will offer various payment options such as Paytm/Google Pay/Credit/Debit cards, and other popular methods.',
  },
  {
    step: '02',
    title: 'Enter your donation amount',
    description:
      'You can choose a predefined amount or enter a custom amount for your donation. Every contribution, big or small, makes a difference.',
  },
  {
    step: '03',
    title: 'Provide your contact information',
    description:
      'We’ll ask for your name, email address, and other basic information to process your donation securely and provide you with a receipt.',
  },
  {
    step: '04',
    title: 'Complete the payment process',
    description:
      'Follow the instructions provided by your chosen payment processor to complete your donation. Rest assured that your financial information is secure and protected throughout the transaction.',
  },
];

export function DonatePage() {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (label: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 1800);
  };

  return (
    <div className="w-full bg-white text-slate-900">
      <section className="w-full bg-white pt-8 pb-14 sm:pt-10 sm:pb-20" aria-label="Donate">
        <div className="w-full px-4 sm:px-8 lg:px-12 space-y-10">
          {/* Header & Mission Intro */}
          <div className="border-b border-slate-200 pb-8 space-y-4">
            <div className="space-y-1.5">
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                Donate an Amount
              </h1>
              <p className="text-sm sm:text-base font-medium text-[#9B56B7]">
                Greetings from Basavatarakam Indo American Cancer Hospital &amp; Research Institute.
              </p>
            </div>

            <div className="space-y-3 text-sm sm:text-base leading-relaxed text-slate-600">
              <p>
                Cancer remains a leading cause of death worldwide, impacting millions of lives each
                year. At Basavatarakam Indo American Cancer Hospital and Research Institute,
                we&rsquo;re committed to making a difference in the lives of cancer patients and
                their families by advancing research, enhancing patient care, and raising awareness
                about prevention and early detection.
              </p>
              <p>
                Basavatarakam Indo-American Cancer Hospital &amp; Research Institute, a
                not-for-profit hospital, is dedicated to providing affordable, world-class cancer
                treatment to everyone, regardless of their financial situation. With your donation,
                you can make a difference in the lives of poor and needy cancer patients, helping
                them access the care they deserve. Your small contributions can bring hope and light
                to their lives. Join us in our mission to save lives and spread awareness about
                early detection and prevention of cancer.
              </p>
            </div>
          </div>

          {/* Primary Appeal Banner + Donate Now Button */}
          <div className="rounded-none border border-[#9B56B7]/30 bg-[#F7EFFB]/60 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9B56B7]">
                <Heart className="h-4 w-4 shrink-0" />
                <span>Philanthropy &amp; Free Care Mission</span>
              </div>
              <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900">
                DONATE FOR POOR AND NEEDY CANCER PATIENTS &ndash; BASAVATARAKAM CANCER HOSPITAL
              </h2>
            </div>

            <a
              href={RAZORPAY_DONATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-none bg-[#9B56B7] px-6 py-3 text-sm sm:text-base font-semibold text-white transition-colors hover:bg-[#8342A0]"
            >
              <Heart className="h-4 w-4" />
              Donate Now
            </a>
          </div>

          {/* Awareness & Hospital Impact Videos (Muted Autoplay) */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-none border border-slate-200 bg-white overflow-hidden">
              <div className="aspect-video w-full bg-slate-950">
                <video
                  src="/videos/vidssave.com%20Basavatarakam%20Indo%20American%20Cancer%20Hospital%20-%20Hyderabad%201080P.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="border-t border-slate-200 px-4 py-3 text-sm font-semibold text-slate-900">
                Basavatarakam Indo-American Cancer Hospital &amp; Research Institute &mdash; Hyderabad
              </div>
            </div>

            <div className="rounded-none border border-slate-200 bg-white overflow-hidden">
              <div className="aspect-video w-full bg-slate-950">
                <video
                  src="/videos/cancer-awareness-1.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="border-t border-slate-200 px-4 py-3 text-sm font-semibold text-slate-900">
                Understanding Cancer &amp; Why Early Support Saves Lives (3D Awareness)
              </div>
            </div>
          </div>

          {/* Ways to Donate (Clean Structured Grid replacing Banner Image) */}
          <div className="space-y-5">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
                Ways to Donate
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Choose a cause or initiative where your contribution directly supports patients in
                need.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WAYS_TO_DONATE.map((way) => {
                const Icon = way.icon;
                return (
                  <div
                    key={way.title}
                    className="rounded-none border border-slate-200 bg-white p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-[#9B56B7] transition-colors"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-none bg-[#9B56B7] text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-sm sm:text-base font-semibold leading-snug text-slate-900">
                      {way.title}
                    </h3>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Why Donate Section */}
          <div className="space-y-5 border-t border-slate-200 pt-10">
            <div className="flex items-center gap-2.5">
              <Microscope className="h-5 w-5 text-[#9B56B7] shrink-0" />
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
                Why Donate to Basavatarakam Indo-American Cancer Hospital &amp; Research Institute?
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {WHY_DONATE_ITEMS.map((item, idx) => (
                <div
                  key={item.title}
                  className={`rounded-none border border-slate-200 border-l-4 border-l-[#9B56B7] bg-white p-6 space-y-2 ${
                    idx === WHY_DONATE_ITEMS.length - 1 ? 'md:col-span-2' : ''
                  }`}
                >
                  <h3 className="text-base sm:text-lg font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 80G Eligibility Card */}
          <div className="border-t border-slate-200 pt-10">
            <div className="rounded-none border border-slate-200 border-l-4 border-l-[#9B56B7] bg-white p-6 sm:p-8 space-y-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-[#9B56B7] shrink-0 mt-0.5" />
                <h3 className="text-base sm:text-lg font-semibold text-slate-900">
                  &ldquo;Donations Eligible for Income Tax Deduction under Section 80G.&rdquo;
                </h3>
              </div>

              <div className="space-y-3">
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  Section 80G deductions can be claimed by taxpayers when they make donations
                  through the following modes:
                </p>
                <ul className="space-y-2 text-sm sm:text-base text-slate-800">
                  {SECTION_80G_MODES.map((mode) => (
                    <li key={mode} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9B56B7]" />
                      <span className="font-medium">{mode}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-start gap-3 border border-slate-200 bg-slate-50 p-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <AlertCircle className="h-4 w-4 text-[#9B56B7] shrink-0 mt-0.5" />
                <p>
                  <strong className="font-semibold text-slate-900">Note:</strong> Contributions made
                  in kind such as clothes, medicines or food etc. are not eligible for claiming tax
                  benefits u/s 80G.
                </p>
              </div>
            </div>
          </div>

          {/* How to Donate: Bank Transfer (NEFT/RTGS) & Cheque Details (from Banner) */}
          <div className="space-y-6 border-t border-slate-200 pt-10">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
                How to Donate
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                You can contribute online via payment gateway, through NEFT/RTGS bank transfer, or
                by cheque.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
              {/* Online Portal & Cheque */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                <div className="rounded-none border border-slate-200 bg-white p-6 space-y-4">
                  <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#9B56B7]">
                    <CreditCard className="h-4 w-4 shrink-0" />
                    <span>Donate Now Online</span>
                  </div>
                  <ul className="space-y-2 text-sm sm:text-base text-slate-700">
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9B56B7]" />
                      <span>
                        At our website:{' '}
                        <strong className="font-semibold text-slate-900">
                          www.basavatarakam.org
                        </strong>
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9B56B7]" />
                      <span>Go to website there you will find a DONATE button</span>
                    </li>
                  </ul>
                  <div className="pt-1">
                    <a
                      href={RAZORPAY_DONATE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-none bg-[#9B56B7] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#8342A0]"
                    >
                      <Heart className="h-4 w-4" />
                      Donate Now
                    </a>
                  </div>
                </div>

                <div className="rounded-none border border-slate-200 bg-white p-6 space-y-3 flex-1">
                  <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#9B56B7]">
                    <FileText className="h-4 w-4 shrink-0" />
                    <span>Give Through a Cheque</span>
                  </div>
                  <p className="text-sm text-slate-600">Cheque may be drawn in favour of:</p>
                  <ol className="space-y-2 text-sm sm:text-base font-semibold text-slate-900">
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#9B56B7]">1.</span>
                      <span>Pay to &ldquo;Smt.NBTRMCF&rdquo;</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#9B56B7]">2.</span>
                      <span>&ldquo;Basavatarakam Indo American Cancer Hospital&rdquo;</span>
                    </li>
                  </ol>
                </div>
              </div>

              {/* NEFT / RTGS Bank Details */}
              <div className="lg:col-span-7 rounded-none border border-slate-200 border-l-4 border-l-[#9B56B7] bg-white p-6 sm:p-8 flex flex-col justify-between gap-5">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#9B56B7]">
                    <Landmark className="h-4 w-4 shrink-0" />
                    <span>1. Donate through Online (NEFT, RTGS)</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-slate-900">
                    Following are the Bank Details
                  </h3>
                </div>

                <div className="border border-slate-200 divide-y divide-slate-200 text-sm sm:text-base">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 px-4 py-3">
                    <div className="sm:col-span-4 font-semibold text-slate-700">1. Bank Name</div>
                    <div className="sm:col-span-8 font-medium text-slate-900">
                      Union Bank of India
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 px-4 py-3 items-center">
                    <div className="sm:col-span-4 font-semibold text-slate-700">2. A/c No</div>
                    <div className="sm:col-span-8 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-slate-900 tracking-wide">
                        151411100000070
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy('acno', '151411100000070')}
                        className="inline-flex items-center gap-1.5 rounded-none border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-[#9B56B7] hover:text-[#9B56B7] cursor-pointer"
                      >
                        {copiedField === 'acno' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#9B56B7]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 px-4 py-3">
                    <div className="sm:col-span-4 font-semibold text-slate-700">3. A/c Name</div>
                    <div className="sm:col-span-8 font-semibold text-slate-900">
                      SMT NANDAMURI BASAVATARAKA RAMARAO MEMORIAL CANCER FOUNDATION
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 px-4 py-3">
                    <div className="sm:col-span-4 font-semibold text-slate-700">4. Branch</div>
                    <div className="sm:col-span-8 font-medium text-slate-900">
                      Road No 14, Banjara Hills
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 px-4 py-3 items-center">
                    <div className="sm:col-span-4 font-semibold text-slate-700">5. IFSC CODE</div>
                    <div className="sm:col-span-8 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-[#9B56B7] tracking-wide">
                        UBIN0815144
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy('ifsc', 'UBIN0815144')}
                        className="inline-flex items-center gap-1.5 rounded-none border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-[#9B56B7] hover:text-[#9B56B7] cursor-pointer"
                      >
                        {copiedField === 'ifsc' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#9B56B7]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Step Online Donation Guide */}
          <div className="space-y-6 border-t border-slate-200 pt-10">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
              How to Donate to Basavatarakam Indo-American Cancer Hospital &amp; Research Institute
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {HOW_TO_DONATE_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-none border border-slate-200 bg-white p-6 space-y-3"
                >
                  <div className="text-xs font-semibold uppercase tracking-widest text-[#9B56B7]">
                    Step {item.step}
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
              ))}
            </div>

            {/* Editorial Quote Callout */}
            <div className="rounded-none border border-[#9B56B7]/35 bg-white px-6 py-8 sm:px-12 sm:py-10 text-center space-y-4">
              <blockquote className="font-editorial italic text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-tight text-[#9B56B7] leading-snug max-w-3xl mx-auto">
                &ldquo;Small acts of kindness can light up the darkest of times.&rdquo;
              </blockquote>
              <p className="font-editorial text-lg sm:text-xl text-slate-700 leading-relaxed max-w-4xl mx-auto">
                By donating to Basavatarakam Indo-American Cancer Hospital &amp; Research Institute,
                you&rsquo;re not only supporting quality cancer treatment but also empowering the
                less privileged to fight this battle with hope and strength. Let&rsquo;s join hands
                to save lives and make the world a brighter place for those in need.
              </p>
            </div>

            {/* Bottom Appeal Bar */}
            <div className="rounded-none border border-[#9B56B7]/30 bg-[#F7EFFB]/60 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="text-base sm:text-lg font-semibold tracking-tight text-slate-900">
                DONATE FOR POOR AND NEEDY CANCER PATIENTS &ndash; BASAVATARAKAM CANCER HOSPITAL
              </div>
              <a
                href={RAZORPAY_DONATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-none bg-[#9B56B7] px-6 py-3 text-sm sm:text-base font-semibold text-white transition-colors hover:bg-[#8342A0]"
              >
                <Heart className="h-4 w-4" />
                Donate Now
              </a>
            </div>
          </div>

          {/* Donor Form & 80G Certification Process */}
          <div className="space-y-6 border-t border-slate-200 pt-10">
            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
                Donor Form &amp; 80G Certification Guidelines
              </h2>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://induscancer.com/donor-letter-2023-2024/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-none bg-[#9B56B7] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#8342A0]"
                >
                  <Download className="h-4 w-4" />
                  Download Donor Form (Word Format)
                </a>
                <a
                  href="https://induscancer.com/donor-letter-2023-2024-2/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-none border border-[#9B56B7] bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#9B56B7] transition-colors hover:bg-[#F7EFFB]"
                >
                  <Download className="h-4 w-4" />
                  Download Donor Form (PDF Format)
                </a>
                <a
                  href="https://induscancer.com/wp-content/uploads/2023/08/DONOR-LETTER-2023-2024.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-none border border-slate-300 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 transition-colors hover:border-[#9B56B7] hover:text-[#9B56B7]"
                >
                  <FileText className="h-4 w-4" />
                  Donor Form PDF (2023&ndash;2024)
                </a>
                <a
                  href="http://induscancer.com/donor-letter-2022-2023/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-none border border-slate-300 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 transition-colors hover:border-[#9B56B7] hover:text-[#9B56B7]"
                >
                  <Download className="h-4 w-4" />
                  Download Donation Form (2022&ndash;2023)
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="rounded-none border border-slate-200 border-l-4 border-l-[#9B56B7] bg-white p-6 space-y-2.5">
                <h3 className="text-base sm:text-lg font-semibold text-slate-900">
                  Why is the Donor Form important?
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                  The Donor Form is a legal requirement that allows us to process your donation and
                  provide you with the 80G certificate. Without the Donor Form, we will not be able
                  to proceed with the 80G certification process.
                </p>
              </div>

              <div className="rounded-none border border-slate-200 border-l-4 border-l-[#9B56B7] bg-white p-6 space-y-2.5">
                <h3 className="text-base sm:text-lg font-semibold text-slate-900">
                  What should you do?
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                  To ensure you receive the benefits of your donation, please download the Donor
                  Form from above link: Kindly complete the form with accurate information and send
                  it along with the payment details. Please submit the Donor Form within one week of
                  your donation to avoid any delays in obtaining your 80G certificate.
                </p>
                <p className="text-sm leading-relaxed text-slate-600">
                  We understand the importance of tax benefits, and we want to ensure that you can
                  avail of them promptly. By submitting the Donor Form as soon as possible, you will
                  help us expedite the process.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border border-slate-200 bg-slate-50 p-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <AlertCircle className="h-4 w-4 text-[#9B56B7] shrink-0 mt-0.5" />
              <p>
                <strong className="font-semibold text-slate-900">Note:</strong> Download the donor
                form and duly fill it and send along with the payment (For all NEFT transactions at{' '}
                <a
                  href="mailto:donations@basavatarakam.org"
                  className="font-semibold text-[#9B56B7] hover:underline"
                >
                  donations@basavatarakam.org
                </a>
                ). Your generosity and support are invaluable to us, and we appreciate your
                cooperation in this matter. Thank you for making a difference.
              </p>
            </div>
          </div>

          {/* Finance & Donor Affairs Contact Inquiries */}
          <div className="space-y-5 border-t border-slate-200 pt-10">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
                80G Certificate, NEFT &amp; International Currency Inquiries
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                For any inquiries related to Income Tax 80G Certificate, NEFT &amp; International
                currency transactions, please feel free to reach out:
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* 1. Finance Department */}
              <div className="rounded-none border border-slate-200 bg-white p-6 space-y-4">
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#9B56B7]">
                  <UserCheck className="h-4 w-4 shrink-0" />
                  <span>1. Finance Department (NEFT &amp; International Currency)</span>
                </div>
                <div className="space-y-1">
                  <div className="text-base sm:text-lg font-semibold text-slate-900">
                    CH GOPAL RAO
                  </div>
                  <div className="text-sm text-slate-600">
                    General Manager of Finance Department &mdash; BASAVATARAKAM INDO AMERICAN CANCER
                    HOSPITAL &amp; RESEARCH INSTITUTE
                  </div>
                </div>
                <div className="space-y-2 border-t border-slate-200 pt-3 text-sm text-slate-700">
                  <div className="flex items-start gap-2.5">
                    <PhoneCall className="h-4 w-4 text-[#9B56B7] shrink-0 mt-0.5" />
                    <span>
                      <a
                        href="tel:04023551235"
                        className="font-semibold text-slate-900 hover:text-[#9B56B7]"
                      >
                        040 &ndash; 2355 1235
                      </a>{' '}
                      &amp; Dial Extn. No: <strong className="text-slate-900">2229</strong>
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Mail className="h-4 w-4 text-[#9B56B7] shrink-0 mt-0.5" />
                    <div className="flex flex-wrap gap-x-2 gap-y-1">
                      <a
                        href="mailto:gmfinance@basavatarakam.org"
                        className="font-semibold text-[#9B56B7] hover:underline"
                      >
                        gmfinance@basavatarakam.org
                      </a>
                      <span className="text-slate-400">/</span>
                      <a
                        href="mailto:accounts@basavatarakam.org"
                        className="font-semibold text-[#9B56B7] hover:underline"
                      >
                        accounts@basavatarakam.org
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. Communication and Donor Affairs Department */}
              <div className="rounded-none border border-slate-200 bg-white p-6 space-y-4">
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#9B56B7]">
                  <Heart className="h-4 w-4 shrink-0" />
                  <span>2. Communication and Donor Affairs Department</span>
                </div>
                <div className="space-y-1">
                  <div className="text-base sm:text-lg font-semibold text-slate-900">
                    Donor Support &amp; Receipt Desk
                  </div>
                  <div className="text-sm text-slate-600">
                    Submit filled Donor Forms &amp; payment confirmations for 80G tax receipts.
                  </div>
                </div>
                <div className="space-y-2 border-t border-slate-200 pt-3 text-sm text-slate-700">
                  <div className="flex items-start gap-2.5">
                    <PhoneCall className="h-4 w-4 text-[#9B56B7] shrink-0 mt-0.5" />
                    <span>
                      Mobile:{' '}
                      <a
                        href="tel:7729800800"
                        className="font-semibold text-slate-900 hover:text-[#9B56B7]"
                      >
                        7729 800 800
                      </a>{' '}
                      &bull; Landline:{' '}
                      <a
                        href="tel:04023551235"
                        className="font-semibold text-slate-900 hover:text-[#9B56B7]"
                      >
                        040 &ndash; 2355 1235
                      </a>{' '}
                      Extn: <strong className="text-slate-900">2427</strong>
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Mail className="h-4 w-4 text-[#9B56B7] shrink-0 mt-0.5" />
                    <a
                      href="mailto:donations@basavatarakam.org"
                      className="font-semibold text-[#9B56B7] hover:underline"
                    >
                      donations@basavatarakam.org
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-none border border-slate-200 bg-white p-6 space-y-2 text-sm sm:text-base text-slate-600 leading-relaxed">
              <p>
                Once again, we sincerely thank you for your kindness and support. Your contribution
                significantly impacts the lives of cancer patients and enables us to continue our
                mission of providing world-class cancer treatment and care to those in need.
              </p>
              <p className="font-semibold text-slate-900">
                With deep appreciation and warm regards,
                <br />
                Basavatarakam Indo-American Cancer Hospital &amp; Research Institute
              </p>
            </div>
          </div>

          {/* Institutional Seals, Logos & Gratitude Banner */}
          <div className="border-t border-slate-200 pt-10">
            <div className="rounded-none border border-slate-200 bg-white px-6 py-8 sm:px-10 sm:py-9 space-y-6">
              <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 lg:gap-14">
                <img
                  src="/images/footer-logo-mark.png"
                  alt="Basavatarakam Indo-American Cancer Hospital & Research Institute"
                  className="h-24 sm:h-28 w-auto object-contain shrink-0"
                />

                <img
                  src="/images/esmo-logo.png"
                  alt="ESMO Designated Centres of Integrated Oncology and Palliative Care"
                  className="h-24 sm:h-28 w-auto object-contain shrink-0"
                />

                <img
                  src="/images/nabh-badge.jpg"
                  alt="NABH Accredited Hospital — Patient Safety & Quality of Care"
                  className="h-24 sm:h-28 w-24 sm:w-28 object-contain shrink-0"
                />

                <img
                  src="/images/25-years-badge.jpg"
                  alt="25 Years of Excellence in Cancer Care"
                  className="h-24 sm:h-28 w-24 sm:w-28 rounded-full object-contain shrink-0"
                />
              </div>

              <div className="border-t border-slate-200 pt-5 text-center">
                <p className="text-sm sm:text-base font-semibold uppercase tracking-[0.14em] text-[#9B56B7]">
                  THANK YOU FOR SUPPORTING FOR A GREAT CAUSE
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
