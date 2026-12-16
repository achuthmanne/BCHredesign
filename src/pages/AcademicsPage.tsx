import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, ExternalLink, Mail, PhoneCall, X } from 'lucide-react';
import {
  DnbTabContent,
  FellowshipTabContent,
  MscMedicalPhysicsTabContent,
  NursingTabContent,
  ParamedicalTabContent,
  ResearchTabContent,
} from '../components/AcademicsProgramSections';
import { ProspectusTabContent } from '../components/NursingProspectusSection';

interface NbemsCourseRow {
  sno: number;
  courseName: string;
  program: string;
  seats: string;
  firstAccreditation: string;
  validTill: string;
  facultyUrl: string;
}

const NBEMS_COURSES: NbemsCourseRow[] = [
  {
    sno: 1,
    courseName: 'Surgical Oncology',
    program: 'DrNB',
    seats: '4',
    firstAccreditation: 'Jan-12',
    validTill: 'Jun-30',
    facultyUrl:
      'https://accr.natboard.edu.in/online_user/faculty_in_department.php?token=HK$v0@XNYQynAk94uwGIs146LE6)7(1C350oeZ9xMF4prP7iS2tWmJ8qS$HhD4jFmJOypX81CPQ2',
  },
  {
    sno: 2,
    courseName: 'Medical Oncology',
    program: 'DrNB',
    seats: '6',
    firstAccreditation: 'Jan-12',
    validTill: 'Jun-31',
    facultyUrl:
      'https://accr.natboard.edu.in/online_user/faculty_in_department.php?token=hrLSNV@9mv)ak7ODuBx$684KEQ6z4U1qCP03n19Jtl1gFj7YpdfwWG0IscXk8imzM@(eTl0YD4VL',
  },
  {
    sno: 3,
    courseName: 'Radiation Oncology',
    program: 'DNB',
    seats: '4+1',
    firstAccreditation: 'Jan-09',
    validTill: 'Dec-30',
    facultyUrl:
      'https://accr.natboard.edu.in/online_user/faculty_in_department.php?token=bsX3qu8S6Gi5onxgWELr(c42k067UZ1hMm0fHI9ltw4d@e1KBD$VpR)YWJvDC@UKSfZt7Gm9pVFw',
  },
  {
    sno: 4,
    courseName: 'Palliative Medicine',
    program: 'DNB',
    seats: '2',
    firstAccreditation: 'Jan-21',
    validTill: 'Dec-30',
    facultyUrl:
      'https://accr.natboard.edu.in/online_user/faculty_in_department.php?token=IDVQMTNq7cZv$OPFxKsjRC4weX6WzH1hmr0bda91UB5yAf6o4852tnY38aNLxW2ysPQOGUeZ@Kl1',
  },
  {
    sno: 5,
    courseName: 'Nuclear Medicine',
    program: 'DNB',
    seats: '2',
    firstAccreditation: 'Jan-21',
    validTill: 'Dec-30',
    facultyUrl:
      'https://accr.natboard.edu.in/online_user/faculty_in_department.php?token=fKTgz$xQW7ebis9V4Oqtwy4F1h6Zo01vnH0A3P9Y6U2lrc4a85)mSjDurC0B1fMw6A3RWK5Et9qG',
  },
  {
    sno: 6,
    courseName: 'Pathology',
    program: 'DNB',
    seats: '2+2',
    firstAccreditation: 'Jan-13',
    validTill: 'Dec-26',
    facultyUrl:
      'https://accr.natboard.edu.in/online_user/faculty_in_department.php?token=Lfmx74AluVB(12q)QNFUJr4$SO6cXz1T5E0D@k9P3j3ZCd2oHhMseRIyxcKLe4tX6PN3nHWY$lVd',
  },
  {
    sno: 7,
    courseName: 'Radio Diagnosis',
    program: 'DNB',
    seats: '3+3',
    firstAccreditation: 'Jan-17',
    validTill: 'Dec-26',
    facultyUrl:
      'https://accr.natboard.edu.in/online_user/faculty_in_department.php?token=eIfzmGWJ@6pMnro5KwCBFR4q1$6dDY1Huh0S4a9XkN48by0i3PjZ9VTxIP)U0Y$Xjgeuf7MDkcnW',
  },
  {
    sno: 8,
    courseName: 'Paediatric Hemato-Oncology',
    program: 'FNB',
    seats: '2',
    firstAccreditation: 'Jul-21',
    validTill: 'Jun-31',
    facultyUrl:
      'https://accr.natboard.edu.in/online_user/faculty_in_department.php?token=KNHvRWMIgja0VwJzQ1tnpS4Gos6CXk1Z3e0YqO98P98hBL4($cEr6u)51Uwr3yLieRtYbaQDczhO',
  },
  {
    sno: 9,
    courseName: 'Onco-Anaesthesia',
    program: 'FNB',
    seats: '4',
    firstAccreditation: 'Jul-22',
    validTill: 'Jun-27',
    facultyUrl:
      'https://accr.natboard.edu.in/online_user/faculty_in_department.php?token=WJXVyb4UmtD9cf@)si2kCo45lw6z$d1xeL0QHg9ANv6OZM9IFKG063n14Nk7KnEJTDBiX$O08cFr',
  },
  {
    sno: 10,
    courseName: 'Head & Neck Oncology',
    program: 'FNB',
    seats: '3',
    firstAccreditation: 'Jul-24',
    validTill: 'Jun-29',
    facultyUrl:
      'https://accr.natboard.edu.in/online_user/faculty_in_department.php?token=@YOn0z1gLHcqeXEPW5CupJ48396vmx1hwT0Rit9a6$7jfV2syDQ4b)AGGHhDIAUR@6pE$30KzWkt',
  },
];

