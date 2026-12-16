import { DepartmentAccordion, type AccordionSectionItem } from './DepartmentAccordion';

const BMT_SECTIONS: AccordionSectionItem[] = [
  {
    id: 'indications',
    title: 'Indications',
    content: (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-3">
          <h4 className="text-sm sm:text-base font-semibold text-slate-900">
            Autologous Transplant{' '}
            <span className="font-normal text-slate-500">
              (Stem Cells collected from one’s own body)
            </span>
          </h4>
          <ul className="space-y-2 text-sm text-slate-600">
            {[
              'Hodgkin’s & Non-Hodgkin’s Lymphoma: For relapsed / refractory cases, it is standard therapy and in most such cases, it is the only curative option.',
              'Myeloma: Although not curative, it is standard treatment as a part of initial therapy, as it prolongs survival substantially.',
              'Leukemia: Acute Myeloid Leukemia as part of consolidation therapy, to increase the chance of cure in this disease.',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm sm:text-base font-semibold text-slate-900">
            Allogeneic Transplant{' '}
            <span className="font-normal text-slate-500">
              (Stem Cells collected from someone else’s body)
            </span>
          </h4>
          <ul className="space-y-2 text-sm text-slate-600">
            {[
              'Several other genetic disorders, especially with single gene defects',
              'Aplastic Anemia',
              'Chronic Myeloid Leukemia',
              'High-Risk AML & Relapsed AML',
              'Relapsed ALL (Acute Lymphocytic Leukemia)',
              'As an option in several advanced or refractory hematological malignancies e.g. follicular lymphoma, CLL, myeloma, etc.',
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
    id: 'objective',
    title: 'Objective',
    content: (
      <div className="space-y-3">
        <p className="font-medium text-slate-800">The procedure serves mainly 3 purposes:</p>
        <ul className="space-y-2.5 text-sm sm:text-base text-slate-600">
          {[
            'Replacing a missing gene e.g. in Thalassemia, Sickle cell disease and many genetic disorders. These are diseases where the person is otherwise normal, except for one missing gene, and replacing that gene is curative.',
            'Allows the use of high doses of anticancer therapies, which may lead to loss of bone marrow. Without stem cells support, marrow will recover only after a long time, resulting in a high complication rate from infections or bleeding. Infused stem cells provide early recovery of blood cells. It considerably lowers the risk of low blood counts due to marrow suppression. Thus it is one form of “Supportive Therapy” and not a treatment of cancer by itself. This is the case in Autologous (self) transplants and in the majority of Allogeneic transplants.',
            'Some “Graft versus Disease activity”, more commonly known as “Graft v Leukemia effect” in Allogeneic transplant, especially evident in chronic myeloid leukemia.',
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
    id: 'sources',
    title: 'Sources',
    content: (
      <ul className="space-y-2.5 text-sm sm:text-base text-slate-600">
        {[
          'Sources of Hematopoietic Stem Cells: Bone Marrow is the tissue that is found inside our bones. It is a spongy texture and is rich in stem cells. Bone marrow is collected from the iliac crest (hip bone) in the operating room.',
          'Peripheral blood stem cells (PBSC): Stem cells are collected from the circulating bloodstream using a process called apheresis.',
          'Umbilical Cord Blood: The cord of newborn babies is a rich source of stem cells.',
        ].map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: 'process',
    title: 'Process',
    content: (
      <div className="space-y-4">
        <h4 className="text-sm sm:text-base font-semibold text-slate-900">What are Stem Cells?</h4>
        <p>
          Blood cells grow in the same way as other human cells. They develop in the bone marrow
          from a parent cell known as “stem cell”. These stem cells begin to divide and mature until
          they are fully developed, forming all the different types of blood cells: white cells,
          platelets and red blood cells. Stem cells are usually found inside the bone marrow spaces
          of large bones, however, they can also travel from bone to bone to others by way of the
          blood system. A very small percentage of the white blood cells circulating through our
          veins are stem cells.
        </p>
        <p>
          There is no surgery involved in Transplant, for the patient or donor. It is a very safe
          procedure for a donor. Nothing is lost permanently in the body e.g. as in a kidney
          Transplant. Stem cells regenerate in a few days. For the same reason, there are over 1
          crore (10 million) volunteer donors for stem cell transplants in the USA. Stem Cells are
          infused into the patient through a live Blood Transfusion.
        </p>
      </div>
    ),
  },
  {
    id: 'types',
    title: 'Types',
    content: (
      <div className="space-y-4">
        <p>
          The Stem Cells can be collected from the patient’s own body or can be harvested from
          another person. This other person is known as a donor.
        </p>

        <div className="space-y-1.5">
          <h4 className="text-sm sm:text-base font-semibold text-slate-900">
            Autologous transplant
          </h4>
          <p>
            Stem cells are taken from the patient either by bone marrow harvest or apheresis
            (peripheral blood stem cells) and then given back to the patient after conditioning
            treatment.
          </p>
        </div>

        <div className="space-y-2.5">
          <h4 className="text-sm sm:text-base font-semibold text-slate-900">
            Allogeneic transplant
          </h4>
          <p>
            The donor has the same HLA type as the patient. Stem cells are taken either by bone
            marrow harvest or apheresis (peripheral blood stem cells) from an HLA matched donor,
            usually a brother or sister. Other donors for allogeneic bone marrow transplants include
            the following:
          </p>
          <ul className="space-y-2 text-sm text-slate-600">
            {[
              'An identical twin – A syngeneic transplant is an allogeneic transplant from an identical twin. Identical twins are considered a complete genetic match for a transplant.',
              'Unrelated transplants (UBMT or MUD, for matched unrelated donor) – The HLA matched stem cells are from an unrelated donor, usually found through the national registries.',
              'Umbilical Cord Blood transplant – Stem cells are taken from an umbilical cord immediately after delivery of an infant. The stem cells are tested, typed, counted and frozen until they are ready to be transplanted.',
              'Stem cell transplant is an exciting area of medicine. It is a well-established treatment for several cancers and diseases of blood for the past few decades.',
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
    id: 'steps',
    title: 'Steps',
    content: (
      <div className="space-y-3">
        <p className="font-medium text-slate-800">
          There are three main steps in the transplantation process.
        </p>
        <ul className="space-y-2.5 text-sm sm:text-base text-slate-600">
          {[
            'The first step is the collection of the bone marrow or stem cells (the harvest) from the donor. We now know that the umbilical cord blood is also a rich source of stem cells.',
            'The second step is to completely destroy the existing bone marrow and thereby help the patient receive the new stem cells.',
            'The third step is to infuse the bone marrow or the stem cells through the intravenous route, like a blood transfusion. There may be no signs of a new bone marrow growing for two to three weeks, and occasionally it may be a few months before the new bone marrow produces all the components of the blood adequately.',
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
    id: 'preparing-for-bmt',
    title: 'Preparing for BMT',
    content: (
      <div className="space-y-4">
        <p>
          Having a transplant can be very demanding, physically and emotionally. It may help if
          patients can talk about their fears and concerns.
        </p>
        <p>
          It is important to understand why one is having the transplant and what the actual
          processes will be so that the patient can make practical arrangements and also prepare
          himself or herself mentally. It is a good idea to discuss the entire process with the
          doctors and nurses involved before the patient goes into the hospital.
        </p>
        <div className="space-y-2.5">
          <h4 className="text-sm sm:text-base font-semibold text-slate-900">
            Here are some questions one may like to ask:
          </h4>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-slate-600">
            {[
              'What are the benefits of the treatment?',
              'What are the risks of the treatment?',
              'How will the transplant affect the way I live?',
              'Will I be able to have children after a transplant?',
              'How long will it be before I can start leading a normal life again?',
              'What are the other treatments available to me?',
              'Can one predict how the disease will progress?',
              'Who can visit me?',
              'Will my treatment make me feel too unwell to see people?',
              'Is there a television in the room?',
              'Is there a telephone link in the room?',
              'Can I bring in my own clothes?',
              'What do you suggest that I bring to the hospital to make my stay more comfortable?',
              'Where can the attendees stay?',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <p>
          Being fully informed and prepared will help to make the transplant process easier for the
          patient and the family.
        </p>
      </div>
    ),
  },
  {
    id: 'faqs',
    title: 'FAQs',
    content: (
      <div className="space-y-5">
        <div className="space-y-2">
          <h4 className="text-sm sm:text-base font-semibold text-slate-900">
            Who can be a donor for an Allogeneic transplant?
          </h4>
          <p>
            Matching bone marrow is done by blood tests alone. It is not necessary to test the
            donor’s bone marrow at this stage.
          </p>
          <p>
            It is usual to start by testing the brothers and sisters, as they are likely to provide
            the best match; parents are not usually good matches.
          </p>
          <p>
            The donor should be in good health. He or she will be given a thorough medical checkup
            to make sure that there will be no risk to his or her own health from the procedure.
          </p>
        </div>

        <div className="space-y-2">
          <h4 className="text-sm sm:text-base font-semibold text-slate-900">
            Collecting bone marrow
          </h4>
          <p>
            About a week or two before the bone marrow harvest is done, the patient (or the donor,
            for an Allogeneic transplantation) may have 1 to 2 units of blood withdrawn. This will
            be given back during the bone marrow harvest.
          </p>
          <p>
            The harvest itself is carried out under general anesthesia, so one will feel nothing.
            It involves the removal of some marrow from inside the bones at the back and front of
            the pelvis (the hip bones).
          </p>
          <p>
            The patient or donor will have to stay in the hospital overnight to recover fully from
            the general anesthesia. Usually, it feels sore for a few days and mild painkillers may
            be required. These will be administered by nurses or doctors.
          </p>
        </div>

        <div className="space-y-2">
          <h4 className="text-sm sm:text-base font-semibold text-slate-900">
            How are the stem cells collected?
          </h4>
          <p>
            Stem cell harvesting is done following a course of daily injections of a growth factor.
            This procedure takes about 3 hours. The patient will be made to lie down on a couch and
            a transfusion will be put into the vein of each arm. Blood will be collected from one
            arm, into a machine called a centrifuge, which spins it to separate out the stem cells.
            These are collected, and the remaining blood is returned through the IV in the other
            arm. The stem cells can even be frozen.
          </p>
        </div>

        <div className="space-y-2">
          <h4 className="text-sm sm:text-base font-semibold text-slate-900">
            What is Umbilical Cord Blood Transplantation?
          </h4>
          <p>
            Many children and young adults with serious blood diseases such as leukaemia, need a
            bone marrow transplantation to give them a chance to live. Unfortunately, a marrow donor
            cannot always be found. Sometimes searching for a donor takes so long that the patient
            dies before a compatible donor is available.
          </p>
          <p>
            However, now a new source of blood-forming stem cells has been found – Umbilical Cord
            Blood.
          </p>
          <p>
            This is the blood that is left behind in the placenta and the umbilical cord after the
            delivery of a baby. Cord blood is rich in stem cells and can be used instead of bone
            marrow for transplantation.
          </p>
          <p>
            The stem cell in the cord blood is of high quality and very potent in producing blood
            cells. Cord blood transplants appear to cause less serious immunological side effects.
            The ‘matching’ between donor and recipient appears to be less critical. This means that
            the chance of finding suitable cord blood for transplantation is much greater than that
            of bone marrow.
          </p>
        </div>
      </div>
    ),
  },
];

export function BmtServicesAccordion() {
  return <DepartmentAccordion items={BMT_SECTIONS} />;
}
