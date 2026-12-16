import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, ChevronLeft, ChevronRight, ExternalLink, UserRound, X } from 'lucide-react';
import { DOCTOR_DEPARTMENTS, type DoctorProfile } from '../data/doctors';
import { DOCTOR_PROFILES } from '../data/doctorProfiles';

export function DoctorsPage() {
  const [deptIndex, setDeptIndex] = useState(0);
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorProfile | null>(null);
  const [activeProfileTab, setActiveProfileTab] = useState(0);

  const activeDepartment = DOCTOR_DEPARTMENTS[deptIndex] ?? DOCTOR_DEPARTMENTS[0];
  const hasMultipleDepts = DOCTOR_DEPARTMENTS.length > 1;
  const fullProfile = selectedDoctor ? DOCTOR_PROFILES[selectedDoctor.id] : undefined;

  const handlePrevDept = () => {
    setDeptIndex((prev) => (prev - 1 + DOCTOR_DEPARTMENTS.length) % DOCTOR_DEPARTMENTS.length);
  };

  const handleNextDept = () => {
    setDeptIndex((prev) => (prev + 1) % DOCTOR_DEPARTMENTS.length);
  };

  useEffect(() => {
    if (!selectedDoctor) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedDoctor(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedDoctor]);

  return (
    <div className="w-full bg-white text-slate-900">
      <section className="w-full bg-white pt-6 pb-14 sm:pt-8 sm:pb-20" aria-label="Our Doctors">
        <div className="w-full px-4 sm:px-8 lg:px-12 space-y-8">
          {/* Top Department Title Switcher Bar (< >) */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div className="space-y-1">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#9B56B7]">
                Medical Specialists
              </div>
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                {activeDepartment.name}
              </h1>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevDept}
                disabled={!hasMultipleDepts}
                aria-label="Previous department"
                className="flex h-10 w-10 items-center justify-center rounded-none border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#9B56B7] hover:bg-[#9B56B7] hover:text-white disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNextDept}
                disabled={!hasMultipleDepts}
                aria-label="Next department"
                className="flex h-10 w-10 items-center justify-center rounded-none border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#9B56B7] hover:bg-[#9B56B7] hover:text-white disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Sharp-Edged Doctor Cards Grid */}
          {activeDepartment.doctors.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {activeDepartment.doctors.map((doctor) => (
                <article
                  key={doctor.id}
                  className="flex flex-col rounded-none border border-slate-200 bg-white transition-colors hover:border-[#9B56B7]/50"
                >
                  {/* Sharp Portrait Photo Frame */}
                  <div className="w-full aspect-[4/5] bg-white overflow-hidden rounded-none flex items-center justify-center border-b border-slate-100">
                    {doctor.image ? (
                      <img
                        src={doctor.image}
                        alt={doctor.name}
                        loading="lazy"
                        className="h-full w-full rounded-none object-cover object-top"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-2 text-slate-400">
                        <div className="flex h-16 w-16 items-center justify-center rounded-none bg-[#F7EFFB] text-[#9B56B7]">
                          <UserRound className="h-8 w-8" />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Details + Actions */}
                  <div className="flex flex-1 flex-col p-5 space-y-2">
                    <h2 className="text-base font-semibold text-slate-900 leading-snug">
                      {doctor.name}
                    </h2>
                    <p className="text-xs sm:text-sm font-medium text-[#9B56B7] leading-snug">
                      {doctor.specialty}
                    </p>

                    <div className="mt-auto pt-4 flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedDoctor(doctor);
                          setActiveProfileTab(0);
                        }}
                        className="flex-1 rounded-none border border-slate-300 bg-white px-3 py-2 text-center text-xs font-semibold text-slate-700 transition-colors hover:border-[#9B56B7] hover:text-[#9B56B7] cursor-pointer"
                      >
                        Read More
                      </button>

                      <Link
                        to={`/book-appointment?doctor=${encodeURIComponent(doctor.id)}&dept=${encodeURIComponent(doctor.departmentId)}`}
                        className="flex-1 rounded-none bg-[#9B56B7] px-3 py-2 text-center text-xs font-semibold text-white transition-colors hover:bg-[#8342A0]"
                      >
                        Book Appointment
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-none border border-slate-200 bg-slate-50/70 p-8 sm:p-12 space-y-3">
              <h2 className="text-lg sm:text-xl font-semibold text-slate-900">
                {activeDepartment.name}
              </h2>
              <p className="text-sm sm:text-base text-slate-500">
                Specialists directory for {activeDepartment.name} will be added here next.
              </p>
              {activeDepartment.externalUrl && (
                <a
                  href={activeDepartment.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-none border border-slate-300 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#9B56B7] hover:border-[#9B56B7]"
                >
                  View Visiting Doctors
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Doctor Profile Modal */}
      {selectedDoctor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={selectedDoctor.name}
          onClick={() => setSelectedDoctor(null)}
        >
          <div
            className={`w-full rounded-none border border-slate-200 bg-white overflow-hidden flex flex-col ${
              fullProfile ? 'max-w-4xl max-h-[90vh]' : 'max-w-lg'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4 shrink-0">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#9B56B7]">
                  {selectedDoctor.departmentName}
                </div>
                <h2 className="text-lg sm:text-xl font-semibold text-slate-900">
                  {selectedDoctor.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDoctor(null)}
                aria-label="Close modal"
                className="flex h-8 w-8 items-center justify-center rounded-none text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {fullProfile ? (
              <div className="flex-1 overflow-y-auto">
                {/* Summary Header */}
                <div className="border-b border-slate-200 bg-slate-50/50 p-6 flex flex-col sm:flex-row gap-5 sm:items-center">
                  {selectedDoctor.image && (
                    <div className="w-28 sm:w-32 aspect-[4/5] bg-white border border-slate-200 overflow-hidden rounded-none shrink-0">
                      <img
                        src={selectedDoctor.image}
                        alt={selectedDoctor.name}
                        className="h-full w-full rounded-none object-cover object-top"
                      />
                    </div>
                  )}

                  <div className="flex-1 space-y-2.5">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Designation / Specialty
                      </div>
                      <p className="text-sm sm:text-base font-medium text-slate-900">
                        {selectedDoctor.specialty}
                      </p>
                    </div>

                    {fullProfile.qualification && (
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 mr-2">
                          Qualification:
                        </span>
                        <span className="text-sm font-medium text-slate-800">
                          {fullProfile.qualification}
                        </span>
                      </div>
                    )}

                    {fullProfile.experience && (
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 mr-2">
                          Experience:
                        </span>
                        <span className="text-sm font-medium text-slate-800">
                          {fullProfile.experience}
                        </span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <Link
                        to={`/book-appointment?doctor=${encodeURIComponent(selectedDoctor.id)}&dept=${encodeURIComponent(selectedDoctor.departmentId)}`}
                        onClick={() => setSelectedDoctor(null)}
                        className="inline-flex items-center gap-2 rounded-none bg-[#9B56B7] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#8342A0]"
                      >
                        <CalendarCheck className="h-4 w-4" />
                        Book Appointment
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Section Tabs */}
                <div className="flex flex-wrap border-b border-slate-200 bg-white px-6 pt-4 gap-2">
                  {fullProfile.tabs.map((tab, idx) => {
                    const isActive = idx === activeProfileTab;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveProfileTab(idx)}
                        className={`rounded-none border border-b-0 px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                          isActive
                            ? 'border-[#9B56B7] bg-[#9B56B7] text-white'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-[#9B56B7] hover:text-[#9B56B7]'
                        }`}
                      >
                        {tab.title}
                      </button>
                    );
                  })}
                </div>

                {/* Active Tab Body */}
                <div className="p-6 space-y-6">
                  {(fullProfile.tabs[activeProfileTab] ?? fullProfile.tabs[0])?.blocks.map(
                    (block, idx) => (
                      <div key={idx} className="space-y-2">
                        {block.label && (
                          <h3 className="text-sm sm:text-base font-semibold text-slate-900">
                            {block.label}
                          </h3>
                        )}
                        {block.intro && (
                          <p className="text-sm font-medium text-slate-700">{block.intro}</p>
                        )}
                        {block.text && (
                          <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                            {block.text}
                          </p>
                        )}
                        {block.items && block.items.length > 0 && (
                          <ul className="space-y-2 text-sm sm:text-base text-slate-600">
                            {block.items.map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )
                  )}
                </div>
              </div>
            ) : (
              <div className="p-6 space-y-5">
                {selectedDoctor.image && (
                  <div className="w-40 h-44 bg-slate-50 overflow-hidden rounded-none">
                    <img
                      src={selectedDoctor.image}
                      alt={selectedDoctor.name}
                      className="h-full w-full rounded-none object-cover object-top"
                    />
                  </div>
                )}

                <div className="space-y-1">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Designation / Specialty
                  </div>
                  <p className="text-sm sm:text-base font-medium text-slate-800">
                    {selectedDoctor.specialty}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    to={`/book-appointment?doctor=${encodeURIComponent(selectedDoctor.id)}&dept=${encodeURIComponent(selectedDoctor.departmentId)}`}
                    onClick={() => setSelectedDoctor(null)}
                    className="inline-flex items-center gap-2 rounded-none bg-[#9B56B7] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#8342A0]"
                  >
                    <CalendarCheck className="h-4 w-4" />
                    Book Appointment
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
