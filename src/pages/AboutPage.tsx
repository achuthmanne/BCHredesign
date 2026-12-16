import { useEffect, useState, type ReactNode } from 'react';
import { ChevronDown, Eye, Target, X } from 'lucide-react';

const ACCREDITATIONS = [
  'National Accreditation Board for Hospitals & Health Care – NABH',
  'National Accreditation Board for Testing and Calibration Laboratories – NABL',
  'ESMO Designated Centre of Integrated Oncology and Palliative Care',
];

const QUALITY_COMMITMENTS = [
  'Continuous improvement of its Service',
  'Quality and Safety Management System throughout the Organization',
  'Increase the quality of life by offering the best diagnosis and treatment services for patients',
  'Quality treatment and care to all sections of the community on evidence-based medicine',
  'Developing a qualified workforce by increasing the knowledge and abilities of employees and ensure that they deliver patient-friendly services to all sections of the community',
];

const PATIENT_NEEDS = [
  'Quality outcomes',
  'Comprehensive care',
  'Compassionate',
  'Culturally sensitive',
  'Respectful',
  'Reliable',
  'Accessible',
  'Affordable',
];

const QUALITY_INNOVATIONS = [
  'Research and Development',
  'Collaborative teamwork',
  'Empowered and satisfied staff',
];

interface Trustee {
  id: string;
  name: string;
  role?: string;
  image?: string;
  bio?: string[];
  customContent?: ReactNode;
}

const INTERNATIONAL_ADVISORS = [
  {
    institution: 'Memorial Sloan-Kettering Cancer Center (USA)',
    members: [
      'Jatin Shah, M.D.',
      'Manjit Bains, M.D.',
      'Promod Sogani, M.D.',
      'William Hoskins, M.D.',
      'Ashok Shaha, M.D.',
      'Beryl McCormick, M.D.',
    ],
  },
  {
    institution: 'New York Presbyterian Hospital-Weill Cornell Medical Center (USA)',
    members: [
      'Mark Pasmantier, M.D.',
      'Morton Coleman, M.D.',
      'Thomas Caputo, M.D.',
      'Jeffrey Milsom, M.D.',
      'Himanshu Nagar, M.D.',
      'Parul Shukla, M.D.',
      'Manish A. Shah, M.D.',
    ],
  },
  {
    institution: 'Harvard Medical School (USA)',
    members: ['Jay Loeffler, M.D.'],
  },
  {
    institution: 'Washington University Medical School (USA)',
    members: ['Carlos Perez, M.D.'],
  },
  {
    institution: 'Christie Hospital (UK)',
    members: ['G. Hanumantha Rao, M.D.'],
  },
  {
    institution: 'University College London (UK)',
    members: ['Jayant Vaidya, M.D.'],
  },
  {
    institution: 'Flushing Hospital Medical Center (USA)',
    members: ['Mandava Nageswar Rao, M.D.'],
  },
];

