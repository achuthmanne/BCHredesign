import { useState } from 'react';
import { Download, ExternalLink, Mail, PhoneCall } from 'lucide-react';
import { DepartmentAccordion, type AccordionSectionItem } from '../components/DepartmentAccordion';

interface PatientCareTab {
  id: string;
  label: string;
}

const PATIENT_CARE_TABS: PatientCareTab[] = [
  { id: 'in-patient-process', label: 'In Patient Process' },
  { id: 'supportive-services', label: 'Supportive Services' },
  { id: 'cancer-screening', label: 'Cancer Screening Program' },
  { id: 'patient-support-clinic', label: 'Patient Support & Rehabilitation Clinic' },
  { id: 'know-more-cancer', label: 'Know More About Cancer' },
];

const ROOM_CATEGORIES = [
  {
    name: 'Super Deluxe Rooms',
    description:
      'These are well furnished and spacious air-conditioned single rooms with ambiance containing an anteroom. It is provided with Central Oxygen & Suction facility, a Television set, a Refrigerator, Telephone with a local call facility and an attendant couch for the patient’s attendant.',
  },
  {
    name: 'A/C Deluxe Rooms',
    description:
      'These are well-furnished air-conditioned single rooms with ambiance containing an anteroom. It is provided with Central Oxygen & Suction facility, a Television set, a Refrigerator, Telephone with a local call facility and an attendant couch for the patient’s attendant.',
  },
  {
    name: 'Non A/C Deluxe Rooms',
    description:
      'These are well furnished single rooms with ambiance containing an anteroom. It is provided with Central Oxygen & Suction facility, a Television set, a Refrigerator, Telephone with a local call facility and an attendant couch for the patient’s attendant.',
  },
  {
    name: 'Non A/C Single Rooms',
    description:
      'These are well furnished single rooms. It is provided with Central Oxygen & Suction facility, a Television set, a Telephone with a local call facility and an attendant couch for the patient’s attendant.',
  },
  {
    name: 'A/C Twin sharing private rooms',
    description:
      'These are well-furnished air-conditioned rooms of the hospital which are shared by two patients. It is provided with a Telephone with a local call facility, a television, an attendant couch for the patient’s attendant and a common toilet cum bathroom.',
  },
  {
    name: 'Non A/C Twin Sharing Private Rooms',
    description:
      'These are well-furnished rooms of the hospital which are shared by two patients. It is provided with a Telephone with a local call facility, an attendant couch for the patient’s attendant and a common toilet cum bathroom.',
  },
  {
    name: 'General (Cubical Ward)',
    description:
      '300 single bed cubicles with a provision for central oxygen and suction facility, nurse call bell system apart from routine Patient Information facilities. One patient attendee will be allowed to stay along with the patient for 24 hours.',
  },
  {
    name: 'Day Care Ward',
    description:
      'The Daycare patients are normally given a general ward unless specified by the patient.',
  },
  {
    name: 'ICU/MICU/HDU',
    description:
      'ICU is a well-equipped ward in Old Wing with centralized oxygen & suction to take care of critical patients. The ward is equipped with a ventilator, multi-para monitor & Bi-pap facility, Infusion pump, etc. One doctor is available round the clock to monitor the patient besides the nursing staff. There is a waiting room furnished with easy chairs for patient’s attendants.',
  },
];

const OTHER_FACILITIES = [
  'Televisions are provided in all categories of rooms from the two-bedded category onwards. Television sets are tuned to receive various satellite channels round the clock.',
  'From the two-bedded category onwards, Newspapers (Hindi & English) are supplied in each room as per the preference of the patient.',
  'Playroom for Pediatric patients.',
  'Psychological Counseling.',
  'Photocopier facility.',
  '24 hrs pharmacy with dedicated Cytotoxic and cold room unit.',
  'Parking zone.',
  'Laundry service for patient/attendant.',
  'Luggage room.',
  'Ambulance facility.',
  'Travel assistance.',
];

