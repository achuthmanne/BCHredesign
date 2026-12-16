import { useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

interface ProspectusCourseRow {
  sno: number;
  course: string;
  eligibility: string;
  seats: string;
  affiliatedTo: string;
}

const DRNB_LIST: ProspectusCourseRow[] = [
  {
    sno: 1,
    course: 'DrNB Surgical Oncology',
    eligibility: 'MS/DNB Gen. Surg., NEET-SS Pass',
    seats: '4',
    affiliatedTo: 'National Board of Examination in Medical Sciences, New Delhi',
  },
  {
    sno: 2,
    course: 'DrNB Medical Oncology',
    eligibility: 'MS/DNB Gen. Surg., NEET-SS Pass',
    seats: '4',
    affiliatedTo: 'National Board of Examination in Medical Sciences, New Delhi',
  },
];

const DNB_LIST: ProspectusCourseRow[] = [
  {
    sno: 1,
    course: 'DNB Radiation',
    eligibility: 'Pri: MBBS with NEET Pass | Sec: Post Dip. with NEET Pass',
    seats: '4+1',
    affiliatedTo: 'National Board of Examination in Medical Sciences, New Delhi',
  },
  {
    sno: 2,
    course: 'DNB Pathology',
    eligibility: 'Pri: MBBS with NEET Pass | Sec: Post Dip. with NEET Pass',
    seats: '2+2',
    affiliatedTo: 'National Board of Examination in Medical Sciences, New Delhi',
  },
  {
    sno: 3,
    course: 'DNB Radio Diagnosis',
    eligibility: 'Pri: MBBS with NEET Pass | Sec: Post Dip. with NEET Pass',
    seats: '3+3',
    affiliatedTo: 'National Board of Examination in Medical Sciences, New Delhi',
  },
  {
    sno: 4,
    course: 'DNB Nuclear Medicine',
    eligibility: 'Pri: MBBS with NEET Pass | Sec: Post Dip. with NEET Pass',
    seats: '1+1',
    affiliatedTo: 'National Board of Examination in Medical Sciences, New Delhi',
  },
  {
    sno: 5,
    course: 'DNB Palliative Medicine',
    eligibility: 'Pri: MBBS with NEET Pass | Sec: Post Dip. with NEET Pass',
    seats: '2',
    affiliatedTo: 'National Board of Examination in Medical Sciences, New Delhi',
  },
];

const FNB_LIST: ProspectusCourseRow[] = [
  {
    sno: 1,
    course: 'FNB Pediatric Hemato Oncology',
    eligibility: 'MD/DNB Paediatrics, FET Pass',
    seats: '2',
    affiliatedTo: 'National Board of Examination in Medical Sciences, New Delhi',
  },
  {
    sno: 2,
    course: 'FNB Onco-Anaesthesia',
    eligibility: 'MD/DNB Anaesthesia',
    seats: '4',
    affiliatedTo: 'National Board of Examination in Medical Sciences, New Delhi',
  },
];

const FELLOWSHIP_LIST: ProspectusCourseRow[] = [
  {
    sno: 1,
    course: 'Fellowship in Critical Care Medicine',
    eligibility: 'Post MBBS/Post MD (General Medicine, Anaesthesia, Pulmonology)',
    seats: '2',
    affiliatedTo: 'College of Critical Care Medicine, Mumbai',
  },
  {
    sno: 2,
    course: 'Post Doctoral Certificate Course in Onco-Pathology',
    eligibility: 'MD/DNB (Pathology)',
    seats: '2',
    affiliatedTo: 'Indian Association of Pathologists',
  },
  {
    sno: 3,
    course: 'Post Doctoral Fellowship in Onco-Surgical Anaesthesia',
    eligibility: 'MD/DNB Anaesthesiology',
    seats: '2',
    affiliatedTo: 'Indian College of Anaesthesiologists',
  },
  {
    sno: 4,
    course: 'Post Doctoral Fellowship in Head & Neck Surgical Oncology',
    eligibility: 'MS/DNB/ENT/General Surgery (Recognized by MCI)',
    seats: '2',
    affiliatedTo: 'KNR University of Health Sciences, Warangal',
  },
  {
    sno: 5,
    course: 'Post Doctoral Fellowship in Uro-Surgical Oncology',
    eligibility: 'MCh/DNB (Urology) (Recognized by MCI)',
    seats: '2',
    affiliatedTo: 'KNR University of Health Sciences, Warangal',
  },
  {
    sno: 6,
    course: 'Post Doctoral Certificate Course in Uro-Onco Pathology',
    eligibility: 'MD/DNB Pathology',
    seats: '2',
    affiliatedTo: 'Indian Association of Pathologists',
  },
  {
    sno: 7,
    course: 'Society of Onco-Anaesthesia & Perioperative Care',
    eligibility: 'MD/DNB Anaesthesiology',
    seats: '4',
    affiliatedTo: 'Indian College of Anaesthesiologists',
  },
];

const NURSING_PROSPECTUS_LIST: ProspectusCourseRow[] = [
  {
    sno: 1,
    course: 'B.Sc (Nursing) – 4 YDC',
    eligibility: 'Intermediate (Bi-PC), TGEAP as per KNRUHS',
    seats: '95',
    affiliatedTo: 'KNR University of Health Sciences, Warangal',
  },
  {
    sno: 2,
    course: 'P.B.B.Sc (Nursing) – 2 YDC',
    eligibility: 'GNM Nursing',
    seats: '30',
    affiliatedTo: 'Directorate of Medical Education, TG',
  },
  {
    sno: 3,
    course: 'Post Basic Diploma in Onco Nursing (1 Year)',
    eligibility: 'GNM/B.Sc (Nursing) with One-Year Experience',
    seats: '10',
    affiliatedTo: 'Directorate of Medical Education, TG',
  },
];

const PARAMEDICAL_PROSPECTUS_LIST: ProspectusCourseRow[] = [
  {
    sno: 1,
    course: 'Diploma in Radiotherapy Technician',
    eligibility: 'Intermediate – Science',
    seats: '40',
    affiliatedTo: 'Telangana State Paramedical Board',
  },
  {
    sno: 2,
    course: 'Diploma in Medical Imaging',
    eligibility: 'Intermediate – Science',
    seats: '10',
    affiliatedTo: 'Telangana State Paramedical Board',
  },
  {
    sno: 3,
    course: 'Diploma in Anaesthesia Technician',
    eligibility: 'Intermediate – Science',
    seats: '6',
    affiliatedTo: 'Telangana State Paramedical Board',
  },
  {
    sno: 4,
    course: 'Diploma in Laboratory Technician',
    eligibility: 'Intermediate – Science',
    seats: '10',
    affiliatedTo: 'Telangana State Paramedical Board',
  },
];

const BSC_SEMESTERS = [
  {
    sem: 'I SEMESTER',
    subjects: [
      '1. Communicative English',
      '2. Applied Anatomy',
      '3. Applied Physiology',
      '4. Applied Sociology',
      '5. Applied Psychology',
      '6. Nursing Foundation I',
    ],
    mandatory: ['First Aid as part of Nursing Foundation I Course'],
  },
  {
    sem: 'II SEMESTER',
    subjects: [
      '1. Applied Biochemistry',
      '2. Applied Nutrition and Dietetics',
      '3. Nursing Foundations II',
      '4. Health/Nursing Informatics & Technology',
    ],
    mandatory: ['Health Assessment as part of Nursing Foundation II Course'],
  },
  {
    sem: 'III SEMESTER',
    subjects: [
      '1. Applied Microbiology and Infection Control including safety',
      '2. Pharmacology I',
      '3. Pathology I',
      '4. Adult Health (Medical Surgical) Nursing I with Integrated Pathophysiology',
    ],
    mandatory: ['BCLS as part of Adult Health Nursing I'],
  },
  {
    sem: 'IV SEMESTER',
    subjects: [
      '1. Pharmacology II',
      '2. Pathology II & Genetics',
      '3. Adult Health Nursing II with integrated pathophysiology including Geriatric Nursing',
      '4. Professionalism, Professional values & Ethics including Bioethics',
    ],
    mandatory: [
      'Fundamentals of prescribing under Pharmacology II',
      'Palliative care module under Adult Health Nursing II',
    ],
  },
  {
    sem: 'V SEMESTER',
    subjects: [
      '1. Child Health Nursing I',
      '2. Mental Health Nursing I',
      '3. Community Health Nursing I (including Environment Science & Epidemiology)',
      '4. Educational Technology/Nursing and Indian Laws',
    ],
    mandatory: [
      'Essentials Newborn care (ENBC), Facility Based Newborn Care (FBNC), IMNCI and PLS as part of Child Health Nursing',
    ],
  },
  {
    sem: 'VI SEMESTER',
    subjects: [
      '1. Child Health Nursing II',
      '2. Mental Health Nursing II',
      '3. Nursing Management & Leadership',
      '4. Midwifery/Obstetrics and Gynecology (OBG) Nursing I',
    ],
    mandatory: ['SBA Module under OBG Nursing I/II (VI/VII semester)'],
  },
  {
    sem: 'VII SEMESTER',
    subjects: [
      '1. Community Health Nursing II',
      '2. Nursing Research & Statistics',
      '3. Midwifery/Obstetrics and Gynecology (OBG) Nursing II',
    ],
    mandatory: ['Safe delivery app under OBG Nursing I/II (VI/VII Semester)'],
  },
  {
    sem: 'VIII SEMESTER',
    subjects: ['Internship (Intensive Practicum/Residency posting)'],
    mandatory: [],
  },
];

const INTERNSHIP_POSTINGS = [
  { sno: 1, subject: 'Midwifery and Obstetrical Nursing', duration: '4 Weeks' },
  { sno: 2, subject: 'Community Health Nursing', duration: '4 Weeks' },
  { sno: 3, subject: 'Medical Surgical Nursing (Adult and Geriatric)', duration: '6 Weeks' },
  { sno: 4, subject: 'Child Health', duration: '4 Weeks' },
  { sno: 5, subject: 'Mental Health', duration: '4 Weeks' },
];

const PBBSC_CURRICULUM = [
  { first: 'Nursing Foundation', second: 'Sociology' },
  { first: 'Nutrition & Dietetics', second: 'Community Health Nursing' },
  { first: 'Biochemistry & Biophysics', second: 'Mental Health Nursing' },
  { first: 'Psychology', second: 'Nursing Education' },
  { first: 'Maternal Nursing', second: 'Nursing Administration' },
  { first: 'Child Health Nursing', second: 'Nursing Research & Statistics' },
  { first: 'Microbiology', second: '–' },
  { first: 'Medical Surgical Nursing', second: '–' },
  { first: 'English', second: '–' },
];

function ProspectusCourseTable({ title, rows }: { title: string; rows: ProspectusCourseRow[] }) {
  return (
    <div className="space-y-3">
      <h4 className="text-base sm:text-lg font-semibold text-slate-900">{title}</h4>
      <div className="overflow-x-auto border border-slate-200">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead>
            <tr className="bg-[#1E3A5F] text-white text-xs font-semibold uppercase tracking-wider">
              <th className="px-4 py-3 w-14 border-r border-white/15">S.No</th>
              <th className="px-4 py-3 border-r border-white/15">Name of the Course</th>
              <th className="px-4 py-3 border-r border-white/15">Eligibility</th>
              <th className="px-4 py-3 border-r border-white/15">No. of Seats</th>
              <th className="px-4 py-3">Affiliated to</th>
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
                <td className="px-4 py-3 border-r border-slate-200">{row.eligibility}</td>
                <td className="px-4 py-3 font-medium text-[#1E3A5F] border-r border-slate-200">
                  {row.seats}
                </td>
                <td className="px-4 py-3">{row.affiliatedTo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-sm sm:text-base text-slate-600">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

interface ProspectusPanel {
  id: string;
  title: string;
  content: ReactNode;
}

const PROSPECTUS_PANELS: ProspectusPanel[] = [
  {
    id: 'dept-courses-heritage',
    title: 'List of Courses – Dept. of Academics & Institute Overview',
    content: (
      <div className="space-y-8">
        <div className="space-y-6">
          <ProspectusCourseTable title="Super Speciality : DrNB" rows={DRNB_LIST} />
          <ProspectusCourseTable title="Broad Speciality : DNB" rows={DNB_LIST} />
          <ProspectusCourseTable title="FNB: Fellowship" rows={FNB_LIST} />
          <ProspectusCourseTable title="Fellowship Programme" rows={FELLOWSHIP_LIST} />
          <ProspectusCourseTable title="Nursing" rows={NURSING_PROSPECTUS_LIST} />
          <ProspectusCourseTable title="Paramedical" rows={PARAMEDICAL_PROSPECTUS_LIST} />
        </div>

        <div className="space-y-4 border-t border-slate-200 pt-6 text-sm sm:text-base leading-relaxed text-slate-600">
          <p>
            The need for a cancer Institute with world class facilities was the dream of Late Smt.
            Nandamuri Basavatarakam, W/o Late Sri Nandamuri Taraka Rama Rao, the then Chief Minister
            of Andhra Pradesh, who herself succumbed to the dreadful disease &ldquo;Cancer&rdquo;.
            Smt. Nandamuri Basava Taraka Rama Rao Memorial Cancer Foundation (NBTR) was set up in
            the form of Trust in 1989 with the initiation of Late Sri N.T. Rama Rao, for
            establishing a Cancer Hospital in memory of his wife Smt. Nandamuri Basavatarakam.
          </p>
          <p>
            Indo-American Cancer Institute and Research Centre is promoted by Smt. Nandamuri
            Basavataraka Rama Rao Memorial Cancer Foundation and Indo-American Cancer Organization.
          </p>

          <div className="space-y-2 pt-2">
            <h4 className="text-base sm:text-lg font-semibold text-slate-900">
              The prime objectives of the Institute are:
            </h4>
            <BulletList
              items={[
                'Creation of cancer Awareness',
                'Prevention and early detection of cancer',
                'Provide state-of-the-art diagnostic facilities',
                'Provide advanced methods of treatment',
                'Establish a centre of Learning and Research',
                'Function as a non-profit organization in the service of cancer patients',
              ]}
            />
          </div>

          <p>
            <strong className="font-semibold text-slate-900">
              The Institute is 650 Bedded Super Speciality Centre of Oncology
            </strong>{' '}
            which provides a comprehensive range of medical facilities with state of the art
            equipment and a well-knit team of Oncologists in Radiation Oncology, Medical Oncology,
            Surgical Oncology, and Pediatric Oncology under one roof. It is well supported by
            diagnostic services in Radiology, Pathology, Biochemistry, Microbiology and
            Gastroenterology for cancer screening, early detection, prevention, treatment and
            rehabilitation of cancer patients.
          </p>
          <p>
            It proves that excellent treatment and facilities are as much the right of the
            less-privileged as it is the right of those who can afford to cross the seas for
            reliable and modern treatment. This institute has the inputs of people from different
            walks of life, committed to the cause of fighting cancer for timely diagnosis and
            treatment.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 'bsc-nursing-prospectus',
    title: 'B.Sc (Nursing) – 4 Years Degree Course Prospectus',
    content: (
      <div className="space-y-6 text-sm sm:text-base leading-relaxed text-slate-600">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <h4 className="text-base font-semibold text-slate-900">VISION</h4>
            <p>
              Indo-American College of Nursing is being established with a philosophy to educate and
              train nurses on a higher level and on a wider basis not only with regard to quality of
              nursing practice service and nursing education but also with the human values and
              vision to meet the changing health needs of the society. The programme will prepare
              competent leaders (Nursing Staff) capable of creative and pioneer work for the
              progress in the field of nursing profession.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="text-base font-semibold text-slate-900">MISSION</h4>
            <p>
              To prepare first level nurse managers who can give quality nursing care in promotion
              of health care delivery system and take up the responsibility in nursing service,
              education and research.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 border-t border-slate-200 pt-5">
          <div className="space-y-1.5">
            <h4 className="text-base font-semibold text-slate-900">LOCATION</h4>
            <p className="text-xs sm:text-sm">
              Housed in a vast eco-friendly campus on Road No.14, Banjara Hills, Hyderabad facing
              KBR Park. 3 Kms from Punjagutta Junction, 30 Kms from RGIA, nearest Metro Station:
              Jubilee Hills Check Post, and ~10 Kms from Hyderabad and Secunderabad Railway
              stations.
            </p>
          </div>
          <div className="space-y-1.5">
            <h4 className="text-base font-semibold text-slate-900">DURATION</h4>
            <p className="text-xs sm:text-sm">
              Bachelor of Science in Nursing (B.Sc. Nursing) degree course is 4 years, including
              semesters prescribed by the Indian Nursing Council (INC), New Delhi.
            </p>
          </div>
          <div className="space-y-1.5">
            <h4 className="text-base font-semibold text-slate-900">APPROVAL &amp; AFFILIATION</h4>
            <p className="text-xs sm:text-sm">
              Approved by Indian Nursing Council and TG State Nursing Council and affiliated to KNR
              University of Health Sciences, Warangal.
            </p>
          </div>
        </div>

        <div className="space-y-4 border-t border-slate-200 pt-5">
          <h4 className="text-base sm:text-lg font-semibold text-slate-900">ADMISSION</h4>
          <div className="space-y-2">
            <h5 className="font-semibold text-slate-800">A. Eligibility (Only Females)</h5>
            <BulletList
              items={[
                'The Candidate should have completed 17 years on or before 31st December of the year of admission.',
                'The Candidate should have passed Higher Secondary School Certificate Examination (12 Years Course), Senior School Certificate Examination (10+2), Pre Degree Examination or Equivalent with 12 Years Schooling from a recognized board/University with minimum 45% aggregate marks (40% for SC/ST/OBC).',
                'The candidate should be medically fit and should not suffer from any chronic illnesses like Epilepsy (Fits), Cardiac (Heart) problems, Nervous problems, Deafness, Dumbness etc., or any major physical disability.',
              ]}
            />
          </div>

          <div className="space-y-1.5">
            <h5 className="font-semibold text-slate-800">B. Selection</h5>
            <p>
              Selection is based on merit in the Entrance Examination i.e., TG EAPCET / NEET (UG) as
              per KNR University of Health Sciences notification orders followed by personal
              interview by the selection committee.
            </p>
          </div>

          <div className="space-y-2">
            <h5 className="font-semibold text-slate-800">C. Procedure</h5>
            <p>
              A student seeking admission should obtain an application form for registration and
              prospectus against payment of Rs. 1500/- in person or via online payment to: Indo
              American College of Nursing, Union Bank of India Account No: 151411100000131, IFSC
              Code: UBIN0815144, Banjara Hills, Hyderabad.
            </p>
            <BulletList
              items={[
                'Application forms are available at our Institute in Hyderabad on all working days between 9 AM – 5 PM.',
                'Total No. of Seats: 95 per year (57 Convener Quota from State Govt. + 38 Management Quota through NEET-UG selection process).',
                'Once the application form is submitted, no alterations will be allowed thereafter.',
                'All admissions are provisional subject to verification of original documents and medical examination by college authorities.',
                'False information or concealed facts will lead to removal from college rolls and forfeiture of fees deposited.',
              ]}
            />
          </div>
        </div>

        {/* Course Curriculum */}
        <div className="space-y-4 border-t border-slate-200 pt-5">
          <h4 className="text-base sm:text-lg font-semibold text-slate-900">
            THE COURSE CURRICULUM &ndash; PROGRAM STRUCTURE (8 Semesters)
          </h4>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {BSC_SEMESTERS.map((s) => (
              <div
                key={s.sem}
                className="rounded-none border border-slate-200 bg-white p-4 space-y-2 text-xs sm:text-sm"
              >
                <div className="font-semibold text-[#1E3A5F] border-b border-slate-200 pb-1.5">
                  {s.sem}
                </div>
                <ul className="space-y-1 text-slate-700">
                  {s.subjects.map((sub) => (
                    <li key={sub}>{sub}</li>
                  ))}
                </ul>
                {s.mandatory.length > 0 && (
                  <div className="border-t border-slate-100 pt-2 space-y-1">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Mandatory Module
                    </div>
                    {s.mandatory.map((m) => (
                      <div key={m} className="text-xs text-slate-600">
                        {m}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          <p className="text-xs sm:text-sm font-medium text-slate-700">
            Note: The candidate shall clear all previous exams before appearing for the FIFTH
            semester exam, SEVENTH semester exam, and FINAL YEAR exam.
          </p>
        </div>

        {/* Internship */}
        <div className="space-y-3 border-t border-slate-200 pt-5">
          <h4 className="text-base sm:text-lg font-semibold text-slate-900">INTERNSHIP</h4>
          <div className="overflow-x-auto border border-slate-200">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#1E3A5F] text-white text-xs font-semibold uppercase tracking-wider">
                  <th className="px-4 py-2.5 w-16 border-r border-white/15">S.No</th>
                  <th className="px-4 py-2.5 border-r border-white/15">Subject</th>
                  <th className="px-4 py-2.5">Duration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
                {INTERNSHIP_POSTINGS.map((p) => (
                  <tr key={p.sno}>
                    <td className="px-4 py-2.5 font-semibold border-r border-slate-200">
                      {p.sno}
                    </td>
                    <td className="px-4 py-2.5 font-medium text-slate-900 border-r border-slate-200">
                      {p.subject}
                    </td>
                    <td className="px-4 py-2.5 text-[#1E3A5F] font-medium">{p.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs sm:text-sm">
            Internship means 8 hours of integrated clinical duties in which 2 weeks of evening and
            night shift duties are conducted. Fourth year final examination to be held only after
            completing internship.
          </p>
        </div>

        {/* Examination & Fee Structure */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 border-t border-slate-200 pt-5">
          <div className="space-y-2">
            <h4 className="text-base font-semibold text-slate-900">
              EXAMINATION AND ITS REGULATIONS
            </h4>
            <BulletList
              items={[
                'B.Sc (Nursing) is 8 semesters credit & semester based; exams held at the end of each semester.',
                'Minimum pass marks: 50% in each subject separately in theory and practicals.',
                'Attendance required: >80% in theory and 100% in practical before appearing for examination.',
                'Mark sheet, degree certificate, and course completion certificate are withheld until 100% practical attendance is met.',
              ]}
            />
          </div>

          <div className="space-y-2">
            <h4 className="text-base font-semibold text-slate-900">FEE STRUCTURE &amp; NOTES</h4>
            <p>
              Fee should be paid at the time of admission and the following years at the beginning of
              the Academic Year.
            </p>
            <BulletList
              items={[
                'Students have to pay separately for SNA, Uniform, Books (actuals) and KNRUHS Board Examination fees (actuals).',
                'Student should be prepared for online classes if necessary.',
                'Student has to get vaccinated and submit necessary proof.',
                'Students have to submit Migration and Equivalence certificate at the time of admission.',
              ]}
            />
          </div>
        </div>

        {/* Rules & Regulations + Other Info */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 border-t border-slate-200 pt-5">
          <div className="space-y-2">
            <h4 className="text-base font-semibold text-slate-900">
              RULES AND REGULATIONS &ndash; FOR COLLEGE
            </h4>
            <BulletList
              items={[
                'Maintain absolute self-discipline and comply with college grooming standards.',
                'Carry identity cards at all times; attend all theory & practical classes punctually (5 minutes early).',
                'No leave without prior permission of the Principal (Rs. 100/- per day fine for unauthorized leave).',
                'Fee dues must be cleared before examinations; damage to equipment must be paid by student.',
                'Cell phones, pagers etc., are not allowed inside the college campus.',
                'Rooms must be kept clean and tidy; warden may inspect rooms anytime.',
              ]}
            />
          </div>

          <div className="space-y-2">
            <h4 className="text-base font-semibold text-slate-900">
              RULES AND REGULATIONS &ndash; FOR HOSTEL
            </h4>
            <BulletList
              items={[
                'Joining the hostel mess is compulsory; keep rooms clean and no medicines kept in rooms except during illness.',
                'No visitors allowed during college hours without permission.',
                'Parent/Guardian visiting hours: All Second Saturdays (1 PM – 6 PM) and all Sundays (10 AM – 6 PM).',
                'Local guardian details with photo must be submitted at admission only.',
                'Students shall not accept any gifts or money from patients/relatives/visitors.',
                'Outgoing and incoming hostel register must be signed individually.',
              ]}
            />
          </div>
        </div>

        <div className="space-y-3 border-t border-slate-200 pt-5 text-xs sm:text-sm">
          <h4 className="text-base font-semibold text-slate-900">
            OTHER INFORMATION, CLOSURE OF ADMISSIONS &amp; ANTI-RAGGING ACT
          </h4>
          <p>
            <strong className="font-semibold text-slate-800">Withdrawal:</strong> Written notice to
            management required and all dues cleared before release. Students must not keep heavy
            gold/silver jewellery. Fieldwork expenses shall be borne by students.
          </p>
          <p>
            <strong className="font-semibold text-slate-800">Closure of Admissions:</strong>{' '}
            Admissions close within 2 months from course commencement. Absence &gt;30 days without
            sanction of leave will be treated as deemed discontinuation with balance fee recovery.
          </p>
          <p className="font-semibold text-slate-900">
            Anti-Ragging Act: Ragging is prohibited in Educational Institutions in the state of
            Telangana, vide Act No. 26 dated 01.06.2016.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 'pbbsc-nursing-prospectus',
    title: 'Post Basic B.Sc (Nursing) – 2 YDC',
    content: (
      <div className="space-y-6 text-sm sm:text-base leading-relaxed text-slate-600">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <h4 className="text-base font-semibold text-slate-900">VISION</h4>
            <p>
              Indo-American College of Nursing aims to educate nurses at a higher level with quality
              practice, education, and human values to meet society’s health needs.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="text-base font-semibold text-slate-900">MISSION</h4>
            <p>
              To prepare first-level nurse managers capable of delivering quality healthcare and
              contributing to nursing service, education, and research.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 border-t border-slate-200 pt-5">
          <div>
            <h4 className="text-base font-semibold text-slate-900">LOCATION</h4>
            <p className="text-xs sm:text-sm">
              Road No.14, Banjara Hills, Hyderabad; 3 km from Punjagutta, near Jubilee Hills Metro
              Station.
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold text-slate-900">DURATION</h4>
            <p className="text-xs sm:text-sm">2 Years Degree Course as per INC, New Delhi.</p>
          </div>
          <div>
            <h4 className="text-base font-semibold text-slate-900">APPROVAL &amp; AFFILIATION</h4>
            <p className="text-xs sm:text-sm">
              Approved by INC &amp; TG Nursing Council, affiliated to KNR University, Warangal.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 border-t border-slate-200 pt-5">
          <div className="space-y-2">
            <h5 className="font-semibold text-slate-900">A. Eligibility</h5>
            <BulletList
              items={[
                '21 years age',
                'Intermediate (10+2)',
                'GNM Passed',
                'Nursing Council Registration',
              ]}
            />
          </div>
          <div className="space-y-2">
            <h5 className="font-semibold text-slate-900">B. Selection</h5>
            <p>30 seats (18 Convener + 12 Management)</p>
          </div>
          <div className="space-y-2">
            <h5 className="font-semibold text-slate-900">C. Procedure</h5>
            <BulletList
              items={[
                'Application Fee Rs. 500/-',
                'Available 9 AM – 5 PM',
                'No changes after submission',
                'Admissions subject to document verification',
                'False info leads to cancellation',
              ]}
            />
          </div>
        </div>

        <div className="space-y-3 border-t border-slate-200 pt-5">
          <h4 className="text-base font-semibold text-slate-900">
            THE COURSE CURRICULUM &ndash; PROGRAM STRUCTURE
          </h4>
          <div className="overflow-x-auto border border-slate-200">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#1E3A5F] text-white text-xs font-semibold uppercase tracking-wider">
                  <th className="px-4 py-2.5 w-1/2 border-r border-white/15">FIRST YEAR</th>
                  <th className="px-4 py-2.5 w-1/2">SECOND YEAR</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
                {PBBSC_CURRICULUM.map((row, idx) => (
                  <tr key={idx}>
                    <td className="px-4 py-2.5 font-medium border-r border-slate-200">
                      {row.first}
                    </td>
                    <td className="px-4 py-2.5 font-medium">{row.second}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-2 border-t border-slate-200 pt-5">
          <h4 className="text-base font-semibold text-slate-900">FEE STRUCTURE</h4>
          <p>Fee should be paid at admission and yearly.</p>
          <BulletList
            items={[
              'Uniform, Books (actuals)',
              'Board Exam fees (actuals)',
              'Online classes if required',
              'Vaccination proof required',
              'Migration certificate required',
            ]}
          />
        </div>
      </div>
    ),
  },
  {
    id: 'oncology-diploma-prospectus',
    title: 'Post Basic Diploma in Oncology Nursing (One Year)',
    content: (
      <div className="space-y-6 text-sm sm:text-base leading-relaxed text-slate-600">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <h4 className="text-base font-semibold text-slate-900">VISION</h4>
            <p>
              Indo-American College of Nursing aims to educate and train nurses at a higher level
              with strong professional skills, human values, and commitment to meet evolving
              healthcare needs.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="text-base font-semibold text-slate-900">MISSION</h4>
            <p>
              To prepare competent nurse managers who can deliver quality healthcare services and
              contribute to nursing education, research, and clinical excellence.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 border-t border-slate-200 pt-5">
          <div>
            <h4 className="text-base font-semibold text-slate-900">LOCATION</h4>
            <p className="text-xs sm:text-sm">
              Road No.14, Banjara Hills, Hyderabad; near Jubilee Hills Metro Station and Punjagutta
              Junction.
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold text-slate-900">DURATION</h4>
            <p className="text-xs sm:text-sm">
              One-year residency programme approved by Directorate of Medical Education and
              prescribed by Indian Nursing Council (INC), New Delhi.
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold text-slate-900">APPROVAL &amp; AFFILIATION</h4>
            <p className="text-xs sm:text-sm">
              Approved by Indian Nursing Council and TG State Nursing Council.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 border-t border-slate-200 pt-5">
          <div className="space-y-2">
            <h5 className="font-semibold text-slate-900">A. Eligibility (Only Females)</h5>
            <BulletList
              items={[
                'GNM / B.Sc Nursing with one year experience',
                'Registered Nurse (RN & RM) with valid SNRC registration',
                'Student should be physically fit',
                'Stipend/Salary as per hospital structure',
              ]}
            />
          </div>
          <div className="space-y-2">
            <h5 className="font-semibold text-slate-900">B. Selection</h5>
            <p>Total number of seats: 10 per year</p>
          </div>
          <div className="space-y-2">
            <h5 className="font-semibold text-slate-900">C. Procedure</h5>
            <BulletList
              items={[
                'Application form available with Rs. 500/- fee (in person or online). Processing fee Rs. 1000/-.',
                'Forms available between 9 AM – 5 PM on working days.',
                'No changes allowed after submission; provisional subject to document verification & medical exam.',
                'False information leads to cancellation and fee forfeiture.',
              ]}
            />
          </div>
        </div>

        <div className="space-y-3 border-t border-slate-200 pt-5">
          <h4 className="text-base font-semibold text-slate-900">
            THE COURSE CURRICULUM &ndash; ONE YEAR RESIDENCY PROGRAMME
          </h4>
          <BulletList
            items={[
              'I. Foundation to Oncology Specialty Nursing Practice (Oncology Specialty Nursing Courses)',
              'II. Oncology Specialty Nursing – I & Oncology Specialty Nursing – II',
            ]}
          />
          <p className="text-xs sm:text-sm font-medium text-slate-800">
            Note: In order to pass, candidate must secure 60% marks in aggregate of internal and
            external examination together in theory and practical papers.
          </p>
        </div>

        <div className="space-y-2 border-t border-slate-200 pt-5">
          <h4 className="text-base font-semibold text-slate-900">FEE STRUCTURE</h4>
          <p>
            Fee should be paid at the time of admission and the following years at the beginning of
            the Academic Year.
          </p>
          <BulletList
            items={[
              'Uniform, Books (actuals)',
              'DME Board Examination fees (actuals)',
              'Student should be prepared for online classes if necessary',
              'Student has to get vaccinated and necessary proof should be submitted',
              'Students have to submit Migration and Equivalence certificate at the time of admission',
            ]}
          />
        </div>
      </div>
    ),
  },
];

export function ProspectusTabContent() {
  const [openId, setOpenId] = useState<string>(PROSPECTUS_PANELS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <div className="space-y-6 rounded-none border border-slate-200 bg-white p-6 sm:p-8">
      <div className="border-b border-slate-200 pb-4 space-y-1">
        <div className="text-xs font-semibold uppercase tracking-wider text-[#1E3A5F]">
          Top Ranked 2nd Amongst India&apos;s Best Cancer Hospitals
        </div>
        <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900">
          Prospectus &ndash; Indo-American College of Nursing
        </h3>
      </div>

      <div className="space-y-3">
        {PROSPECTUS_PANELS.map((panel) => {
          const isOpen = openId === panel.id;
          return (
            <div
              key={panel.id}
              className="rounded-none border border-slate-200 bg-white overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggle(panel.id)}
                aria-expanded={isOpen}
                className={`flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors cursor-pointer ${
                  isOpen
                    ? 'bg-[#1E3A5F] text-white'
                    : 'bg-white text-slate-900 hover:bg-[#EFF4FA] hover:text-[#1E3A5F]'
                }`}
              >
                <span className="text-sm sm:text-base font-semibold">{panel.title}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-white' : 'text-[#1E3A5F]'
                  }`}
                />
              </button>

              {isOpen && (
                <div className="p-5 sm:p-6 border-t border-slate-200 bg-white">
                  {panel.content}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
