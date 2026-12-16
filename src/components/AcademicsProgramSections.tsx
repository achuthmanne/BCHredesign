import { Download, ExternalLink, Globe, Mail, PhoneCall } from 'lucide-react';

interface DnbCourseRow {
  sno: string;
  name: string;
  seats: string[];
  eligibility: string[];
  duration: string[];
}

const DRNB_SUPER_SPECIALTY: DnbCourseRow[] = [
  {
    sno: '01',
    name: 'DrNB Surgical Oncology',
    seats: ['FOUR'],
    eligibility: ['MS Gen.Surg. NEET-SS Pass'],
    duration: ['3 Yrs'],
  },
  {
    sno: '02',
    name: 'DrNB Medical Oncology',
    seats: ['FOUR'],
    eligibility: ['MD Gen.Med. NEET-SS Pass'],
    duration: ['3 Yrs'],
  },
];

const DNB_BROAD_SPECIALTY: DnbCourseRow[] = [
  {
    sno: '01',
    name: 'DNB Radio Therapy',
    seats: ['Primary – FOUR', 'Secondary – ONE'],
    eligibility: ['MBBS with NEET pass', 'MBBS, DMRT with NEET Pass'],
    duration: ['3 Yrs', '2 Yrs'],
  },
  {
    sno: '02',
    name: 'DNB Pathology',
    seats: ['Primary – TWO', 'Secondary – TWO'],
    eligibility: ['MBBS with CET pass', 'MBBS, DCP with NEET Pass'],
    duration: ['3 Yrs', '2 Yrs'],
  },
  {
    sno: '03',
    name: 'DNB Radio Diagnosis',
    seats: ['Primary – THREE', 'Secondary – THREE'],
    eligibility: ['MBBS with NEET pass', 'MBBS, DMRD with NEET Pass'],
    duration: ['3 Yrs', '2 Yrs'],
  },
  {
    sno: '04',
    name: 'DNB Nuclear Medicine',
    seats: ['TWO'],
    eligibility: ['MBBS with NEET pass', 'MBBS, DNM with NEET Pass'],
    duration: ['3 Yrs', '2 Yrs'],
  },
  {
    sno: '05',
    name: 'DNB Palliative Medicine',
    seats: ['TWO'],
    eligibility: ['MBBS with NEET pass'],
    duration: ['3 Yrs'],
  },
];

const FNB_FELLOWSHIP: DnbCourseRow[] = [
  {
    sno: '01',
    name: 'FNB Paediatric Hemato Oncology',
    seats: ['TWO'],
    eligibility: ['MD/DNB Paediatric, FET Pass'],
    duration: ['2 Years'],
  },
  {
    sno: '02',
    name: 'FNB Onco-Anaesthesia',
    seats: ['FOUR'],
    eligibility: ['MD/DNB Anaesthesia, FET Pass'],
    duration: ['2 Years'],
  },
  {
    sno: '03',
    name: 'FNB Head & Neck Oncology',
    seats: ['THREE SEATS'],
    eligibility: ['MS/DNB ENT, FET Pass'],
    duration: ['2 Yrs'],
  },
];

const DNB_FACILITIES = [
  'Central Library with internet and online Clinical Key facility.',
  'Regular Morning Academic Sessions on Tuesday, Wednesday, Thursday and Friday in the Auditorium.',
  'Regular Journal Clubs & Seminars.',
  'Tumor Board on every Tuesday and Friday.',
  'Intra Departmental Group Discussions, Classes and Specific Sessions.',
  'Admissions are strictly as per NEET and Counselling through MCC / NBEMS.',
  'Slide Seminars.',
  'OSCE Exams.',
];

