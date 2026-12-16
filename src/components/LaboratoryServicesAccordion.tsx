import { DepartmentAccordion, type AccordionSectionItem } from './DepartmentAccordion';

const LAB_CORE_SERVICES = [
  {
    title: 'Frozen Section',
    text: 'Frozen Section facility is made available in the Operation Theatre complex so that the Histopathology report is generated within a few minutes while the patient is still under anesthesia. Frozen section enables a surgeon to take immediate decisions to proceed with radical surgery or not, as it firmly establishes malignancy in cases of doubt and also helps assess adequacy of resection whether surgical margins need to be re-excised. Specialized oncopathologists with experience of over 15 years render frozen diagnosis for appropriate cancer management.',
  },
  {
    title: 'Histopathology & Cytology',
    text: 'Large numbers of cancer specimens are evaluated by histopathologists with vast experience in a streamlined workflow to render accurate diagnosis at faster turnaround times. CAP reporting formats with adherence to standard guidelines at the time of grossing enable the oncologists and other specialists to make accurate treatment decisions. Access to state-of-the-art liquid-based cytology and efficient cytospin for cytology enable trained cytopathologists to complement the histopathology services.',
  },
  {
    title: 'Immunohistochemistry (IHC)',
    text: 'The institute takes pride in being one of the largest centers handling immunohistochemistry in the state with approximately 12,000 IHC markers annually in cancer. Fully automated IHC stainers with a wide panel of antibodies under the supervision of experienced histopathologists enable accurate diagnosis across diagnostic and prognostic cancer markers. Ours is one of the very few centres in the country offering IHC for ALK D5F3 and FISH for EML4/ALK under the same roof for diagnostic dilemmas in lung adenocarcinoma. Immunohistochemistry helps establish definite diagnosis in poorly differentiated tumors, lymphomas and sarcomas at a very reasonable tariff, catering to several centers across and outside the state for the past 15 years.',
  },
  {
    title: 'Hematopathology',
    text: 'The Institute is one of the first centres to start flow cytometry in the state for Stem cell enumeration and leukemia/lymphoma in 2004. Bone marrow aspiration and biopsies are performed on an outpatient basis and reported by trained hematopathologists with the help of ancillary techniques like Flow cytometry, FISH & Cytogenetics.',
  },
  {
    title: 'FISH & Cytogenetics',
    text: 'BIACH&RI was the first in the state to initiate FISH in Oncology. Detection of BCR-ABL, PML-RARA, AML1-ETO, TEL-AML1, MLL, Inv 16, Del 13q, and Del 11q chromosomal rearrangements in haematological malignancies by Fluorescence In Situ Hybridization (FISH) is provided. Assessment of Her-2/neu gene amplification in breast cancers, EWSR1 & SYT break-apart rearrangement in solid tumours, and EML4-ALK in lung cancers is also rendered for diagnosis, prognostication, therapy selection and follow-up. Karyotyping of blood and bone marrow samples is also offered.',
  },
  {
    title: 'Molecular Pathology',
    text: 'The institute takes pride in being one of the few centres offering Molecular Oncology services by RT-PCR & Conventional PCR using FDA-approved kits. A streamlined approach with pathologists and oncologists actively coordinating with molecular biologists is the strength of Basavatarakam labs in precision medicine. The lab offers EGFR, K-ras, N-ras, BCR-ABL (Qualitative & Quantitative), HPV, etc.',
  },
  {
    title: 'Biochemistry',
    text: 'BIACH&RI has advanced chemiluminescence systems (Roche e411) enabling precise quantification of tumour markers (serum CEA, CA125, CA 15.3, CA 19.9, AFP, Beta HCG, PSA, β2 microglobulin, folate, Thyroglobulin, etc.). It is one of the very few centres in the state offering Free Light Chain analysis & immunoglobulin levels for the diagnosis & monitoring of Multiple Myeloma. Fully automated chemistry analysers (Vitros 350 and AU 400) interfaced to LIS, strict quality control protocols, participation in External Quality Assurance Schemes, and supervision by Medical Biochemistry specialists ensure fast turnaround times. The department also offers Serum Protein Electrophoresis.',
  },
];