const TRUSTEES: Trustee[] = [
  {
    id: 'balakrishna',
    name: 'Sri Nandamuri Balakrishna',
    role: 'Managing Trustee and Chairman',
    image: '/images/trustee-balakrishna.jpg',
    bio: [
      'Sri Nandamuri Balakrishna, popularly known as Balayya and NBK, is a renowned cine artist in South Indian cinema. As the son of the late Sri Nandamuri Taraka Rama Rao, the legendary former Chief Minister of Andhra Pradesh, Balakrishna carries forward a legacy that has captivated countless fans and admirers.',
      'From an early age, Balakrishna embraced his passion for acting, showcasing his talent in numerous films throughout his illustrious career. However, his involvement extends beyond the silver screen, as he actively participates in various philanthropic and social organizations.',
      'Assuming the role of Chairman of the Trust Board, Balakrishna is committed to realizing his parents’ vision of establishing a world-class cancer facility that offers affordable care to all cancer patients. His dedication to this noble cause drives his unwavering pursuit of excellence.',
      'Furthermore, Balakrishna has successfully entered the world of politics. He was elected to the Legislative Assembly of Andhra Pradesh in 2014, 2019, and 2024. His strong desire to help the people and bring about positive changes in society is clearly reflected in his ongoing involvement in public service.',
      'With his multifaceted achievements and unwavering commitment, Sri Nandamuri Balakrishna embodies the spirit of compassion, artistry, and leadership. As Chairman, he spearheads our mission to provide exceptional cancer care, ensuring that the vision of a world-class cancer facility becomes a reality for all those in need.',
    ],
  },
  {
    id: 'dattatreyudu-nori',
    name: 'Dr. Dattatreyudu Nori',
    role: 'Member, Trust Board',
    image: '/images/trustee-dattatreyudu-nori.jpg',
    bio: [
      'Dr. Nori is a non-resident Indian and internationally renowned Oncologist. He is presently the Chairman, Dept of Radiation Oncology. The New York Presbyterian Hospital, the Joan and Sanford Weill Medical College and Graduate School of Medical Sciences of Cornell University, The New York Hospital Medical Centre of Queens Westchester Square Medical Centre. The Institute received immense benefit from his expertise in cancer management. Patients look forward to his yearly visits to this Institute to benefit from his experience and expertise.',
      'He is recently awarded Padmashri, the highest civilian award from the government of India for his remarkable services in the field of Oncology.',
    ],
  },
  {
    id: 'jsr-prasad',
    name: 'Sri J.S.R Prasad',
    role: 'Treasurer, Trust Board',
    image: '/images/trustee-jsr-prasad.png',
    bio: [
      'Sri J. Siva Rama Prasad a Chartered Accountant by profession with 20 years of experience has been the Director of Kakatiya Cement & Sugar Industries Limited and is a Director in several business enterprises. With his vast administrative and financial experiences, he is guiding the Institute in financial planning and administrative matters.',
    ],
  },
  {
    id: 'dasaratha-rami-reddy',
    name: 'Dr. Gaddam Dasaratha Rami Reddy',
    role: 'Member, Trust Board',
    image: '/images/trustee-dasaratha-ramireddy.jpg',
    bio: [
      'Dr. Gaddam Dasaratha Rama Reddy, a pediatrician Cardiologist is a physician who has chosen to specialize in the prevention, diagnosis and treatment of disease and defects of the heart and circulatory system. With his vast experience, he is guiding the hospital to acquire the latest medical knowledge/facilities.',
    ],
  },
  {
    id: 'sribharat',
    name: 'Sri. M. Sribharat',
    role: 'Member, Trust Board',
    image: '/images/trustee-sribharat.jpg',
    bio: [
      'Sribharat holds an undergraduate degree from Purdue University, West Lafayette, in B.S. in Industrial Engineering, Class of 2010. He also completed a joint degree MBA/MA Education, Class of 2016, at Stanford University, Palo Alto, CA, USA.',
      'After returning to India from Stanford in 2016, he established a 3.5MW solar power plant and led the company’s foray into Solar Power generation. He is also diversifying into Hydro energy and Chemical Waste treatment. He is deeply passionate about utilizing his knowledge and skills to develop renewable energy, sustainable growth, and waste management solutions.',
      'In 2024, Sribharat was elected as the Member of Parliament for the 18th Lok Sabha, representing the Visakhapatnam constituency. His election highlights his dedication to public service and his commitment to driving positive change in the community.',
      'Bharat currently serves as a Board Member of TiE Amaravati and as Board Member and Learning Chair of EO Andhra Pradesh. He is an active member of Hyderabad Angels and Andhra Angels, and is an investor in and advisor to a select group of promising startups.',
      'With his vast experience and visionary leadership, Sribharat will be guiding the hospital in new technology endeavors, ensuring we remain at the forefront of medical innovation and continue to provide exceptional care to our patients.',
    ],
  },
  {
    id: 'raghava-polavarapu',
    name: 'Dr. Raghava Rao. Polavarapu',
    role: 'Member, Trust Board',
    image: '/images/trustee-raghava-polavarapu.png',
    bio: [
      'Dr. Raghava Polavarapu practices orthopedic surgery in Brooklyn, New York. Dr. Polavarapu graduated with an MD 45 years ago. Being a senior medical professional with vast experience contributed to the development of the cancer institute.',
    ],
  },
  {
    id: 'nara-brahmani',
    name: 'Smt Nara Brahmani',
    role: 'Member, Trust Board',
    image: '/images/trustee-nara-brahmani.jpg',
    bio: [
      'Mrs Nara Brahmani is the Executive Director of Heritage Foods Ltd, one of the largest and fastest-growing dairy companies in India. At Heritage Foods, Brahmani is focused on strategic resource allocation, digital transformation, business development and marketing initiatives. She strongly believes that milk plays a vital role in bringing nutrition to the nation. Prior to joining Heritage Foods, Brahmani worked at Vertex Venture Management, a Venture Capital subsidiary of Temasek Holdings, as the youngest member of the investment team. She focused on growth equity investments. She also pursued a marketing internship program at Danone, Paris and Danone Baby Nutrition, Schiphol while pursuing her MBA.',
      'Mrs Nara Brahmani holds an MBA degree from Stanford Graduate School of Business and a Bachelors degree in Electrical Engineering from Santa Clara University. While at Stanford, Mrs Nara Brahmani was on the leadership teams of the Marketing and FARM clubs. She graduated Summa cum Laude from SCU in 2009, was on the Dean’s List, was a member of Tau Beta Pi Engineering Honor Society and received the Academic Achievement Award for securing the highest GPA. She also completed an Executive Education program in Digital Marketing Strategies from Kellogg.',
      'Mrs Nara Brahmani was a speaker/panellist at FICCI FLO Hyderabad; National Women’s Congress 2016; Food Fortification & Malnutrition in India discussion conducted by Economic Times, Dupont and A.T.Kearney India in 2016; Responsible Business Forum on Sustainable Development 2016 (Singapore) – Zero Hunger Challenge; Powering Economic Growth Through Cost and Management Accounting conference in Feb 2015 etc. She is also a member of the YPO Hyderabad chapter.',
      'With her vast experience, she will be guiding the hospital in new technology endeavours.',
    ],
  },
  {
    id: 'raavi-s-rao',
    name: 'Raavi S. Rao',
    role: 'Chief Operating Officer (COO)',
    bio: [
      'Raavi S. Rao, Chief Operating Officer.',
    ],
  },
  {
    id: 'ts-rao',
    name: 'Dr. T. Subramanyeshwar Rao (Dr. T. S. Rao)',
    role: 'Medical Director',
    image: '/images/trustee-ts-rao.jpg',
    bio: [
      'Dr. T. Subramanyeshwar Rao, MS (Gen. Surgery), M.Ch. (Surgical Oncology), Medical Director and Head of Surgical Oncology at BIACH & RI, was Professor of Surgical Oncology at MNJ Institute of Oncology and Regional Cancer Centre, Hyderabad before joining BIACH&RI. He has vast experience in cancer surgeries particularly Esophagus and minimally invasive surgeries and is a teacher and speaker much in demand by medical professionals.',
      'Honours & Orations received: Ghatge Memorial Oration – IMA, Hyderabad (2004); NBK Reddy Oration – ASI Nellore; and Dr. Sirish K. Bhansali Oration – ASICON (2014, Ahmedabad).',
      'He organized 20 Live Surgical Operative workshops across the country, has 16 publications in National and International Journals, and was co-investigator in 2 randomized multi-center international trials. He is presently Secretary of Indian Association of Surgeons, President of Ostomy Association of India, Scientific Advisor – Guidelines on Cancer Nutrition, and Member, ICMR Task Force on Cervical Cancer.',
      'He is a keen sportsman and was a national level player of Hockey and state level player in Cricket. He captained Kakatiya University and south zone combined universities Hockey teams during his college days. He has been instrumental in starting M.Ch and DNB courses in Surgical Oncology at MNJ Institute of Oncology and BIACH & RI respectively.',
    ],
  },
  {
    id: 'phani-koteswararao',
    name: 'Dr. Phani Koteswararao',
    role: 'Medical Superintendent',
    image: '/images/trustee-phani-koteswararao.jpg',
    bio: [
      'Dr. Phani Koteswararao has vast experience in the health care sector. He completed his Post Graduate Diploma in Gynecology and Obstetrics (DGO) and Post Graduate Diploma in Laryngology and Otology (DLO) from Rangaraya Medical College, Kakinada, and M.B.B.S. from Andhra Medical College, Visakhapatnam.',
      'He joined as a Civil Assistant Surgeon in Primary Health Care (PHC) Ravikampadu in 1982 and worked for 3 years. As a Civil Assistant Surgeon, he worked at District Hospital, Eluru from 1986 for 12 years, then he was promoted as a Civil Surgeon Specialist in 2001 and worked as Medical Superintendent for 100-bedded Area Hospitals Ramachandrapuram and Tanuku for 5 years 6 months.',
      'In 2006 he was promoted as District Coordinator for Hospital Services and worked as DCHS for 4 years in Rajahmundry, East Godavari District. After that in 2009, he was promoted and posted as a Joint Commissioner at Andhra Pradesh Vaidya Vidhana Parishad (APVVP). He retired as an APVVP Commissioner on 30-06-2012.',
      'After retiring from APVVP, he worked as Chief Medical Auditor at Aarogyasri (AP), Executive Officer (Admin and Planning & Co-ordination), Aarogyasri Health Care Trust, Dr. NTR Vaidyaseva Trust from Nov 2012 to Jan 2016; Medical Superintendent, Orange Hospital from Feb 2016 to Feb 2017; and Medical Administrator, Kamineni Institute of Medical Sciences, L.B. Nagar from Aug 2017 to Sep 2018. Now he is serving as Medical Superintendent at Basavatarakam Indo-American Cancer Hospital & Research Institute, Hyderabad.',
      'Achievements: As District Coordinator for Health Services (DCHS), awarded as the Best DCHS under Andhra Pradesh Vaidya Vidhana Parishad (APVVP). As Superintendent, Area Hospital Tanuku stood first in overall best performance hospitals under Andhra Pradesh Vaidya Vidhana Parishad (APVVP).',
    ],
  },
  {
    id: 'alwar-narayanan',
    name: 'Alwar Narayanan',
    role: 'Chief Finance Officer (CFO)',
    image: '/images/trustee-alwar-narayanan.jpg',
    bio: [
      'A seasoned financial executive with over three decades of experience in accounting, finance, and strategic management across diverse sectors including IT, education, and manufacturing. As a qualified Company Secretary and MBA in Finance, Alwar Narayanan excels in financial planning, budgeting, financial control, and cost control, consistently driving revenue growth and cost reduction. At the Indian School of Business, where he also completed the prestigious Accelerated Management Program, he has successfully led financial operations, established robust financial structures, and managed large cross-functional teams. Alwar possesses deep expertise in audit, financial control, FCRA compliance, and ERP systems. He is adept at strategic planning, risk management, and enhancing operational efficiency. Recognized for his leadership, Alwar has a proven track record of negotiating beneficial contracts and fostering strong relationships with financial institutions, ensuring fiscal integrity and sustainable growth.',
    ],
  },
  {
    id: 'scientific-advisory-board',
    name: 'Scientific Advisory Board',
    customContent: (
      <div className="space-y-8">
        {/* Chief & Senior Scientific Advisors */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-none bg-slate-50/80 p-5 sm:p-6 space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#9B56B7]">
              Chief Scientific Advisor
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-slate-900">
              Dattatreyudu Nori, MD, FACR, FASTRO
            </h3>
            <div className="text-sm text-slate-600 space-y-1 leading-relaxed">
              <p>Director, Cancer Center</p>
              <p>
                Professor &amp; Chairman, Department of Radiation Oncology — New York Hospital
                Queens
              </p>
              <p>
                Professor &amp; Executive Vice-Chairman, Department of Radiation Oncology — New York
                Presbyterian Hospital-Weill Cornell Medical Center (USA)
              </p>
            </div>
          </div>

          <div className="rounded-none bg-slate-50/80 p-5 sm:p-6 space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#9B56B7]">
              Scientific Advisor
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-slate-900">
              Dr. Chandrakanth Are, MD, MBA, FRCS, FACS
            </h3>
            <div className="text-sm text-slate-600 space-y-1 leading-relaxed">
              <p>
                Associate Dean for Graduate Medical Education – Designate Institutional Official
                (DIO), University of Nebraska Medical Center, USA.
              </p>
              <p>
                Designated Institutional Official – Clarkson Family Medicine Program – Nebraska
                Medicine.
              </p>
              <p>Jerald L &amp; Carolynn J Varner Professor in Surgical Oncology &amp; Global Health.</p>
              <p>Vice-Chair Education (Tenure position: 2016 – present)</p>
            </div>
          </div>
        </div>

        {/* International Scientific Advisors */}
        <div className="space-y-4">
          <h3 className="text-base sm:text-lg font-semibold text-slate-900">
            International Scientific Advisors
          </h3>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {INTERNATIONAL_ADVISORS.map((group) => (
              <div key={group.institution} className="space-y-2">
                <h4 className="text-sm font-semibold text-[#9B56B7] leading-snug">
                  {group.institution}
                </h4>
                <ul className="space-y-1 text-sm text-slate-600">
                  {group.members.map((member) => (
                    <li key={member}>{member}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
];

interface AwardItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  image: string;
}

const AWARD_GALLERY: AwardItem[] = [
  {
    id: 'covid-warriors-surgical-oncology',
    title: 'Most Trusted Hospital for Surgical Oncology of the Year',
    subtitle: 'Topgallant Media COVID Warriors Award (TV9 Bharatvarsh)',
    year: '2020',
    image: '/images/awards/award-covid-warriors-surgical-oncology.jpg',
  },
  {
    id: 'covid-warriors-prabhakara-rao',
    title: 'Outstanding Contribution to the Healthcare Sector of the Year',
    subtitle: 'Dr. R. V. Prabhakara Rao — COVID Warriors Award',
    year: '2020',
    image: '/images/awards/award-covid-warriors-prabhakara-rao.jpg',
  },
  {
    id: 'covid-warriors-ceremony',
    title: 'COVID Warriors Award 2020 Presentation',
    subtitle: 'Chairman Sri Nandamuri Balakrishna garu & CEO Dr. R. V. Prabhakara Rao',
    year: '2020',
    image: '/images/awards/award-covid-warriors-ceremony.jpg',
  },
  {
    id: 'telangana-healthcare-leadership-2020',
    title: 'Healthcare Leadership Award',
    subtitle: 'Telangana Healthcare Leadership Awards — Dr. R. V. Prabhakara Rao',
    year: '2020',
    image: '/images/awards/award-telangana-healthcare-leadership-2020.jpg',
  },
  {
    id: 'top-6-cancer-hospital-2020',
    title: 'Ranked 6th Best Cancer Hospital in India',
    subtitle: 'The Week – Hansa Survey (Only ranked hospital from Telangana & AP)',
    year: '2020',
    image: '/images/awards/award-top-6-cancer-hospital-2020.jpg',
  },
  {
    id: 'et-inspiring-oncologists-2020',
    title: 'Inspiring Oncologists of India 2020',
    subtitle: 'The Economic Times Recognition',
    year: '2020',
    image: '/images/awards/award-et-inspiring-oncologists-2020.jpg',
  },
  {
    id: 'icici-lombard-ceremony-2014',
    title: 'India Healthcare Awards 2014–15 Ceremony',
    subtitle: 'ICICI Lombard & CNBC-TV18 Award Presentation',
    year: '2014–15',
    image: '/images/awards/award-icici-lombard-ceremony-2014.jpg',
  },
  {
    id: 'icici-lombard-trophy-2014',
    title: 'India Healthcare Awards 2014–15 Trophy',
    subtitle: 'ICICI Lombard & CNBC-TV18',
    year: '2014–15',
    image: '/images/awards/award-icici-lombard-trophy-2014.png',
  },
  {
    id: 'garden-festival-2015-cert',
    title: '1st Telangana Garden Festival — First Prize',
    subtitle: 'Dept. of Horticulture, Govt. of Telangana (Below 5 Acres Landscape)',
    year: '2015',
    image: '/images/awards/award-garden-festival-2015-cert.jpg',
  },
  {
    id: 'garden-festival-2015-trophy',
    title: '1st Telangana Garden Festival — First Prize Trophy',
    subtitle: 'Dept. of Horticulture, Govt. of Telangana',
    year: '2015',
    image: '/images/awards/award-garden-festival-2015-trophy.jpg',
  },
  {
    id: 'garden-festival-2014-special',
    title: 'Garden Festival 2014 — Special Prize & Trophy',
    subtitle: 'Department of Horticulture, Govt. of Andhra Pradesh',
    year: '2014',
    image: '/images/awards/award-garden-festival-2014-special.jpg',
  },
  {
    id: 'chalasani-krishna-murthy-trophy',
    title: 'Chalasani Krishna Murthy Trophy',
    subtitle: 'Horticulture & Campus Green Initiative Award',
    year: 'Honour',
    image: '/images/awards/award-chalasani-krishna-murthy-trophy.jpg',
  },
];

export function AboutPage() {
  const [openTrusteeId, setOpenTrusteeId] = useState<string>(TRUSTEES[0].id);
  const [selectedAward, setSelectedAward] = useState<AwardItem | null>(null);

  useEffect(() => {
    if (!selectedAward) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedAward(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedAward]);

  const toggleTrustee = (id: string) => {
    setOpenTrusteeId((prev) => (prev === id ? '' : id));
  };
  return (
    <div className="w-full bg-white text-slate-900">
      {/* The Foundation */}
      <section
        className="w-full bg-white py-10 sm:py-14"
        aria-label="The Foundation"
      >
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="rounded-2xl bg-slate-50/80 p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              {/* Left: Sharp-Edged Founders Photo */}
              <div className="lg:col-span-5">
                <img
                  src="/images/founders.jpg"
                  alt="Late Sri. Nandamuri Taraka Ramarao and Smt. Nandamuri Basavatarakam"
                  className="w-full h-56 sm:h-72 rounded-none object-cover object-top"
                />
              </div>

              {/* Right: The Foundation Tribute */}
              <div className="lg:col-span-7 space-y-4 lg:pl-6">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900">
                  The Foundation
                </h1>

                <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                  Late Sri. Nandamuri Taraka Ramarao was the former chief minister of Andhra
                  Pradesh and his wife, Smt. Nandamuri Basavatarakam, herself was an unfortunate
                  victim of cancer and in whose memory this Hospital was built.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="w-full bg-white pb-12 sm:pb-16" aria-label="About Us">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="space-y-5">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
              About Us
            </h2>

            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-600">
              <p>
                The need for a modern cancer hospital was the dream of Sri N.T. Rama Rao, former
                Chief Minister of Andhra Pradesh who lost his wife to the disease. It is in her
                memory that he established Smt. Nandamuri Basavataraka Rama Rao Memorial Cancer
                Foundation (NBTRCF).
              </p>

              <p>
                Nandamuri Basavataraka Ramarao Memorial Cancer Foundation (NBTRCF), India along
                with several philanthropists, scientists &amp; physicians under the aegis of Indo
                American Cancer Organization (IACO), USA established the Basavatarakam Indo
                American Cancer Hospital &amp; Research Institute at Hyderabad with some of the
                best Cancer Specialists in India. It was inaugurated on 22nd June 2000 by then
                Prime Minister of India, Sri Atal Bihari Vajpayee.
              </p>

              <p>
                Professionally run by a Board consisting of representatives from both trusts, the
                Institute works on inputs of people from different walks of life. With dedicated
                cancer specialists committed to proper diagnosis and treatment, BIACH&amp;RI is
                rated as one of the Best Cancer Hospitals in India.
              </p>

              <p>
                BIACH&amp;RI was started with the objective of providing world-class cancer
                treatment at an affordable cost and has grown many-fold in size with over 500
                beds now. It bestows care and treatment on par with global standards to prove that
                quality treatment and facilities are as much the right of the less privileged as
                it is the right of those who can afford to go abroad. The hospital’s objective is
                to serve the community and is run on a not-for-profit basis.
              </p>

              <p>
                Another unique feature of Basavatarakam has been establishing a Center for
                Alternative Medicine including Naturopathy and Ayurveda treatments with a health
                club having a well-equipped gym and aerobics adjoining the hospital premises.
              </p>

              <div className="pt-2 space-y-2.5">
                <p className="font-medium text-slate-800">
                  The institute gives the highest priority to quality treatment and patient safety
                  and is recognized by
                </p>
                <ul className="space-y-2 text-slate-700">
                  {ACCREDITATIONS.map((item) => (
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
      </section>

      {/* Mission & Vision */}
      <section className="w-full bg-white pb-12 sm:pb-16" aria-label="Mission and Vision">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Mission */}
            <div className="rounded-2xl bg-slate-50/80 p-6 sm:p-8 space-y-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#9B56B7] text-white shrink-0">
                  <Target className="h-5 w-5" />
                </span>
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
                  Mission
                </h2>
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                Provide quality cancer treatment at affordable cost
              </p>
            </div>

            {/* Vision */}
            <div className="rounded-2xl bg-slate-50/80 p-6 sm:p-8 space-y-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#9B56B7] text-white shrink-0">
                  <Eye className="h-5 w-5" />
                </span>
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
                  Vision
                </h2>
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                To develop BIACH &amp; RI as a premier Institution for the Cancer Research and
                Treatment in the Country.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Policy */}
      <section className="w-full bg-white pb-12 sm:pb-16" aria-label="Quality Policy">
        <div className="w-full px-4 sm:px-8 lg:px-12 space-y-6">
          <div className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
              Quality Policy
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              We have very rigid Quality policy, which is Scientific in nature with methodologies
              and standardized operating procedures (SOP) as given here under.
            </p>
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <h3 className="text-base sm:text-lg font-semibold text-slate-900">
                BIACH &amp; RI is committed to providing quality treatment and patient satisfaction
                through:
              </h3>
              <ul className="space-y-2.5 text-sm sm:text-base text-slate-600">
                {QUALITY_COMMITMENTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl bg-slate-50/80 p-6 sm:p-8 space-y-3">
                <h3 className="text-base sm:text-lg font-semibold text-slate-900">
                  Patient satisfaction and community needs:
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm sm:text-base text-slate-600">
                  {PATIENT_NEEDS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B56B7] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-slate-50/80 p-6 sm:p-8 space-y-3">
                <h3 className="text-base sm:text-lg font-semibold text-slate-900">
                  Adopt Innovations in
                </h3>
                <ul className="space-y-2 text-sm sm:text-base text-slate-600">
                  {QUALITY_INNOVATIONS.map((item) => (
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
      </section>

      {/* Board Of Trustees */}
      <section className="w-full bg-white pb-12 sm:pb-16" aria-label="Board Of Trustees">
        <div className="w-full px-4 sm:px-8 lg:px-12 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            Board Of Trustees
          </h2>

          <div className="space-y-3">
            {TRUSTEES.map((trustee) => {
              const isOpen = openTrusteeId === trustee.id;
              return (
                <div
                  key={trustee.id}
                  className={`rounded-none border transition-colors ${
                    isOpen
                      ? 'border-[#9B56B7]/60 bg-white'
                      : 'border-slate-200 bg-white hover:border-[#9B56B7]/40'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleTrustee(trustee.id)}
                    aria-expanded={isOpen}
                    className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer transition-colors ${
                      isOpen ? 'bg-slate-50/80' : 'bg-white'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2.5">
                      <span className="text-base sm:text-lg font-semibold text-slate-900">
                        {trustee.name}
                      </span>
                      {trustee.role && (
                        <>
                          <span className="hidden sm:inline text-slate-300">|</span>
                          <span className="text-xs sm:text-sm font-medium text-[#9B56B7]">
                            {trustee.role}
                          </span>
                        </>
                      )}
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 text-[#9B56B7] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="p-5 sm:p-8 border-t border-slate-100">
                      {trustee.customContent ? (
                        trustee.customContent
                      ) : (
                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                          {trustee.image && (
                            <div className="lg:col-span-4 xl:col-span-3">
                              <img
                                src={trustee.image}
                                alt={`${trustee.name}${trustee.role ? ` — ${trustee.role}` : ''}`}
                                className="w-full max-w-[240px] h-auto max-h-[320px] rounded-none object-cover object-top"
                              />
                            </div>
                          )}

                          <div
                            className={`${
                              trustee.image ? 'lg:col-span-8 xl:col-span-9' : 'lg:col-span-12'
                            } space-y-4 text-sm sm:text-base leading-relaxed text-slate-600`}
                          >
                            {trustee.bio?.map((paragraph, index) => (
                              <p key={index}>{paragraph}</p>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Awards & Recognitions */}
      <section className="w-full bg-white pb-14 sm:pb-20" aria-label="Awards and Recognitions">
        <div className="w-full px-4 sm:px-8 lg:px-12 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            Awards &amp; Recognitions
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {AWARD_GALLERY.map((award) => (
              <button
                key={award.id}
                type="button"
                onClick={() => setSelectedAward(award)}
                className="group flex flex-col text-left border border-slate-200 bg-white rounded-none transition-colors hover:border-[#9B56B7]/50 cursor-pointer"
              >
                <div className="w-full h-60 sm:h-64 bg-slate-50/80 flex items-center justify-center p-2.5 overflow-hidden">
                  <img
                    src={award.image}
                    alt={award.title}
                    loading="lazy"
                    className="max-h-full max-w-full rounded-none object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-4 space-y-1">
                  <div className="font-sharp-num text-[11px] font-semibold uppercase tracking-wider text-[#9B56B7]">
                    {award.year}
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900 leading-snug">
                    {award.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{award.subtitle}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Award Preview Modal */}
      {selectedAward && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={selectedAward.title}
          onClick={() => setSelectedAward(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-white rounded-none border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-3.5">
              <div>
                <div className="font-sharp-num text-[11px] font-semibold uppercase tracking-wider text-[#9B56B7]">
                  {selectedAward.year}
                </div>
                <h3 className="text-base font-semibold text-slate-900">{selectedAward.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAward(null)}
                aria-label="Close preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-none text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="bg-slate-50 p-4 flex items-center justify-center max-h-[75vh]">
              <img
                src={selectedAward.image}
                alt={selectedAward.title}
                className="max-h-[68vh] w-auto max-w-full rounded-none object-contain"
              />
            </div>

            <div className="px-5 py-3 text-xs sm:text-sm text-slate-600 border-t border-slate-100">
              {selectedAward.subtitle}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