interface CollegeCourseRow {
  sno: number;
  name: string;
  eligibility: string;
  duration: string;
}

const NURSING_COURSES: CollegeCourseRow[] = [
  {
    sno: 1,
    name: 'B.Sc. Nursing',
    eligibility: 'Inter (BiPC), EAPCET & NEET',
    duration: '4 Years',
  },
  {
    sno: 2,
    name: 'Post Basic B.Sc.(Nursing) - PBBSC',
    eligibility: 'Pass in GNM Course',
    duration: '2 Years',
  },
  {
    sno: 3,
    name: 'PG Diploma Oncology Nursing - PGDON',
    eligibility: 'GNM / B.Sc(N) / PBBSC',
    duration: '1 Year',
  },
];

const ALLIED_DIPLOMA_COURSES: CollegeCourseRow[] = [
  {
    sno: 1,
    name: 'Diploma In Radio-Therapy Technician Course',
    eligibility: 'Inter (Science Group)',
    duration: '2 Years',
  },
  {
    sno: 2,
    name: 'Diploma In Medical Lab Technician Course',
    eligibility: 'Inter (Science Group)',
    duration: '2 Years',
  },
  {
    sno: 3,
    name: 'Diploma In Medical Imaging Technician Course',
    eligibility: 'Inter (Science Group)',
    duration: '2 Years',
  },
  {
    sno: 4,
    name: 'Diploma In Anesthesia Technician Course',
    eligibility: 'Inter (Science Group)',
    duration: '2 Years',
  },
];

