import { DepartmentAccordion, type AccordionSectionItem } from './DepartmentAccordion';

const RADIOLOGY_MODALITIES: AccordionSectionItem[] = [
  {
    id: 'mri',
    title: 'MRI',
    content: (
      <div className="space-y-3">
        <h4 className="text-sm sm:text-base font-semibold text-slate-900">
          GE Signa HD with dedicated Multi-channel bilateral breast coils
        </h4>
        <p>
          The latest generation of high-field MR technology, HDMR provides faster speed with very
          high resolution and outstanding soft-tissue contrast. Routine brain, spine, body,
          musculoskeletal imaging, MRA, MRV, diffusion &amp; perfusion imaging, MR spectroscopy and
          so on can be acquired with greater resolution and speed than any other comparable systems.
        </p>
        <p>
          Multi-channel breast coils ensure very early detection of breast lumps, provide the exact
          extent of breast tumors, and are also very helpful in post-treatment follow-up.
        </p>
      </div>
    ),
  },
  {
    id: 'digital-mammography',
    title: 'Digital Mammography',
    content: (
      <div className="space-y-3">
        <p>
          Mammography is performed on the new GE Sonograph DS Full Field Digital Mammography unit,
          which provides unsurpassed image quality at minimized radiation dose.
        </p>
        <p>
          Our Breast Imaging division is enriched with Digital mammography, Sonomammography,
          Elastography and 1.5T MRI with breast coil equipment which can detect breast cancer at
          the earliest stage. Ours is one of the very few centers in the country where breast
          screening is done with Digital mammography and Elastography, offering the highest
          sensitivity for detecting benign or malignant breast lesions. Ultrasound-guided and
          stereotactic core biopsies are also performed.
        </p>
        <p>
          Soft copy reporting of the digital images is done on the attached Reporting Workstation.
          The workstation is also equipped with Computer-Aided Detection (CAD) software which assists
          radiologists in detecting small masses and microcalcifications in the breasts.
        </p>
      </div>
    ),
  },
  {
    id: 'multislice-ct',
    title: 'Multislice CT Scanner',
    content: (
      <div className="space-y-3">
        <p>
          Multi-slice CT is one of the most potent tools for the early detection, diagnosis and
          treatment planning of cancer.
        </p>
        <p>
          CT scanning of the whole body is carried out on the Siemens Emotion 6 slice CT scanner,
          which is capable of obtaining 6 slices per rotation of the x-ray tube, featuring a slim,
          wide-open, high-speed patient gantry that allows high-quality images in a very short
          period with low radiation exposure.
        </p>
        <p>
          Dual / Triple phase contrast-enhanced scans, Dynamic scans, CT Angiography, and 3D
          reformations are carried out wherever applicable. Multiplanar reformatted images are
          routinely obtained on the diagnostic workstations to aid diagnostic interpretation of the
          CT scans.
        </p>
      </div>
    ),
  },
  {
    id: 'ultrasound-doppler',
    title: 'Ultrasound & Color Doppler',
    content: (
      <div className="space-y-4">
        <p>
          The department is equipped with 4 Ultrasound machines with Color Doppler which contribute
          to high diagnostic confidence for evaluating lesions and serve as an excellent guiding
          tool for various diagnostic and therapeutic procedures.
        </p>
        <p>
          Three machines are used for diagnostic ultrasound examinations of the abdomen, pelvis,
          and small parts, as well as intracavitary (transrectal and transvaginal) examinations. One
          machine is dedicated to guided FNAC, Biopsy, and therapeutic drainage procedures.
        </p>
        <p>
          The Color Doppler scanners are extensively used to assess tumor vascularity. Arterial
          and venous Doppler examinations are carried out for evaluating associated peripheral
          vascular diseases and screening/diagnosis of Deep Venous Thrombosis.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-slate-900">
              The portable Ultrasound unit enables:
            </h4>
            <ul className="space-y-1.5 text-sm text-slate-600">
              {[
                'Emergency scanning of patients in the ICU',
                'Bedside drainage procedures like Pleural & Peritoneal Tapping',
                'Abscess Aspiration',
                'Indwelling Pigtail Drainage',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-slate-900">
              An intra-operative Ultrasound Scanning facility facilitates:
            </h4>
            <ul className="space-y-1.5 text-sm text-slate-600">
              {[
                'Resection of tumors by localization of small lesions',
                'Assessment of vascular involvement intra-operatively',
                'Verification of complete removal of the lesion',
                'Intra-operative Tumor Ablation (Radiofrequency Ablation)',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'elastography',
    title: 'Elastography',
    content: (
      <p>
        This is one of the few centers in the country to have the ACUSON S2000 Siemens
        elastography machine which can detect benign and malignant lesions non-invasively. We use
        this technology predominantly for breast, prostate and liver lesions. It also increases the
        accuracy of guided FNAC and biopsy procedures.
      </p>
    ),
  },
  {
    id: 'computed-digital-radiography',
    title: 'Computed Digital Radiography',
    content: (
      <p>
        Replacing conventional radiography to reduce patient radiation dose while delivering
        excellent diagnostic quality images, the department has a 500mA Image Intensifier, 400mA HF
        and 300mA X-Ray Unit. The department is also equipped with 60mA mobile X-ray units for
        emergency bedside radiography.
      </p>
    ),
  },
  {
    id: 'breast-imaging',
    title: 'Breast Imaging',
    content: (
      <p>
        Our Breast Imaging division is enriched with Digital mammography, Sonomammography,
        Elastography and 1.5T MRI with breast coil equipment which can detect breast cancer at the
        earliest stage. Ours is one of the very few centers in the country where breast screening is
        done with Digital mammography and Elastography, having the highest sensitivity for detecting
        benign or malignant breast lesions. Ultrasound-guided and stereotactic core biopsies are also
        performed.
      </p>
    ),
  },
  {
    id: 'pacs',
    title: 'PACS',
    content: (
      <div className="space-y-2">
        <h4 className="text-sm sm:text-base font-semibold text-slate-900">
          Picture Archiving &amp; Communication System (PACS)
        </h4>
        <p>
          Images from the digital imaging modalities i.e. CT, MRI, Ultrasound, Computerized
          Radiography, DSA and Digital Mammography are stored in PACS (GE Centricity) and
          transmitted across the hospital network so that as soon as the images are acquired by
          each modality, they can be viewed by referring clinicians without delay on the PC in their
          office, OPD, or any other site in the hospital. Reporting of all Computerized Radiography,
          CT, MRI, Ultrasound and Mammography examinations is carried out at Diagnostic
          workstations.
        </p>
      </div>
    ),
  },
];

export function RadiologyServicesAccordion() {
  return (
    <div className="space-y-3 pt-2">
      <DepartmentAccordion items={RADIOLOGY_MODALITIES} />
    </div>
  );
}
