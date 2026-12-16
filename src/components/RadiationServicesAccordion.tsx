import { DepartmentAccordion, type AccordionSectionItem } from './DepartmentAccordion';

const RADIATION_SERVICES: AccordionSectionItem[] = [
  {
    id: 'vmat-rapid-arc',
    title: 'VMAT- Rapid Arc facility',
    content: (
      <div className="space-y-3">
        <p>
          Volumetric Modulated Arc Therapy (VMAT) using Rapid Arc technology is a new and advanced
          form of intensity-modulated radiotherapy which delivers precise treatment in a shorter
          time. It is 5 to 8 times faster than conventional and helical IMRT techniques.
          Intrafractional patient setup errors can be effectively minimized when compared with
          other techniques, improving quality and comfort. BIACH &amp; RI has installed Novalis Tx,
          a very advanced linear accelerator machine for VMAT-Rapid Arc.
        </p>
        <p>
          In this method, the gantry rotates 360° around the patient enabling very small beams with
          modulated intensity. Many treatments can be planned with one rotation of the machine;
          some complex treatments require multiple rotations.
        </p>
        <p>
          Novalis Tx includes Varian’s Trilogy linear accelerator and the new HD (High Definition)
          120 multileaf collimator, which offers very low (2.5 mm) leaf width at isocenter in the
          central 8 cm region and 5 mm in the 2×7 cm outer region, giving excellent dosimetric
          results for any treatment plan.
        </p>
      </div>
    ),
  },
  {
    id: 'srs-imrs',
    title: 'SRS/IMRS facility',
    content: (
      <div className="space-y-3">
        <p>
          Stereotactic Radiosurgery is a non-invasive technique to deliver a single high dose of
          radiation to limited, well-defined target volumes while avoiding nearby normal tissue and
          critical structures. It is a potentially curative therapy in benign non-invasive tumors.
        </p>
        <p>
          Though radiosurgery can be done using positively charged particles and Gamma Knife,
          linac-based X-knife (radiosurgery with high energy X-rays) became more popular because of
          many advantages as follows:
        </p>
        <ul className="space-y-1.5 text-sm text-slate-600">
          {[
            'Dose distribution is equivalent to Gamma Knife.',
            'There is great flexibility in altering the pattern of beam delivery.',
            'Field shaping is relatively easy to achieve.',
            'Fractionated treatments are also possible (SRT) if required.',
            'The cost is relatively low.',
          ].map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p>
          BIACH &amp; RI has the most advanced linac-based radiosurgery facility, namely BrainLAB
          supported Novalis Tx machine, which also uses intensity modulation for better conformity.
          With inbuilt micro MLC (High Definition MLC), it is capable of performing SRS
          (Stereotactic Radiosurgery) / IMRS (Intensity Modulated Radiosurgery) with the help of a
          Treatment Planning System from BrainLAB.
        </p>
        <p>
          The greatest advantage of using Novalis supported radiosurgery is the three-dimensional
          volumetric verification (3D-3D matching) of reference and localized images using CBCT at
          any time before and during treatment. This 3-dimensional matching is not possible with
          other radiosurgery delivery methods and provides the highest confidence in treatment
          delivery.
        </p>
        <p>
          Radiosurgeries are being successfully performed for different lesions using this
          ultra-modern system. SRS is also being done using a BrainLAB invasive frame.
        </p>
      </div>
    ),
  },
  {
    id: 'sbrt',
    title: 'SBRT facility',
    content: (
      <div className="space-y-3">
        <p>
          Stereotactic Body Radiotherapy (SBRT) can be done mainly for lung/liver cases using free
          breath and breath-hold techniques. Basavatarakam has Real-time Position Management (RPM)
          system and ABC (Active Breath Control) system for this purpose. Using 4D CT (4
          Dimensional Computed Tomography) and RPM system, SBRT can be executed in our Novalis
          linear accelerator.
        </p>
        <p>
          Active Breathing Control (ABC), which is available with the Synergy machine, allows
          temporary and reproducible immobilization by monitoring the breath cycle and achieving a
          breath hold for a preset time at a pre-determined lung volume level.
        </p>
      </div>
    ),
  },
  {
    id: 'igrt-facility',
    title: 'IGRT facility',
    content: (
      <p>
        It is a very important delivery technique advancing rapidly in radiotherapy. Linear
        accelerators that have the facility for X-ray volume imaging are capable of doing this
        technique. Patient setup can be verified three dimensionally before the delivery of the
        dose fraction. Therefore patients can be treated accurately by correcting these errors. Two
        ultra-modern linear accelerators capable of doing IGRT, namely Elekta Synergy and Varian
        Novalis Tx, are installed at the institute.
      </p>
    ),
  },
  {
    id: 'imrt-facility',
    title: 'IMRT facility',
    content: (
      <p>
        IMRT started in Basavatarakam in the year 2005 and more than 5000 IMRT plans have been
        successfully completed to date and are a record number in India. This is the only institute
        in South India that has completed this many IMRTs. 4 linear accelerators are IMRT capable.
      </p>
    ),
  },
  {
    id: 'brachytherapy-facility',
    title: 'Brachytherapy facility',
    content: (
      <div className="space-y-3">
        <p>
          Brachytherapy is the treatment method in which a small sealed radioactive source is kept
          very close to (within the natural body cavities or implanted directly into) the tumor. High
          Dose Rate Brachytherapy (HDR) is a promising brachytherapy modality in which the treatment
          time is a few minutes instead of a few hours.
        </p>
        <p>
          Varisource iX HDR Brachytherapy is an advanced unit with a step size of less than 2 mm.
          Treatment planning conformity advantage is higher with smaller step size. Around 10
          brachytherapy cases per day are treated.
        </p>
      </div>
    ),
  },
  {
    id: 'teletherapy',
    title: 'Tele therapy',
    content: (
      <p>
        Treatment of cancer using gamma rays &amp; X-rays from radioactive material placed at some
        distance away from the patient is called Teletherapy. Though radioactive cobalt was a
        popular source for this type of treatment, it is gradually replaced by technologically
        advanced linear accelerators.
      </p>
    ),
  },
  {
    id: 'teletherapy-linac',
    title: 'Tele therapy using linear accelerators',
    content: (
      <p>
        A linear accelerator is modern equipment that produces X-rays and electrons of different
        energies. The introduction of linacs changed the scenario of cancer therapy. We have six
        modern linear accelerators with Stereotactic Radiation Surgery (SRS), Stereotactic
        Radiotherapy (SRT), Intensity Modulated Radiation Therapy (IMRT), Image Guided Radiation
        Therapy (IGRT), and Intensity Modulated Radiation Surgery (IMRS) with Rapid Arc facilities.
      </p>
    ),
  },
  {
    id: 'conventional-simulator',
    title: 'Conventional simulator',
    content: (
      <p>
        At BIACH&amp;RI, treatment simulation with orthogonal fluoroscopy using a conventional
        simulator is standard practice for treatment verification. It has the advantage of
        detecting patient movement during the process, helping perform possible corrections to the
        planned beams. The department has a modern simulator facility, namely Varian Acuity digital
        simulator.
      </p>
    ),
  },
  {
    id: 'ct-simulation',
    title: 'CT-simulation',
    content: (
      <p>
        It is basically a CT unit with a flat couch used for radiotherapy planning purposes and
        moving lasers. We have Philips Big Bore CT which is the first of its kind in India with 16
        slices and an 85 cm bore size.
      </p>
    ),
  },
  {
    id: 'virtual-simulation',
    title: 'Virtual simulation',
    content: (
      <p>
        In virtual simulation, the patient is required only at the time of CT scanning. Simulation
        can be done using CT slices and planning software without the requirement of the patient.
        The department has three virtual simulation stations (Focal-sim) for this purpose.
      </p>
    ),
  },
  {
    id: 'stereotactic-radio-surgery',
    title: 'Stereotactic Radio Surgery',
    content: (
      <p>
        SRS is a non-invasive technique to deliver a single high dose of radiation to a limited,
        well-defined target volume while avoiding normal tissues and critical structures near to it.
        Modified high energy linear accelerators with micro multi-leaf collimator facility (MLC)
        are versatile radiation producing machines for radiosurgery. It is a linear
        accelerator-based method of delivering a high dose of radiation very precisely to a small
        volume of tissue. BIACH&amp;RI has two different MLC-based SRS facilities namely the DIREX
        system and BrainLAB, utilizing iPlan and Accsoft planning systems.
      </p>
    ),
  },
  {
    id: 'three-dimensional-conformal',
    title: 'Three dimensional conformal radiotherapy',
    content: (
      <p>
        Three-dimensional conformal radiation therapy (3D CRT) was developed as a method of allowing
        higher doses to tumors, limiting doses to normal tissue, and improving local control and
        patient outcomes. Linear accelerators with multileaf collimator arrangements are capable of
        performing this technique (four linacs have this facility).
      </p>
    ),
  },
  {
    id: 'imrt-service',
    title: 'Intensity Modulated Radiotherapy',
    content: (
      <p>
        Intensity-modulated radiotherapy (IMRT) is a sophisticated, advanced technique for
        radiotherapy planning. In this method, the intensity of each beam is modulated in an
        optimal way to achieve the required distribution according to the prescription.
        Intensity-modulated beams are directed from different angles as an advanced form of 3D
        conformal radiotherapy. MLC-based linear accelerators are required to deliver IMRT
        treatment, and four linear accelerators are IMRT capable.
      </p>
    ),
  },
  {
    id: 'igrt-service',
    title: 'Image Guided Radiotherapy',
    content: (
      <div className="space-y-3">
        <p>
          It is a key delivery technique advancing rapidly in radiotherapy. Linear accelerators that
          have X-ray volume imaging are capable of performing this technique. Patient setup can be
          verified three dimensionally before the delivery of the dose fraction, allowing patients to
          be treated accurately by correcting setup errors. Two ultra-modern linear accelerators
          capable of IGRT are Elekta Synergy and Varian Novalis Tx with Rapid Arc (with Active
          Breath Control).
        </p>
        <p>
          Active Breathing Control (ABC) based IGRT is mainly for lung/liver cancers. ABC allows
          temporary and reproducible immobilization by monitoring the breath cycle and achieving a
          breath hold for a preset time at a predetermined volume level.
        </p>
      </div>
    ),
  },
  {
    id: 'hdr-brachytherapy',
    title: 'High Dose Rate (HDR) Brachytherapy',
    content: (
      <p>
        Small sealed radioactive sources are kept very close to—within the natural body cavities or
        implanted directly into—the tumor in this method. A small single stepping source generates
        the required dose distribution by moving to different pre-planned positions. HDR
        brachytherapy solves the potential disadvantages of the Low Dose Rate (LDR) brachytherapy
        method. Treatment time is only a few minutes, so no hospitalization is required. BIACH&amp;RI
        has a high-end HDR brachytherapy unit, Varisource iX with 20 channels using an Ir-192
        source, enabling implants, templates and all kinds of intracavitary radiotherapy
        procedures, including image-guided brachytherapy with CT-compatible applicators for
        cancer cervix.
      </p>
    ),
  },
  {
    id: 'rapid-arc-imrs',
    title: 'Rapid ARC and Intensity Modulated Radio Surgery',
    content: (
      <p>
        Rapid Arc technology is a new and advanced form of intensity-modulated radiotherapy which
        delivers precise treatment in a shorter time. It is many times (5 to 8 times) faster than
        conventional and helical IMRT techniques. Intrafractional patient setup errors can be
        effectively minimized when compared with other techniques, improving treatment quality and
        patient comfort. With inbuilt micro MLC, it is also capable of performing IMRS.
      </p>
    ),
  },
  {
    id: 'intraoperative-radiotherapy',
    title: 'Intraoperative Radiotherapy',
    content: (
      <p>
        Intrabeam, an Intraoperative Radiotherapy system, was installed at our center in 2009—the
        first of its kind in India. With 50 kV and 40 microamps, it can treat intraoperative tumors
        and is especially useful in intact breast cases as well as selected brain, soft tissue,
        vagina, and rectum cases. Its main advantage is delivering radiation dose immediately after
        surgery in a single fraction along with the surgical procedure, instead of more than 25
        fractions on a linear accelerator.
      </p>
    ),
  },
];

export function RadiationServicesAccordion() {
  return (
    <div className="space-y-3 pt-2">
      <h3 className="text-base sm:text-lg font-semibold text-slate-900">
        Services provided by the department:
      </h3>
      <DepartmentAccordion items={RADIATION_SERVICES} />
    </div>
  );
}
