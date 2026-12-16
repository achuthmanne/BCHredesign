import { DepartmentAccordion, type AccordionSectionItem } from './DepartmentAccordion';

const NUCLEAR_FACILITIES: AccordionSectionItem[] = [
  {
    id: 'gamma-camera-spect-ct',
    title: 'Dual Head Gamma Camera – GE NMCT 860 SPECT-CT',
    content: (
      <div className="space-y-3">
        <p>
          GE NMCT 860 SPECT-CT is the latest state-of-the-art compact gamma camera technology which
          is available in very few centres in the country and is the first installation in South
          India.
        </p>
        <p>
          Unlike the routine Gamma camera, it has an in-built high-end CT scanner which is helpful
          in attenuation correction and localization of lesions.
        </p>
        <p>
          Being a 16-slice CT scanner, it also has the capacity to perform standalone diagnostic CT
          scans. Compared to routine Gamma cameras, it offers much higher sensitivity and
          specificity to detect lesions. Its dual detectors enable faster acquisition, can be
          oriented in multiple angles, and it is loaded with the latest clinical software.
        </p>
      </div>
    ),
  },
  {
    id: 'digital-pet-ct',
    title: 'Digital PET-CT with 128 slice CT: GE Discovery MI Gen 2',
    content: (
      <div className="space-y-3">
        <p>
          Basavatarakam Indo-American Cancer Hospital has added the GE Discovery MI Gen 2 Digital
          PET-CT — a next-generation SiPM-based digital platform unlike conventional analogue PET
          scanners. It is the 6th Digital PET-CT installed in the entire country and the first in
          South India.
        </p>
        <p>
          Being a premier teaching cancer institute, BIACH &amp; RI stays committed to acquiring
          advanced technology. The system features AI-based capabilities for CT and PET exclusive to
          Digital PET, along with parametric imaging and whole-body dynamic PET scans. With an
          onsite cyclotron, this PET scanner can image short-lived tracers with low yield, enabling
          new translational research projects.
        </p>
        <p>
          The scanner delivers very high resolution and sensitivity, performing scans 2 times
          faster with half the activity and significantly lower patient radiation exposure. With
          in-built 4D technology, free-breathing lung scans with respiratory gating can be
          performed. Its 128-slice CT scanner supports CT angiography and superior 3-phase and
          4-phase liver scans. Equipped with thicker LSO crystal, Time-of-Flight (TOF), Q.Clear
          technology, auto-in positioning, and precision MRI fusion, it builds upon over 14 years of
          PET-CT clinical experience at BIACH &amp; RI.
        </p>
      </div>
    ),
  },
  {
    id: 'medical-cyclotron',
    title: 'Medical Cyclotron: GE PET Trace',
    content: (
      <div className="space-y-3">
        <p>
          BIACH &amp; RI has an in-house medical cyclotron facility providing high-quality isotope
          production of PET-Tracers (radioactive diagnostic molecules). These molecules are injected
          intravenously and imaged using the PET-CT scanner.
        </p>
        <p>
          The facility houses a General Electric PETtrace Cyclotron — an automated, compact,
          self-shielded medical cyclotron capable of producing 16.5 MeV protons. It provides
          high-yield [18F]-fluorodeoxyglucose (FDG) production serving PET-CT centers across South
          India.
        </p>
      </div>
    ),
  },
  {
    id: 'dotonac-pet-scan',
    title: 'Whole body DOTONAC PET SCAN',
    content: (
      <div className="space-y-3">
        <p>
          A whole-body DOTONAC PET SCAN uses a radioactive tracer to obtain images of a specific
          type of tissue or disease state of the tissue. For gallium applications, freely dissolved
          gallium-ion Ga3+ is active using radioactive isotope gallium-67 (67Ga), which has a decay
          half-life of 3.26 days and is imaged with gamma camera, SPECT, or hybrid SPECT/CT
          systems.
        </p>
        <p>
          It is taken up by tumors, inflammation, and acute/chronic infection, making it valuable for
          osteomyelitis of the spine and chronic occult infections. Clinical applications include:
        </p>
        <ul className="space-y-1.5 text-sm text-slate-600">
          {[
            'Whole-body survey to localize the source of fever in patients with Fever of Unknown Origin (FUO).',
            'Detection of pulmonary and mediastinal inflammation/infection, especially in immunocompromised patients.',
            'Evaluation and follow-up of active lymphocytic or granulomatous inflammatory processes such as sarcoidosis or tuberculosis.',
            'Diagnosing vertebral osteomyelitis and/or disk space infection where Ga-67 is preferred over labeled leukocytes.',
            'Diagnosis and follow-up of medical treatment of retroperitoneal fibrosis.',
            'Evaluation and follow-up of drug-induced pulmonary toxicity (e.g., Bleomycin, Amiodarone).',
            'Evaluation of patients who are not candidates for WBC scans (WBC count less than 6,000 and/or poor IV access).',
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
    id: 'radioiodine-ward',
    title: 'Isolated ward for radioiodine therapy',
    content: (
      <div className="space-y-3">
        <p>
          A dedicated radioiodine therapy ward is integrated within the Department of Nuclear
          Medicine for treating thyroid cancer patients with radioactive iodine. The ward consists
          of three isolation rooms, allowing three patients to be treated simultaneously.
        </p>
        <p>
          Over 500 thyroid cancer patients have already been treated with radioiodine at the Dept.
          of Nuclear Medicine, BIACH &amp; RI — benefiting patients not only from Telangana &amp;
          Andhra Pradesh, but also from Karnataka, Maharashtra, and Odisha. MIBG therapy for
          neuroendocrine tumors is also available here.
        </p>
      </div>
    ),
  },
  {
    id: 'nuclear-staff',
    title: 'Staff',
    content: (
      <p>
        The department is headed by highly qualified Nuclear Medicine Physicians alongside
        experienced nuclear medicine technologists, certified CT technologists, radiochemists, and
        specialized nursing staff.
      </p>
    ),
  },
];

export function NuclearServicesAccordion() {
  return (
    <div className="space-y-3 pt-2">
      <DepartmentAccordion items={NUCLEAR_FACILITIES} />
    </div>
  );
}
