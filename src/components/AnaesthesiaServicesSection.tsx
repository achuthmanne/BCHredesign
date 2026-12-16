import { DepartmentAccordion, type AccordionSectionItem } from './DepartmentAccordion';

const ONCO_ANAESTHESIA_DOCTORS = [
  {
    name: 'Dr. Basanth Kumar Rayani',
    qualification: 'DA, DNB (Anaesthesiology), MBA',
    designation: 'HOD & Chief Anaesthesiologist',
  },
  {
    name: 'Dr. Vibhavari Naik',
    qualification: 'MD, DNB (Anaesthesiology)',
    designation: 'Sr. Consultant',
  },
  {
    name: 'Dr. B. Narahari',
    qualification: 'MD (Anaesthesiology)',
    designation: 'Sr. Consultant',
  },
  {
    name: 'Dr. Harini Narayanan',
    qualification: 'MD (Anaesthesiology)',
    designation: 'Consultant',
  },
  {
    name: 'Dr. K Sushma',
    qualification: 'DA, DNB (Anaesthesiology)',
    designation: 'Consultant',
  },
  {
    name: 'Dr. Anne Poornachand',
    qualification: 'MD (Anaesthesiology)',
    designation: 'Consultant',
  },
  {
    name: 'Dr. M. Asiel Christopher',
    qualification: 'MD (Anaesthesiology), EDAIC',
    designation: 'Consultant',
  },
  {
    name: 'Dr. Aanchal R Bharuka',
    qualification: 'DNB (Anaesthesiology)',
    designation: 'Consultant',
  },
  {
    name: 'Dr. Murali Krishna Srivatsav A.',
    qualification: 'DNB (Anaesthesia), IDCCM',
    designation: 'Consultant',
  },
  {
    name: 'Dr. Sravya Adda',
    qualification: 'MD, DNB, FOACCP (Onco Anaesthesia), NFPM (Palliative Medicine)',
    designation: 'Consultant',
  },
  {
    name: 'Dr. Taseen Mahvish',
    qualification: 'MD (Anaesthesiology), Fellowship in Regional Anaesthesia, IDRA, FOAPM',
    designation: 'Consultant',
  },
  {
    name: 'Dr. Sandeep',
    qualification: 'MD (Anaesthesiology), FOACCP (Onco Anaesthesia)',
    designation: 'Consultant',
  },
];

const PAIN_PALLIATIVE_DOCTORS = [
  {
    name: 'Dr. Praneeth Suvari',
    qualification: 'MD, DM (Onco Anaesthesia, AIIMS), NFPM, Fellowship in Advanced Pain Management',
    designation: 'Consultant & In-charge',
  },
  {
    name: 'Dr. K. Praveen Kumar',
    qualification: 'DNB (Anaesthesia), NFPM (Palliative Medicine), Fellowship in Pain Management',
    designation: 'Sr. Consultant',
  },
  {
    name: 'Dr. Cheruku Deepika Reddy',
    qualification:
      'MD (Anaesthesiology), Fellowship in Oncoanaesthesia (ICA), Certificate in Essentials of Palliative Care',
    designation: 'Consultant',
  },
];

