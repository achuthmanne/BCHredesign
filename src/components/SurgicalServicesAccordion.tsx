import { Link } from 'react-router-dom';
import { DepartmentAccordion, type AccordionSectionItem } from './DepartmentAccordion';

const COLORECTAL_CONDITIONS = [
  'Anorectal diseases and problems',
  'Abscesses',
  'Anal fissure',
  'Anal fistula',
  'Hemorrhoids',
  'Polyps or adenomas',
  'Colonic dysmotility',
  'Colonoscopy, especially in high-risk patients and post-colorectal surgery follow-ups',
  'Colorectal cancer (primary and recurrent)',
  'Colorectal polyps',
  'Constipation',
  'Crohn’s disease',
  'Diverticulitis',
  'Fecal incontinence',
  'Inflammatory bowel disease',
  'Pelvic floor dysfunction',
  'Polyposis syndromes',
  'Pouchitis',
  'Rectal cancer',
  'Rectal prolapse',
  'Ulcerative colitis',
];

const HEAD_NECK_CONDITIONS = [
  'Oral cavity cancer',
  'Oropharyngeal cancer',
  'Nasopharyngeal cancer',
  'Laryngeal cancer',
  'Hypopharyngeal cancer',
  'Paranasal sinus cancer',
  'Salivary gland tumors',
  'Thyroid cancer',
  'Skin cancer of the head and neck region',
  'Skull base tumors',
];

const HEAD_NECK_TEAM = [
  {
    name: 'Dr. L. M. Chandra Sekhara Rao. S',
    qualifications: 'MS, DNB (ENT), PDCC (Plastic Surgery), MNAMS, M.Ch (Head & Neck Oncology)',
    role: 'Chief & Sr. Consultant',
  },
  {
    name: 'Dr. Hemant Kumar Nemade',
    qualifications: 'MS (ENT), FHNSO (Head & Neck Oncology)',
    role: 'Consultant',
  },
  {
    name: 'Dr. G. T. Jonathan',
    qualifications: 'MDS (Oral & Maxillofacial Surgery)',
    role: 'Consultant',
  },
  {
    name: 'Dr. Sravan Kumar Ch.',
    qualifications: 'MS (ENT), FHNSO (Head & Neck Oncology)',
    role: 'Consultant',
  },
  {
    name: 'Dr. Anil Kumar',
    qualifications: 'MS (ENT), FHNSO (Head & Neck Oncology)',
    role: 'Consultant',
  },
];

