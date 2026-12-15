import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';

interface DepartmentCardItem {
  id: string;
  title: string;
  description: string;
  iconSrc: string;
  details: string[];
}

const CORE_DEPARTMENTS: DepartmentCardItem[] = [
  {
    id: 'surgical',
    title: 'Surgical Oncology',
    description:
      'The Surgical Oncology department has a team of qualified and very well trained surgical oncologists from virtually every part of the country.',
    iconSrc: '/images/departments/surgical.png',
    details: [
      '9 modular operation theaters backed by 4 dedicated Surgical ICUs',
      'Da Vinci Intuitive Robot X & minimally invasive laparoscopic resections',
      'Site-specific Breast, Head & Neck, GI, Thoracic, Gynec, Uro & Bone oncology teams',
    ],
  },
  {
    id: 'medical',
    title: 'Medical Oncology',
    description:
      'The department caters to the medical needs of both children and adults with cancer and is ranked as one of the best centers in India.',
    iconSrc: '/images/departments/medical.png',
    details: [
      'Targeted molecular therapy, immunotherapy & precision chemotherapy protocols',
      'Dedicated HEPA-filtered Bone Marrow Transplantation (BMT) unit',
      'Specialized Pediatric Oncology & day-care infusion suites',
    ],
  },
  {
    id: 'radiation',
    title: 'Radiation Oncology',
    description:
      'The department was started in the year 2000 with scientific support from Weill Cornell and Presbyterian Hospital, New York, US.',
    iconSrc: '/images/departments/radiation.png',
    details: [
      '6 Linear Accelerators including Varian Novalis Tx with BrainLab & VMAT',
      'Helical Tomotherapy, Elekta Versa HD & Big Bore 4D-CT simulation',
      'SRS, SBRT, IMRT, IGRT, IORT & 3D image-guided Brachytherapy',
    ],
  },
];

const SUPPORTING_DEPARTMENTS: DepartmentCardItem[] = [
  {
    id: 'anaesthesiology',
    title: 'Anaesthesiology',
    description:
      'The Department of Anaesthesiology and Peri-operative Care at Basavatarakam Indo-American Cancer Hospital.',
    iconSrc: '/images/departments/anaesthesiology.png',
    details: [
      'Perioperative oncology anesthesia & high-risk surgical critical care',
      '4 Surgical ICUs & 1 Medical ICU with round-the-clock intensivists',
      'ESMO-integrated interventional cancer pain & palliative support',
    ],
  },
  {
    id: 'laboratory',
    title: 'Laboratory Medicine',
    description:
      'We are equipped with state-of-the-art fully automated culture & identification systems at the Dept. of Laboratory Medicine.',
    iconSrc: '/images/departments/laboratory.png',
    details: [
      'NABL-accredited histopathology, immunohistochemistry & flow cytometry',
      'Rapid intra-operative frozen section reporting',
      '24×7 Component Blood Bank & Single Donor Platelet Apheresis',
    ],
  },
  {
    id: 'radiology',
    title: 'Radiology',
    description:
      'Modern imaging methods in Radio-diagnosis supplement the clinical expertise in diagnosing the presence of cancer and other diseases.',
    iconSrc: '/images/departments/radiology.png',
    details: [
      '3T MRI, multi-slice CT & 3D Digital Mammography (Tomosynthesis) with VABB',
      'Interventional Oncology: TACE, Radiofrequency Ablation & guided biopsies',
      'Dedicated vascular chemoport & PICC line clinic',
    ],
  },
  {
    id: 'nuclear',
    title: 'Nuclear Medicine',
    description:
      'The Nuclear Medicine Department is equipped with the Millennium–MG dual-head variable geometry gamma camera and PET-CT.',
    iconSrc: '/images/departments/nuclear.png',
    details: [
      'On-campus Cyclotron producing fresh radiotracers daily',
      'Whole-body FDG PET-CT, Gallium-68 DOTANOC & PSMA PET scans',
      'Dual-head SPECT, Gamma Camera & high-dose radionuclide therapy suites',
    ],
  },
];

function DepartmentCard({
  item,
  onReadMore,
}: {
  item: DepartmentCardItem;
  onReadMore: (item: DepartmentCardItem) => void;
}) {
  return (
    <article className="flex flex-col items-center justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 text-center hover:border-[#9B56B7]/60 transition-colors">
      <div className="flex flex-col items-center space-y-4">
        {/* Clean Round Purple Circle for Icon */}
        <div className="flex h-20 w-20 sm:h-22 sm:w-22 items-center justify-center rounded-full bg-[#9B56B7]">
          <img
            src={item.iconSrc}
            alt={item.title}
            loading="lazy"
            className="h-10 w-10 sm:h-11 sm:w-11 object-contain"
          />
        </div>

        <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
        <p className="text-sm leading-relaxed text-slate-600">{item.description}</p>
      </div>

      <div className="mt-6 pt-2 w-full flex justify-center">
        <button
          type="button"
          onClick={() => onReadMore(item)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9B56B7] hover:text-[#8342A0] transition-colors group cursor-pointer"
        >
          <span>Read More</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </article>
  );
}

export function OncologyPillars() {
  const [selected, setSelected] = useState<DepartmentCardItem | null>(null);

  return (
    <section
      className="w-full bg-white py-8 sm:py-12"
      aria-label="Oncology and Supporting Departments"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 space-y-10">
        {/* Core 3 Oncology Pillars */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
              Centers of Excellence
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Core multidisciplinary oncology pillars delivering coordinated care.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CORE_DEPARTMENTS.map((dept) => (
              <DepartmentCard key={dept.id} item={dept} onReadMore={setSelected} />
            ))}
          </div>
        </div>

        {/* Supporting & Diagnostic 4 Departments */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
              Diagnostic &amp; Supportive Departments
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Precision imaging, molecular labs, nuclear medicine, and perioperative care.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SUPPORTING_DEPARTMENTS.map((dept) => (
              <DepartmentCard key={dept.id} item={dept} onReadMore={setSelected} />
            ))}
          </div>
        </div>
      </div>

      {/* Quick-View Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-900/50 px-4"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#9B56B7]">
                  <img
                    src={selected.iconSrc}
                    alt=""
                    className="h-6 w-6 object-contain"
                  />
                </div>
                <h3 className="text-xl font-semibold text-slate-900">{selected.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                aria-label="Close department overview"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              {selected.description}
            </p>

            <ul className="space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
              {selected.details.map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
