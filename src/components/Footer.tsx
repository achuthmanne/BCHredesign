import { Link } from 'react-router-dom';
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
} from 'lucide-react';

const PATIENT_LINKS = [
  { label: 'Book Online Appointment', to: '/book-appointment' },
  { label: 'Find a Doctor', to: '/doctors' },
  { label: 'Oncology Departments', to: '/departments' },
  { label: 'Patient Care & Free Aid', to: '/patient-care' },
  { label: 'International Patients', to: '/international-patients' },
  { label: 'Cancer Risk Assessment', to: '/cancer-risk-assessment' },
];

const INSTITUTE_LINKS = [
  { label: 'About Us & Heritage', to: '/about' },
  { label: 'Academics (DNB & Nursing)', to: '/academics' },
  { label: 'Research & Development', to: '/research' },
  { label: 'Addlife Holistic Care', to: '/addlife' },
  { label: 'How You Can Help / Donate', to: '/donate' },
  { label: 'Careers & Blogs', to: '/careers' },
];

const DISCLOSURE_LINKS = [
  { label: 'Feedback', to: '/feedback' },
  { label: 'Grievance Redressal', to: '/grievance-redressal' },
  { label: 'Bio-Medical Waste Report', to: '/biomedical-waste-report' },
  { label: 'Contact Us', to: '/contact' },
];

const SOCIALS = [
  { name: 'Facebook', href: 'https://www.facebook.com/BasavatarakamCancerHospital/', icon: Facebook },
  { name: 'X / Twitter', href: 'https://twitter.com/biachri', icon: Twitter },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/basavatarakam-indo-american-cancer-hospital-and-research-institute/', icon: Linkedin },
  { name: 'YouTube', href: 'https://www.youtube.com/@BasavatarakamCancerHospital', icon: Youtube },
  { name: 'Instagram', href: 'https://www.instagram.com/basavatarakamcancerhospital/', icon: Instagram },
];

export function Footer() {
  return (
    <footer className="relative w-full overflow-hidden text-white">
      {/* Hospital Building Background Image */}
      <img
        src="/images/footer-hospital-bg.jpg"
        alt=""
        loading="lazy"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full rounded-none object-cover object-center"
      />

      {/* Deeper Thicker Translucent Brand Purple Cover Overlay */}
      <div
        className="pointer-events-none absolute inset-0 bg-[#8342A0]/94"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full px-4 py-12 sm:px-8 sm:py-14 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Sharp Logo Mark + NABH Seal */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-4">
              <Link
                to="/"
                className="inline-flex shrink-0 rounded-none bg-white p-2"
                aria-label="Basavatarakam Indo-American Cancer Hospital & Research Institute"
              >
                <img
                  src="/images/footer-logo-mark.png"
                  alt="Basavatarakam"
                  className="h-16 w-auto rounded-none object-contain"
                />
              </Link>

              <div className="inline-flex shrink-0 rounded-none bg-white p-1.5">
                <img
                  src="/images/nabh-badge.jpg"
                  alt="NABH Accredited Hospital"
                  className="h-16 w-16 rounded-none object-contain"
                />
              </div>
            </div>

            <p className="text-sm leading-relaxed text-white/90 max-w-sm">
              A non-profit 500+ bed comprehensive cancer care &amp; research institute dedicated to
              delivering compassionate, world-class oncology treatment since June 22, 2000.
            </p>

            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded-md border border-white/35 bg-white/10 px-2.5 py-1">
                NABH Accredited
              </span>
              <span className="rounded-md border border-white/35 bg-white/10 px-2.5 py-1">
                NABL Labs
              </span>
              <span className="rounded-md border border-white/35 bg-white/10 px-2.5 py-1">
                ESMO Centre
              </span>
            </div>
          </div>

          {/* Column 2: Patient Care */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">
              Patient Care
            </h3>
            <ul className="space-y-2.5 text-sm">
              {PATIENT_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Institute & Academics */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">
              Institute &amp; Compliance
            </h3>
            <ul className="space-y-2.5 text-sm">
              {INSTITUTE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Campuses, Contact & Social */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">
              Contact &amp; Campuses
            </h3>

            <ul className="space-y-3 text-sm text-white/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 mt-1 text-white" />
                <div>
                  <div className="font-semibold text-white">Hyderabad Campus</div>
                  <div className="text-xs text-white/85 leading-relaxed">
                    Road No. 10, Banjara Hills, Hyderabad &ndash; 500034, Telangana
                  </div>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 mt-1 text-white" />
                <div>
                  <div className="font-semibold text-white">Amaravati (Thulluru)</div>
                  <div className="text-xs text-white/85">AP Capital Region Campus</div>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 shrink-0 mt-1 text-white" />
                <div className="space-y-0.5">
                  <div>
                    Toll Free:{' '}
                    <a
                      href="tel:+180042536666"
                      className="font-sharp-num font-semibold text-white hover:opacity-85"
                    >
                      +1800-4253-6666
                    </a>
                  </div>
                  <div className="text-xs text-white/85 font-sharp-num">
                    040-2355 1235 &bull; 040-2355 6655 (Extn: 2469)
                  </div>
                </div>
              </li>

              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-white" />
                <a
                  href="mailto:info@basavatarakam.org"
                  className="text-white/90 hover:text-white transition-colors"
                >
                  info@basavatarakam.org
                </a>
              </li>
            </ul>

            <div className="flex items-center gap-2 pt-1">
              {SOCIALS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/35 text-white hover:bg-white hover:text-[#9B56B7] transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Compliance Bar */}
        <div className="mt-10 flex flex-col gap-3 border-t border-white/20 pt-6 text-xs text-white/85 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} Basavatarakam Indo-American Cancer Hospital &amp;
            Research Institute. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            {DISCLOSURE_LINKS.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