const CHEMOPORT_FAQS = [
  {
    q: 'What is Chemoport?',
    a: 'Chemoport is an implantable device placed under the patient’s skin to allow easy access to your central veins. It allows healthcare professionals to draw blood as well as deliver chemotherapy drugs directly into veins via your chemoport.',
  },
  {
    q: 'What are the advantages of Chemoport?',
    a: 'You need not be pricked in your hand every time to search for veins. The insertion of chemoport helps protect your body from unnecessary damage to peripheral veins in the arms and legs.',
  },
  {
    q: 'Are there any restrictions of mobility?',
    a: 'No. You can perform all routine activities like bathing and swimming with your port. There are no special restrictions for Chemoport.',
  },
  {
    q: 'How long Chemoport can be kept in the body?',
    a: 'Chemoport can be left in place for months and even years without any problem.',
  },
  {
    q: 'How is Chemoport placed?',
    a: 'The device is surgically inserted under the skin in the upper chest and appears as a bump/button under the skin. The surgery itself is considered minor, and is typically performed under local anaesthesia or general anaesthesia.',
  },
  {
    q: 'How long do I need to be in hospital for Chemoport insertion procedure?',
    a: 'It is done as a day care procedure and the patient can go home on the same day.',
  },
  {
    q: 'Will I have pain after Chemoport insertion?',
    a: 'Patients sometimes have a little discomfort after the procedure, which can be managed with a pain killer for 24–48 hours. Rarely, there could be severe pain at the Chemoport placement site.',
  },
  {
    q: 'How is Chemoport used?',
    a: 'Once the chemoport is placed, it is ready to be used. Whenever medical treatment is needed, a special needle (Huber needle) is placed in the port. For most patients only a mild pricking sensation is felt during needle insertion.',
  },
  {
    q: 'Can I receive blood through my Chemoport?',
    a: 'Yes. You can receive blood transfusion through your Chemoport.',
  },
  {
    q: 'What special care needs to be taken for Chemoport?',
    a: 'Until the Chemoport wound heals, cleanliness and care as suggested by the doctor needs to be followed. After the wound heals, no special precautions are required and you can resume your daily activities. If the chemoport is used infrequently, it needs to be flushed with heparin locks at least once in a month.',
  },
  {
    q: 'Are there any risks associated with Chemoport?',
    a: 'Like any procedure, this procedure too is associated with a very small risk of bleeding and infection. Other less common complications are vessel injury, nerve injury, port occlusion, thrombosis and catheter breakage. Very rarely (1:100) infection may require removal of the port. There is also a risk of blockage of the catheter if heparin flushes are not done as advised by the doctor.',
  },
  {
    q: 'When will my Chemoport be removed?',
    a: 'Chemoport can be kept in the body for as long as it is needed to provide regular venous access. Once the chemotherapy cycles are over, your doctor will advise removal of the Chemoport, which is a minor procedure done in the Operation Theater.',
  },
  {
    q: 'What is the cost of Chemoport?',
    a: 'Ask your doctor about the cost for placement of Chemoport. Some insurance companies cover the cost, while others don’t. You need to check this with your insurance company.',
  },
];

