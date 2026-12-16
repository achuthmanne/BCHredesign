import { DepartmentAccordion, type AccordionSectionItem } from './DepartmentAccordion';

const ALLIED_SPECIALITIES: AccordionSectionItem[] = [
  {
    id: 'cardiology',
    title: '1. CARDIOLOGY',
    content: (
      <p>
        Cardiac evaluation and fitness are necessary for cancer patients posted for surgery. Breast
        cancer survivors are at risk for cardiotoxicity. Pediatric cancer survivors are two to five
        times more likely than the general population to develop heart disease. Proper cardiac
        evaluation influences the longevity and quality of life of patients in active treatment as
        well as cancer survivors.
      </p>
    ),
  },
  {
    id: 'gastroenterology',
    title: '2. GASTROENTEROLOGY',
    content: (
      <p>
        Gastroenterologists provide high-quality cancer care for a variety of cancers of the GI
        tract, including pancreatic cancer, liver and biliary tract cancer, colorectal cancer, anal
        cancer, small bowel cancer and stomach cancer, etc.
      </p>
    ),
  },
  {
    id: 'orthopaedics',
    title: '3. ORTHOPAEDICS',
    content: (
      <p>
        The main objective of ortho-onco surgery is to provide state-of-the-art treatment of
        primary and malignant tumors — Osteosarcoma, Ewing’s sarcoma, chondrosarcoma, chordoma, and
        soft tissue sarcomas. The goal is to maximize the functioning of each patient with
        advanced surgical and reconstructive techniques.
      </p>
    ),
  },
  {
    id: 'pulmonology',
    title: '4. PULMONOLOGY',
    content: (
      <p>
        Pulmonologist evaluation and fitness are necessary for cancer patients posted for surgery.
      </p>
    ),
  },
  {
    id: 'diabetology',
    title: '5. DIABETOLOGY',
    content: (
      <p>
        Diabetic evaluation and fitness are necessary for cancer patients undergoing surgical and
        other treatments.
      </p>
    ),
  },
  {
    id: 'gynaecology',
    title: '6. GYNAECOLOGY',
    content: (
      <div className="space-y-3">
        <p>
          The hospital has state-of-the-art treatment modalities in a caring, personalized environment
          and patients benefit from the expertise of a highly experienced interdisciplinary treatment
          team including Gynecologic Oncologists, Radiation Oncologists, Specialized Oncology Nurses
          and Social Workers. This team is dedicated to providing the best care while recognizing
          and helping with the emotional and social aspects of a cancer diagnosis and care for:
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-slate-600">
          {[
            'Cervical Cancer',
            'Endometrial / Uterine Cancer',
            'Ovarian / Fallopian Tube Cancer',
            'Vaginal Cancer',
            'Trophoblastic Disease / Molar pregnancies',
            'Pre-invasive Conditions / Dysplasia of Cervix or Vulva / Colposcopy / LEEP / CRYO',
          ].map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    id: 'psychiatry',
    title: '7. PSYCHIATRY',
    content: (
      <div className="space-y-3">
        <p>
          The diagnosis of cancer can have devastating consequences on the patient and his/her
          caregivers. A lot of questions remain unanswered, a few feared and not spoken of. In the
          midst of this, there is an extreme hurry with doing extensive investigations, meeting
          doctors and starting treatment. Research in India and abroad suggests that about 60% of
          sufferers are initially depressed or anxious after a diagnosis is made. Studies also show
          that patients who are treated have better outcomes than those who continue to suffer from
          these and other mental health issues.
        </p>
        <p>
          Chemotherapy and radiotherapy can have adverse consequences like nausea, vomiting, poor
          appetite, decreased energy levels, and pain, as can extensive surgery. At BIACH &amp; RI we
          believe in holistic care and understand that patients also need psychological support during
          this difficult period. The Department of Psychiatric Oncology, headed by Dr. Aftab Ali
          Khan, offers extensive expertise in this specialized field.
        </p>
        <div className="space-y-2 pt-1">
          <h4 className="text-sm sm:text-base font-semibold text-slate-900">
            The following services fall in the purview of the department:
          </h4>
          <ul className="space-y-2 text-sm text-slate-600">
            {[
              'Assessment and treatment of patients with cancer and mental health issues identified by caregivers or primary doctors, using medication and/or counseling as needed.',
              'Support and psychoeducation to caregivers of patients.',
              'Psychological and supportive care alongside pharmacological interventions for patients experiencing adverse effects from chemotherapy, radiation, and other treatments, working in liaison with treating doctors, Social Work, and Physiotherapy.',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: 'nephrology',
    title: '8. NEPHROLOGY',
    content: (
      <div className="space-y-3">
        <p>
          Uro-Oncology is quickly becoming a specialized aspect of nephrology. Patients with cancer
          are a group at risk for kidney injury due to exposure to chemotherapeutic drugs and the
          potential risks associated with bone marrow transplantation.
        </p>
        <p>
          The nephrologists along with oncologists and intensive care doctors deal with nephrotoxic
          effects of commonly used chemotherapeutic agents, acute kidney injury syndromes in cancer
          patients, and kidney-related issues in recipients of bone marrow transplantation.
        </p>
      </div>
    ),
  },
  {
    id: 'ent',
    title: '9. OTORHINOLARYNGOLOGY (ENT)',
    content: (
      <p>
        Otorhinolaryngology (ENT) handles various ear-nose-throat and neck cancer disorders
        efficiently and precisely in a multi-disciplinary approach.
      </p>
    ),
  },
  {
    id: 'dentistry',
    title: '10. DENTISTRY',
    content: (
      <p>
        Dentistry cares for children, adolescents, teens and people who suffer from dental cancer
        and treats patients with a broad range of conditions.
      </p>
    ),
  },
  {
    id: 'equipments',
    title: 'EQUIPMENTS',
    content: (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          {
            group: 'Cardiac',
            items: ['TMT', '2D Echo', 'Stress Thallium TMT', 'ECG'],
          },
          {
            group: 'GI Cancer / ENT',
            items: ['Endoscopy', 'Colonoscopy', 'Ultrasound Endoscopy'],
          },
          {
            group: 'Renal Support',
            items: ['Dialysis Machine'],
          },
          {
            group: 'Pulmonology',
            items: ['Pulmonary Function Test (PFT) equipment'],
          },
        ].map((cat) => (
          <div
            key={cat.group}
            className="rounded-none border border-slate-200 bg-slate-50/60 p-4 space-y-2"
          >
            <h4 className="text-sm font-semibold text-[#9B56B7]">{cat.group}</h4>
            <ul className="space-y-1.5 text-sm text-slate-600">
              {cat.items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    ),
  },
];

export function AlliedServicesAccordion() {
  return (
    <div className="space-y-3 pt-2">
      <h3 className="text-base sm:text-lg font-semibold text-slate-900">Specialities</h3>
      <DepartmentAccordion items={ALLIED_SPECIALITIES} />
    </div>
  );
}