const SURGICAL_SERVICES: AccordionSectionItem[] = [
  {
    id: 'neuro-surgical',
    title: 'Neuro Surgical Oncology Services',
    content: (
      <div className="space-y-4">
        <p>
          The Department of Neuro Surgical Oncology provides a comprehensive, multidisciplinary
          approach to the management of benign and malignant tumors of the brain, spine, and
          peripheral nervous system. Surgeons specializing in neuro-oncology work in close
          collaboration with medical oncologists, radiation oncologists, neuroradiologists,
          neuropathologists, and critical care specialists to ensure precise diagnosis and optimal
          treatment planning.
        </p>
        <p>
          Our neuro surgical oncologists are experienced in managing complex brain and spinal
          tumors using advanced surgical techniques within a fully integrated multidisciplinary team
          environment. Each patient receives a personalized treatment approach that spans every stage
          of care—from diagnosis and surgery to rehabilitation and long-term follow-up.
        </p>
        <p>
          The department emphasizes maximal safe tumor resection while preserving neurological
          function and quality of life. Advanced technologies such as neuronavigation systems,
          intraoperative imaging, operating microscopes, neuro-monitoring, and minimally invasive
          surgical techniques are utilized to enhance surgical precision and safety.
        </p>
        <p>
          The team consists of highly experienced specialists across multiple disciplines, working
          in close coordination to deliver exceptional neuro-oncologic care. Our focus remains on
          achieving the best possible clinical outcomes while maintaining neurological integrity and
          improving patients’ quality of life.
        </p>
      </div>
    ),
  },
  {
    id: 'breast-services',
    title: 'Breast Services',
    content: (
      <p>
        Department of Surgery provides a comprehensive, multidisciplinary approach to benign and
        malignant diseases of the breast. Surgeons specializing in breast surgery collaborate
        closely with other specialists. The surgical oncologists who specialize in treating
        patients with breast diseases work in a fully integrated multidisciplinary team environment,
        offering patients a personalized approach to breast cancer, spanning every facet of
        treatment. The team is made up of nationally-renowned experts across numerous specialties,
        all working in symphony to ensure exceptional care. Quality-of-life treatments that
        maximize cosmetic outcomes involve breast-conserving surgery, optimal reconstructions, Gamma
        Cameras for sentinel lymph node biopsies, state of art Mammotome for taking biopsies and
        skin-sparing mastectomies.
      </p>
    ),
  },
  {
    id: 'colorectal-surgery',
    title: 'Colorectal Surgery',
    content: (
      <div className="space-y-4">
        <p>
          Colon and Rectal Surgery is dedicated to the assessment, diagnosis, and treatment of
          disorders of the colon, rectum, and anus. The Colon and Rectal Surgery Program is focused
          on the delivery of high-quality, cost-effective medical and surgical care with dignity and
          compassion. Colon and rectal surgeons specialize in disease management and complex pelvic
          floor disorders.
        </p>
        <p>
          The department performs advanced surgical techniques, including minimally invasive
          surgery approaches and sphincter-preserving surgeries, which maintain normal bowel
          function and quality of life and avoid the necessity of a colostomy. The department has
          extensive experience in treating patients with inflammatory bowel disease, benign and
          malignant colorectal neoplasm, complex anorectal diseases, and management of pelvic floor
          disorders, especially fecal incontinence and rectal prolapse.
        </p>
        <p>
          Specialized in the diagnoses of colorectal conditions by colonoscopy, endorectal and
          endoanal ultrasound, flexible sigmoidoscopy and routine proctoscopic examination, the
          department works closely with gastroenterology, medical oncology, diagnostic and radiation
          oncology, pathology, and Tumor Board. Diagnostic studies both before and after surgery
          are critical to patient care, and follow-up care for colorectal surgical patients is
          considered crucial for lifelong health.
        </p>
        <div className="space-y-2.5 pt-1">
          <h4 className="text-sm sm:text-base font-semibold text-slate-900">
            Department has extensive experience in treating patients with:
          </h4>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 text-sm text-slate-600">
            {COLORECTAL_CONDITIONS.map((item) => (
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
    id: 'endocrine-surgery',
    title: 'Endocrine Surgery',
    content: (
      <p>
        Endocrine Surgery is the treatment of benign and malignant diseases of the glands and
        organs of the endocrine system: the thyroid gland, parathyroid glands, adrenal glands and
        the pancreas. It brings together diagnostic and treatment strengths to unify
        state-of-the-art treatment options into personalized care.
      </p>
    ),
  },
  {
    id: 'esophageal-surgery',
    title: 'Esophageal Surgery',
    content: (
      <div className="space-y-4">
        <p>
          Esophageal cancer is a rare disease in which cancer cells form in the soft tissues of the
          tube that carries food and liquid from the mouth to the stomach. For some esophageal
          cancers, surgical oncology is the preferred treatment for early-stage disease. Surgery may
          also be a part of treatment for late-stage cancer, combined with other treatment therapies
          such as radiation or chemotherapy. Successful esophageal surgery requires both expertise
          and experience. The department has skilled and pioneering physicians in this area, using
          state-of-the-art surgical technologies and drawing on the latest research and advances in
          the surgical treatment of esophageal cancer.
        </p>
        <p>
          Minimally invasive surgery may be an option for patients determined to have a small
          cancerous area. For patients with larger areas of cancer, the surgical oncologist may
          remove partial or complete esophagus. For either procedure, nearby lymph nodes are also
          often removed both to test for the spread of cancer and to try to limit the migration of
          cancerous cells to other parts of the body.
        </p>
      </div>
    ),
  },
  {
    id: 'gastrointestinal-surgery',
    title: 'Gastrointestinal Surgery',
    content: (
      <p>
        Surgical management for patients with cancer, inflammatory bowel disease, and diverticular
        problems includes extensive diagnostic testing with endo-rectal ultrasound and diagnostic
        colonoscopy. Rectal cancer surgery is performed to minimize the need for permanent “bags” and
        to ensure, if at all possible, “nerve preservation.” Colon J-pouches or “Coloplast”
        procedures may be used to minimize frequent bowel movements and bowel urgency. The
        colorectal surgical team provides diagnostic workups and treatment for patients with
        inflammatory bowel disease. Patients with colitis requiring surgery may undergo “restorative
        proctocolectomy,” avoiding permanent stomas (surgically constructed openings) most of the
        time. Other procedures include colorectal and anal canal surgeries, hepatectomies, radical
        pancreas and gall bladder surgeries, and Radio Frequency Ablations (RFA) of hepatic
        tumors.
      </p>
    ),
  },
  {
    id: 'bone-soft-tissues',
    title: 'Bone & Soft tissues',
    content: (
      <p>
        Thoracic (Esophagus), VATS, Stomach, Small Bowel, Colon, Rectum, Radical Cystectomies,
        Hysterectomy, Wertheim’s, and Diagnostics.
      </p>
    ),
  },
  {
    id: 'head-neck',
    title: 'Head & Neck',
    content: (
      <div className="space-y-5">
        <div className="space-y-3">
          <h4 className="text-sm sm:text-base font-semibold text-slate-900">Overview</h4>
          <p>
            Head and neck oncology at Basavatarakam Indo American Cancer Hospital &amp; Research
            Institute (BIACH&amp;RI) specializes in the diagnosis, treatment, and management of
            cancers that affect the head and neck region. As India’s 2nd best cancer hospital, we
            are committed to providing world-class care to our patients, using the latest
            advancements in medical technology and research.
          </p>
          <p>
            Our multidisciplinary team comprises highly skilled and experienced specialists,
            including head and neck surgeons, radiation oncologists, medical oncologists,
            reconstructive surgeons, pathologists, radiologists, and other supportive staff, who
            work collaboratively to create personalized treatment plans for each patient.
          </p>
        </div>

        <div className="space-y-2.5">
          <h4 className="text-sm sm:text-base font-semibold text-slate-900">Conditions Treated</h4>
          <p className="text-sm text-slate-600">
            Our Head and Neck Oncology department deals with a wide range of cancerous and
            non-cancerous tumors, including but not limited to:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 text-sm text-slate-600">
            {HEAD_NECK_CONDITIONS.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <h4 className="text-sm sm:text-base font-semibold text-slate-900">Diagnostic Services</h4>
          <p>
            At BIACH&amp;RI, we employ state-of-the-art diagnostic tools and techniques to
            accurately identify and stage head and neck cancers.
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm sm:text-base font-semibold text-slate-900">
              Our Head and Neck Oncology Team
            </h4>
            <Link
              to="/doctors"
              className="text-xs sm:text-sm font-medium text-[#9B56B7] hover:underline"
            >
              View All Doctors
            </Link>
          </div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Fellows in Head &amp; Neck Oncology
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {HEAD_NECK_TEAM.map((doc) => (
              <div
                key={doc.name}
                className="rounded-none border border-slate-200 bg-slate-50/60 p-4 space-y-1"
              >
                <div className="text-sm font-semibold text-slate-900">{doc.name}</div>
                <div className="text-xs text-slate-600">{doc.qualifications}</div>
                <div className="text-xs font-medium text-[#9B56B7]">{doc.role}</div>
              </div>
            ))}
          </div>
        </div>

        <p>
          Our team of skilled professionals at the Head and Neck Oncology department is dedicated to
          providing comprehensive care and support to patients. With their expertise and
          experience, they work collaboratively to create personalized treatment plans, ensuring the
          best possible outcomes for patients.
        </p>
      </div>
    ),
  },
  {
    id: 'thoracic-services',
    title: 'Thoracic Services',
    content: (
      <p>Radical esophageal surgeries, lung, mediastinal and chest wall surgeries.</p>
    ),
  },
  {
    id: 'genito-urinary',
    title: 'Genito-Urinary',
    content: (
      <p>
        Nephrectomies, adrenalectomies, cystectomies, penectomies, Inguinal Block dissections, and
        cystoscopies.
      </p>
    ),
  },
  {
    id: 'gynec-oncology',
    title: 'Gynec Oncology',
    content: (
      <p>
        All aspects of women cancers – cervical, ovarian, uterine, vulval – are dealt with
        comprehensively.
      </p>
    ),
  },
  {
    id: 'pain-palliative-service',
    title: 'Pain and Palliative Care Service',
    content: (
      <div className="space-y-4">
        <p>
          WHO defines Palliative care as, “an approach that improves the quality of life (QOL) of
          patients and their families facing the problems associated with life-threatening illnesses,
          through the prevention and relief of suffering by means of early identification and
          impeccable assessment and treatment of pain and other problems, physical, psychosocial and
          spiritual.”
        </p>
        <p>
          The department of Pain and Palliative Medicine started as a pain clinic at Basavatarakam
          Indo-American Cancer Hospital and Research Institute and later expanded to provide
          palliative care to cancer patients in their terminal phase of life. We currently provide
          out-patient services, in-patient consultations, specialist palliative care services, and
          referrals for home-care services along with holistic and bereavement support for the
          family.
        </p>
      </div>
    ),
  },
];

export function SurgicalServicesAccordion() {
  return <DepartmentAccordion items={SURGICAL_SERVICES} />;
}
