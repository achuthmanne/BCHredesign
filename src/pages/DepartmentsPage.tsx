import { useEffect, useState, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { SurgicalServicesAccordion } from '../components/SurgicalServicesAccordion';
import { BmtServicesAccordion } from '../components/BmtServicesAccordion';
import { RadiationServicesAccordion } from '../components/RadiationServicesAccordion';
import { AnaesthesiaServicesSection } from '../components/AnaesthesiaServicesSection';
import { LaboratoryServicesAccordion } from '../components/LaboratoryServicesAccordion';
import { RadiologyServicesAccordion } from '../components/RadiologyServicesAccordion';
import { NuclearServicesAccordion } from '../components/NuclearServicesAccordion';
import { AlliedServicesAccordion } from '../components/AlliedServicesAccordion';

const CARE_PATHWAY_STEPS = [
  'Screening and prevention',
  'Early detection',
  'Diagnosis',
  'Staging',
  'Local and systemic treatment',
  'Rehabilitation',
  'Follow up / Palliative care',
];

export interface DepartmentSlide {
  src: string;
  alt: string;
}

export interface DepartmentItem {
  id: string;
  name: string;
  contentTitle?: string;
  images?: DepartmentSlide[];
  content?: ReactNode;
}

const DEPARTMENTS: DepartmentItem[] = [
  {
    id: 'surgical',
    name: 'Surgical Oncology',
    contentTitle: 'DEPARTMENT OF SURGICAL ONCOLOGY',
    images: [
      {
        src: '/images/departments/surgical/surgical-team-25years.jpg',
        alt: 'Surgical Oncology Team — 25 Years Silver Jubilee at BIACH & RI',
      },
      {
        src: '/images/departments/surgical/surgical-robotic-system.jpg',
        alt: 'Da Vinci Robotic Surgery System at BIACH & RI',
      },
      {
        src: '/images/departments/surgical/surgical-robotic-benefits.jpg',
        alt: 'Robotic Surgery Console and Clinical Benefits',
      },
      {
        src: '/images/departments/surgical/surgical-ot-team.jpg',
        alt: 'Surgical Oncology Team in Modular Operation Theater',
      },
      {
        src: '/images/departments/surgical/surgical-laparoscopic-ot.jpg',
        alt: 'Minimally Invasive Laparoscopic Oncology Surgery at BIACH & RI',
      },
      {
        src: '/images/departments/surgical/surgical-hipec.jpg',
        alt: 'Hyperthermic Intraperitoneal Chemotherapy (HIPEC) System',
      },
    ],
    content: (
      <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-600">
        <p>
          The Surgical Oncology department has a team of qualified and very well trained{' '}
          <Link
            to="/doctors"
            className="font-medium text-[#9B56B7] hover:underline"
          >
            surgical oncologists
          </Link>{' '}
          from virtually every part of the country, who are well accomplished to carry out complex
          surgeries on all types of cancers of the body as per the latest approved international
          standards and protocols. They are ably complemented by the state of the art operation
          theatres, modern and scientifically updated gadgets, instruments and machinery. The
          surgical team is backed by a team of highly trained &amp; competent and by a
          well-equipped post-operative intensive care unit (ICU) &amp; High Dependency Units (HDU),
          monitored round the clock by the trained team of anaesthetists. The department has Tumor
          Boards that discuss every case at regular intervals for the better outcome of diagnosis
          and treatment.
        </p>

        <p>
          The department forms the backbone of the comprehensive cancer care of the patient that the
          hospital offers in a structured and coordinated multidisciplinary approach for the
          treatment of patients suffering from cancer with the aim of quality patient care,
          complete cure, rehabilitation and most importantly addressing the quality of life issues
          to the core.
        </p>

        <p>
          The areas of special expertise include breast cancer, melanoma and other skin tumours,
          sarcomas, and cancers of the Gastrointestinal Tract, especially the Esophagus, Liver,
          Pancreas, and Rectal Cancers. The Division of Surgical Oncology provides surgical
          education and the majority of the index cases for the training of our residents and
          students in the areas of Surgery and Surgical Oncology.
        </p>

        <p>
          The department works in close liaison with the Medical &amp; Radiation Oncology
          Departments for comprehensive care of the patient. It also incorporates the services of
          pain management specialists, social workers, volunteers, dieticians, physiotherapists,
          speech therapists, rehabilitative units, dental department, stoma care unit and
          occupational therapists for rapid and speedy rehabilitation of the patient along with
          social &amp; psychological support.
        </p>

        <p>
          The department carries out round the clock screening programs like breast, head &amp;
          neck, cervical, and prostate to detect disease in apparently healthy individuals at an
          early &amp; curable stage. The common outlooks within this division – education, outreach
          and compassionate quality care for all patients – will continue to flourish in these
          aspects.
        </p>

        <SurgicalServicesAccordion />
      </div>
    ),
  },
  {
    id: 'medical',
    name: 'Medical Oncology',
    contentTitle: 'DEPARTMENT OF MEDICAL ONCOLOGY',
    images: [
      {
        src: '/images/departments/medical/medical-team-25years.jpg',
        alt: 'Medical Oncology Team — 25 Years Silver Jubilee at BIACH & RI',
      },
      {
        src: '/images/departments/medical/medical-award-presentation.jpg',
        alt: 'Medical Oncology Team Award Presentation with Chairman Sri Nandamuri Balakrishna',
      },
      {
        src: '/images/departments/medical/medical-daycare-ward.jpg',
        alt: 'Medical Oncology Chemotherapy Day-Care Ward at BIACH & RI',
      },
      {
        src: '/images/departments/medical/medical-opd-desk.jpg',
        alt: 'Medical Oncology OPD Consultation Counter at BIACH & RI',
      },
      {
        src: '/images/departments/medical/medical-reception.jpg',
        alt: 'Medical Oncology Help Desk and Follow-up Reception',
      },
      {
        src: '/images/departments/medical/medical-waiting-area.jpg',
        alt: 'Medical Oncology Patient Waiting Lounge and Registration Area',
      },
    ],
    content: (
      <div className="space-y-5 text-sm sm:text-base leading-relaxed text-slate-600">
        <p>
          The department has been actively functioning since the inception of the prestigious
          institute. The department had a humble beginning with one medical oncologist to start with
          and has expanded over years to reach its present status with twelve full-time medical
          oncologists supported by a team of floor doctors, registrars and specially trained nursing
          staff.
        </p>

        <p>
          Basavatarakam Indo-American Cancer Hospital has an advanced Medical Oncology department
          with four well-equipped daycare wards, oncology-trained nurses, and a medical team that
          includes experienced specialists. In collaboration with other departments comprising
          surgical oncologists, radiation oncologists, pathologists and radiologists, cancer
          treatment is planned in the most effective way through multidisciplinary meetings called
          tumour boards. A treatment plan after tumour boards has the advantage of a combined
          consensus decision of all specialists, which is more likely to produce better results.
          Cancer treatment is advancing at a rapid pace with the advent of targeted immunotherapy.
        </p>

        <p>
          The department caters to the medical needs of both children and adults with cancer and is
          ranked as one of the best centers in India. It provides comprehensive treatment for
          cancer patients. All the patients referred to this department from various hospitals in
          the country with a possibility of various malignant diseases are adequately worked up for
          confirmation of the diagnosis, subtyping of the diseases and staging which is essential
          before deciding on any treatment modality.
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 pt-1">
          <div className="rounded-none bg-white border border-slate-200 p-5 space-y-3">
            <h3 className="text-base font-semibold text-slate-900">
              Facilities &amp; Services Offered
            </h3>
            <ul className="space-y-2 text-sm text-slate-600">
              {[
                'Outpatient Department',
                'Daycare chemotherapy',
                'Inpatient chemotherapy',
                'Specialized Paediatric oncology ward',
                'General paediatric wards',
                'Bone Marrow Transplantation Unit',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-none bg-white border border-slate-200 p-5 space-y-3">
            <h3 className="text-base font-semibold text-slate-900">Procedures</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              {[
                'Chest tube thoracostomy and pleurodesis',
                'Intrathecal chemo-therapy',
                'Central venous access — establishment and use',
                'Autologous bone marrow transplantation',
                'Allogeneic bone marrow transplantation',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p>
          The centre assists in conducting high-quality international and national clinical trials.
        </p>

        <p>
          The services are strengthened by the state-of-the-art laboratory services in the
          departments of Pathology, Microbiology, Biochemistry, molecular diagnostic laboratory and
          Blood Bank with apheresis and irradiation facilities. The departments of Medico-social
          science and Naturopathy and Yoga provide the finest quality of strength and support,
          thereby completing the crucial circle of “Holistic Care” of patients.
        </p>

        <div className="rounded-none border-l-4 border-[#9B56B7] bg-white px-4 py-3 text-sm font-medium text-slate-800">
          Note: Emergencies are attended round the clock.
        </div>
      </div>
    ),
  },
  {
    id: 'bmt',
    name: 'Bone Marrow Transplant',
    contentTitle: 'BONE MARROW TRANSPLANT',
    images: [
      {
        src: '/images/departments/bmt/bmt-nursing-station.jpg',
        alt: 'Bone Marrow Transplant HEPA-Filtered Unit and Nursing Station at BIACH & RI',
      },
      {
        src: '/images/departments/bmt/bmt-corridor-isolation.jpg',
        alt: 'Bone Marrow Transplant Isolation Ward Corridor at BIACH & RI',
      },
      {
        src: '/images/departments/bmt/bmt-clean-room.jpg',
        alt: 'Bone Marrow Transplant Clean-Room Clinical Care Facility',
      },
    ],
    content: (
      <div className="space-y-5 text-sm sm:text-base leading-relaxed text-slate-600">
        <p>
          The blood and bone marrow transplantation center at BIACH &amp; RI has a highly
          qualified BMT team with very stringent infection control norms which are critical for BMT
          patients. The Bone Marrow Transplantation (BMT) Unit comprises 13 isolated rooms (9
          Pre-procedure Rooms &amp; 4 Post-procedure Rooms), all equipped with HEPA Filtration
          Systems. Our specially-designed unit is equipped with a highly efficient air flow and
          filter system to ensure a safe environment of care. We specialize in performing
          autologous transplants (in which cells are harvested from the patient themselves) for
          patients.
        </p>

        <div className="rounded-none bg-white border border-slate-200 p-5 space-y-3">
          <h3 className="text-base font-semibold text-slate-900">Our services include:</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-slate-600">
            {[
              'Evaluating patients for eligibility',
              'Harvesting specialized stem cells',
              'Cell processing and cryopreservation (cold storage)',
              'Preparing/conditioning patients for the procedure',
              'Infusion of stem cells',
              'Preventing and managing complications',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <p>
          Patients undergo a comprehensive evaluation to determine whether they are fit to receive
          a transplant. If they are deemed eligible, we prepare them fully for the procedure.
          Allogeneic transplants (in which cells are harvested from a donor) are taken into
          consideration one year after autologous transplantation has begun.
        </p>

        <BmtServicesAccordion />
      </div>
    ),
  },
  {
    id: 'radiation',
    name: 'Radiation Oncology',
    contentTitle: 'DEPARTMENT OF RADIATION ONCOLOGY',
    images: [
      {
        src: '/images/departments/radiation/radiation-linac.jpg',
        alt: 'Linear Accelerator at BIACH & RI Radiation Oncology',
      },
      {
        src: '/images/departments/radiation/radiation-team-25years.jpg',
        alt: 'Radiation Oncology Team — 25 Years Silver Jubilee at BIACH & RI',
      },
      {
        src: '/images/departments/radiation/radiation-novalis-tx.jpg',
        alt: 'Varian Novalis Tx RapidArc Stereotactic System',
      },
      {
        src: '/images/departments/radiation/radiation-elekta-synergy-platform.jpg',
        alt: 'Elekta Synergy Platform Image-Guided Radiation Therapy',
      },
      {
        src: '/images/departments/radiation/radiation-elekta-synergy.jpg',
        alt: 'Elekta Synergy Linear Accelerator Unit',
      },
      {
        src: '/images/departments/radiation/radiation-igrt-simulation.jpg',
        alt: 'Precision Radiotherapy Patient Positioning and Delivery',
      },
    ],
    content: (
      <div className="space-y-6 text-sm sm:text-base leading-relaxed text-slate-600">
        <div className="space-y-4">
          <p>
            It is one of the largest radiation oncology departments in Asia with 6 Linear
            accelerators, a High Dose rate Brachytherapy Unit, CT-Simulator and a Digital
            Conventional Simulator, etc. We are the first in this part of India to introduce
            Radiation Treatment through Linear Accelerators.
          </p>

          <p>
            The department was started in the year 2000 with scientific support and consultation from
            New York Presbyterian Hospital-Weill Cornell Medical College, New York, USA under the
            supervision of renowned radiation oncologist Dr. Nori Dattatreyudu, Professor and Chair,
            Department of Radiation Oncology, New York-Presbyterian Hospital and Professor and
            Chairman, Radiation Oncology &amp; Director of the Cancer Center New York Hospital Queens.
          </p>

          <p>
            The Department is managed by a dedicated and professionally competent team of Radiation
            Oncologists, Medical Physicists and Radiotherapy Technologists and Nursing Staff
            rendering Radiation therapy to 450-500 cancer patients every day.
          </p>
        </div>

        {/* Pioneer Highlights */}
        <div className="rounded-none bg-white border border-slate-200 p-5 sm:p-6 space-y-3">
          <h3 className="text-base sm:text-lg font-semibold text-slate-900">
            BIACH &amp; RI as a pioneer in Radiation therapy
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-sm text-slate-600">
            {[
              'The only center in India to have five Linear Accelerators with 4 capable of delivering IMRT (Intensity Modulated Radiotherapy).',
              'The only center in India to have both RPM & ABC (Active Breath Coordinator) facilities for SBRT.',
              'Started Cone beam CT-based IGRT first time in India.',
              'IGRT (Image Guided Radiotherapy) using Breath control system started first time in India.',
              'Philips big bore CT is the first of its kind in India with 16 slices and 85 cm bore size.',
              'First Stereotactic Body Radiotherapy (SBRT) for lung using ABC system in India.',
              'Only Institute in India to have Lantis, ARIA and Mosaiq networks with 3 independent servers and one RT network.',
              'First in India to use AIO (All In One) immobilization system for conformal therapy.',
              'Two modern linear accelerators capable of doing IGRT/SBRT.',
              '5 modern 3D and 2 modern 4D planning systems for conformal radiotherapy.',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Equipment & Services 3-Column Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-none bg-white border border-slate-200 p-5 space-y-3">
            <h3 className="text-base font-semibold text-slate-900">
              Modern Radiotherapy simulation &amp; imaging equipment
            </h3>
            <ul className="space-y-2 text-sm text-slate-600">
              {[
                'Discovery PET-CT (GE) for PET based Radiotherapy planning',
                'Brilliance Big bore CT (Philips) dedicated to Radiotherapy',
                'Acuity simulator for conventional RT planning (Varian Medical)',
                'MRI (GE) for MRI based Radiotherapy planning',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-none bg-white border border-slate-200 p-5 space-y-3">
            <h3 className="text-base font-semibold text-slate-900">
              Modern Radiotherapy treatment equipment
            </h3>
            <ul className="space-y-2 text-sm text-slate-600">
              {[
                'Novalis Tx linear accelerator (Varian Medical Systems)',
                'Synergy linear accelerator (Elekta Medical)',
                'Synergy platform linear accelerator (Elekta Medical)',
                'Compact linear accelerator (Elekta Medical)',
                'Varisource ix HDR Brachytherapy unit (Varian)',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-none bg-white border border-slate-200 p-5 space-y-3">
            <h3 className="text-base font-semibold text-slate-900">Radiation Therapy Services</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              {[
                'Volumetric Modulated Arc Therapy (VMAT) using Rapid arc technology',
                'Intensity Modulated Stereotactic Radiosurgery (IM-SRS) / Stereotactic radiosurgery (SRS)',
                'Respiratory gated radiotherapy (RGRT) using RPM & ABC',
                'Stereotactic Body Radiotherapy (SBRT) using RPM & ABC',
                'Image-guided radiotherapy (IGRT)',
                'Intensity Modulated radiotherapy (IMRT)',
                '3-D Image Guided & 2D Brachytherapy (IGBT)',
                '3D Implant Brachytherapy',
                'Conventional and virtual simulation',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <RadiationServicesAccordion />
      </div>
    ),
  },
  {
    id: 'anaesthesia',
    name: 'Oncoanaesthesiology, Pain & Palliative Medicine',
    contentTitle: 'Onco-Anaesthesiology, Pain And Palliative Medicine',
    images: [
      {
        src: '/images/departments/anaesthesia/anaesthesia-team-1.jpg',
        alt: 'Oncoanaesthesiology, Pain & Palliative Medicine Clinical Team',
      },
      {
        src: '/images/departments/anaesthesia/anaesthesia-team-25years.jpg',
        alt: 'Oncoanaesthesiology Faculty — 25 Years Silver Jubilee at BIACH & RI',
      },
      {
        src: '/images/departments/anaesthesia/anaesthesia-pain-palliative-team.png',
        alt: 'Pain and Palliative Medicine Multidisciplinary Care Team',
      },
      {
        src: '/images/departments/anaesthesia/anaesthesia-cme-auditorium.jpg',
        alt: 'CME Training Session in BIACH & RI Auditorium',
      },
    ],
    content: (
      <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-600">
        <p>
          The Department of Onco-Anaesthesiology, Pain And Palliative Medicine at Basavatarakam Indo
          American Cancer Hospital and Research Institute is equipped with state of the art
          facilities and managed by a team of doctors and paramedics specially trained in
          anaesthesiology and critical care. Our department is committed to the wholesome
          peri-operative care of the patients coming to our hospital for their surgery.
          Peri-operative care is provided in the pre-operative, post-operative surgical intensive
          care units.
        </p>

        <AnaesthesiaServicesSection />
      </div>
    ),
  },
  {
    id: 'laboratory',
    name: 'Laboratory Medicine',
    contentTitle: 'DEPARTMENT OF LABORATORY MEDICINE',
    images: [
      {
        src: '/images/departments/laboratory/laboratory-team-25years.jpg',
        alt: 'Laboratory Medicine Faculty — 25 Years Silver Jubilee at BIACH & RI',
      },
      {
        src: '/images/departments/laboratory/laboratory-histochemistry.jpg',
        alt: 'Histochemistry and Automated Pathology Laboratory at BIACH & RI',
      },
      {
        src: '/images/departments/laboratory/laboratory-diagnostics.jpg',
        alt: 'Molecular and Clinical Diagnostics Wing at BIACH & RI',
      },
    ],
    content: (
      <div className="space-y-6 text-sm sm:text-base leading-relaxed text-slate-600">
        <p>
          The Department of Laboratory Medicine at Basavatarakam Indo American Cancer Hospital and
          Research Institute is a cost-effective one-stop-shop for diagnosis in oncology without
          compromising on quality. The Laboratory Medicine department provides services in
          Haematology, Cytology &amp; Histopathology, Biochemistry, Microbiology and Molecular
          Pathology. The professional team consists of dedicated specialist doctors trained in
          respective fields with vast experience in oncology, molecular scientists,
          technologists/technicians and other support staff. The Labs are accredited by NABL
          (National Accreditation Board of Laboratories).
        </p>

        <div className="rounded-none bg-white border border-slate-200 p-5 sm:p-6">
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 text-sm text-slate-600">
            {[
              'Fully automated lab with state of art infrastructure',
              'Encompasses Pathology, Microbiology, Biochemistry & Molecular diagnostics under one roof',
              'Cost-effective and quality conscious (NABL accredited lab)',
              'Quality assurance on an ongoing basis',
              'Pathologists/Microbiologists (MBBS, MDs) work in tandem with Molecular biologists & Geneticists (PhDs) to make the molecular reports clinically relevant',
              'Active participation of laboratory physicians in academics',
              'Active teaching program in DNB Pathology',
              'Publications in national & international journals',
              'Effective correlation as clinicians and management are active partners in lab functioning and setting standards',
              'Trained and knowledgeable technologists working as per stringent standard operating procedures',
              'Pioneers in ancillary techniques in cancer diagnostics',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <LaboratoryServicesAccordion />
      </div>
    ),
  },
  {
    id: 'radiology',
    name: 'Radiology & Imaging',
    contentTitle: 'DEPARTMENT OF RADIOLOGY AND IMAGING',
    images: [
      {
        src: '/images/departments/radiology/radiology-team-25years.jpg',
        alt: 'Radiology & Imaging Faculty — 25 Years Silver Jubilee at BIACH & RI',
      },
      {
        src: '/images/departments/radiology/radiology-inauguration-fdr.jpg',
        alt: 'Chairman Sri Nandamuri Balakrishna with Radiology Team at Digital X-Ray Unit',
      },
      {
        src: '/images/departments/radiology/radiology-cme-certificate.jpg',
        alt: 'Radiology & Imaging CME Academic Recognition',
      },
      {
        src: '/images/departments/radiology/radiology-faculty-felicitation.jpg',
        alt: 'Senior Radiology Faculty Felicitation at BIACH & RI',
      },
      {
        src: '/images/departments/radiology/radiology-3d-mammography.jpg',
        alt: '3D Digital Mammography System at BIACH & RI',
      },
      {
        src: '/images/departments/radiology/radiology-mri-scanner.jpg',
        alt: 'High-Field MRI Imaging Suite at BIACH & RI',
      },
      {
        src: '/images/departments/radiology/radiology-ct-scanner.jpg',
        alt: 'Philips Big Bore CT Scanner Suite at BIACH & RI',
      },
      {
        src: '/images/departments/radiology/radiology-mammography-console.jpg',
        alt: 'Mammography Diagnostic Workstation and Screening Unit',
      },
      {
        src: '/images/departments/radiology/radiology-digital-xray.jpg',
        alt: 'Fujifilm FDR Digital Radiography Unit at BIACH & RI',
      },
    ],
    content: (
      <div className="space-y-6 text-sm sm:text-base leading-relaxed text-slate-600">
        <div className="space-y-4">
          <p>
            Modern imaging methods in Radio-diagnosis supplement the clinical expertise in
            diagnosing the presence and extent of cancer and other diseases. Imaging has a vital
            role to play in a specialized center for cancer, as it caters to the needs of several
            departments including the surgical, medical and radiation oncology departments.
          </p>

          <p>
            The initial diagnosis of the disease is the first and most important step in planning
            the management of a cancer patient. The department of Radio-diagnosis at Basavatarakam
            Indo-American Cancer Institute is geared to take up this task with a dedicated team of
            health care professionals – competent radiologists, technicians, paramedics &amp;
            supporting staff.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-none bg-white border border-slate-200 p-5 space-y-3">
            <h3 className="text-base font-semibold text-slate-900">
              Facilities / Services provided
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">
              The department is well equipped to provide the full range of diagnostic imaging
              services including:
            </p>
            <ul className="space-y-2 text-sm text-slate-600">
              {[
                'Computerized Radiography',
                'Ultrasonography (USG) & Color Doppler, Elastography',
                'Multi-slice Computed Tomography (CT)',
                'Magnetic Resonance Imaging (MRI)',
                'Digital Mammography and Interventional radiology',
                'PACS — Images from the above-mentioned modalities are stored on PACS (Picture Archival and Communication System).',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-none bg-white border border-slate-200 p-5 space-y-3">
            <h3 className="text-base font-semibold text-slate-900">Diagnostic procedures</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              {[
                'Ultrasound-Guided Fine Needle Aspiration Cytology (FNAC) and Biopsy.',
                'CT Guided FNAC and Biopsy.',
                'Diagnostic aspiration of ascitic or pleural fluid for cytology.',
                'Many Hospitals depend on the Institute for expertise in CT & Ultrasound guided Biopsies. More than 500 CT & Ultrasound guided biopsies are carried out per month.',
                '3D Implant Brachytherapy',
                'Conventional and virtual simulation',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <RadiologyServicesAccordion />
      </div>
    ),
  },
  {
    id: 'nuclear',
    name: 'Nuclear Medicine',
    contentTitle: 'DEPARTMENT OF NUCLEAR MEDICINE',
    images: [
      {
        src: '/images/departments/nuclear/nuclear-nursing-station.jpg',
        alt: 'Nuclear Medicine Department Reception and Nursing Station',
      },
      {
        src: '/images/departments/nuclear/nuclear-waiting-corridor.jpg',
        alt: 'Nuclear Medicine Waiting Area and Isolation Corridor',
      },
      {
        src: '/images/departments/nuclear/nuclear-gamma-camera-front.jpg',
        alt: 'SPECT Gamma Camera Imaging System at BIACH & RI',
      },
      {
        src: '/images/departments/nuclear/nuclear-gamma-camera-portrait.jpg',
        alt: 'Dual-Head Gamma Camera Diagnostic Unit',
      },
      {
        src: '/images/departments/nuclear/nuclear-millennium-mg.jpg',
        alt: 'GE Millennium MG Dual-Head Variable Geometry Gamma Camera',
      },
      {
        src: '/images/departments/nuclear/nuclear-pet-ct-scanner.jpg',
        alt: 'GE Discovery PET-CT Scanner Suite at BIACH & RI',
      },
      {
        src: '/images/departments/nuclear/nuclear-team-25years.jpg',
        alt: 'Nuclear Medicine Faculty — 25 Years Silver Jubilee at BIACH & RI',
      },
    ],
    content: (
      <div className="space-y-6 text-sm sm:text-base leading-relaxed text-slate-600">
        <div className="space-y-4">
          <p>
            The Department of Nuclear Medicine in BIACH &amp; RI provides newer clinical and
            imaging modalities on par with the other departments of national eminence.
          </p>

          <p>
            It offers a wide spectrum of nuclear medicine imaging services including a full gamut
            of imaging procedures – conventional gamma camera imaging as well as new PET-CT
            technology and DOTANOC PET SCAN.
          </p>

          <p>
            Department of Nuclear Medicine also offers various therapeutic applications of
            radioisotopes such as Radioiodine therapy, MIBG (I-131) therapy and Samarium-153
            therapy.
          </p>

          <p>
            It also produces radioisotopes (18F-FDG) required for PET-CT imaging with its in-house
            cyclotron facility and caters to the need of radioisotopes to other PET-CT centers in
            and outside Hyderabad city.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-base sm:text-lg font-semibold text-slate-900">Services</h3>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-none bg-white border border-slate-200 p-5 space-y-3">
              <h4 className="text-base font-semibold text-[#9B56B7]">Diagnostic</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                {[
                  'Gamma camera scans',
                  'PET-CT',
                  'Whole-body DOTANOC PET SCAN',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-none bg-white border border-slate-200 p-5 space-y-3">
              <h4 className="text-base font-semibold text-[#9B56B7]">Therapeutic</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                {[
                  'Radioiodine therapy for thyroid cancer.',
                  'Radioiodine therapy for thyrotoxicosis.',
                  'Samarium-153 / Strontium-89 therapy for bone pain palliation.',
                  'MIBG therapy.',
                  'Others: FDG Supply and other PET tracers.',
                  '3D Implant Brachytherapy',
                  'Conventional and virtual simulation',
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

        <NuclearServicesAccordion />
      </div>
    ),
  },
  {
    id: 'allied',
    name: 'Allied Clinical Services',
    contentTitle: 'ALLIED CLINICAL SERVICES',
    images: [
      {
        src: '/images/departments/allied/allied-endoscopy.jpg',
        alt: 'Endoscopy Suite at BIACH & RI Allied Clinical Services',
      },
      {
        src: '/images/departments/allied/allied-dialysis.jpg',
        alt: 'Dialysis Unit at BIACH & RI Allied Clinical Services',
      },
      {
        src: '/images/departments/allied/allied-tmt.jpg',
        alt: 'TMT (Treadmill Stress Test) Cardiac Evaluation Room',
      },
    ],
    content: (
      <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-600">
        <p>
          Cancer diagnostics and treatment require support from few other specialties depending on
          the part of the body affected by the disease. Such fully equipped support facilities are
          also provided in the hospital with a view to ensure that patients need not have to go to
          any other center for these investigations/procedures. Clinicians for these disciplines are
          available on a need/part-time basis. All these facilities are grouped as Allied
          Specialities in a specified area in the hospital’s outpatient block. Allied specialties
          and equipment available are:
        </p>

        <AlliedServicesAccordion />
      </div>
    ),
  },
  {
    id: 'internal-medicine',
    name: 'Internal Medicine And Critical Care',
    contentTitle: 'DEPARTMENT OF INTERNAL MEDICINE AND CRITICAL CARE',
    images: [
      {
        src: '/images/departments/internal-medicine/internal-medicine-team-25years.jpg',
        alt: 'Internal Medicine & Critical Care Team — 25 Years Silver Jubilee at BIACH & RI',
      },
      {
        src: '/images/departments/internal-medicine/internal-medicine-critical-care-team.jpg',
        alt: 'Critical Care Specialists Team at BIACH & RI',
      },
      {
        src: '/images/departments/internal-medicine/internal-medicine-cme-oncology-critical-care.jpg',
        alt: 'Oncology Critical Care CME Faculty and Delegates at BIACH & RI',
      },
    ],
    content: (
      <div className="space-y-6 text-sm sm:text-base leading-relaxed text-slate-600">
        <div className="space-y-4">
          <p>
            The department of Internal Medicine and Critical Care is equipped to handle all types
            of emergency conditions, outpatient department, in-patient care with requisite expertise
            and care. Looking at its severity, our critical care unit adopts a rapid and
            multidisciplinary treatment approach to any kind of medical emergency. We ensure
            round-the-clock treatments for critically ill patients who require a life support
            system and other intensive medical interventions.
          </p>

          <p>
            Our expert critical care team is trained as per US standards of emergency care, has
            wide experience in the evaluation and management of these critically ill patients, and
            is capable of ensuring that the best available treatment is meted out to patients. Our
            specially designed Intensive Care Unit (ICU) represents the pinnacle of our hospital’s
            approach to evidence-based, high-technology patient care.
          </p>

          <p>
            All ICU beds are equipped with advanced invasive ventilators and advanced multi-channel
            physiological monitoring systems with central accessibility to ensure maximum patient
            safety and access to critical information for doctors and nurses. Units are fully
            equipped with technology such as flexible fiber optic bronchoscopy, ultrasonography, and
            echocardiography machines for both diagnostic and therapeutic purposes.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8 rounded-none bg-white border border-slate-200 p-5 space-y-3">
            <h3 className="text-base font-semibold text-slate-900">Medical &amp; Critical Care Team</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-slate-600">
              {[
                { name: 'Dr. Armugam P, MD', role: 'Incharge – Lead Consultant Intensivist' },
                { name: 'Dr. Rajani Gubbala', role: 'Consultant Intensivist' },
                { name: 'Dr. Srinivas S, DA, IDCCM', role: 'Consultant Intensivist' },
                { name: 'Dr. P Kushal Reddy, DNB', role: 'Consultant Physician & Intensivist' },
                { name: 'Dr. U Krishna Teja, DNB', role: 'Consultant Physician' },
                { name: 'Dr. Madhan Kumar Madheswaran, MD', role: 'Consultant Intensivist' },
                { name: 'Dr. Khan Mehsharjahan, MBBS, FCCCM', role: 'Registrar' },
                { name: 'Dr. Syed Khaled Ahmed, MBBS, FCCCM', role: 'Registrar' },
                { name: 'Dr. D. Venkatesh Gandhi, MBBS, FCCCM', role: 'Registrar' },
                { name: 'Dr. Adarsh Agarwal, MBBS, FCCCM', role: 'Registrar' },
              ].map((doc) => (
                <li key={doc.name} className="space-y-0.5">
                  <div className="font-semibold text-slate-800">{doc.name}</div>
                  <div className="text-xs text-[#9B56B7]">{doc.role}</div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 rounded-none bg-white border border-slate-200 p-5 space-y-3">
            <h3 className="text-base font-semibold text-slate-900">Facilities</h3>
            <ul className="space-y-2.5 text-sm text-slate-600">
              {[
                'Level – III ICU with 24/7 Dedicated intensivists & residents.',
                'Round the clock In-Hospital Physician Services',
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
    id: 'pediatric',
    name: 'Pediatric Hematology & Oncology',
    contentTitle: 'DEPARTMENT OF PEDIATRIC HEMATOLOGY & ONCOLOGY',
    images: [
      {
        src: '/images/departments/pediatric/pediatric-bmt-care-team.jpg',
        alt: 'Pediatric Hematology, Oncology & BMT Multidisciplinary Care Team at BIACH & RI',
      },
      {
        src: '/images/departments/pediatric/pediatric-nursing-experts.jpg',
        alt: 'Specialized Pediatric Oncology Nursing Team at BIACH & RI',
      },
      {
        src: '/images/departments/pediatric/pediatric-play-masks.jpg',
        alt: 'Child-Friendly Pediatric Cancer Care & Support',
      },
      {
        src: '/images/departments/pediatric/pediatric-hope-blocks.jpg',
        alt: 'Pediatric Oncology Ward — Hope and Recovery',
      },
      {
        src: '/images/departments/pediatric/pediatric-child-resilience.jpg',
        alt: 'Comprehensive Childhood Cancer Care at BIACH & RI',
      },
    ],
    content: (
      <div className="space-y-6 text-sm sm:text-base leading-relaxed text-slate-600">
        <div className="space-y-4">
          <p>
            The Pediatric Oncology / Hematology and Blood &amp; Marrow Transplant department at
            Basavatarakam Indo-American Cancer Hospital and Research Institute provides
            comprehensive care for children and adolescents with blood disorders and cancer. Our
            services in cancer care, especially in children, have grown substantially in recent
            years, making it possible to treat more children with therapies based on the latest
            medical advances. The treatment plan is carefully tailored to his or her individual
            needs, with the goal of returning children to lives that are as normal and productive
            as possible.
          </p>

          <p>
            We have assembled specific healthcare faculty for childhood disorders that include
            physicians, nurses and social workers with specialized training working with young
            patients.
          </p>
        </div>

        {/* Services Available */}
        <div className="rounded-none bg-white border border-slate-200 p-5 sm:p-6 space-y-3">
          <h3 className="text-base sm:text-lg font-semibold text-slate-900">
            Services Available
          </h3>
          <ul className="space-y-2 text-sm text-slate-600">
            <li className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
              <span>Separate paediatric ward with play area</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
              <span>
                A dedicated team of physicians and nurses trained in cancer care for children
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
              <span>Bone marrow transplant unit with four dedicated HEPA filtered rooms</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
              <div className="space-y-2">
                <span>Blood bank with advanced facilities including:</span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-slate-600 pl-2">
                  {[
                    'Leukodepletion',
                    'Separate blood products Irradiation machine',
                    'NAT testing',
                    'Apheresis machine for blood product separation',
                  ].map((facility) => (
                    <li key={facility} className="flex items-start gap-2">
                      <span className="text-[#9B56B7] font-semibold">•</span>
                      <span>{facility}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          </ul>
        </div>

        {/* Conditions Treated */}
        <div className="space-y-4">
          <h3 className="text-base sm:text-lg font-semibold text-slate-900">
            Facilities are available to treat the following conditions
          </h3>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-none bg-white border border-slate-200 p-5 space-y-3">
              <h4 className="text-base font-semibold text-[#9B56B7]">
                Blood &amp; Related Cancer Conditions
              </h4>
              <ul className="space-y-2 text-sm text-slate-600">
                {[
                  'Acute lymphoblastic leukaemia (ALL)',
                  'Acute myeloid leukaemia (AML)',
                  'Acute promyelocytic leukaemia (APL)',
                  'Anaplastic large cell lymphoma (ALCL)',
                  'Burkitt lymphoma',
                  'Chronic myeloid leukaemia (CML)',
                  'Diffuse large B-cell lymphoma (DLBCL)',
                  'Hodgkin lymphoma',
                  'Juvenile myelomonocytic leukaemia (JMML)',
                  'Langerhans cell histiocytosis (LCH)',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-none bg-white border border-slate-200 p-5 space-y-3">
              <h4 className="text-base font-semibold text-[#9B56B7]">Non-Cancer Conditions</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                {[
                  'Bone marrow failure syndrome',
                  'Hemophagocytic lymphohistiocytosis (HLH)',
                  'Thalassemia',
                  'Sickle cell disease',
                  'Immune thrombocytopenia (ITP)',
                  'Primary immunodeficiency disorders',
                  'Autoimmune haemolytic anaemia',
                  'Bleeding disorders',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-none bg-white border border-slate-200 p-5 space-y-3">
              <h4 className="text-base font-semibold text-[#9B56B7]">
                Solid Tumours in Children
              </h4>
              <ul className="space-y-2 text-sm text-slate-600">
                {[
                  'Neuroblastoma',
                  'Brain tumours',
                  'Rhabdomyosarcoma',
                  'Bone tumours',
                  'Wilms tumour',
                  'Hepatoblastoma',
                  'Paediatric sarcomas',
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
      </div>
    ),
  },
];

const QUERY_ALIASES: Record<string, string> = {
  support: 'anaesthesia',
  anaesthesiology: 'anaesthesia',
};

export function DepartmentsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeId, setActiveId] = useState<string>(DEPARTMENTS[0].id);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const raw = searchParams.get('dept');
    if (!raw) return;
    const mapped = QUERY_ALIASES[raw] ?? raw;
    if (DEPARTMENTS.some((d) => d.id === mapped)) {
      setActiveId(mapped);
    }
  }, [searchParams]);

  const activeDepartment =
    DEPARTMENTS.find((d) => d.id === activeId) ?? DEPARTMENTS[0];
  const slides = activeDepartment.images ?? [];

  useEffect(() => {
    setSlideIndex(0);
  }, [activeDepartment.id]);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [activeDepartment.id, slides.length]);

  const handleSelect = (id: string) => {
    setActiveId(id);
    setSearchParams({ dept: id }, { replace: true });
  };

  return (
    <div className="w-full bg-white text-slate-900">
      <section className="w-full bg-white pt-3 pb-12 sm:pt-4 sm:pb-16" aria-label="Departments">
        <div className="w-full px-4 sm:px-8 lg:px-12 space-y-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            {/* Left Vertical Department List Box */}
            <aside className="lg:col-span-4 xl:col-span-3" aria-label="Department list">
              <div className="rounded-none border border-slate-200 bg-white overflow-hidden lg:h-[520px] lg:max-h-[calc(100svh-10.5rem)]">
                <ul className="divide-y divide-slate-100 lg:flex lg:h-full lg:flex-col">
                  {DEPARTMENTS.map((dept) => {
                    const isActive = dept.id === activeDepartment.id;
                    return (
                      <li key={dept.id} className="lg:flex-1 lg:min-h-0">
                        <button
                          type="button"
                          onClick={() => handleSelect(dept.id)}
                          aria-current={isActive ? 'page' : undefined}
                          className={`flex w-full h-full items-center justify-between gap-3 px-4 py-3 lg:py-0 text-left text-sm font-medium transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[#9B56B7] text-white'
                              : 'bg-white text-slate-700 hover:bg-[#F7EFFB] hover:text-[#9B56B7]'
                          }`}
                        >
                          <span className="leading-snug">{dept.name}</span>
                          <ChevronRight
                            className={`h-4 w-4 shrink-0 ${
                              isActive ? 'text-white' : 'text-slate-400'
                            }`}
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>

            {/* Right Department Image Carousel */}
            <div className="lg:col-span-8 xl:col-span-9 min-w-0">
              {slides.length > 0 && (
                <div className="relative w-full h-[260px] sm:h-[420px] lg:h-[520px] max-h-[calc(100svh-10.5rem)] overflow-hidden rounded-none bg-white">
                  <div
                    className="flex h-full transition-transform duration-700 ease-in-out"
                    style={{ transform: `translateX(-${slideIndex * 100}%)` }}
                  >
                    {slides.map((slide) => (
                      <div key={slide.src} className="w-full h-full shrink-0 flex items-center justify-center">
                        <img
                          src={slide.src}
                          alt={slide.alt}
                          className="h-full w-full rounded-none object-contain object-center"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Full-Width Department Details */}
          <div className="w-full rounded-none border border-slate-200 bg-slate-50/70 p-6 sm:p-10 space-y-4">
            <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
              {activeDepartment.contentTitle ?? activeDepartment.name}
            </h1>
            {activeDepartment.content ? (
              activeDepartment.content
            ) : (
              <p className="text-sm sm:text-base text-slate-500">
                Detailed information for{' '}
                <span className="font-medium text-slate-700">{activeDepartment.name}</span> will
                be added here next.
              </p>
            )}
          </div>

          {/* Patient Care Steps Pathway */}
          <div className="w-full space-y-4">
            <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900">
              The steps involved with the care of the patient are
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
              {CARE_PATHWAY_STEPS.map((step, index) => (
                <div
                  key={step}
                  className="rounded-none border border-slate-200 bg-white p-4 space-y-2"
                >
                  <div className="font-sharp-num text-sm sm:text-base font-bold tracking-wide text-[#9B56B7]">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <div className="font-step text-sm font-medium text-slate-800 leading-snug">
                    {step}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