const PUBLICATIONS_2017_2022 = [
  'Nair AS, Rayani BK. Sphenopalatine ganglion block for relieving postdural puncture headache: technique and mechanism of action of block with a narrative review of efficacy. Korean J Pain. 2017 Apr;30(2):93-97.',
  'Nair AS, Rayani BK. New anticoagulants and antiplatelet agents in perioperative period: Recommendations and controversies! Indian J Anaesth. 2017 May;61(5):448-449.',
  'Nair A, Asiel C, Naik V. Transection of flexometallic endotracheal tube during Le Fort’s osteotomy. J Anesth Periopr Med 2017; 4(6): 291-292.',
  'Nair AS, Naik VM, Rayani BK. FAST HUGS BID: Modified mnemonic for surgical patient. Indian J Crit Care Med 2017; 21:713-4.',
  'Radha Rani D, Sridevi Chaitanya B, Senthil Rajappa J, Basanth Kumar R, Krishna Prabhakar K, Krishna Mohan MVT, Vibhavari Naik, et al. Retrospective Analysis of Blood Stream Infections and Antibiotic Susceptibility Pattern of Gram Negative Bacteria in a Tertiary Care Cancer Hospital. Int J Med Res Health Sci. 2017; 6(12): 19-26.',
  'Nair A, Bharuka A, Rayani BK. The Reliability of Surgical Apgar Score in Predicting Immediate and Late Postoperative Morbidity and Mortality: A Narrative Review. Rambam Maimonides Med J. 2018 Jan 29;9(1):e0004.',
  'Nair AS, Naik V, Saifuddin MS, Anne P, Kumar KP, Rayani BK. An observational study for knowing the compliance of patients scheduled for major abdominal and thoracic cancer surgeries in a single specialty center. Anesth Essays Res 2018; 12:552-4.',
  'Nair AS, Naik V, Rayani BK. Intra-operative fluid management during mastectomy: How we do it! Indian Anaesth Forum 2018;19(2):90-91.',
  'Nair AS, Poornachand A, Kodisharapu PK. Ziconotide: Indications, Adverse Effects, and Limitations in Managing Refractory Chronic Pain. Indian J Palliat Care. 2018 Jan-Mar;24(1):118-119.',
  'Nair AS, Kodisharapu PK, Anne P, Saifuddin MS, Asiel C, Rayani BK. Efficacy of bilateral greater occipital nerve block in postdural puncture headache: a narrative review. Korean J Pain. 2018 Apr;31(2):80-86.',
  'Nair AS, Naik VM, Seelam S, Rayani BK. Acute gastric conduit dilatation after oesophagectomy as a cause of respiratory distress. Indian J Anaesth 2018; 62(7):559-560.',
  'Nair AS, Seelam S, Naik V, Rayani BK. Opioid-free mastectomy in combination with ultrasound-guided erector spinae block: A series of five cases. Indian J Anaesth 2018; 62(8):632-634.',
  'Nair AS, Vanzar P, Rayani BK. Implications of accessory pectoral muscles for ultrasound-guided thoracic wall blocks. Indian J Anaesth. 2018 Oct;62(10):824-825.',
  'Nair A, Amula VE, Naik V, Kodisharapu PK, Poornachand A, Shyam Prasad MS, Saifuddin MS, Rayani BK. Comparison of Postoperative Analgesia in Patients Undergoing Ileostomy Closure with and Without Dual Transversus Abdominis Plane (TAP) Block: A Randomized Controlled Trial. Rambam Maimonides Med J. 2019; 10 (1).',
  'Naik VM, Rao KS, Rayani BK, Subrahmanyam M, Subramanyam R. Long-term venous access devices and anesthesiologists. Update in Anaesthesia 2019; 33:62-69.',
  'Mantha SSP, Kaushik S, Nair AS, Rayani BK. Unusual path taken by peripherally inserted central catheter guidewire. Saudi J Anaesth. 2019 Jul-Sep;13(3):259-260.',
  'Naik VM, Saifuddin MS, Nair AS, Rayani BK. Acute onset quadriparesis following oesophagectomy due to isolated hypophosphataemia. Indian J Anaesth 2019;63:498-9.',
  'Nair AS, Upputuri O, Mantha SSP, Rayani BK. Levorphanol: Rewinding an Old, Bygone Multimodal Opioid Analgesic! Indian J Palliat Care. 2019 Jul-Sep;25(3):483-484.',
  'Naik VM, Mantha SS, Rayani BK. Vascular access in children. Indian J Anaesth 2019;63:737-45.',
  'Nair AS, Naik VM, Upputuri O, Rayani BK. How to avoid malpositioning of central venous catheter using ultrasound? Ann Card Anaesth 2019; 22:455-6.',
  'Nair AS, Naik VM, Busa N, Rayani BK. Triton sponge and canister app for estimating surgical blood loss. Saudi J Anaesth 2019; 13:390.',
  'Nair AS, Mantha SSP, Azharuddin M, Rayani BK. Lidocaine 5% Patch in Localized Neuropathic Pain. Indian J Palliat Care. 2019 Oct-Dec;25(4):594-595.',
  'Nair AS, Mantha SSP, Kumar KP, Rayani BK. Sublingual Buprenorphine: A Feasible Alternative for Treating Breakthrough Chronic Pain. Indian J Palliat Care. 2019 Oct-Dec;25(4):595-596.',
  'Sumanth DK, Nair AS, Mantha SSP, Rayani BK. Feasibility and efficacy of sublingual buprenorphine tablets in managing acute postoperative pain after elective breast cancer surgeries: A series of 10 cases. Indian J Anaesth. 2019 Dec;63(12):1036-1038.',
  'Seelam S, Nair AS, Christopher A, Upputuri O, Naik V, Rayani BK. Efficacy of single-shot ultrasound-guided erector spinae plane block for postoperative analgesia after mastectomy: A randomized controlled study. Saudi J Anaesth. 2020 Jan-Mar;14(1):22-27.',
  'Nair AS, Mantha SP, Pulipaka SK, Rayani BK. Cebranopadol: A First-in-Class Nociceptin Receptor Agonist for Managing Chronic Pain. Indian J Palliat Care. 2020 Jan-Mar;26(1):147-148.',
  'Nair A, Mantha SS, Suvvari P, Anne P. HTX-011: Another game changer multimodal analgesic or an ephemeral, experimental drug! Saudi J Anaesth 2020;14:419-20.',
  'Thammineedi Subramanyeshwar Rao, Patnaik SC, Saksena AR, Rayani BK, Naik VM, Saifuddin S, Nusrath S. A Perplexing Case of Pneumothorax After Transhiatal Esophagectomy Managed By a Simple Remedy. Indian J Surg Oncol. 2020 Sep;11(2):269-271.',
  'Suvvari P, Nair A, Anne P, Rayani BK. Innovative method to deal with pericatheter leak in home-based management of malignant ascites. Indian J Palliat Care 2020;26:394.',
  'Nair AS, Saifuddin MS, Naik V, Rayani BK. Dexmedetomidine in cancer surgeries: Present status and consequences with its use. Indian J Cancer. 2020 Jul-Sep;57(3):234-238.',
  'Nusrath S, Nair A, Dasu S, Subramanyeshwar Rao T, Raju KVVN, Rayani BK, Naik VM, Patnaik SC, Rajagopalan Iyer R, Saksena AR, Ramanuja Rao M, Saifuddin S, Narayanan H, Dandamudi RR, Gupta N. Single-Dose Prophylactic Antibiotic Versus Extended Usage for Four Days in Clean-Contaminated Oncological Surgeries: A Randomized Clinical Trial. Indian J Surg Oncol. 2020 Sep;11(3):378-386.',
  'Nair A, Suvvari P, Mantha SSP, Rayani BK. Bayesian Adaptive Design Scope of Utilizing it for Research in Palliative Care. Indian J Palliat Care. 2021 Jan-Mar;27(1):186-187.',
  'Nair AS, Pulipaka SK, Anne P, Rayani BK. Role of almitrine bismesylate in managing refractory hypoxemia in COVID19 acute respiratory distress syndrome. Saudi J Anaesth 2021;15:76-7.',
  'Naik VM, Rayani BK, Bharuka A. Failure of hinged tip laryngoscope due to design variation. J Anaesthesiol Clin Pharmacol 2021;37:135-6.',
  'Subramanyeshwar RT, Raju KVVN, Patnaik SC, Saksena AR, Pratap RR, Rayani BK, Naik VM, Nusrath S. Minimally Invasive Esophagectomy the Standard of Care: Experience from a Tertiary Care Cancer Center from India. Indian J Surg Oncol. 2021 Jun;12(2):335-349.',
  'Nair AS, Naik V, Saifuddin MS, Narayanan H, Rayani BK. Regional anesthesia prevents cancer recurrence after oncosurgery! What is wrong with the hypothesis? Indian J Cancer. 2021;58:447-54.',
  'Suvvari P, Nair A, Mantha SSP, Saifuddin MS, Naik V, Rayani BK. Management of Malignant Ascites by Indwelling Tunnelled Catheters in Indian Setup: A Case Series. Indian J Palliat Care. 2021 Apr-Jun;27(2):349-353.',
  'Naik V M, Nusrath S, Rayani B K, et al. (October 13, 2021) Pneumomediastinum: A Rare Complication of Epidural Analgesia. Cureus 13(10): e18747. DOI 10.7759/cureus.18747',
  'Vibhavari Naik, Sai Kaushik P. H., Abhijit Nair, Priya Nayak, Basanth Rayani. Clinical audit of code blue calls in a tertiary oncology hospital in India. Anesthesia & Analgesia | September 2021 • Volume 133 • Issue 3 • Supplement 2; Page 892. (Abstract at the 17th WCA 2021)',
  'Aanchal Bharuka, Vibhavari Naik, Basanth Rayani. Covid-19 positivity rate and outcomes of elective surgeries in tertiary oncological setup in India – a retrospective observational study. Anesthesia & Analgesia | September 2021 • Volume 133 • Issue 3 • Supplement 2; Page 1907. (Best 200 Abstract at the 17th WCA 2021)',
  'Naik Vibhavari M, Cheruku Deepika Reddy, Mantha Shyam Prasad S, Rayani Basanth Kumar. Unusual presentation of early postoperative trans-hiatal colonic herniation after esophagectomy, Journal of Anaesthesiology Clinical Pharmacology: online ahead of print October 13, 2021. doi:10.4103/joacp.JOACP_287_20',
  'Prasad Mantha S, Nair A, Kodisharapu P, et al. (October 29, 2021) Ultrasound-Guided Continuous Transmuscular Quadratus Lumborum Block for Postoperative Analgesia in Patients Undergoing Radical Nephrectomy: A Randomized Controlled Trial. Cureus 13(10): e19120. doi:10.7759/cureus.19120',
  'Postoperative Short Course Content Study group. Priorities for content for a short-course on postoperative care relevant for low- and middle-income countries: an e-Delphi process with training facilitators. Anaesthesia. 2022 Mar 23. doi: 10.1111/anae.15675. Epub ahead of print. PMID: 35319098.',
  'Naik Vibhavari M, Cheruku Deepika Reddy, Swathi Uppalapati, Rayani Basanth Kumar. Femoral peripherally inserted central catheter in superior vena cava syndrome – Challenges of tunnelling. Indian Journal of Anaesthesia 2022; 66 (5): 388-389. doi: 10.4103/ija.ija_476_21',
  'Naik V, Rayani BK, Bharuka A, Nair A. Steps involved and trouble-shooting during chemoport placement: How we do it? J Anaesthesiol Clin Pharmacol 2022 (ahead of print)',
  'Nair A, Anne P, Kumar KP, Mantha SS. Nanotechnology in pain medicine: What is new? J Anaesthesiol Clin Pharmacol (ahead of publication)',
];