function DnbCourseTable({ title, rows }: { title: string; rows: DnbCourseRow[] }) {
  return (
    <div className="space-y-3">
      <h4 className="text-base sm:text-lg font-semibold text-slate-900">{title}</h4>
      <div className="overflow-x-auto border border-slate-200">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead>
            <tr className="bg-[#1E3A5F] text-white text-xs font-semibold uppercase tracking-wider">
              <th className="px-4 py-3 w-16 border-r border-white/15">S.No</th>
              <th className="px-4 py-3 border-r border-white/15">Name of the Course</th>
              <th className="px-4 py-3 border-r border-white/15">Seats</th>
              <th className="px-4 py-3 border-r border-white/15">Eligibility</th>
              <th className="px-4 py-3 w-28">Duration</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
            {rows.map((row) => (
              <tr key={row.sno} className="hover:bg-[#EFF4FA]/60 transition-colors align-top">
                <td className="px-4 py-3 font-semibold text-slate-700 border-r border-slate-200">
                  {row.sno}
                </td>
                <td className="px-4 py-3 font-semibold text-slate-900 border-r border-slate-200">
                  {row.name}
                </td>
                <td className="px-4 py-3 border-r border-slate-200 space-y-1">
                  {row.seats.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                </td>
                <td className="px-4 py-3 border-r border-slate-200 space-y-1">
                  {row.eligibility.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                </td>
                <td className="px-4 py-3 font-medium text-[#1E3A5F] space-y-1">
                  {row.duration.map((line, i) => (
                    <div key={i}>{line}</div>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function DnbTabContent() {
  return (
    <div className="space-y-8 rounded-none border border-slate-200 bg-white p-6 sm:p-8">
      {/* Intro & Overview */}
      <div className="space-y-6 text-sm sm:text-base leading-relaxed text-slate-600">
        <p>
          Basavatarakam Indo-American Cancer Hospital and Research Institute is authorized by the
          National Board of Examination in Medical Sciences (NBEMS), New Delhi for the following DNB
          programmes to provide super specialty/broad specialty courses to Post Graduate/Graduate
          doctors. BIACH&amp;RI&apos;s quality of academic programmes has achieved high acclaim from
          both the academic fraternity and the medical community and is the choice campus of most
          doctors with high ranks in the eligibility examinations by NBEMS.
        </p>

        <div className="space-y-3 border-t border-slate-200 pt-5">
          <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900">
            Academics at Basavatarakam Indo-American Cancer Hospital and Research Institute
          </h3>
          <p>
            At Basavatarakam Indo-American Cancer Hospital and Research Institute (BIACH&amp;RI), we
            are not only dedicated to providing exceptional patient care but also to advancing the
            field of oncology through rigorous academic pursuits and comprehensive educational
            programs. As a premier super specialty center for oncology with 500 beds, we combine
            advanced clinical practices with a strong academic foundation, making us a leader in both
            treatment and education in the field of cancer care.
          </p>
        </div>

        <div className="space-y-3">
          <h4 className="text-base sm:text-lg font-semibold text-slate-900">
            Advanced Treatment Facilities
          </h4>
          <p>
            BIACH&amp;RI is equipped with sophisticated treatment facilities across various
            oncological specialties including Surgical Oncology, Medical Oncology, Radiation
            Oncology, Pediatric Oncology, and Bone Marrow Transplantation. Our treatment protocols
            are supported by state-of-the-art diagnostic services in Pathology, Bio-Chemistry,
            Microbiology, Radiology, Nuclear Medicine, and Transfusion Medicine, ensuring a
            comprehensive approach to cancer diagnosis and treatment.
          </p>
        </div>

        <div className="space-y-3">
          <h4 className="text-base sm:text-lg font-semibold text-slate-900">
            State of the Art Equipment
          </h4>
          <p>
            Our commitment to excellence in cancer care is reflected in our state-of-the-art
            facilities, equipped with the latest cutting-edge technologies. High-precision radiation
            therapy machines allow us to administer targeted treatments with unparalleled accuracy,
            ensuring optimal outcomes for our patients. Additionally, next-generation sequencing
            enables us to create personalized treatment plans tailored to each patient’s unique
            genetic profile, maximizing efficacy and minimizing side effects.
          </p>
          <p>
            Our advanced imaging capabilities, including digital X-ray and 3D digital mammography,
            provide detailed diagnostics with superior clarity, essential for early detection and
            precise treatment planning. Furthermore, 4K laparoscopy and robotic-assisted surgical
            systems enhance surgical precision and control, facilitating minimally invasive
            procedures and faster recovery times.
          </p>
          <p>
            At our facility, we also offer tomotherapy, a state-of-the-art radiation therapy
            technique that delivers highly precise radiation doses to tumors while sparing
            surrounding healthy tissues. This ensures minimal side effects and optimal treatment
            outcomes for our patients.
          </p>
          <p>
            By incorporating PET-CT and MRI into our diagnostic and treatment protocols, we further
            enhance our ability to provide comprehensive cancer care. These advanced imaging
            modalities play a pivotal role in our multidisciplinary approach, enabling accurate
            diagnosis, personalized treatment planning, and ongoing monitoring of patient progress.
          </p>
          <p>
            With these advanced technologies at our disposal, we are committed to delivering the
            most effective and targeted treatment plans, ensuring the highest standard of care for
            each of our patients.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 border-t border-slate-200 pt-5">
          <div className="space-y-2">
            <h4 className="text-base sm:text-lg font-semibold text-slate-900">Academic Programs</h4>
            <p>
              Our Institute is committed to the education and training of the next generation of
              oncologists and medical professionals. We offer a range of academic programs and
              fellowships that are designed to provide students and trainees with in-depth knowledge
              and hands-on experience in oncology. Our curriculum is constantly updated to reflect
              the latest developments in cancer research and clinical practice, ensuring that our
              graduates are well-prepared to lead the way in cancer care.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-base sm:text-lg font-semibold text-slate-900">
              Multidisciplinary Approach – Tumor Board Meetings
            </h4>
            <p>
              A cornerstone of our academic and clinical approach is our commitment to
              multidisciplinary care. We conduct regular tumor board meetings, where specialists from
              different areas of oncology come together to discuss complex cancer cases. These
              meetings allow for a comprehensive review of each case from multiple perspectives,
              including surgical, medical, radiation oncology, and diagnostic. The treatment plans
              devised after tumor board discussions benefit from the combined expertise and consensus
              of all specialists involved, leading to better outcomes.
            </p>
          </div>
        </div>

        <div className="space-y-3 border-t border-slate-200 pt-5">
          <h4 className="text-base sm:text-lg font-semibold text-slate-900">
            Benefits of Joining BIACH&amp;RI
          </h4>
          <p>
            For medical professionals and students, joining BIACH&amp;RI means being part of an
            Institution that is at the forefront of oncological treatment and research. Our academic
            programs not only provide rigorous training but also foster an environment of innovation
            and collaboration. Participants have the unique opportunity to engage in groundbreaking
            Research and clinical trials, contributing to advancements in the field of oncology.
          </p>
          <p>
            Moreover, our multidisciplinary meetings – tumor board discussions provide an invaluable
            learning experience, promoting a deeper understanding of complex oncological issues and
            the intricacies of formulating effective treatment plans. At BIACH&amp;RI, we are
            dedicated to nurturing and developing the skills of our students and staff, equipping
            them with the knowledge and expertise to excel in their careers and improve the lives of
            those affected by cancer.
          </p>
        </div>
      </div>

      {/* Courses We Offer */}
      <div className="space-y-6 border-t border-slate-200 pt-6">
        <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900">
          Courses We Offer
        </h3>

        <DnbCourseTable title="DrNB Super Specialty" rows={DRNB_SUPER_SPECIALTY} />
        <DnbCourseTable title="DNB Broad Specialty" rows={DNB_BROAD_SPECIALTY} />
        <DnbCourseTable title="FNB – Fellowship Programme" rows={FNB_FELLOWSHIP} />
      </div>

      {/* Facilities & How to Apply */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 border-t border-slate-200 pt-6">
        <div className="rounded-none border border-slate-200 bg-white p-6 space-y-3">
          <h4 className="text-base sm:text-lg font-semibold text-slate-900">
            Facilities Available / Academic Activities
          </h4>
          <ul className="space-y-2 text-sm sm:text-base text-slate-600">
            {DNB_FACILITIES.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-none border border-slate-200 bg-white p-6 space-y-4">
          <h4 className="text-base sm:text-lg font-semibold text-slate-900">How to Apply</h4>
          <p className="text-sm sm:text-base leading-relaxed text-slate-600">
            All admissions are only through counseling by MCC / National Board of Medical
            Examinations, New Delhi.
          </p>
          <div className="border-t border-slate-200 pt-4 space-y-2 text-sm sm:text-base text-slate-700">
            <div className="font-medium">For further information please contact:</div>
            <div className="flex flex-wrap items-center gap-2 font-semibold text-[#1E3A5F]">
              <PhoneCall className="h-4 w-4 shrink-0" />
              <a href="tel:04023550967" className="hover:underline">
                040-23550967
              </a>
              <span>/</span>
              <a href="tel:04023551235" className="hover:underline">
                23551235
              </a>
              <span className="text-slate-700 font-normal">(Extn: 2335, 2336)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface FellowshipAdmissionRow {
  sno: string;
  course: string;
  seats: string;
  eligibility: string;
  duration: string;
  affiliatedTo: string;
}

const FELLOWSHIP_ADMISSIONS: FellowshipAdmissionRow[] = [
  {
    sno: '01',
    course: 'Post Doctoral Fellowship in Head & Neck Surgical Oncology',
    seats: 'Two',
    eligibility: 'P.G. MS/DNB – ENT/ Gen. Surg, SurgOnco. recognized by MCI',
    duration: '1 yr',
    affiliatedTo: 'KNR University of Health Sciences, Warangal',
  },
  {
    sno: '02',
    course: 'Post Doctoral Fellowship in Uro-Surgical Oncology',
    seats: 'Two',
    eligibility: 'Mch/DNB (Urology), recognized by MCI',
    duration: '1 yr',
    affiliatedTo: 'KNR University of Health Sciences, Warangal',
  },
  {
    sno: '03',
    course: 'Fellow in Onco Anesthesiology',
    seats: 'Two',
    eligibility: 'MD/DNB Anaesthesiology',
    duration: '18 months',
    affiliatedTo: 'Indian College of Anaesthesiologists',
  },
  {
    sno: '04',
    course: 'Fellowship in Critical Care',
    seats: 'Two',
    eligibility: 'Post-M.B.B.S / Post MD Gen. Med, Anaesthesia, Pulmonology',
    duration: '2 yr / 1 yr',
    affiliatedTo: 'College of Critical Care Medicine, Mumbai.',
  },
  {
    sno: '05',
    course: 'PDCC in Onco Pathology',
    seats: 'Two',
    eligibility: 'MD/DNB (Path)',
    duration: '1 yr',
    affiliatedTo: 'Indian Association of Pathologist',
  },
  {
    sno: '06',
    course: 'Fellowship Programme in Onco-Anaesthesia & Preoperative Care',
    seats: 'Four',
    eligibility: 'MD/DNB Anaesthesia',
    duration: '1 yr',
    affiliatedTo: 'Society of Onco-Anaesthesia & Perioperative Care',
  },
  {
    sno: '07',
    course: 'PDCC in Uro-Onco-Pathology',
    seats: 'Two',
    eligibility: 'MD/DNB (Path)',
    duration: '1 yr',
    affiliatedTo: 'Indian Association of Pathologist',
  },
];

export function FellowshipTabContent() {
  return (
    <div className="space-y-8 rounded-none border border-slate-200 bg-white p-6 sm:p-8">
      {/* Intro & Admission Notice */}
      <div className="space-y-4">
        <div className="space-y-2">
          <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900">
            Fellowship Program Admissions
          </h3>
          <p className="text-sm sm:text-base leading-relaxed text-slate-600">
            Basavatarakam Indo-American Cancer Hospital and Research Institute is inviting
            applications for the following Post Doctoral Fellowship programs.
          </p>
        </div>

        <div className="rounded-none border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
          <div className="space-y-1.5 border-b border-slate-200 pb-4">
            <h4 className="text-base sm:text-lg font-semibold text-slate-900">
              1. Call for Applications: Admission Notice: Post Doctoral Fellowship – 2025-2026
            </h4>
            <p className="text-sm sm:text-base text-slate-600">
              Applications are invited for admission to the Post Doctoral Fellowship program
              affiliated with KNR University of Health Sciences, Warangal, Telangana.
            </p>
          </div>

          {/* Program Details */}
          <div className="space-y-2 text-sm sm:text-base">
            <h5 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Program Details
            </h5>
            <div className="space-y-1.5 text-slate-700">
              <p>
                <a
                  href="https://basavatarakam.org/wp-content/uploads/2026/02/URO-ONCOLOGY-APPLICATION-FORM-2025-2026-2.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#1E3A5F] hover:underline"
                >
                  Uro Surgical Oncology
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
              </p>
              <p>
                <strong className="font-semibold text-slate-900">Seats:</strong> Two
              </p>
              <p>
                <strong className="font-semibold text-slate-900">Eligibility:</strong> M.Ch/DNB
                (Urology) or PG Dip. with One Yr Exp. in PG Centre and have submitted a
                project/Dissertation.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 border-t border-slate-200 pt-4 text-sm sm:text-base">
            <div className="space-y-2">
              <h5 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Note for Candidates Studied Outside India
              </h5>
              <ul className="space-y-1.5 text-slate-600">
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                  <span>Equivalent Certificates issued by MCI/NMC, New-Delhi.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                  <span>Temporary Registration Certificate issued by MCI/NMC, New-Delhi.</span>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <h5 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Eligibility Criteria
              </h5>
              <ul className="space-y-1.5 text-slate-600">
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                  <span>Age below 45 years.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                  <span>Medical Fitness Certificate from Civil Surgeon.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 border-t border-slate-200 pt-4 text-sm sm:text-base">
            <div className="space-y-2">
              <h5 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Important Dates
              </h5>
              <ul className="space-y-1.5 text-slate-600">
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                  <span>
                    <strong className="font-semibold text-slate-900">
                      Last Date for submission of the application form:
                    </strong>{' '}
                    4th February 2026.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                  <span>
                    <strong className="font-semibold text-slate-900">
                      Interview Date for Applied Candidates
                    </strong>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                  <span>
                    <strong className="font-semibold text-slate-900">
                      Courses commence from:
                    </strong>{' '}
                    16th February 2026.
                  </span>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <h5 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Contact Information
              </h5>
              <div className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                <p className="flex flex-wrap items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-[#1E3A5F] shrink-0" />
                  <a
                    href="mailto:kalpanaraghunath@basavatarakam.org"
                    className="font-semibold text-[#1E3A5F] hover:underline"
                  >
                    kalpanaraghunath@basavatarakam.org
                  </a>
                </p>
                <p className="flex flex-wrap items-center gap-2">
                  <PhoneCall className="h-3.5 w-3.5 text-[#1E3A5F] shrink-0" />
                  <span>
                    <a href="tel:04023550967" className="font-semibold text-[#1E3A5F] hover:underline">
                      040-23550967
                    </a>
                    ,{' '}
                    <a href="tel:04023551235" className="font-semibold text-[#1E3A5F] hover:underline">
                      040-23551235
                    </a>{' '}
                    EXT. 2335 &amp; 2336
                  </span>
                </p>
                <p className="flex flex-wrap items-center gap-2">
                  <Globe className="h-3.5 w-3.5 text-[#1E3A5F] shrink-0" />
                  <a
                    href="https://basavatarakam.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#1E3A5F] hover:underline"
                  >
                    www.basavatarakam.org
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-4 space-y-3">
            <h5 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Download the Application
            </h5>
            <a
              href="https://basavatarakam.org/wp-content/uploads/2026/02/URO-ONCOLOGY-APPLICATION-FORM-2025-2026-2.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-none bg-[#1E3A5F] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#152943]"
            >
              <Download className="h-4 w-4 shrink-0" />
              DOWNLOAD APPLICATION FOR POST-DOCTORAL FELLOWSHIP IN URO SURGICAL ONCOLOGY 2026
            </a>
            <p className="text-xs sm:text-sm text-slate-600">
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
        </div>
      </div>

      {/* Fellowship Programs Table (7 of 7 directly visible) */}
      <div className="space-y-3 border-t border-slate-200 pt-6">
        <div className="space-y-1">
          <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900">
            Fellowship Programs
          </h3>
          <p className="text-sm text-slate-600">Admissions available are:</p>
        </div>

        <div className="overflow-x-auto border border-slate-200">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#1E3A5F] text-white text-xs font-semibold uppercase tracking-wider">
                <th className="px-4 py-3 w-16 border-r border-white/15">S.No</th>
                <th className="px-4 py-3 border-r border-white/15">Course</th>
                <th className="px-4 py-3 border-r border-white/15">No. of Seats</th>
                <th className="px-4 py-3 border-r border-white/15">Eligibility</th>
                <th className="px-4 py-3 border-r border-white/15">Duration</th>
                <th className="px-4 py-3">Affiliated To</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
              {FELLOWSHIP_ADMISSIONS.map((row) => (
                <tr key={row.sno} className="hover:bg-[#EFF4FA]/60 transition-colors align-top">
                  <td className="px-4 py-3 font-semibold text-slate-700 border-r border-slate-200">
                    {row.sno}
                  </td>
                  <td className="px-4 py-3 font-semibold text-slate-900 border-r border-slate-200">
                    {row.course}
                  </td>
                  <td className="px-4 py-3 border-r border-slate-200">{row.seats}</td>
                  <td className="px-4 py-3 border-r border-slate-200">{row.eligibility}</td>
                  <td className="px-4 py-3 font-medium text-[#1E3A5F] border-r border-slate-200">
                    {row.duration}
                  </td>
                  <td className="px-4 py-3">{row.affiliatedTo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

interface ProgramCatalogRow {
  sno: string;
  course: string;
  duration: string;
  seats: string;
  eligibility: string;
  affiliatedTo: string;
}

const NURSING_TAB_ROWS: ProgramCatalogRow[] = [
  {
    sno: '01',
    course: 'B.Sc Nursing',
    duration: '4 yrs',
    seats: '95',
    eligibility: 'Inter – Bi-P-C , NEET',
    affiliatedTo: 'KNRUHS',
  },
  {
    sno: '02',
    course: 'Post Basic B.Sc Nursing',
    duration: '2 yrs',
    seats: '30',
    eligibility: 'GNM',
    affiliatedTo: 'KNRUHS',
  },
  {
    sno: '03',
    course: 'Post Basic Dip in ONCO. NSG',
    duration: '1 yrs',
    seats: '10',
    eligibility: 'GNM/B.Sc(N) with one-year experience',
    affiliatedTo: 'Directorate of Medical Examination',
  },
];

const PARAMEDICAL_TAB_ROWS: ProgramCatalogRow[] = [
  {
    sno: '01',
    course: 'Diploma in Radio Therapy Technician Course',
    duration: '2 yrs',
    seats: '40',
    eligibility: 'Inter – Science',
    affiliatedTo: 'Paramedical Board',
  },
  {
    sno: '02',
    course: 'Diploma in Medical Lab Technician Course',
    duration: '2 yrs',
    seats: '10',
    eligibility: 'Inter – Science',
    affiliatedTo: 'Paramedical Board',
  },
  {
    sno: '03',
    course: 'Diploma in Medical Imaging Technician Course',
    duration: '2 yrs',
    seats: '10',
    eligibility: 'Inter – Science',
    affiliatedTo: 'Paramedical Board',
  },
  {
    sno: '04',
    course: 'Diploma in Anaesthesia Technician Course',
    duration: '2 yrs',
    seats: '06',
    eligibility: 'Inter – Science',
    affiliatedTo: 'Paramedical Board',
  },
];

function CourseCatalogTable({ rows }: { rows: ProgramCatalogRow[] }) {
  return (
    <div className="overflow-x-auto border border-slate-200">
      <table className="w-full text-left text-xs sm:text-sm">
        <thead>
          <tr className="bg-[#1E3A5F] text-white text-xs font-semibold uppercase tracking-wider">
            <th className="px-4 py-3 w-16 border-r border-white/15">S.No</th>
            <th className="px-4 py-3 border-r border-white/15">Course</th>
            <th className="px-4 py-3 border-r border-white/15">Duration</th>
            <th className="px-4 py-3 border-r border-white/15">No Of Seats</th>
            <th className="px-4 py-3 border-r border-white/15">Eligibility</th>
            <th className="px-4 py-3">Affiliated To</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
          {rows.map((row) => (
            <tr key={row.sno} className="hover:bg-[#EFF4FA]/60 transition-colors align-top">
              <td className="px-4 py-3 font-semibold text-slate-700 border-r border-slate-200">
                {row.sno}
              </td>
              <td className="px-4 py-3 font-semibold text-slate-900 border-r border-slate-200">
                {row.course}
              </td>
              <td className="px-4 py-3 font-medium text-[#1E3A5F] border-r border-slate-200">
                {row.duration}
              </td>
              <td className="px-4 py-3 border-r border-slate-200">{row.seats}</td>
              <td className="px-4 py-3 border-r border-slate-200">{row.eligibility}</td>
              <td className="px-4 py-3">{row.affiliatedTo}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function NursingTabContent() {
  return (
    <div className="space-y-6 rounded-none border border-slate-200 bg-white p-6 sm:p-8">
      <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900">
        Nursing Courses
      </h3>

      <CourseCatalogTable rows={NURSING_TAB_ROWS} />

      <div className="border-t border-slate-200 pt-4 text-sm sm:text-base text-slate-700 flex flex-wrap items-center gap-x-4 gap-y-2">
        <span>
          <strong className="font-semibold text-slate-900">Principal:</strong> Prof. CH Nagamani.
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Mail className="h-4 w-4 text-[#1E3A5F] shrink-0" />
          <strong className="font-semibold text-slate-900">Email:</strong>
          <a
            href="mailto:principal.con@indoamericancon.com"
            className="font-semibold text-[#1E3A5F] hover:underline"
          >
            principal.con@indoamericancon.com
          </a>
        </span>
      </div>
    </div>
  );
}

export function ParamedicalTabContent() {
  return (
    <div className="space-y-6 rounded-none border border-slate-200 bg-white p-6 sm:p-8">
      <div className="space-y-2">
        <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900">
          Paramedical Courses
        </h3>
        <p className="text-sm sm:text-base leading-relaxed text-slate-600">
          The following Paramedical courses are conducted regularly by the institute. The courses
          are recognized by the TS Paramedical Board – TSPMB; Diploma in Radio Therapy Technician
          Course is recognized by BARC &amp; AERB.
        </p>
      </div>

      <CourseCatalogTable rows={PARAMEDICAL_TAB_ROWS} />
    </div>
  );
}

const RD_MISSION = [
  'To make effective and significant contributions to fight against cancer.',
  'Develop newer and better strategies to identify cancer susceptible population to intervene and treat cancer patients to alleviate their pain and suffering.',
  'Develop and innovate cancer preventative strategies.',
  'Uncovering anti-cancer properties of bioactive compounds and discover novel, effective anti-cancer drugs (with no/fewer side effects) using RNAi/miRNA based approaches and adapting stem cell-based adjuvant therapies.',
  'Developing/adopting emerging molecular and biochemical diagnostic, prognostic, drug efficacy and drug toxicity tests based on pharmacogenetics/pharmacogenomics/proteomic approaches.',
  'Identifying extrinsic/lifestyle factors that contribute to carcinogenesis, to develop cancer prevention strategies.',
  'Actively participating in the research activities of the scientific community that is spearheading the war against cancer.',
  'Motivate and orienting life sciences and medical students towards Cancer Research.',
  'Actively pursuing collaborations with the institutes and organizations with activities in synergy with BIACH&RI’s activities.',
  'Bringing awareness about cancer prevention.',
];

const RD_VALUES = [
  'The research will be carried out with Integrity, Commitment, and Diligence.',
  'The research priorities of the institute will be governed by National priorities and Global concerns, particularly related to Cancer.',
  'The institute shall foster creativity to innovate.',
];

const RD_MAJOR_ACTIVITIES = [
  'Gene expression (mRNA), regulators (Boundary Elements, miRNA) and polymorphisms, and gene abnormalities concerning Cancer.',
  'Data that is being acquired is likely to be applied for Federal and philanthropic funds that foster collaborations between Research Institutes and Commercial Organizations.',
  'Investigating the anti-cancer potential of signaling molecules and commonly used dietary ingredients.',
  'Modulating pathways to enhance the presence of pro-apoptotic molecules, decrease the levels of ROS/pro-inflammatory molecules.',
  'Altering cell surface glycoconjugates.',
  'Adapting Cancer Centric Genetic Tests for the benefit of the patients and to put BIACH&RI in a different league.',
  'Exploring ways to introduce new ideas that will cater to the National health care initiatives.',
];

const RD_CLINICAL_RESEARCH = [
  'Cancer centric genetic tests were set up (BRCA 1, BRCA 2, CYP2D6, k-RAS, RET, etc.) for a clinical setting.',
  'A detailed proposal for setting up a comprehensive cancer genetics clinic was submitted.',
  'Staff members were trained for cancer centric genetic tests at ‘Advanced Centre for Treatment Research & Education in Cancer’, Navi Mumbai.',
];

const RD_PUBLICATIONS = [
  'Sarika Daripally; Sateesh Nallapalle; Saritha Katta and Vidudala V.T.S Prasad (2015) Susceptibility to oral cancers with CD95 and CD95L promoter SNPs may vary with the size and gender. Tumor Biology DOI 10.1007/s13277-015-3516 (In Press).',
  'Nallapalle Sateesh, Daripally S and Prasad, V., (2014) Promoter polymorphism of FASL confers protection against female-specific cancers and those of FAS impact the cancers divergently. Tumor Biol. 36(4):2709-2724. DOI: 10.1007/s13277-014-2896-7 PMID: 25472583.',
  'Prasad and Padma (2012), 12-Lipoxygenase heterozygosity (QQ versus QR); risk of thyroid and colorectal cancer, Familial Cancer 11, 615-621.',
  'Prasad et al., (2011) Association of a Functional Polymorphism (Gln261Arg) in 12-Lipoxygenase with Breast Cancer, Experimental and Therapeutic Medicine, 2, 317-323.',
  'Prasad and Harpreet (2011), MTHFR gene mutation (C677T) in colorectal cancer, thyroid cancer, ovarian cancer, and cervical cancer. Onkologie 2011; 34: 422-426. Cited over 45 times.',
];

const RD_AWARDS = [
  'Identification of Potential DNA Elements that may Regulate Sphingolipid Metabolizing Enzymes and Ceramide Transport Protein Using Bioinformatics Tools. *Saritha Katta, Srivani N.L.S.S, Sarika Daripally and Vidudala V.T.S Prasad, 2014, Global Cancer Conference, Hyd.',
  'Haplotype analysis of TP53 in oral cancer patients. Srivani et al., 2014, Global Cancer Conference, Hyd.',
  'Inactivating mutations of DPYD and its clinical implications. Sarika et al., 2012, Emerging Trends in Biotechnology, ANU, Guntur.',
  'Functional mutation (1522L) of CASP10 and Cancer, 2012, Vidya and Prasad, Emerging Trends in Biotechnology, ANU, Guntur.',
];

interface ClinicalTrialRow {
  sno: number;
  protocolId: string;
  sponsor: string;
  organAndPi: string;
  status: string;
}

const CLINICAL_TRIALS: ClinicalTrialRow[] = [
  { sno: 1, protocolId: 'BCD-022-02', sponsor: 'International (BIOCAD)', organAndPi: 'Metastatic breast cancer — PI: Dr. Senthil J Rajappa', status: 'Ongoing' },
  { sno: 2, protocolId: 'CRAD001Y2201(Bolero-6)', sponsor: 'International (Novartis)', organAndPi: 'Metastatic breast cancer — PI: Dr. Senthil J Rajappa', status: 'Ongoing' },
  { sno: 3, protocolId: 'MYL-Her3001', sponsor: 'International (Mylan/INC Research)', organAndPi: 'Metastatic breast cancer — PI: Dr. A. Santa', status: 'Ongoing' },
  { sno: 4, protocolId: 'RI-01-002', sponsor: 'International (Dr. Reddy’s/Quintiles)', organAndPi: 'Diffuse large B-cell Lymphoma — PI: Dr. MVT Krishna Mohan', status: 'Ongoing' },
  { sno: 5, protocolId: 'HCR/III/Ritux/06/2012', sponsor: 'National (Hetero/Lambda)', organAndPi: 'Diffuse large B-cell Lymphoma — PI: Dr. MVT Krishna Mohan', status: 'Ongoing' },
  { sno: 6, protocolId: '2-55-52030-730/TR321', sponsor: 'International (Ipsen Pharma/Theorem)', organAndPi: 'Carcinoid Syndrome — PI: Dr. MVT Krishna Mohan', status: 'Ongoing' },
  { sno: 7, protocolId: 'HCR/III/BMAB/10/2013', sponsor: 'National (Hetero/Cliantha)', organAndPi: 'Metastatic Colorectal Cancer — PI: Dr. MVT Krishna Mohan', status: 'Ongoing' },
  { sno: 8, protocolId: 'CLDK378A2301', sponsor: 'International (Novartis)', organAndPi: 'Non-Small Cell Lung Cancer (ALK Positive) — PI: Dr. Senthil J Rajappa', status: 'Ongoing' },
  { sno: 9, protocolId: 'GP13-301', sponsor: 'International (Sandoz/PPD)', organAndPi: 'Follicular Lymphoma — PI: Dr. Senthil J Rajappa', status: 'Ongoing' },
  { sno: 10, protocolId: '1200.66', sponsor: 'International (Boehringer Ingelheim)', organAndPi: 'Non-Small Cell Lung Cancer (EGFR Mutations) — PI: Dr. Senthil J Rajappa', status: 'Ongoing' },
  { sno: 11, protocolId: 'PKD_14_172', sponsor: 'International (Sun Pharmaceuticals/MTR)', organAndPi: 'Metastatic breast cancer / Advanced ovarian cancer — PI: Dr. A. Santa', status: 'Ongoing' },
  { sno: 12, protocolId: 'BM100-CC-00-I-02', sponsor: 'National (Biocon/Clinigene)', organAndPi: 'Metastatic Colorectal Cancer (Serum Sample) — PI: Dr. Senthil J Rajappa', status: 'About to Close Out' },
  { sno: 13, protocolId: 'GWCA0999', sponsor: 'International (PRA Health)', organAndPi: 'Narcotic Study — PI: Dr. G. Durga Prasad', status: 'Terminated' },
  { sno: 14, protocolId: 'MO28047', sponsor: 'International (Roche)', organAndPi: 'Metastatic Breast Cancer — PI: Dr. Senthil J Rajappa', status: 'Close out' },
  { sno: 15, protocolId: 'GWCA1103', sponsor: 'International (PRA Health)', organAndPi: 'Narcotic study — PI: Dr. G. Durga Prasad', status: 'Terminated' },
  { sno: 16, protocolId: 'RI-02-002', sponsor: 'National (Dr. Reddy’s/Quintiles)', organAndPi: 'Diffuse large B-cell Lymphoma (Retrospective) — PI: Dr. MVT Krishna Mohan', status: 'Close out' },
  { sno: 17, protocolId: '700/13', sponsor: 'National (QPS Bio-serve)', organAndPi: 'Bio-Equivalence (Capecitabine) — PI: Dr. V. Sudhakar Kumar', status: 'Terminated' },
  { sno: 18, protocolId: 'BCD-021-02', sponsor: 'International (BIOCAD)', organAndPi: 'Non Squamous Non-Small Cell Lung Cancer — PI: Dr. A. Santa', status: 'Approved in Sep 2013 but yet to be start' },
  { sno: 19, protocolId: 'PT107-2009-01', sponsor: 'International (Infinitus/Kentron Biotech)', organAndPi: 'Non-Small Cell Lung Cancer — PI: Dr. G. Durga Prasad', status: 'Ongoing' },
];

export function ResearchTabContent() {
  return (
    <div className="space-y-8 rounded-none border border-slate-200 bg-white p-6 sm:p-8">
      {/* Vision & Values + Guiding Principles */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-none border border-slate-200 bg-white p-6 space-y-3">
          <h3 className="text-lg font-semibold text-slate-900">Vision</h3>
          <p className="text-sm sm:text-base leading-relaxed text-slate-600">
            To be an Effective World Class clinical and Translational Cancer Research center to
            Further the Drive Against Cancer.
          </p>
        </div>

        <div className="rounded-none border border-slate-200 bg-white p-6 space-y-3">
          <h3 className="text-lg font-semibold text-slate-900">Guiding Principles</h3>
          <div className="space-y-1.5 text-sm sm:text-base text-slate-600">
            <p className="font-medium text-slate-800">F.A.C.T and P.A.R</p>
            <p>
              <strong className="font-semibold text-slate-900">FACT:</strong> Functional,
              Accountable, Commitment and Trust and Transparency
            </p>
            <p>
              <strong className="font-semibold text-slate-900">PAR:</strong> Precise, Accurate and
              Reproducible
            </p>
          </div>
        </div>
      </div>

      {/* Mission & Values */}
      <div className="space-y-6 border-t border-slate-200 pt-6">
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-slate-900">Mission</h3>
          <ul className="space-y-2 text-sm sm:text-base text-slate-600">
            {RD_MISSION.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 border-t border-slate-200 pt-5">
          <h3 className="text-lg font-semibold text-slate-900">Values</h3>
          <ul className="space-y-2 text-sm sm:text-base text-slate-600">
            {RD_VALUES.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Research Strengths & Major Activities */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 border-t border-slate-200 pt-6">
        <div className="rounded-none border border-slate-200 bg-white p-6 space-y-4">
          <h3 className="text-lg font-semibold text-slate-900">Research Strengths</h3>
          <div className="space-y-3 text-sm sm:text-base text-slate-600">
            <p className="font-medium text-slate-800">1) DSIR recognized SIRO</p>
            <p className="font-medium text-slate-800">2) Federal Grants:</p>

            <div className="pl-3 space-y-2">
              <div className="font-semibold text-slate-800">A) Currently Funded Projects:</div>
              <ul className="space-y-1.5">
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                  <span>1) ICMR grant (3 Year grant; ~ Rs. 50,000,00)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                  <span>2) DST Young Investigator grant (3 Year grant; ~ Rs. 18,000,00)</span>
                </li>
              </ul>
            </div>

            <div className="pl-3 space-y-2 pt-1">
              <div className="font-semibold text-slate-800">
                B) Projects with grants in the pipeline:
              </div>
              <ul className="space-y-1.5">
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                  <span>
                    1. ICMR grant (3 Year grant ~ Rs. 80,000,00). Concept proposal approved by
                    ICMR. The full proposal is being prepared for submission.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                  <span>2. DST grant (3 Year grant ~ Rs. 40,000,00)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                  <span>3. DBT grant (2 years – Rs. 2,00,000,00)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="rounded-none border border-slate-200 bg-white p-6 space-y-5">
          <div className="space-y-2.5">
            <h3 className="text-lg font-semibold text-slate-900">Major Research Activities</h3>
            <p className="text-sm text-slate-700 font-medium">Conducting Research related to:</p>
            <ul className="space-y-1.5 text-sm sm:text-base text-slate-600">
              {RD_MAJOR_ACTIVITIES.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-slate-200 pt-4 space-y-2.5">
            <h4 className="text-base font-semibold text-slate-900">
              Clinically Oriented Research
            </h4>
            <ul className="space-y-1.5 text-sm sm:text-base text-slate-600">
              {RD_CLINICAL_RESEARCH.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Cancer Awareness, Publications, Presentations & Awards */}
      <div className="space-y-6 border-t border-slate-200 pt-6">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-slate-900">
            Cancer Awareness &amp; Preventative Initiatives
          </h3>
          <ul className="space-y-1.5 text-sm sm:text-base text-slate-600">
            <li className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
              <span>Presentations in various societies and academic institutes.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
              <span>Authored a booklet titled &ldquo;Plastics, Friend or Foe or Both?&rdquo;</span>
            </li>
          </ul>
        </div>

        <div className="space-y-3 border-t border-slate-200 pt-5">
          <h3 className="text-lg font-semibold text-slate-900">
            Publications in Peer-Reviewed International Journals
          </h3>
          <ol className="space-y-2.5 text-sm sm:text-base text-slate-600">
            {RD_PUBLICATIONS.map((pub, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="font-semibold text-slate-500 shrink-0">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <span>{pub}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-3 border-t border-slate-200 pt-5">
          <h3 className="text-lg font-semibold text-slate-900">Presentations &amp; Awards</h3>
          <p className="text-sm sm:text-base text-slate-600">
            25 presentations were made at National and International Conferences. Four oral/posters
            were selected as the Best Presentations:
          </p>
          <ul className="space-y-2 text-sm sm:text-base text-slate-600">
            {RD_AWARDS.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Clinical Trials Table */}
      <div className="space-y-4 border-t border-slate-200 pt-6">
        <div className="space-y-1">
          <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900">
            Clinical Trials
          </h3>
          <p className="text-sm text-slate-600">
            Site Name: Basavatarakam Indo-American Cancer Hospital and Research Institute &mdash; List
            of studies in 2014 and 2015
          </p>
        </div>

        <div className="overflow-x-auto border border-slate-200">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#1E3A5F] text-white text-xs font-semibold uppercase tracking-wider">
                <th className="px-4 py-3 w-14 border-r border-white/15">S.No</th>
                <th className="px-4 py-3 border-r border-white/15">Protocol ID</th>
                <th className="px-4 py-3 border-r border-white/15">
                  National / International (Company / CRO)
                </th>
                <th className="px-4 py-3 border-r border-white/15">
                  Organ and Principal Investigator
                </th>
                <th className="px-4 py-3">Study Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
              {CLINICAL_TRIALS.map((trial) => (
                <tr key={trial.sno} className="hover:bg-[#EFF4FA]/60 transition-colors align-top">
                  <td className="px-4 py-3 font-semibold text-slate-700 border-r border-slate-200">
                    {trial.sno}
                  </td>
                  <td className="px-4 py-3 font-semibold text-slate-900 border-r border-slate-200">
                    {trial.protocolId}
                  </td>
                  <td className="px-4 py-3 border-r border-slate-200">{trial.sponsor}</td>
                  <td className="px-4 py-3 border-r border-slate-200">{trial.organAndPi}</td>
                  <td className="px-4 py-3 font-medium text-[#1E3A5F]">{trial.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const MSC_HIGHLIGHTS = [
  'Third and unique industry collaborated healthcare PG Program.',
  'Course will pronounce the availability of a trained & equipped workforce with the growing need of the industry.',
  'The perfect blend of Academic, Research & Practical learning will generate a workforce that is only industry-ready but has an in-depth understanding of the subject.',
];

export function MscMedicalPhysicsTabContent() {
  return (
    <div className="space-y-8 rounded-none border border-slate-200 bg-white p-6 sm:p-8">
      <div className="space-y-2 border-b border-slate-200 pb-5">
        <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900">
          MSc in Medical Physics
        </h3>
        <p className="text-sm sm:text-base font-medium text-[#1E3A5F]">
          IIT Hyderabad and Basavatarakam Indo-American Cancer Hospital &amp; Research Institute
          (BIACH&amp;RI) announce an AERB approved MSc Program in Medical Physics, starting
          September 2022
        </p>
      </div>

      {/* Highlights */}
      <div className="space-y-3 border border-slate-200 bg-[#EFF4FA]/60 p-5">
        <h4 className="text-sm sm:text-base font-semibold uppercase tracking-wide text-[#1E3A5F]">
          Highlights
        </h4>
        <ul className="space-y-2 text-sm sm:text-base text-slate-700">
          {MSC_HIGHLIGHTS.map((item) => (
            <li key={item} className="flex items-start gap-2.5 leading-relaxed">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E3A5F]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Program Details */}
      <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-600">
        <p>
          <strong className="font-semibold text-slate-900">Hyderabad, August 04, 2022:</strong>{' '}
          Department of Biomedical Engineering, Physics, under the aegis of the Centre of
          Interdisciplinary Program, IIT Hyderabad, is launching an AERB (Atomic Energy Regulatory
          Board) approved 3 years Master of Science (MSc) Program in Medical Physics in
          collaboration with Basavatarakam Indo American Cancer Hospital and Research Institute
          (BIACH&amp;RI). The program aims to is to provide world-class &lsquo;Medical
          Physicist&rsquo; specialist training in the concepts and techniques of applying physics in
          medicine. Further, the program intends to provide Clinical Orientation for Radiation
          physics, Clinical immersion and shadowing, Industry/ Clinical Lectures, Short term
          projects, and Clinical Internship (3rd Year) for 12 months (Mandatory for Certification)
          for the admitted students at BIACH&amp;RI. The students will benefit from the academic
          acumen of IITH&rsquo;s Faculty &amp; Practical Expertise of the BIACH&amp;RI Team. This
          program is ideal for BSc candidates with Physics as one of the main subjects and who want
          to make a career in applied physics for the prevention, diagnosis, and treatment of human
          diseases.
        </p>
        <p>
          Candidates from the above background can apply directly to IIT Hyderabad admissions. The
          Applications will be screened based on the Marks obtained in the qualifying degree. In
          addition, an interview will be conducted online. The program requires the students to
          complete a total of 90 credits across 3 years, consisting of 2 years of Course work (66
          credits) and 1-year (24 credits) mandatory Medical Physics &amp; Clinical Internship after
          successful completion of course work and declaration of course results.
        </p>
      </div>

      {/* Leadership Quotes */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="space-y-3 border border-slate-200 border-l-4 border-l-[#1E3A5F] bg-white p-5">
          <p className="text-sm sm:text-base leading-relaxed text-slate-700">
            Talking about the program&rsquo;s relevance with NEP 2020,{' '}
            <strong className="font-semibold text-slate-900">Prof B S Murty, Director, IITH</strong>
            , said, &ldquo;IITH has well-established Departments of Biomedical Engineering &amp;
            Physics providing UG, PG &amp; PhD programs wherein students are solving various
            challenges of the healthcare sector. MSc (Medical Physics) program of IITH, in
            collaboration with BIACH&amp;RI, is the 3rd PG program in the field of healthcare at
            IITH, which, in line with NEP, provides not only strong academic background to the
            students but also provides hands-on training in the form of year-long Clinical
            internship to the students to make them industry-ready&rdquo;.
          </p>
        </div>

        <div className="space-y-3 border border-slate-200 border-l-4 border-l-[#1E3A5F] bg-white p-5">
          <p className="text-sm sm:text-base leading-relaxed text-slate-700">
            Mapping the objectives of this program,{' '}
            <strong className="font-semibold text-slate-900">
              Dr T Subramanyeshwar Rao, Director &amp; Head of Surgical Oncology, Basavatarakam
              Indo-American Cancer Hospital and Research Center
            </strong>
            , said, &ldquo;IIT Hyderabad and Basavatarakam Indo-American Cancer Hospital have joined
            hands to create a leading program to train future Medical and Radiation Physicists&rdquo;.
          </p>
        </div>
      </div>

      {/* Admission PDF Link */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
        <p className="text-sm sm:text-base font-medium text-slate-800">
          For details &amp; admission, visit the official program admissions flyer:
        </p>
        <a
          href="https://basavatarakam.org/wp-content/uploads/2026/05/msc_medical_physics_july_admissions_2026.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-none bg-[#1E3A5F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#152943]"
        >
          <Download className="h-4 w-4" />
          Download / View Admissions Flyer (PDF)
          <ExternalLink className="h-3.5 w-3.5 opacity-80" />
        </a>
      </div>
    </div>
  );
}