function CollegeCourseTable({ title, rows }: { title: string; rows: CollegeCourseRow[] }) {
  return (
    <div className="space-y-3">
      <h3 className="text-base sm:text-lg font-semibold text-slate-900">{title}</h3>
      <div className="overflow-x-auto border border-slate-200">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead>
            <tr className="bg-[#1E3A5F] text-white text-xs font-semibold uppercase tracking-wider">
              <th className="px-4 py-3 w-16 border-r border-white/15">Sl. No.</th>
              <th className="px-4 py-3 border-r border-white/15">Name of the Course</th>
              <th className="px-4 py-3 border-r border-white/15">Eligibility</th>
              <th className="px-4 py-3 w-32">Duration</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
            {rows.map((row) => (
              <tr key={row.sno} className="hover:bg-[#EFF4FA]/60 transition-colors">
                <td className="px-4 py-3 font-semibold text-slate-700 border-r border-slate-200">
                  {row.sno}
                </td>
                <td className="px-4 py-3 font-semibold text-slate-900 border-r border-slate-200">
                  {row.name}
                </td>
                <td className="px-4 py-3 border-r border-slate-200">{row.eligibility}</td>
                <td className="px-4 py-3 font-medium text-[#1E3A5F]">{row.duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const EXTRA_ACADEMIC_TABS = [
  { id: 'dnb', label: 'DNB' },
  { id: 'fellowship-program', label: 'Fellowship Program' },
  { id: 'nursing-courses', label: 'Nursing Courses' },
  { id: 'paramedical', label: 'Paramedical' },
  { id: 'research-development', label: 'Research & Development' },
  { id: 'nursing-prospectus', label: 'PROSPECTUS Indo-American College of Nursing' },
  { id: 'msc-medical-physics', label: 'MSc in Medical Physics' },
] as const;

type ExtraAcademicTabId = (typeof EXTRA_ACADEMIC_TABS)[number]['id'];

const ACTIVITY_IMAGES = [
  '/images/academics/activities/activity-1.jpg',
  '/images/academics/activities/activity-2.jpg',
  '/images/academics/activities/activity-3.jpg',
  '/images/academics/activities/activity-4.jpg',
  '/images/academics/activities/activity-5.jpg',
  '/images/academics/activities/activity-6.jpg',
  '/images/academics/activities/activity-7.jpg',
];

export function AcademicsPage() {
  const [activeProgramTabId, setActiveProgramTabId] = useState<ExtraAcademicTabId>('dnb');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeProgramTab =
    EXTRA_ACADEMIC_TABS.find((t) => t.id === activeProgramTabId) ?? EXTRA_ACADEMIC_TABS[0];

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % ACTIVITY_IMAGES.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + ACTIVITY_IMAGES.length) % ACTIVITY_IMAGES.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  return (
    <div className="w-full bg-white text-slate-900">
      <section className="w-full bg-white pt-8 pb-14 sm:pt-10 sm:pb-20" aria-label="Academics">
        <div className="w-full px-4 sm:px-8 lg:px-12 space-y-10">
          {/* 1. NBEMS Accredited Specialty Courses Board Table */}
          <div className="space-y-4">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
              NBEMS Accredited Specialty Courses
            </h1>

            <div className="overflow-x-auto border border-slate-200">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#1E3A5F] text-white text-xs font-semibold uppercase tracking-wider">
                    <th className="px-4 py-3.5 border-r border-white/15">S.No</th>
                    <th className="px-4 py-3.5 border-r border-white/15">
                      NBEMS Accredited Specialty Course
                    </th>
                    <th className="px-4 py-3.5 border-r border-white/15">NBEMS Course</th>
                    <th className="px-4 py-3.5 border-r border-white/15">No. of Seats</th>
                    <th className="px-4 py-3.5 border-r border-white/15">
                      Date of First Accreditation
                    </th>
                    <th className="px-4 py-3.5 border-r border-white/15">Accreditation Valid</th>
                    <th className="px-4 py-3.5 border-r border-white/15">Faculty</th>
                    <th className="px-4 py-3.5">
                      Bed Strength of Basavatarakam Indo American Cancer Hospital &amp; Research
                      Institute
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
                  {NBEMS_COURSES.map((row, idx) => (
                    <tr key={row.sno} className="hover:bg-[#EFF4FA]/60 transition-colors">
                      <td className="px-4 py-3 font-sharp-num font-semibold text-slate-700 border-r border-slate-200">
                        {row.sno}
                      </td>
                      <td className="px-4 py-3 font-semibold text-slate-900 border-r border-slate-200">
                        {row.courseName}
                      </td>
                      <td className="px-4 py-3 font-medium text-[#1E3A5F] border-r border-slate-200">
                        {row.program}
                      </td>
                      <td className="px-4 py-3 border-r border-slate-200">{row.seats}</td>
                      <td className="px-4 py-3 border-r border-slate-200">
                        {row.firstAccreditation}
                      </td>
                      <td className="px-4 py-3 border-r border-slate-200">{row.validTill}</td>
                      <td className="px-4 py-3 border-r border-slate-200">
                        <a
                          href={row.facultyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#1E3A5F] hover:underline"
                        >
                          Faculty Details
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                        </a>
                      </td>
                      {idx === 0 && (
                        <td
                          rowSpan={NBEMS_COURSES.length}
                          className="px-4 py-4 text-center align-middle font-sharp-num text-xl sm:text-2xl font-bold text-[#1E3A5F] bg-[#EFF4FA]/50"
                        >
                          650
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs sm:text-sm text-slate-600">
              <strong className="font-semibold text-slate-800">Note:</strong> Click on
              &ldquo;Faculty Details&rdquo; to view the respective faculty information.
            </p>
          </div>

          {/* 2. Post PG Fellowship Programs */}
          <div className="space-y-4 border-t border-slate-200 pt-8">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
              Post PG Fellowship Programs
            </h2>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* 1. Launching Post PG Fellowship Programs */}
              <article className="flex flex-col rounded-none border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
                <div className="space-y-1.5 border-b border-slate-200 pb-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#1E3A5F]">
                    Announcement
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900">
                    Launching of Basavatarakam Post PG Fellowship Programs
                  </h3>
                </div>

                <div className="space-y-2.5 text-sm sm:text-base text-slate-700">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Programs Offered
                  </h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                      <span>Distinguished Post PG Fellowship courses in Radiation Oncology</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                      <span>Post PG Fellowship course in Neuro Surgical Oncology</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-2.5 border-t border-slate-200 pt-4 text-sm sm:text-base">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Key Schedule
                  </h4>
                  <ul className="space-y-2 text-slate-700">
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                      <span>
                        <strong className="font-semibold text-slate-900">
                          Last date of Submission of Application:
                        </strong>{' '}
                        Sat 7th Feb&apos;2026
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                      <span>
                        <strong className="font-semibold text-slate-900">
                          Selection Process (Exam &amp; Interview):
                        </strong>{' '}
                        Sat 14th Feb&apos;2026
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                      <span>
                        <strong className="font-semibold text-slate-900">
                          Reporting and Joining of Course:
                        </strong>{' '}
                        Mon 23rd Feb&apos;2026
                      </span>
                    </li>
                  </ul>
                </div>
              </article>

              {/* 2. Fellowship Programme in Radiation Oncology */}
              <article className="flex flex-col rounded-none border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
                <div className="space-y-1.5 border-b border-slate-200 pb-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#1E3A5F]">
                    12 Months Duration
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900">
                    Fellowship Programme in Radiation Oncology
                  </h3>
                </div>

                <div className="space-y-3 text-sm sm:text-base leading-relaxed text-slate-600">
                  <p className="font-medium text-slate-800">
                    Distinguished Fellowship in Radiation Oncology: 12 months
                  </p>
                  <p>
                    Conducted at Basavatarakam Indo American Cancer Hospital &amp; Research
                    Institute.
                  </p>
                  <p className="flex flex-wrap items-center gap-2 text-slate-700">
                    <span>For details contact Dept of Academics:</span>
                    <a
                      href="tel:04023550967"
                      className="inline-flex items-center gap-1.5 font-sharp-num font-semibold text-[#1E3A5F] hover:underline"
                    >
                      <PhoneCall className="h-3.5 w-3.5 shrink-0" />
                      040-23550967
                    </a>
                  </p>
                </div>

                <div className="mt-auto pt-4">
                  <a
                    href="https://basavatarakam.org/wp-content/uploads/2026/02/Radiation-Oncology-APPLICATION-FORM-2025-2026-2-1-1.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-none bg-[#1E3A5F] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#152943]"
                  >
                    <Download className="h-4 w-4 shrink-0" />
                    Download Application
                  </a>
                </div>
              </article>

              {/* 3. Fellowship Programme in Neuro Surgical Oncology */}
              <article className="flex flex-col rounded-none border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
                <div className="space-y-1.5 border-b border-slate-200 pb-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#1E3A5F]">
                    12 Months Duration
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900">
                    Fellowship Programme in Neuro Surgical Oncology
                  </h3>
                </div>

                <div className="space-y-3 text-sm sm:text-base leading-relaxed text-slate-600">
                  <p className="font-medium text-slate-800">
                    PG Fellowship Program – Neuro - Surgical Oncology: 12 Months
                  </p>
                  <p>
                    Conducted at Basavatarakam Indo American Cancer Hospital &amp; Research
                    Institute.
                  </p>
                  <p className="flex flex-wrap items-center gap-2 text-slate-700">
                    <span>For details contact Dept of Academics:</span>
                    <a
                      href="tel:04023550967"
                      className="inline-flex items-center gap-1.5 font-sharp-num font-semibold text-[#1E3A5F] hover:underline"
                    >
                      <PhoneCall className="h-3.5 w-3.5 shrink-0" />
                      040-23550967
                    </a>
                  </p>
                </div>

                <div className="mt-auto pt-4">
                  <a
                    href="https://basavatarakam.org/wp-content/uploads/2026/02/Neuro-Surgical-Oncology-APPLICATION-FORM-2025-2026-2-1.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-none bg-[#1E3A5F] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#152943]"
                  >
                    <Download className="h-4 w-4 shrink-0" />
                    Download Application
                  </a>
                </div>
              </article>

              {/* 4. Fellowship in Musculoskeletal Oncology */}
              <article className="flex flex-col rounded-none border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
                <div className="space-y-1.5 border-b border-slate-200 pb-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#1E3A5F]">
                    Fellowship Program
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900">
                    Fellowship in Musculoskeletal Oncology
                  </h3>
                </div>

                <div className="space-y-3 text-sm sm:text-base leading-relaxed text-slate-600">
                  <p>
                    Basavatarakam Indo American Cancer Hospital &amp; Research Institute, Road No:
                    10, Banjara Hills, Hyderabad.
                  </p>
                  <p className="flex flex-wrap items-center gap-2 text-slate-700">
                    <span>Contact Us (Dept of Academics):</span>
                    <a
                      href="tel:04023550967"
                      className="inline-flex items-center gap-1.5 font-sharp-num font-semibold text-[#1E3A5F] hover:underline"
                    >
                      <PhoneCall className="h-3.5 w-3.5 shrink-0" />
                      040-23550967
                    </a>
                  </p>
                </div>

                <div className="mt-auto pt-4">
                  <a
                    href="https://basavatarakam.org/wp-content/uploads/2026/04/courses-for-website-2.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-none bg-[#1E3A5F] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#152943]"
                  >
                    View Course Details
                    <ExternalLink className="h-4 w-4 shrink-0" />
                  </a>
                </div>
              </article>
            </div>
          </div>

          {/* 3. Indo-American College of Nursing & Allied Health Sciences Courses */}
          <div className="space-y-6 border-t border-slate-200 pt-8">
            <div className="space-y-1">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#1E3A5F]">
                Affiliated to Basavatarakam Indo-American Cancer Hospital &amp; Research Institute
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
                Indo-American College of Nursing &amp; Allied Health Sciences Courses
              </h2>
            </div>

            <div className="space-y-6">
              <CollegeCourseTable
                title="Indo American College of Nursing Courses"
                rows={NURSING_COURSES}
              />
              <CollegeCourseTable
                title="Allied Health Sciences Diploma Courses (Paramedical Courses)"
                rows={ALLIED_DIPLOMA_COURSES}
              />
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Eligibility & Convenor Quota Schedule */}
              <div className="rounded-none border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
                <div className="space-y-2.5">
                  <h3 className="text-base sm:text-lg font-semibold text-slate-900">
                    Age Criteria
                  </h3>
                  <ul className="space-y-2 text-sm sm:text-base text-slate-600">
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                      <span>Lower age limit 17 years completed.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                      <span>No upper age limit for Nursing &amp; Paramedical Courses.</span>
                    </li>
                  </ul>
                </div>

                <div className="border-t border-slate-200 pt-4 space-y-2">
                  <h3 className="text-base sm:text-lg font-semibold text-slate-900">
                    Convenor (Govt.) Quota Application Window
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600">
                    Online application and uploading of original certificates for Convenor (Govt.)
                    Quota:
                  </p>
                  <p className="text-sm font-medium text-slate-800">
                    From: 16-09-2026 Wednesday 09:00 AM &mdash; To: 24-09-2026 Thursday upto 05:00
                    PM
                  </p>
                </div>
              </div>

              {/* Application Download & Academics Contact */}
              <div className="flex flex-col rounded-none border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
                <div className="space-y-2.5">
                  <h3 className="text-base sm:text-lg font-semibold text-slate-900">
                    How to Apply &amp; Contact Address
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                    Download the application form, complete it, and send the filled application to{' '}
                    <a
                      href="mailto:kalpanaraghunath@basavatarakam.org"
                      className="font-semibold text-[#1E3A5F] hover:underline"
                    >
                      kalpanaraghunath@basavatarakam.org
                    </a>
                    .
                  </p>
                </div>

                <div className="space-y-2 border-t border-slate-200 pt-4 text-xs sm:text-sm text-slate-600">
                  <p className="font-medium text-slate-800">
                    Dept of Academics, Block IV, 1st Floor, Road No. 14, Banjara Hills, Hyderabad,
                    Telangana - 500034
                  </p>
                  <p className="flex flex-wrap items-center gap-2">
                    <PhoneCall className="h-3.5 w-3.5 text-[#1E3A5F] shrink-0" />
                    <span>
                      <a href="tel:04023550967" className="font-semibold text-[#1E3A5F] hover:underline">
                        040-23550967
                      </a>{' '}
                      /{' '}
                      <a href="tel:04023551235" className="font-semibold text-[#1E3A5F] hover:underline">
                        23551235
                      </a>{' '}
                      (Extn: 2335, 2336, 2362 &amp; 2334)
                    </span>
                  </p>
                  <p className="flex flex-wrap items-center gap-2">
                    <Mail className="h-3.5 w-3.5 text-[#1E3A5F] shrink-0" />
                    <span>
                      <a
                        href="mailto:kalpanaraghunath@basavatarakam.org"
                        className="font-semibold text-[#1E3A5F] hover:underline"
                      >
                        kalpanaraghunath@basavatarakam.org
                      </a>
                      {' | '}
                      <a
                        href="mailto:academicsmgr@basavatarakam.org"
                        className="font-semibold text-[#1E3A5F] hover:underline"
                      >
                        academicsmgr@basavatarakam.org
                      </a>
                    </span>
                  </p>
                </div>

                <div className="mt-auto pt-2">
                  <a
                    href="https://basavatarakam.org/wp-content/uploads/2026/09/INDO-AMERICAN-COLLEGE-OF-NURSING-COURSES.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-none bg-[#1E3A5F] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#152943]"
                  >
                    <Download className="h-4 w-4 shrink-0" />
                    Download PDF
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* 4. Medical Education & Research — Dr. Kalpana Ragunath */}
          <div className="rounded-none border border-slate-200 bg-white p-6 sm:p-8 flex flex-col md:flex-row gap-6 md:gap-8 items-start">
            <div className="w-44 sm:w-52 aspect-[4/5] bg-slate-50 border border-slate-200 overflow-hidden rounded-none shrink-0">
              <img
                src="/images/academics/dr-kalpana-raghunath.jpg"
                alt="Dr. Kalpana Ragunath – Associate Director"
                className="h-full w-full rounded-none object-cover object-top"
              />
            </div>

            <div className="flex-1 space-y-4">
              <div>
                <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900">
                  Dr. Kalpana Ragunath
                </h2>
                <div className="text-xs sm:text-sm font-semibold text-[#1E3A5F]">
                  Associate Director
                </div>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                Basavatarakam Indo American Cancer Hospital &amp; Research Institute firmly believe
                that Medical Education &amp; Research, as well as high-quality clinical services, are
                the necessary components of a reputed Medical Institution. The doctors, nurses and
                paramedical staff during their training in various authorized courses available in
                academic units of the Institute support clinical services during their training and
                help to meet the requirements of the Institute after completion of their training and
                degree/diploma. With this in view, BIACH&amp;RI has obtained necessary
                authorization/accreditation for postgraduate diploma super-specialty/general specialty
                courses for postgraduate/graduate doctors, nurses and paramedical staff. A
                well-equipped in-house Research lab working in tandem with clinicians has added the
                advantage of the ready availability of Research medium in the form of tissue and
                other human samples as also the observations, insight, and knowledge of clinicians
                obtained during their day to day medical work. It can help in giving leads to new
                Research projects towards discoveries of new drugs or/and diagnostic and treatment
                modalities.
              </p>
            </div>
          </div>

          {/* 5. Academic Programs & Courses Tabs (DNB, Fellowship, Nursing, Paramedical, R&D, Prospectus, MSc Medical Physics) */}
          <div className="space-y-6 border-t border-slate-200 pt-10">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
              {activeProgramTab.label}
            </h2>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Academic Programs">
              {EXTRA_ACADEMIC_TABS.map((tab) => {
                const isActive = tab.id === activeProgramTabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveProgramTabId(tab.id)}
                    className={`rounded-none border px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'border-[#1E3A5F] bg-[#1E3A5F] text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-[#1E3A5F] hover:text-[#1E3A5F]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {activeProgramTabId === 'dnb' ? (
              <DnbTabContent />
            ) : activeProgramTabId === 'fellowship-program' ? (
              <FellowshipTabContent />
            ) : activeProgramTabId === 'nursing-courses' ? (
              <NursingTabContent />
            ) : activeProgramTabId === 'paramedical' ? (
              <ParamedicalTabContent />
            ) : activeProgramTabId === 'research-development' ? (
              <ResearchTabContent />
            ) : activeProgramTabId === 'nursing-prospectus' ? (
              <ProspectusTabContent />
            ) : activeProgramTabId === 'msc-medical-physics' ? (
              <MscMedicalPhysicsTabContent />
            ) : (
              <div className="rounded-none border border-slate-200 bg-white p-6 sm:p-8 space-y-2">
                <h3 className="text-base sm:text-lg font-semibold text-slate-900">
                  {activeProgramTab.label}
                </h3>
                <p className="text-sm sm:text-base text-slate-500">
                  Details for {activeProgramTab.label} will be added here next.
                </p>
              </div>
            )}
          </div>

          {/* 6. Academic Activities and Facilities (Pure Sharp Gallery) */}
          <div className="space-y-6 border-t border-slate-200 pt-10">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
              Academic Activities and Facilities
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {ACTIVITY_IMAGES.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`View Academic Activity ${idx + 1}`}
                  className="w-full overflow-hidden rounded-none bg-white cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#1E3A5F]"
                >
                  <img
                    src={src}
                    alt={`Academic Activities and Facilities ${idx + 1}`}
                    loading="lazy"
                    className="w-full aspect-[3/2] rounded-none object-cover block transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Academic Activity Lightbox"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-none bg-white/10 text-white hover:bg-white/20 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(
                (lightboxIndex - 1 + ACTIVITY_IMAGES.length) % ACTIVITY_IMAGES.length
              );
            }}
            aria-label="Previous image"
            className="hidden sm:flex absolute left-4 h-10 w-10 items-center justify-center rounded-none bg-white/10 text-white hover:bg-white/20 cursor-pointer"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <img
            src={ACTIVITY_IMAGES[lightboxIndex]}
            alt={`Academic Activities and Facilities ${lightboxIndex + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-[90vw] rounded-none object-contain"
          />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % ACTIVITY_IMAGES.length);
            }}
            aria-label="Next image"
            className="hidden sm:flex absolute right-4 h-10 w-10 items-center justify-center rounded-none bg-white/10 text-white hover:bg-white/20 cursor-pointer"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </div>
  );
}