const MICROBIOLOGY_HIGHLIGHTS = [
  'Quality Control protocols are followed as per international standards.',
  'Antibiotic sensitivity is done as per the Clinical and Laboratory Standards Institute (CLSI) with American Type Culture Collection (ATCC) controls.',
  'Enzyme Immuno Assay (EIA) controls evaluated in every run.',
  'Computerized data reporting.',
  'A Standard Operating Procedures (SOP) manual was prepared for all technical staff and upgraded as per NABL standards.',
  'The department regularly takes part in EQAS (External Quality Assurance Program) and ILPT (Inter Laboratory Proficiency Testing).',
];

const INFECTION_CONTROL_ACTIVITIES = [
  'Efficacy testing of new disinfectants to be purchased when desired by the concerned authority.',
  'In-use testing of disinfectants used in the hospital.',
  'Monitoring of CSSD.',
  'Surveillance of pathogens.',
  'Infection control policies practiced: disinfection, surveillance, isolation, antibiotic stewardship and chemoprophylaxis.',
  'Active participation in Induction training programs and in-house training of nurses, paramedical and medical staff.',
  'Antibiograms circulated to all concerned staff every 4 months.',
  'Continuing Medical Education (CME) programs held regularly.',
];

const LABORATORY_SERVICES: AccordionSectionItem[] = [
  {
    id: 'lab-services-facilities',
    title: 'Services and Facilities',
    content: (
      <div className="space-y-6">
        <div className="space-y-4">
          {LAB_CORE_SERVICES.map((sec) => (
            <div key={sec.title} className="space-y-1.5">
              <h4 className="text-sm sm:text-base font-semibold text-slate-900">{sec.title}</h4>
              <p className="text-sm text-slate-600">{sec.text}</p>
            </div>
          ))}
        </div>

        {/* Special Tests Offered */}
        <div className="space-y-4 pt-2 border-t border-slate-200">
          <h4 className="text-base font-semibold text-slate-900">Special tests offered</h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-600">
            <div className="rounded-none border border-slate-200 bg-slate-50/60 p-4 space-y-2">
              <div className="font-semibold text-[#9B56B7]">Flow Cytometry markers</div>
              <p>
                <span className="font-medium text-slate-800">Acute leukemia:</span> CD19, CD22,
                CD10, CD2, CD3, CD5, CD7, CD4, CD8, TdT, HLA-DR, CD13, CD33, CD117, MPO, CD56,
                CD14, CD34
              </p>
              <p>
                <span className="font-medium text-slate-800">
                  Chronic Lymphoproliferative disorder:
                </span>{' '}
                CD19, CD20, CD22, CD5, CD23, FMC7, CD103, CD56, CD3, CD4, CD8, κ/λ
              </p>
            </div>

            <div className="rounded-none border border-slate-200 bg-slate-50/60 p-4 space-y-2">
              <div className="font-semibold text-[#9B56B7]">FISH &amp; RT-PCR assays</div>
              <p>
                <span className="font-medium text-slate-800">FISH — Hematology:</span> BCR-ABL,
                PML-RARA, TEL-AML1, AML1-ETO, Inv 16, Del 13q, Del 11q, MLL, C-MYC
              </p>
              <p>
                <span className="font-medium text-slate-800">FISH — Solid tumors:</span> Her2/neu,
                EML4-ALK, EWSR1, MDM2, SYT, C-MYC
              </p>
              <p>
                <span className="font-medium text-slate-800">RT-PCR assays:</span> EGFR, K-ras,
                N-ras, BCR-ABL (Quantitative &amp; Qualitative), HPV, TB PCR
              </p>
            </div>
          </div>

          <div className="rounded-none border border-slate-200 bg-slate-50/60 p-4 space-y-2 text-sm text-slate-600">
            <div className="font-semibold text-[#9B56B7]">IHC Panels</div>
            <p>
              <span className="font-medium text-slate-800">Lymphoma:</span> CD3, CD20, CD5, CD23,
              ALK1, CD10, CD15, CD30, CD138, CD45, κ/λ on tissue, TdT, Bcl2, Bcl6, MPO, MUM1,
              CD79a, PAX5, Cyclin D1, EBER (by ISH)
            </p>
            <p>
              <span className="font-medium text-slate-800">Mesenchymal / Mesothelial:</span>{' '}
              Vimentin, SMA, Desmin, Calponin, Caldesmon, S100, CD34, CD117, DOG1, Melan A, HMB45,
              CD99, FLI1, TLE1 (Synovial Sarcoma), INI1, TFE3, MDM2 (Liposarcoma), Calretinin,
              HBME1
            </p>
            <p>
              <span className="font-medium text-slate-800">Epithelial:</span> EMA, Pancytokeratin,
              CK5, CK7, CK19, CK20, p63, Glypican, Arginase, polyclonal CEA, TTF1, Napsin, CD56,
              Chromogranin, Synaptophysin, GFAP, PAX8, WT1, Thyroglobulin, Calcitonin, CDX2, PSA,
              AMACR
            </p>
            <p>
              <span className="font-medium text-slate-800">Germ cell markers:</span> SALL4, OCT3/4,
              Glypican, β-HCG, AFP, PLAP
            </p>
            <p>
              <span className="font-medium text-slate-800">Others:</span> Ki-67, p53, p16, ERG, ER,
              PR, HER2/neu
            </p>
          </div>

          <div className="rounded-none border border-slate-200 bg-slate-50/60 p-4 space-y-2 text-sm text-slate-600">
            <div className="font-semibold text-[#9B56B7]">Clinical Chemistry</div>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1.5">
              {[
                'Routine parameters including LFT, Renal function tests, Calcium, Blood glucose, etc.',
                'Tumor markers – PSA, CA19.9, CA 15.3, CEA, AFP, β-HCG, CA 125, Thyroglobulin (by chemiluminescence), β2-Microglobulin',
                'Hormones & Vitamins – Thyroid profile, Estradiol, Vit D, Vit B12, Folate',
                'Special tests: Free light chains, Immunoglobulins, Antithyroglobulin antibodies',
                'Serum Protein electrophoresis',
                'Cardiac markers – Trop I, CK-MB, etc.',
                'Coagulation: PT, APTT, Fibrinogen, D-dimer, FDP',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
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
    id: 'lab-microbiology',
    title: 'MICROBIOLOGY',
    content: (
      <div className="space-y-5">
        <p>
          The main aim of the department is to provide high-quality service in the shortest possible
          time. The department proactively traces all positive reports and shares the findings with
          the treating consultants for better understanding, which helps reduce possible nosocomial
          infections.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2.5">
            <h4 className="text-sm sm:text-base font-semibold text-slate-900">
              Culture and susceptibility testing
            </h4>
            <ul className="space-y-2 text-sm text-slate-600">
              {[
                'Automation in blood culture (BacT/Alert-3D).',
                'Conventional routine cultures of various samples.',
                'Fully Automated BD Phoenix for bacterial identification and antimicrobial sensitivity (with MIC values) along with Kirby Bauer disc diffusion testing (CLSI) complementary to BD Phoenix.',
                'Automated ID and MIC susceptibility testing for yeast fungi.',
                'Conventional methods for Mycobacterial culture.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-sm sm:text-base font-semibold text-slate-900">Serology</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              {[
                'Automated ECi system with Enhanced Chemiluminescence Immuno Assay principle for viral hepatitis (B & C).',
                'Diagnostic tests for all major infectious diseases like HIV (all HIV positives confirmed with 3 different tests as per WHO recommendations).',
                'Rapid diagnostic tests for typhoid fever, rheumatoid arthritis, streptococcal infections.',
                'Rapid diagnosis of sepsis by markers like Serum Procalcitonin (Roche Cobas e411) & CRP.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-2.5">
          <h4 className="text-sm sm:text-base font-semibold text-slate-900">Quality control</h4>
          <p className="text-sm">
            The laboratory meticulously follows internationally recommended techniques and adheres
            to inbuilt control protocols and guidelines, reflecting in accurate test results. Our
            laboratory is accredited by NABL.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-sm text-slate-600">
            {MICROBIOLOGY_HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2.5">
          <h4 className="text-sm sm:text-base font-semibold text-slate-900">
            Hospital Infection Control
          </h4>
          <p className="text-sm">
            The Department of Clinical Microbiology is an active member of the Hospital Infection
            Control Committee (HICC) and carries out surveillance of hospital-acquired infections
            (HAI) with Infection Control Nurses &amp; Link Nurses. Laboratory records are analyzed to
            calculate infection rates (CIR), identify outbreaks, monitor susceptibility patterns,
            and perform environmental surveillance including air sampling in critical and
            semi-critical areas.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-sm text-slate-600">
            {INFECTION_CONTROL_ACTIVITIES.map((item) => (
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
];

export function LaboratoryServicesAccordion() {
  return (
    <div className="space-y-3 pt-2">
      <h3 className="text-base sm:text-lg font-semibold text-slate-900">
        Services provided by the department:
      </h3>
      <DepartmentAccordion items={LABORATORY_SERVICES} />
    </div>
  );
}