const ANAESTHESIA_FAQS = [
  {
    q: 'What are the risks of anesthesia?',
    a: 'All operations and all types of anesthesia do have some element of risk, depending upon many factors including the type of surgery and the pre-existing medical problems of the patient like hypertension, diabetes, etc. Fortunately, adverse events are very rare. Your anaesthesiologist takes precautions to prevent an accident from occurring just as you do when driving a car or crossing the street. The specific risks of anesthesia vary with the particular procedure and the condition of the patient. You should ask your anesthesiologist about any risks that may be associated with your anesthesia.',
  },
  {
    q: 'What about eating or drinking before my anesthesia?',
    a: 'As a general rule, you should not eat or drink anything after midnight before your surgery. Under some circumstances, you may be given permission by your anesthesiologist to drink clear liquids up to a few hours before your anesthesia.',
  },
  {
    q: 'Should I take my usual medicines?',
    a: 'It is important to discuss this with your anaesthesiologists. Do not interrupt medications unless your anesthesiologist or surgeon recommends it.',
  },
  {
    q: 'Would I have pain after surgery?',
    a: 'All surgical procedures are associated with a certain degree of pain and discomfort depending on the nature of the procedures. Also, patients have varying thresholds to pain. All measures are taken by us to alleviate pain using a multimodal approach.',
  },
  {
    q: 'What else should I know about anesthesia?',
    a: 'Many people are apprehensive about surgery or anesthesia. If you are well informed and know what to expect, you will be better prepared and more relaxed. Talk with your anaesthesiologist. Ask questions. Discuss any concerns you might have about your planned anesthetic care. Your anesthesiologist is not only your advocate but also the physician uniquely qualified and experienced to make your surgery and recovery as safe and comfortable as possible.',
  },
];

