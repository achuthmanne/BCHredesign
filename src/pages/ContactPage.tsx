import { Link } from 'react-router-dom';
import { Calendar, ExternalLink, Mail, MapPin, PhoneCall, Stethoscope } from 'lucide-react';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/Basavatarakam+Indo+American+Cancer+Hospital+%26+Research+Institute/@17.4171079,78.4305233,831m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3bcb972baaf190ef:0x12a92d28ddb5bc24!8m2!3d17.4171079!4d78.4305233!16s%2Fg%2F1tkv86h1?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D';

const GOOGLE_MAPS_EMBED_URL =
  'https://www.google.com/maps?q=Basavatarakam+Indo+American+Cancer+Hospital+%26+Research+Institute,17.4171079,78.4305233&z=16&output=embed';

export function ContactPage() {
  return (
    <div className="w-full bg-white text-slate-900">
      <section className="w-full bg-white pt-8 pb-14 sm:pt-10 sm:pb-20" aria-label="Contact">
        <div className="w-full px-4 sm:px-8 lg:px-12 space-y-8">
          {/* Header */}
          <div className="border-b border-slate-200 pb-4">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
              Contact
            </h1>
          </div>

          {/* Main Contact Grid */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
            {/* Left: Contact Information Cards */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {/* Address */}
              <div className="rounded-none border border-slate-200 bg-white p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#9B56B7]">
                  <MapPin className="h-4 w-4 shrink-0" />
                  <span>Hospital Address</span>
                </div>
                <p className="text-sm sm:text-base font-medium leading-relaxed text-slate-800">
                  Basavatarakam Indo American Cancer Hospital &amp; Research Institute, Road No 10,
                  Banjara Hills, Hyderabad-500034, Telangana, India.
                </p>
                <div className="pt-1">
                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-none bg-[#9B56B7] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#8342A0]"
                  >
                    <MapPin className="h-4 w-4" />
                    Open in Google Maps
                    <ExternalLink className="h-3.5 w-3.5 opacity-85" />
                  </a>
                </div>
              </div>

              {/* Phone Numbers */}
              <div className="rounded-none border border-slate-200 bg-white p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#9B56B7]">
                  <PhoneCall className="h-4 w-4 shrink-0" />
                  <span>Phone / Helpline</span>
                </div>
                <div className="flex flex-col gap-2 text-base sm:text-lg font-semibold text-slate-900">
                  <a
                    href="tel:7729800800"
                    className="inline-flex items-center gap-2.5 text-slate-900 hover:text-[#9B56B7] transition-colors w-fit"
                  >
                    <span>7729 800 800</span>
                  </a>
                  <a
                    href="tel:04023551235"
                    className="inline-flex items-center gap-2.5 text-slate-900 hover:text-[#9B56B7] transition-colors w-fit"
                  >
                    <span>040- 2355 1235</span>
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="rounded-none border border-slate-200 bg-white p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#9B56B7]">
                  <Mail className="h-4 w-4 shrink-0" />
                  <span>Email</span>
                </div>
                <div>
                  <a
                    href="mailto:info@basavatarakam.org"
                    className="text-base sm:text-lg font-semibold text-[#9B56B7] hover:underline break-all"
                  >
                    info@basavatarakam.org
                  </a>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="rounded-none border border-slate-200 bg-[#F7EFFB]/40 p-6 space-y-3 mt-auto">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Appointments &amp; Specialists
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/book-appointment"
                    className="inline-flex items-center gap-2 rounded-none bg-[#9B56B7] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#8342A0]"
                  >
                    <Calendar className="h-4 w-4" />
                    Book Appointment
                  </Link>
                  <Link
                    to="/doctors"
                    className="inline-flex items-center gap-2 rounded-none border border-slate-300 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 transition-colors hover:border-[#9B56B7] hover:text-[#9B56B7]"
                  >
                    <Stethoscope className="h-4 w-4" />
                    Find a Doctor
                  </Link>
                </div>
              </div>
            </div>

            {/* Right: Google Map Embed */}
            <div className="lg:col-span-7 flex flex-col rounded-none border border-slate-200 bg-white overflow-hidden">
              <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-3.5 bg-white">
                <div className="text-sm font-semibold text-slate-900">
                  Location Map &mdash; Road No 10, Banjara Hills, Hyderabad
                </div>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9B56B7] hover:underline shrink-0"
                >
                  Directions
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="relative w-full flex-1 min-h-[380px] sm:min-h-[460px] bg-slate-50">
                <iframe
                  title="Basavatarakam Indo American Cancer Hospital & Research Institute Map"
                  src={GOOGLE_MAPS_EMBED_URL}
                  className="h-full w-full min-h-[380px] sm:min-h-[460px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