const IN_PATIENT_ITEMS: AccordionSectionItem[] = [
  {
    id: 'registration',
    title: 'Registration',
    content: (
      <div className="space-y-3">
        <p>
          Basavatarakam is best known for its cancer treatment in Hyderabad. For us, our patients
          are the first priority. We believe in providing the best cancer treatment to our
          patients. We conduct patient awareness programs (e.g., talking about different types of
          cancer like blood cancer, lung cancer, breast cancer and other types of cancer). At the
          time of the first visit of the patient to the Institute for consultation, the patient
          details are filled in a registration form at the Main Reception / Registration Counter.
          The patient will receive a registration card with their MR. No. (Medical Record Number),
          which is unique for each patient.
        </p>
        <p>
          We create your medical record with this Medical Record Number, update and preserve it
          with utmost care and confidentiality. This number enables speedy retrieval of your
          medical records and data, each time you pay a visit to your doctor for consultation or
          need to be admitted for treatment.
        </p>
        <p className="font-medium text-slate-800">
          Registration fee of Rs.150.00 will be collected at one time. This is valid for life
          time. The consultation fee collected from the patient will vary from speciality to
          speciality. The fee paid will be valid for a month.
        </p>
      </div>
    ),
  },
  {
    id: 'admission',
    title: 'Admission',
    content: (
      <div className="space-y-3">
        <p className="font-medium text-slate-800">
          Admission may be in two ways: (1) Inpatient Admission (2) Day Care Admission
        </p>
        <p>
          If the doctors decide to admit the patient either as Inpatient or for Day care,
          Inpatient Registration Desk will assist the patient with formalities. Based upon
          diagnosis, eligibility, priority and availability of room/bed, related allotments will be
          made to the patient.
        </p>
        <p>
          In case of non-availability of the room in the desired category, the staff will put your
          name on a waiting list and will inform you of the availability. On a repeat admission,
          you can request a room in the desired category on telephone{' '}
          <a href="tel:04023551235" className="font-semibold text-[#9B56B7] hover:underline">
            040-23551235
          </a>{' '}
          in advance for a particular day. The admission staff will contact you telephonically on
          the availability of the room.
        </p>
      </div>
    ),
  },
  {
    id: 'fee-details',
    title: 'Fee Details',
    content: (
      <div className="space-y-3">
        <p>
          The admission counter has a schedule of charges for different categories of rooms.
          Depending on the type of room desired by the patient, the required amount has to be
          deposited before getting admitted.
        </p>
        <p>
          An average estimate of your hospitalization cost will be given by your treating Doctor.
          The treating Doctor will explain to you an approximate estimate of the expenses that you
          might incur during your stay at the hospital. However, the clinical condition of the
          patient shall determine the actual treatment requirements. Such necessities, whenever
          they arise, may lead to variation in the treatment estimate.
        </p>
        <p>
          To keep yourself updated on the expenses you have incurred until any point of time, you
          can request a provisional bill from the Ward Secretary / Billing Department. In case of
          any clarification regarding expenditure or estimate for further treatment you can request
          your Doctor for the same.
        </p>
      </div>
    ),
  },
  {
    id: 'room-details',
    title: 'Room Details',
    content: (
      <div className="space-y-5">
        <div className="space-y-3">
          <p>
            Basavatarakam Indo American Cancer Hospital &amp; Research Institute provides affordable
            patient rooms ranging from general cubical wards to air-conditioned deluxe rooms. Every
            patient bed from General to Deluxe is equipped with a Central Oxygen supply &amp;
            suction facility along with Nurse Call Facility. The nurse call facility ensures that a
            nurse responds to your call personally and immediately.
          </p>
          <p>
            All admitted patients are provided with a fresh welcome kit on their arrival in the
            room which contains basic toiletry items like toothpaste, toothbrush, soap and tissue
            roll. Newspapers (Hindi or English) and a set of clean towels are supplied to patients
            occupying rooms in a semiprivate category &amp; upwards. There is a provision for a
            relative of a patient to stay with the patient in all wards except ICU, MICU, HDU (Post
            Operative ward).
          </p>
          <p className="font-medium text-slate-800">
            A variety of inpatient accommodations to suit the requirements of all our patients are
            offered. The various room categories and facilities available are as follows:
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ROOM_CATEGORIES.map((room) => (
            <div
              key={room.name}
              className="rounded-none border border-slate-200 bg-white p-4 space-y-2"
            >
              <h4 className="text-sm sm:text-base font-semibold text-slate-900">{room.name}</h4>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                {room.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'food-services',
    title: 'Food Services',
    content: (
      <div className="space-y-3">
        <p className="font-medium text-slate-800">
          Good food is important in the treatment of the patients and is a part of total Patient
          Information.
        </p>
        <p>
          The catering or dietary services of the hospital are perhaps one of the very important as
          being an image of the institution. Its basic concept is to provide nutritious, healthy
          and hygienic food for the patient. It’s well said, “Good food has Preventive, Curative
          and Rehabilitative value”. It enhances the immunity of the person by providing daily
          requirements of nutrients to the body therefore healthy eating habits go a long way in
          ensuring a healthy life.
        </p>
        <p>
          The dietary department of the hospital is one of the support services, which cater to the
          dietary needs of the patients and staff working in the hospital. It is headed by three
          Dieticians. The dietary department ensures that patients are provided with a well-balanced
          nutritious diet. As per policy, only a vegetarian diet is provided in Basavatarakam Indo
          American Cancer Hospital &amp; Research Institute.
        </p>
        <p>
          Special care is taken to maintain proper hygienic conditions to avoid infection to the
          patients. The kitchen staff is given special training for various therapeutic diets that
          are served to the patient and about how to maintain food hygiene in the hospital.
        </p>
        <p>
          The dietician is responsible for the food of the patients. Cyclic menus are followed
          according to the seasonal vegetables in the hospital for the patients. Meals are checked
          and tested by the Dietician before serving to the patient so as to ensure quality and
          hygienic food. Each dish is covered individually and transported in electronically heated
          trolleys.
        </p>
        <p>
          Daily feedback is taken from the patients by the dietician about the quality and quantity
          of various foods being served and any modifications are incorporated in the patient’s
          menu. Patient satisfaction is the foremost priority in the hospital. Depending upon the
          patient’s requirement, various types of therapeutic diets are prepared like Renal diet,
          Diabetic diet, Neutropenic diet and Salt restricted diet, etc. Special care is taken to
          customize to the needs of all the patients. The patients are also given diet charts at
          the time of discharge for the necessary care.
        </p>
      </div>
    ),
  },
  {
    id: 'other-facilities',
    title: 'Other Facilities',
    content: (
      <ul className="space-y-2.5">
        {OTHER_FACILITIES.map((facility) => (
          <li key={facility} className="flex items-start gap-2.5">
            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
            <span>{facility}</span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: 'discharge-procedure',
    title: 'Discharge Procedure',
    content: (
      <div className="space-y-3">
        <p>
          The consultant in charge of the patient will decide when it is advisable for the patient
          to leave the hospital. A discharge summary or discharge advice will be explained and
          handed over to the patient / attendants for follow up treatment at home. Copies of all
          the investigations are made available to patients from time to time during your
          hospitalization.
        </p>
        <p>
          It is important that you arrange to leave by discharge time so that we can prepare the bed
          and the room for new admission. It takes about 3 hours for the discharge formalities to
          be completed after the doctor advises discharge. If you are unable to leave by 12 noon,
          bed charges for half a day are added for the stay till 6:00 pm beyond which full day
          charges are billed to the patient.
        </p>
      </div>
    ),
  },
  {
    id: 'bill-details',
    title: 'Bill Details',
    content: (
      <div className="space-y-3">
        <p>
          Your bill will be a comprehensive one, with all charges included, and no payments should
          be outside of what is specified in your bill. All details of bed charges, investigations,
          doctor’s visit fees, surgeon’s fee and other charges are shown in the bill. In the case
          of clarifications, please approach the billing officer in the billing department.
        </p>
        <p>
          All outstanding bills must be cleared promptly. At regular intervals, you will receive
          information on the charges accrued to your account from the billing department to help
          you clear your dues in time and facilitate your discharge.
        </p>
        <p>
          Your admission/security deposit will be adjusted against your final bill at the time of
          discharge. The hospital is impaneled with reputed companies for the credit/cash treatment
          of patients referred to these companies.
        </p>
        <p>
          If during your stay, you wish to upgrade your category to a higher one (for example, from
          General Ward to a single Room), all procedure charges applicable to that higher category
          shall be applicable for the entire duration of your stay.
        </p>
      </div>
    ),
  },
  {
    id: 'your-suggestions',
    title: 'Your Suggestions (Feed Back)',
    content: (
      <div className="space-y-4">
        <p>
          We value input in the form of suggestions or comments on your experiences during your stay
          in Basavatarakam Indo American Cancer Hospital &amp; Research Institute. Please fill in
          the Patient feedback form / Questionnaire provided to you at the time of the discharge to
          help us improve our services. Please hand over the filled feedback form to the ward
          secretary or the nurse on duty.
        </p>
        <p>
          Also, you can drop your Suggestions/Comments in the boxes placed in each wing of the OPD
          area or make use of the Suggestion Register available with the main reception.
        </p>
        <div className="border-t border-slate-200 pt-3 space-y-1">
          <h4 className="font-semibold text-slate-900">Follow-Up Visits</h4>
          <p>
            You are required to come for follow up visits in the Outpatient department as advised
            at the time of discharge. It is advisable to take a prior appointment for a follow-up
            consultation visit. This will enable your consultant to assess your progress.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 'visitors-information',
    title: 'Visitors Information – How to Reach',
    content: (
      <ul className="space-y-2.5">
        <li className="flex items-start gap-2.5">
          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
          <span>
            The distance from Rajiv Gandhi International Airport Hyderabad is 30 KMS. Taxis are
            available (Meru, Sky cab, Ola cabs – 040 3355 3355, Taxi for sure – 040 6060 1010, etc).
          </span>
        </li>
        <li className="flex items-start gap-2.5">
          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
          <span>
            Secunderabad Railway station is 12 KMS and you can easily get a three-wheeler or cabs
            like OLA and Taxi for Sure. You can also take a bus.
          </span>
        </li>
        <li className="flex items-start gap-2.5">
          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
          <span>
            TSRTC bus facility is provided from Secunderabad Railway Station and MGBS (Mahatma
            Gandhi Bus Station).
          </span>
        </li>
        <li className="flex items-start gap-2.5">
          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
          <span>
            By boarding buses going to Jubilee hills check posts from different points of the city
            will also bring you to the nearest walkable distance to reach the hospital.
          </span>
        </li>
        <li className="flex items-start gap-2.5">
          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
          <span>Once you arrive, report to security and they will guide you.</span>
        </li>
      </ul>
    ),
  },
  {
    id: 'bank-atm',
    title: 'Bank & ATM',
    content: (
      <p>
        Keeping in mind the convenience of our patients, we have ensured Bank and ATM facility
        within our premises.
      </p>
    ),
  },
];

const SUPPORTIVE_SERVICES_ITEMS: AccordionSectionItem[] = [
  {
    id: 'blood-bank',
    title: 'Blood Bank',
    content: (
      <div className="space-y-5">
        <div className="space-y-3">
          <p>
            Blood Bank at BIACH &amp; RI is well-equipped with adequate infrastructure and trained
            manpower for quality, safety and efficacy of blood and blood products.
          </p>
          <p>
            The hospital blood centre is responsible for the collection of blood (often from
            family/replacement blood donors) testing for transfusion transmissible infection. It also
            performs compatibility testing and issues blood and blood components for clinical use
            within the hospital or to nearby health care facilities.
          </p>
        </div>

        <div className="space-y-3 border-t border-slate-200 pt-4">
          <h4 className="font-semibold text-slate-900">BIACH &amp; RI BLOOD BANK SERVICES</h4>
          <ol className="list-decimal pl-5 space-y-2">
            <li>Whole human blood</li>
            <li>
              <span className="font-medium text-slate-800">Blood Components</span>
              <ul className="mt-1.5 list-[lower-alpha] pl-5 space-y-1 text-slate-600">
                <li>Packed Red Blood Cells</li>
                <li>Fresh Frozen Plasma</li>
                <li>Platelet Rich Concentrate</li>
                <li>Platelet rich Plasma</li>
                <li>Cryo Precipitate</li>
                <li>Granulocyte Concentrate</li>
              </ul>
            </li>
            <li>
              <span className="font-medium text-slate-800">Apheresis</span>
              <ul className="mt-1.5 list-[lower-alpha] pl-5 space-y-1 text-slate-600">
                <li>Plasma Apheresis</li>
                <li>Platelet Apheresis</li>
                <li>Granulocyte Apheresis</li>
              </ul>
            </li>
          </ol>
          <p>We are providing leuco reduced red blood cells.</p>
          <p>We are providing Irradiation facility for Blood and Blood components.</p>
        </div>

        <div className="space-y-2 border-t border-slate-200 pt-4">
          <h4 className="font-semibold text-slate-900">Transfusion Medicine</h4>
          <p>
            Blood transfusion is an essential therapeutic intervention and is a vital part of the
            health care service. We all may need blood in an emergency and some of us need regular
            transfusions. The purpose of a transfusion is to provide the blood &amp; blood
            components that will improve the physiological status of the patient. Increasing demand
            in the field of transfusion medicine has necessitated enforcing measures to ensure
            quality of Blood and its products.
          </p>
        </div>

        <div className="space-y-2 border-t border-slate-200 pt-4">
          <h4 className="font-semibold text-slate-900">Apheresis</h4>
          <p>
            Apheresis is a procedure carried out to harvest a particular component and returning the
            rest of the blood to the donor by an automated machine. Five apheresis units are
            functioning in our blood bank. This procedure should be carried out only in a blood
            bank licensed for this purpose. Facilities available for Platelet pheresis (single donor
            platelets) and Leukopheresis from whole blood using continuous and intermittent flow
            cell separators.
          </p>
          <p>
            Therapeutic cytopheresis is done only at the written request of the patient’s physician
            within the blood bank or preferably in the ward depending on the patient’s clinical
            condition for Autologous and Allogenic Hematopoietic stem cell harvesting and
            cryopreservation.
          </p>
        </div>

        <div className="space-y-2 border-t border-slate-200 pt-4">
          <h4 className="font-semibold text-slate-900">
            Blood Irradiator – Blood irradiation is advised:
          </h4>
          <ul className="space-y-2">
            {[
              'Cellular components should be irradiated in order to reduce the risk of post transfusion GVHD',
              'For all immune suppressed patients including bone marrow transplant patients',
              'When blood is received from a blood related donor',
              'In case neonatal exchange transfusion',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="pt-1">The centre also has a voluntary blood donor programme.</p>
          <p className="font-medium text-slate-800">
            24×7 Services can be availed. For Blood Bank Services please contact us on{' '}
            <a href="tel:04023542344" className="text-[#9B56B7] hover:underline">
              040 2354 2344
            </a>{' '}
            /{' '}
            <a href="tel:04023551235" className="text-[#9B56B7] hover:underline">
              040 2355 1235
            </a>{' '}
            (Ex: 2263).
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 'pharmacy',
    title: 'Pharmacy',
    content: (
      <p>
        The Pharmacy Department runs round the clock with In-patients and Out-patients Pharmacy
        services. It is managed by well experienced and qualified pharmacy staff, who value service
        before self. The functions of the Pharmacy Department are monitored by The Drug Committee
        which comprises of Consultants from all the clinical faculties.
      </p>
    ),
  },
  {
    id: 'physiotherapy',
    title: 'Physiotherapy',
    content: (
      <div className="space-y-5">
        <div className="space-y-2">
          <h4 className="font-semibold text-slate-900">Here at Basavatarakam Hospital</h4>
          <p>
            Physiotherapists play a vital role in improving patients’ physical health, mobility, and
            overall recovery. Their expertise helps restore movement, reduce pain, and enhance
            functional independence across various departments.
          </p>
        </div>

        <div className="space-y-2 border-t border-slate-200 pt-4">
          <h4 className="font-semibold text-slate-900">Pre-Operative Care</h4>
          <p>
            Preparing patients physically before surgery through exercises, breathing training,
            education, and mobility conditioning to ensure smoother and faster post-operative
            recovery.
          </p>
          <ol className="list-decimal pl-5 space-y-1.5">
            <li>
              <strong className="font-semibold text-slate-800">Prehabilitation:</strong> Structured
              pre-surgery physiotherapy programs to improve strength, fitness, and lung capacity.
            </li>
            <li>
              <strong className="font-semibold text-slate-800">Patient Education:</strong> Guiding
              patients and caregivers on posture, exercises, precautions, and home-based
              rehabilitation.
            </li>
          </ol>
        </div>

        <div className="space-y-2 border-t border-slate-200 pt-4">
          <h4 className="font-semibold text-slate-900">Post-Operative Care</h4>
          <p>
            Helping patients regain strength, movement, and endurance after cancer related
            surgeries.
          </p>
          <ol className="list-decimal pl-5 space-y-1.5">
            <li>
              <strong className="font-semibold text-slate-800">ICU &amp; Critical Care Support:</strong>{' '}
              Early mobilization to prevent bed sores, stiffness, and breathing complications.
            </li>
            <li>
              <strong className="font-semibold text-slate-800">Respiratory Physiotherapy:</strong>{' '}
              Breathing exercises, chest physiotherapy, and airway clearance techniques.
            </li>
            <li>
              <strong className="font-semibold text-slate-800">Neuro Oncology:</strong>{' '}
              Rehabilitation for patients with brain and spine tumors.
            </li>
            <li>
              <strong className="font-semibold text-slate-800">Ortho Oncology:</strong>{' '}
              Strengthening, mobility improvement, and functional recovery for bone &amp; soft
              tissue tumor patients.
            </li>
            <li>
              <strong className="font-semibold text-slate-800">
                Post-Mastectomy Management (Breast Cancer):
              </strong>{' '}
              Restoring shoulder mobility, reducing pain, and preventing post-surgical
              complications.
            </li>
            <li>
              <strong className="font-semibold text-slate-800">Mobility Training:</strong> Balance
              training, gait training, and assistive device guidance.
            </li>
            <li>
              <strong className="font-semibold text-slate-800">Palliative Care:</strong>{' '}
              Comfort-focused physiotherapy for patients with advanced illnesses.
            </li>
          </ol>
        </div>

        <div className="space-y-2 border-t border-slate-200 pt-4">
          <h4 className="font-semibold text-slate-900">
            Outpatient (OP) Physiotherapy Services
          </h4>
          <p>
            Comprehensive walk-in physiotherapy services including pain management, musculoskeletal
            rehab, post-injury care, exercise therapy, and lifestyle guidance.
          </p>
          <ol className="list-decimal pl-5 space-y-1.5">
            <li>
              <strong className="font-semibold text-slate-800">Assessment &amp; Diagnosis:</strong>{' '}
              Detailed evaluation of mobility, strength, and functional limitations.
            </li>
            <li>
              <strong className="font-semibold text-slate-800">Pain Management:</strong> Exercises,
              manual therapy, electrotherapy, and posture correction to relieve pain.
            </li>
            <li>
              <strong className="font-semibold text-slate-800">
                Post-Mastectomy Management (Breast Cancer):
              </strong>{' '}
              Focused rehabilitation to restore shoulder movement, reduce pain, prevent
              complications, and support complete physical recovery after breast cancer surgery.
            </li>
            <li>
              <strong className="font-semibold text-slate-800">Lymphedema Management:</strong>{' '}
              Comprehensive care to reduce swelling, enhance lymphatic drainage, and improve
              functional mobility through manual therapy, compression techniques, exercises, and
              patient education.
            </li>
            <li>
              <strong className="font-semibold text-slate-800">Mobility Training:</strong>{' '}
              Physiotherapists teach safe walking techniques, balance training, and use of assistive
              devices like walkers, crutches, and wheelchairs.
            </li>
          </ol>
        </div>
      </div>
    ),
  },
  {
    id: 'dietetics',
    title: 'Dietetics',
    content: (
      <div className="space-y-5">
        <div className="space-y-2">
          <h4 className="font-semibold text-slate-900">Dietetics Department</h4>
          <p>
            The Dietetics Department at Basavatarakam Indo American Cancer Hospital &amp; Research
            Institute (BIACH &amp; RI) is dedicated to delivering the highest standard of nutritional
            care and support to oncology patients. With a team of ten qualified clinical dietitians,
            the department ensures accurate diet planning, personalised counselling and regular
            nutritional follow-up tailored to each patient’s clinical condition.
          </p>
        </div>

        <div className="space-y-2 border-t border-slate-200 pt-4">
          <h4 className="font-semibold text-slate-900">Nutrition Care Services</h4>
          <p>The department provides a comprehensive range of nutritional services, including:</p>
          <ul className="space-y-1.5">
            {[
              'Nutrition Assessment',
              'Personalized Diet Counselling',
              'Therapeutic Meal Planning',
              'Feeding Recommendations',
              'Enteral and Parenteral Nutrition Support',
              'Regular Monitoring and Modification of Diet Plans',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="pt-1">
            Different therapeutic diets are planned and served based on patient needs. To ensure
            safety and quality, routine microbiological testing of food samples is conducted
            regularly.
          </p>
        </div>

        <div className="space-y-2 border-t border-slate-200 pt-4">
          <h4 className="font-semibold text-slate-900">Oncology Nutrition Support</h4>
          <p>
            Dietitians manage patient nutrition based on treatment-specific requirements,
            addressing side effects and challenges associated with cancer therapies. Diet
            modifications are carried out to promote recovery, maintain optimal nutritional status
            and enhance treatment tolerance.
          </p>
        </div>

        <div className="space-y-2 border-t border-slate-200 pt-4">
          <h4 className="font-semibold text-slate-900">Nutrition Education &amp; Awareness</h4>
          <p>
            To empower patients and caregivers, regular nutrition education sessions are conducted
            using:
          </p>
          <ul className="space-y-1.5">
            {['Audio-visual aids', 'Demonstrations', 'Interactive discussions'].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="pt-1">
            These sessions help promote healthy eating habits and improve understanding of dietary
            requirements during cancer treatment.
          </p>
          <p>
            Every year, the department celebrates National Nutrition Week, conducting activities
            such as:
          </p>
          <ul className="space-y-1.5">
            {[
              'Exhibitions',
              'Nutrition Games',
              'Displays of Healthy Foods',
              'Balanced Menu Demonstrations',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="pt-1">
            These initiatives encourage awareness about balanced nutrition and healthy lifestyle
            practices.
          </p>
        </div>

        <div className="space-y-2 border-t border-slate-200 pt-4">
          <h4 className="font-semibold text-slate-900">Professional Development &amp; Training</h4>
          <p>Dietitians are encouraged to participate in:</p>
          <ul className="space-y-1.5">
            {[
              'National Nutrition Programs',
              'Conferences',
              'Certificate Courses',
              'Workshops conducted by recognized professional associations',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="pt-1">
            The department also organizes Nutrition Education Programs for hospital staff, promoting
            multidisciplinary collaboration and enhancing the quality of patient care.
          </p>
          <p>
            Through continuous improvement, research and compassionate evidence-based practice, the
            Dietetics Department at BIACH &amp; RI strives to enhance healing, strength and overall
            quality of life for every patient.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 'social-work-department',
    title: 'Social Work Department (SWD)',
    content: (
      <div className="space-y-5">
        <div className="space-y-2">
          <h4 className="font-semibold text-slate-900">About the Department</h4>
          <p>
            For over 25 years, the Medico Social Work Department has been a cornerstone of patient
            care at Basavatarakam Indo‑American Cancer Hospital &amp; Research Institute.
            Established alongside the hospital’s mission of Quality Matters in Cancer Care, the
            department has consistently provided services that extend beyond medical treatment —
            addressing the emotional, social, and financial realities faced by cancer patients and
            their families.
          </p>
          <p>
            This department ensures that every patient receives care that is holistic,
            compassionate, and dignified, complementing advanced oncology with human‑centered
            support.
          </p>
        </div>

        <div className="space-y-2 border-t border-slate-200 pt-4">
          <h4 className="font-semibold text-slate-900">Legacy of 25 Years</h4>
          <p>Since its inception, the Medico Social Work Department has:</p>
          <ul className="space-y-1.5">
            {[
              'Supported thousands of patients and families in navigating the cancer journey.',
              'Partnered with NGOs, government schemes, and CSR initiatives to provide financial assistance.',
              'Conducted awareness programs across rural and urban communities to reduce stigma and promote early detection.',
              'Built trust through consistent, empathetic engagement with patients, caregivers, and society.',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="pt-1">
            The department’s longevity reflects its unwavering commitment to the Institute’s values
            and its role as a bridge between medical science and human care.
          </p>
        </div>

        <div className="space-y-2 border-t border-slate-200 pt-4">
          <h4 className="font-semibold text-slate-900">Qualified Team</h4>
          <p>
            The strength of the department lies in its dedicated and qualified team of medical social
            workers. Each member is trained in oncology‑specific social work, counseling, and patient
            advocacy.
          </p>
          <ul className="space-y-1.5">
            {[
              'Professional expertise: Staff hold qualifications in medical social work, psychology, and counseling, with specialized training in oncology.',
              'Experience: Many team members have decades of service, bringing deep understanding of patient needs.',
              'Compassionate approach: Beyond technical skills, the team is known for empathy, patience, and the ability to connect with families during their most difficult times.',
              'Collaborative spirit: The department works hand‑in‑hand with doctors, nurses, and allied health professionals to ensure integrated care.',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2 border-t border-slate-200 pt-4">
          <h4 className="font-semibold text-slate-900">Theme &amp; Vision</h4>
          <p>
            “Care Beyond Medicine” is the guiding theme. Healing is complete only when medical
            treatment is combined with emotional resilience, family strength, and social
            empowerment. The vision is to:
          </p>
          <ul className="space-y-1.5">
            {[
              'Deliver patient‑centric care with dignity.',
              'Provide psychosocial support for patients and caregivers.',
              'Facilitate financial aid and rehabilitation resources.',
              'Strengthen the hospital’s mission of quality cancer care with compassion.',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 border-t border-slate-200 pt-4">
          <div className="space-y-2">
            <h4 className="font-semibold text-slate-900">Why This Department Matters</h4>
            <ul className="space-y-1.5">
              {[
                'Emotional distress and anxiety',
                'Financial strain in accessing care',
                'Social stigma and isolation',
                'Difficulty in understanding complex medical procedures',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold text-slate-900">Whom We Serve</h4>
            <ul className="space-y-1.5">
              {[
                'Cancer patients needing emotional, social, and financial support.',
                'Families and caregivers coping with stress and caregiving responsibilities.',
                'Community partners and NGOs collaborating in welfare initiatives.',
                'Hospital staff and trainees learning about psychosocial oncology.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold text-slate-900">Objectives</h4>
            <ul className="space-y-1.5">
              {[
                'Provide counseling and emotional support.',
                'Assist with financial guidance and aid facilitation.',
                'Conduct community outreach and awareness programs.',
                'Collaborate with NGOs for rehabilitation and welfare initiatives.',
                'Promote training and research in medico‑social oncology.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold text-slate-900">Key Features</h4>
            <ul className="space-y-1.5">
              {[
                'Dedicated counseling services for patients and caregivers.',
                'Financial aid facilitation through schemes, NGOs, and CSR support.',
                'Community outreach programs for awareness and prevention.',
                'Support groups and workshops to empower families.',
                'Training sessions for staff and students.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-2 border-t border-slate-200 pt-4">
          <h4 className="font-semibold text-slate-900">Significance</h4>
          <p>
            The Medico Social Work Department embodies the hospital’s belief that quality cancer care
            is not only about medical excellence but also about human connection. By addressing the
            social, emotional, and financial dimensions of cancer, the department ensures care that
            is complete, compassionate, and responsible.
          </p>
          <p>
            For 25 years, this department has stood as a testament to the Institute’s mission: to
            give patients the best science, the best care, and the best hope.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 'fb-services',
    title: 'F & B Services',
    content: (
      <p>
        We have 24×7 F &amp; B service for the patients under the guidance of our senior dieticians
        the diet for the patient is prepared. We also provide continental food for patient attendants
        at cost.
      </p>
    ),
  },
  {
    id: 'dormitory',
    title: 'Dormitory',
    content: (
      <p>
        Dormitory is meant for the poorest of the poor who is charged at Rs 12/- per day and
        several philanthropic organizations provide food free of cost to patients and their
        attendants.
      </p>
    ),
  },
  {
    id: 'ambulance',
    title: 'Ambulance',
    content: (
      <div className="space-y-2">
        <p>
          Ambulance is outsourced, it is ensured to be available whenever required. In emergency
          please contact:
        </p>
        <p className="font-medium text-slate-800">
          RED Ambulance:{' '}
          <a href="tel:1800121911911" className="text-[#9B56B7] hover:underline">
            1800121911911
          </a>
        </p>
        <p className="font-medium text-slate-800">
          Hospital Emergency:{' '}
          <a href="tel:04023542344" className="text-[#9B56B7] hover:underline">
            040 2354 2344
          </a>{' '}
          /{' '}
          <a href="tel:04023551235" className="text-[#9B56B7] hover:underline">
            040 2355 1235
          </a>{' '}
          (Ext: 2360)
        </p>
      </div>
    ),
  },
  {
    id: 'quality-assurance',
    title: 'Quality Assurance',
    content: (
      <div className="space-y-4">
        <p>
          BIACH &amp; RI has set up standards among trust hospitals by achieving various
          accreditations for its hospital:
        </p>
        <div className="space-y-1.5">
          <h4 className="font-semibold text-slate-900">NABH Accreditation</h4>
          <p>
            National Accreditation Board for Hospitals &amp; Healthcare Providers (NABH) is a
            constituent board of Quality Council of India, set up to establish and operate
            accreditation programmes for healthcare organizations. The board is structured to cater to
            the much desired needs of the consumers and to set benchmarks for progress of health
            industry. BIACH &amp; RI is accredited with NABH.
          </p>
        </div>
        <div className="space-y-1.5">
          <h4 className="font-semibold text-slate-900">NABL Accreditation</h4>
          <p>
            BIACH &amp; RI is assessed &amp; accredited in accordance with the Standard ISO 15189 :
            2012 “Medical Laboratories – particular requirements for Quality &amp; Competence” for
            its facilities in the field of Medical Testing.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 'administration',
    title: 'Administration',
    content: (
      <div className="space-y-2">
        <p>
          BIACH &amp; RI general administration comprises of various departments which in turn
          function for the smooth functioning of the hospital.
        </p>
        <p>
          The departments include Security, Housekeeping, Maintenance, Materials and central stores,
          Finance, Media, Marketing, Billing &amp; Human resources, etc.
        </p>
      </div>
    ),
  },
  {
    id: 'we-also-have',
    title: 'We also have',
    content: (
      <div className="space-y-3">
        <p className="font-medium text-slate-800">
          We also have two ATM machines for your convenience:
        </p>
        <ul className="space-y-2">
          {[
            'Inside the hospital: Near the OP Pharmacy, close to the Communication Department, Block 2.',
            'Outside the hospital: Near the Exit Gate, beside Union Bank.',
            'Laundry (In-house) with best equipment is installed.',
            'Sewage Treatment Plants (STP) is installed in the hospital premises for uninterrupted supply.',
            '33 KV Transformer is installed in the hospital premises for uninterrupted electricity supply.',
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
];

const CANCER_SCREENING_INITIATIVES = [
  'Early Detection Programs through systematic screening and expert evaluation',
  'Health Education & Counselling to promote cancer risk reduction',
  'Digital Risk Assessment tools for identifying high-risk individuals',
  'Community Outreach & Awareness programs in collaboration with various organizations',
  'HPV Vaccination Drives aimed at preventing cervical cancer among adolescent girls and young women',
];

function CancerScreeningSection() {
  return (
    <div className="space-y-8 pt-2">
      <img
        src="/images/patient-care/mobile-screening-unit.jpg"
        alt="Basavatarakam Cancer Prevention Center Mobile Cancer Screening Unit"
        className="w-full h-auto block rounded-none"
      />

      <div className="rounded-none border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
          Basavatarakam Cancer Prevention Center
        </h2>

        <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-600">
          <p>
            The Cancer Prevention Center at Basavatarakam Indo-American Cancer Hospital &amp;
            Research Institute is committed to the vision of a cancer-free society through
            prevention, early detection, and community empowerment.
          </p>
          <p>
            For over 25 years, the center has been a pioneer in community-based cancer screening and
            awareness programs, reaching people across Telangana, Andhra Pradesh, Karnataka, and
            Maharashtra.
          </p>
          <p>
            With the support of two state-of-the-art Mobile Cancer Screening Units, equipped with
            Mammogram, Ultrasound, Digital X-ray, we have successfully conducted more than 1,600
            cancer screening camps, providing free screening and consultations to over 2.5 lakh
            individuals.
          </p>
        </div>

        <div className="border-t border-slate-200 pt-5 space-y-3">
          <h3 className="text-base sm:text-lg font-semibold text-slate-900">
            Our comprehensive cancer prevention initiatives include:
          </h3>
          <ul className="space-y-2.5 text-sm sm:text-base text-slate-600">
            {CANCER_SCREENING_INITIATIVES.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="border-t border-slate-200 pt-5 text-sm sm:text-base leading-relaxed text-slate-600">
          Through a blend of technology, compassion, and public health expertise, we strive to make
          preventive oncology accessible, data-driven, and impactful, ensuring healthier communities
          across the region.
        </p>
      </div>
    </div>
  );
}

const PSG_TEAM = [
  'Psychiatrist',
  'Nutritionist',
  'Physiotherapist',
  'Social Worker',
  'Doctors/Nursing staff from Medical Oncology, Surgical Oncology, Radiation Oncology departments',
];

const ADDLIFE_FACILITIES = [
  'Trance Zone, Yoga & Meditation',
  'Fitness Zone – Cardio Zone, Strength Zone, Power Zone, Aerobics & Tranze Zone',
  'Spa: Steam, Jacuzzi',
  'Weight Management: Weight loss & weight gain',
  'Naturopathy',
  'Ayurveda',
  'Physiotherapy',
  'Diet Counseling',
  'Psychological Counseling',
];

function PatientSupportClinicSection() {
  return (
    <div className="space-y-6 pt-2">
      {/* Patient Support & Rehabilitation Clinic */}
      <div className="rounded-none border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
          Patient Support &amp; Rehabilitation Clinic
        </h2>

        <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-600">
          <p>
            The Diagnosis of CANCER brings about a lot of changes in one’s life. Bodily changes may
            take place, outlook on various things in life may change. The way one looks at the
            future and his responsibilities as well as family dynamics are also likely to change. In
            addition, treatment modalities be it Surgery, Radiotherapy or Chemotherapy may also
            bring about changes in one’s body.
          </p>
          <p>
            Needless to say, this would be a difficult time for most patients and their families. It
            is not uncommon to be depressed or anxious (studies estimate that 40–60% of patients get
            depressed during the course of their illness). Research also indicates that the outcome
            of illness would improve if depression is detected and adequately treated.
          </p>
          <p>
            Treatment would not necessarily mean being on medication. Sometimes lending a listening
            ear or counseling regarding the illness and adverse effects of treatment also helps.
          </p>
        </div>

        <div className="border-t border-slate-200 pt-5 space-y-3">
          <p className="text-sm sm:text-base font-medium text-slate-800">
            To address such issues, a ‘Patient Support Group’ has been started with a
            multi-disciplinary team comprising of:
          </p>
          <ul className="space-y-2 text-sm sm:text-base text-slate-600">
            {PSG_TEAM.map((member) => (
              <li key={member} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                <span>{member}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 border-t border-slate-200 pt-5 text-sm sm:text-base leading-relaxed text-slate-600">
          <p>
            This service is available to the patients at no additional cost to him. The team would
            liaise with the concerned clinicians should they wish to advocate any medication or
            suggestions.
          </p>
          <p className="font-medium text-slate-800">
            The PSG office Clinic is located in the Radiotherapy Block (Block-2) and would function
            on all working days and walk-ins are accepted.
          </p>
        </div>

        <div className="pt-1">
          <a
            href="http://phpstack-36912-78565-215917.cloudwaysapps.com/wp-content/uploads/2017/02/Pateint-Support-Service-Brochure.compressed.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-none bg-[#9B56B7] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#8342A0]"
          >
            <Download className="h-4 w-4 shrink-0" />
            Download Brochure
          </a>
        </div>
      </div>

      {/* Addlife */}
      <div className="rounded-none border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-4">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
            Addlife
          </h2>
          <img
            src="/images/addlife-logo.png"
            alt="Addlife Logo"
            className="h-14 sm:h-16 w-auto object-contain"
          />
        </div>

        <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-600">
          <p>
            ADDLIFE is not just another run off the mill fitness centre you come across; we focus on
            holistic approach to health &amp; help you achieve perfect harmony between mind and body
            to cope with the sustained daily pressure of the competitive world in an effective
            manner.
          </p>
          <p>
            Our dedicated outlet Prakruthi, a crown jewel in our stable of offerings, disseminates
            medical treatment based on Nature cure. An excellent world class state-of-the-art
            facility set on a sprawling 10,000 sft in the midst of scenic &amp; lush green up market
            area Banjara Hills. Its proximity to KBR National Park makes it an ideal to clinch a
            prominent place among the prominent Nature Cure Centres in India.
          </p>
          <p>
            Its exotic ambience &amp; top class facilities such as Circular Jet, Spinal Water Jets
            and Underwater massages, well equipped Nutrition Lab, Demonstration Kitchen and
            well-stocked Nature stores are of international standards.
          </p>
        </div>

        <div className="border-t border-slate-200 pt-5 space-y-3">
          <h3 className="text-base sm:text-lg font-semibold text-slate-900">
            We provide you the best of facilities
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-sm sm:text-base text-slate-600">
            {ADDLIFE_FACILITIES.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function KnowMoreAboutCancerSection() {
  return (
    <div className="pt-2">
      <div className="rounded-none border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
          About Cancer
        </h2>

        <p className="text-sm sm:text-base leading-relaxed text-slate-600">
          JASCAP attempts to impart up-to-date and accurate information on cancer and its management
          to individuals afflicted with cancer, as well as their caregivers, with the intention that
          cancer awareness will widen the horizons of cancer prevention, diagnosis and treatment.
          For this reason, we manage a bookstall from Tata Memorial Hospital, where books and
          factsheets relating to different types of cancer and its management are distributed at a
          nominal price. The books are available in various Indian languages such as Hindi, Marathi,
          Kannada, Gujarati, Bengali, Tamil and Malayalam, and in English. JASCAP also provides
          audio-visual CDs and DVDs to the interested parties.
        </p>

        <div className="pt-1 flex flex-wrap items-center gap-3 text-sm sm:text-base text-slate-700">
          <span className="font-medium">For More Information</span>
          <a
            href="http://jascap.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-none bg-[#9B56B7] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#8342A0]"
          >
            Click Here…
            <ExternalLink className="h-4 w-4 shrink-0" />
          </a>
        </div>
      </div>
    </div>
  );
}

const PREVENTION_HIGHLIGHTS = [
  'Community awareness and educational programs',
  'Cancer screening camps for early detection',
  'Guidance on preventive healthcare and lifestyle choices',
  'Counselling and support for individuals and families',
  'HPV vaccination awareness and support',
];

const TUMOR_TERMS = [
  { term: 'Benign Tumors', meaning: 'Non-cancerous' },
  { term: 'Malignant Tumors', meaning: 'Cancerous and spreading' },
  { term: 'Metastasis', meaning: 'Spread of cancer' },
];

const COMMON_CANCER_ROWS = [
  { men: 'Lung Cancer', women: 'Breast Cancer' },
  { men: 'Prostate Cancer', women: 'Cervical Cancer' },
  { men: 'Colorectal Cancer', women: 'Ovarian Cancer' },
  { men: 'Oral Cancer', women: 'Uterine Cancer' },
  { men: 'Liver Cancer', women: 'Vaginal Cancer' },
];

const WHY_PREVENTION_ITEMS = [
  { title: 'Early Detection', desc: 'Finding cancer early improves survival rates.' },
  { title: 'Lower Treatment Costs', desc: 'Preventive care is less expensive than advanced treatment.' },
  { title: 'Healthy Life', desc: 'Prevention improves quality of life and wellbeing.' },
  { title: 'Awareness Saves Lives', desc: 'Education encourages timely screenings and action.' },
];

const PREVENTION_SERVICES = [
  { title: 'HPV Vaccination', desc: 'Protection against HPV related cancers.' },
  { title: 'PAP Smear Tests', desc: 'Early cervical cancer screening.' },
  { title: 'Mammography', desc: 'Breast cancer screening and awareness.' },
  { title: 'Health Checkups', desc: 'Full body preventive health assessment.' },
  { title: 'Diagnostic Imaging', desc: 'X-ray, Ultrasound, Neck & Pelvis scans.' },
  { title: 'Health Mithra App', desc: 'Digital health assessment support.' },
];

const MOBILE_SCREENING_FEATURES = [
  'Fully equipped mobile cancer screening unit',
  'Advanced mammography, ultrasound and X-ray',
  'Services for rural and remote areas',
  'Easy and affordable healthcare access',
  'Doorstep screening services',
];

const PREVENTION_FAQS = [
  {
    num: '01',
    q: 'Who should get cancer screening done?',
    a: 'Anyone above 30 years especially women and individuals with family history or risk factors.',
  },
  {
    num: '02',
    q: 'What is a PAP smear test?',
    a: 'It detects early cervical changes that may lead to cancer.',
  },
  {
    num: '03',
    q: 'Is mammography painful?',
    a: 'Mammography may cause slight discomfort but it is quick and safe.',
  },
  {
    num: '04',
    q: 'Is cancer preventable?',
    a: 'Many cancers can be reduced through healthy lifestyle and regular screening.',
  },
];

function PatientCarePreventionCommon() {
  return (
    <div className="border-t border-slate-200 pt-10 space-y-10">
      {/* About Our Prevention Center & What is Cancer */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-none border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
            About Our Prevention Center
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-slate-600">
            Our Prevention Centre is dedicated to reducing the burden of cancer through early
            detection, education, and community outreach. With a special focus on women’s health, we
            work to raise awareness about preventable and treatable cancers including oral, breast,
            cervical, and ovarian cancers.
          </p>
          <p className="text-sm sm:text-base font-medium text-slate-800">
            We believe knowledge and timely action save lives.
          </p>
          <ul className="space-y-2 text-sm sm:text-base text-slate-600">
            {PREVENTION_HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-none border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
              What is Cancer?
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              Cancer is a disease in which some of the body’s cells grow uncontrollably and spread
              to other parts of the body. Abnormal cells continue multiplying and may form tumors.
            </p>
          </div>

          <div className="space-y-2.5 pt-1">
            {TUMOR_TERMS.map((item) => (
              <div
                key={item.term}
                className="rounded-none border border-slate-200 bg-white px-4 py-3 flex flex-wrap items-baseline justify-between gap-2"
              >
                <span className="text-sm sm:text-base font-semibold text-slate-900">
                  {item.term}
                </span>
                <span className="text-xs sm:text-sm text-slate-600">{item.meaning}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Common Types of Cancer Table */}
      <div className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
          Common Types of Cancer
        </h2>
        <div className="overflow-x-auto border border-slate-200">
          <table className="w-full text-left text-sm sm:text-base">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-700">
                <th className="px-5 py-3.5 w-1/2">Common Cancers in Men</th>
                <th className="px-5 py-3.5 w-1/2">Common Cancers in Women</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white text-slate-700">
              {COMMON_CANCER_ROWS.map((row) => (
                <tr key={row.men}>
                  <td className="px-5 py-3 font-medium">{row.men}</td>
                  <td className="px-5 py-3 font-medium">{row.women}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Why Cancer Prevention Matters? */}
      <div className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
          Why Cancer Prevention Matters?
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_PREVENTION_ITEMS.map((item) => (
            <div
              key={item.title}
              className="rounded-none border border-slate-200 bg-white p-5 space-y-2"
            >
              <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Our Services & Mobile Screening Services */}
      <div className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
          Our Services
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PREVENTION_SERVICES.map((service) => (
            <div
              key={service.title}
              className="rounded-none border border-slate-200 bg-white p-5 space-y-1.5"
            >
              <h3 className="text-base font-semibold text-slate-900">{service.title}</h3>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600">{service.desc}</p>
            </div>
          ))}
        </div>

        <div className="rounded-none border border-slate-200 bg-white p-6 sm:p-8 space-y-3">
          <h3 className="text-base sm:text-lg font-semibold text-slate-900">
            Mobile Screening Services
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-sm sm:text-base text-slate-600">
            {MOBILE_SCREENING_FEATURES.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Frequently Asked Questions */}
      <div className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
          Frequently Asked Questions
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {PREVENTION_FAQS.map((faq) => (
            <div
              key={faq.num}
              className="rounded-none border border-slate-200 bg-white p-5 space-y-2"
            >
              <h3 className="text-sm sm:text-base font-semibold text-slate-900">
                <span className="font-sharp-num text-slate-500 mr-2">{faq.num}.</span>
                {faq.q}
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Us */}
      <div className="rounded-none border border-slate-200 bg-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-semibold text-slate-900">Contact Us</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Cancer Prevention Center Helpline &amp; Appointments
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm sm:text-base font-semibold">
          <a
            href="tel:9059477070"
            className="inline-flex items-center gap-2 font-sharp-num text-[#9B56B7] hover:underline"
          >
            <PhoneCall className="h-4 w-4 shrink-0" />
            9059477070
          </a>
          <a
            href="mailto:cancerprevention@basavatarakam.com"
            className="inline-flex items-center gap-2 text-[#9B56B7] hover:underline"
          >
            <Mail className="h-4 w-4 shrink-0" />
            cancerprevention@basavatarakam.com
          </a>
        </div>
      </div>
    </div>
  );
}

export function PatientCarePage() {
  const [activeTabId, setActiveTabId] = useState<string>(PATIENT_CARE_TABS[0].id);

  const activeTab =
    PATIENT_CARE_TABS.find((t) => t.id === activeTabId) ?? PATIENT_CARE_TABS[0];

  const accordionByTab: Record<string, AccordionSectionItem[]> = {
    'in-patient-process': IN_PATIENT_ITEMS,
    'supportive-services': SUPPORTIVE_SERVICES_ITEMS,
  };
  const activeAccordionItems = accordionByTab[activeTabId];

  return (
    <div className="w-full bg-white text-slate-900">
      <section className="w-full bg-white pt-6 pb-14 sm:pt-8 sm:pb-20" aria-label="Patient Care">
        <div className="w-full px-4 sm:px-8 lg:px-12 space-y-6">
          {/* Header */}
          <div className="border-b border-slate-200 pb-4 space-y-1">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#9B56B7]">
              Patient Care
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
              {activeTab.label}
            </h1>
          </div>

          {/* 5 Sharp Patient Care Navigation Tabs */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Patient Care Sections">
            {PATIENT_CARE_TABS.map((tab) => {
              const isActive = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`rounded-none border px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[#9B56B7] bg-[#9B56B7] text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-[#9B56B7] hover:text-[#9B56B7]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Active Section Body */}
          {activeAccordionItems ? (
            <DepartmentAccordion key={activeTabId} items={activeAccordionItems} />
          ) : activeTabId === 'cancer-screening' ? (
            <CancerScreeningSection />
          ) : activeTabId === 'patient-support-clinic' ? (
            <PatientSupportClinicSection />
          ) : (
            <KnowMoreAboutCancerSection />
          )}

          {/* Common Prevention & Awareness Section Across Patient Care Tabs */}
          <PatientCarePreventionCommon />
        </div>
      </section>
    </div>
  );
}