const ANAESTHESIA_SERVICES: AccordionSectionItem[] = [
  {
    id: 'pac',
    title: 'Pre-Anaesthesia Check Up - PAC',
    content: (
      <div className="space-y-4">
        <div className="space-y-1.5">
          <h4 className="text-sm sm:text-base font-semibold text-slate-900">What is PAC?</h4>
          <p>
            PAC is ‘Pre-Anaesthetic Checkup’. Before your surgery, the anaesthesia doctor evaluates
            your health condition and fitness for surgery.
          </p>
        </div>

        <div className="space-y-2">
          <h4 className="text-sm sm:text-base font-semibold text-slate-900">Is PAC a Test?</h4>
          <p>PAC is not a single test. It is a complete evaluation process which includes:</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm text-slate-600">
            {[
              'Assessment of present health condition',
              'Review of previous medical records',
              'Checking current medications',
              'Required blood investigations',
              'Specialist consultations if needed',
              'Preparation for safe surgery',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <h4 className="text-sm sm:text-base font-semibold text-slate-900">
              Time Required for PAC Clearance
            </h4>
            <p className="text-sm">
              The duration depends on the patient’s health condition. In some patients with existing
              illnesses, optimisation may take a few weeks.
            </p>
          </div>
          <div className="space-y-1">
            <h4 className="text-sm sm:text-base font-semibold text-slate-900">
              Do I Need to Come Fasting?
            </h4>
            <p className="text-sm">No. Fasting is not required for PAC evaluation.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <h4 className="text-sm sm:text-base font-semibold text-slate-900">
              Important Information to Share
            </h4>
            <ul className="space-y-1.5 text-sm text-slate-600">
              {[
                'Smoking, alcohol or tobacco habits',
                'Blood pressure, diabetes or heart disease',
                'Asthma or breathing problems',
                'Fits or paralysis',
                'Chest pain or palpitations',
                'Snoring or disturbed sleep',
                'Previous surgeries or anaesthesia problems',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm sm:text-base font-semibold text-slate-900">
              What is Prehabilitation?
            </h4>
            <ul className="space-y-1.5 text-sm text-slate-600">
              {[
                'Control existing illnesses',
                'Stop smoking and alcohol',
                'Perform breathing exercises',
                'Brisk walking and physical activity',
                'Yoga and stretching exercises',
                'Improve nutrition and supplements',
                'Correction of anaemia if present',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="space-y-1">
            <h4 className="font-semibold text-slate-900">Medical Records &amp; Medications</h4>
            <p>
              Please bring previous medical records and all medications including tablets, syrups,
              injections and inhalers.
            </p>
          </div>
          <div className="space-y-1">
            <h4 className="font-semibold text-slate-900">Allergies</h4>
            <p>Inform the anaesthesia doctor about any food or drug allergies.</p>
          </div>
          <div className="space-y-1">
            <h4 className="font-semibold text-slate-900">Can I Come Alone?</h4>
            <p>A responsible family member should accompany you for PAC counselling and clearance.</p>
          </div>
        </div>

        <p className="font-medium text-slate-800">
          Your safety is our priority. PAC plays an important role in ensuring safe surgery.
        </p>
      </div>
    ),
  },
  {
    id: 'onco-anaesthesia',
    title: 'Onco-Anaesthesia',
    content: (
      <p>
        All patients coming for surgical procedures are given anesthesia after the pre-anesthesia
        check-up. Eight major operation theatres and one minor operation theatre function every day
        in the Operation theatre complex. These theatres cater to the inpatient and outpatients
        undergoing procedures under local or general anesthesia. All care is taken to ensure the
        safety of the patient. The department has anesthesia workstations and high-end monitoring to
        cater to high-risk surgical patients.
      </p>
    ),
  },
  {
    id: 'sicu',
    title: 'Surgical Intensive Care',
    content: (
      <p>
        All patients undergoing surgery under anesthesia postoperatively stay in SICU (Surgical
        Intensive Care Unit) or HDU (High Dependency Unit) under close monitoring till they are safe
        to be sent to their wards/rooms. We have 20 beds in SICU &amp; 22 beds in HDU. Critically
        ill patients are managed in the SICU by our team of Anesthesiologists with appropriate
        inputs from the respective surgical units.
      </p>
    ),
  },
  {
    id: 'nora',
    title: 'Non-Operative Room Anaesthesia',
    content: (
      <p>
        Anesthesia services are also provided for patients, particularly children who are
        uncooperative for diagnostic or therapeutic procedures such as MRI, CT scan, Biopsy,
        Lumbar puncture, Radiation therapy, Endoscopy, etc.
      </p>
    ),
  },
  {
    id: 'pain-clinic',
    title: 'Cancer Pain Management Clinic & Palliative Medicine Services',
    content: (
      <div className="space-y-3">
        <p>
          Pain and Palliative Medicine Department started off as a pain clinic in Basavatarakam Indo
          American Cancer Hospital &amp; Research Institute. We are currently managing cancer
          patients with pain and palliative needs in an outpatient setting, in-hospital consultation,
          palliative ward services and patients requiring home care. Our full-time consultant team is
          supported by a dedicated social worker and 7 dedicated nurses working under the department.
        </p>
        <p>
          Our specialists participated in the CTC-4 (Cancer Treatment Centers Palliative care
          provider) foundation course jointly conducted by Lien Collaborative Foundation, Singapore
          and AIIMS, New Delhi, with clinical observership at Kasturba Medical College, Manipal, and
          National Fellowship in Palliative Medicine (NFPM) from the Institute of Palliative
          Medicine (IPM), Kozhikode, Kerala.
        </p>
        <p>
          We run a Cancer Pain Palliative Medicine clinic 6 days a week serving more than 1000 new
          outpatients yearly, and liaise with the lymphedema clinic and stoma clinic for continuity
          of care.
        </p>
        <p>
          We run a 12-bedded dedicated palliative care ward providing services including management
          of acute pain crisis with patient-controlled infusion pumps, interventional pain
          management with various nerve blocks, management of acute breathlessness, sub-acute
          intestinal obstructions, end-of-life care, and psychosocial support, alongside round-the-clock
          on-call inpatient support and hospice/home-care coordination.
        </p>
        <p>
          The department regularly conducts orientation classes to doctors and nurses on palliative
          care. Notably, the National Board of Examinations granted permission to start a formal
          degree in “DNB Palliative Medicine” from the year 2022 with 2 seats annually — making BIACH
          &amp; RI one of the first 5 institutes in India given this opportunity.
        </p>
      </div>
    ),
  },
  {
    id: 'long-term-vascular-access',
    title: 'Long Term Vascular Access (Chemoport)',
    content: (
      <div className="space-y-4">
        <p>
          Most cancer treatments run over months or years. Patients who have limited venous access
          may face difficulties in getting venous access for every treatment cycle. We provide
          services for long-term vascular access, helping patients take their treatments without the
          trouble of repeated difficult cannulations. Common devices include Chemoport, PICC line,
          and Hickman catheter.
        </p>
        <div className="space-y-3 pt-1">
          <h4 className="text-sm sm:text-base font-semibold text-slate-900">
            CHEMOPORT: Information for the Patient &amp; Family
          </h4>
          <div className="space-y-3">
            {CHEMOPORT_FAQS.map((item) => (
              <div key={item.q} className="space-y-1">
                <div className="text-sm font-semibold text-slate-800">{item.q}</div>
                <p className="text-sm text-slate-600">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'department-publications',
    title: 'Department Publications (2017 – 2022)',
    content: (
      <div className="max-h-[420px] overflow-y-auto pr-2">
        <ol className="space-y-2.5 text-xs sm:text-sm text-slate-600">
          {PUBLICATIONS_2017_2022.map((pub, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="font-sharp-num font-medium text-slate-600 w-7 shrink-0 text-right">
                {idx + 1}.
              </span>
              <span>{pub}</span>
            </li>
          ))}
        </ol>
      </div>
    ),
  },
  {
    id: 'anaesthesia-faqs',
    title: 'Frequently asked questions',
    content: (
      <div className="space-y-4">
        {ANAESTHESIA_FAQS.map((item) => (
          <div key={item.q} className="space-y-1">
            <h4 className="text-sm sm:text-base font-semibold text-slate-900">{item.q}</h4>
            <p className="text-sm text-slate-600">{item.a}</p>
          </div>
        ))}
      </div>
    ),
  },
];

function DoctorDirectoryTable({
  title,
  doctors,
}: {
  title: string;
  doctors: { name: string; qualification: string; designation: string }[];
}) {
  return (
    <div className="rounded-none bg-white border border-slate-200 overflow-hidden">
      <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200">
        <h3 className="text-base font-semibold text-slate-900">{title}</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <th className="px-4 py-3 w-12">No</th>
              <th className="px-4 py-3">Doctor Name</th>
              <th className="px-4 py-3">Qualification</th>
              <th className="px-4 py-3">Designation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {doctors.map((doc, idx) => (
              <tr key={doc.name}>
                <td className="px-4 py-3 font-sharp-num text-slate-500">{idx + 1}</td>
                <td className="px-4 py-3 font-medium text-slate-900">{doc.name}</td>
                <td className="px-4 py-3 text-slate-600">{doc.qualification}</td>
                <td className="px-4 py-3 text-[#9B56B7] font-medium">{doc.designation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function AnaesthesiaServicesSection() {
  return (
    <div className="space-y-6 pt-2">
      <DoctorDirectoryTable
        title="Department of Onco-Anaesthesiology"
        doctors={ONCO_ANAESTHESIA_DOCTORS}
      />
      <DoctorDirectoryTable
        title="Pain & Palliative Medicine"
        doctors={PAIN_PALLIATIVE_DOCTORS}
      />
      <DepartmentAccordion items={ANAESTHESIA_SERVICES} />
    </div>
  );
}
