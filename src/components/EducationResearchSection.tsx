import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';

interface EducationAccordionItem {
  id: string;
  title: string;
  description: ReactNode;
  to: string;
}

const ITEMS: EducationAccordionItem[] = [
  {
    id: 'dnb',
    title: 'DNB',
    description:
      'Basavatarakam Indo-American Cancer Hospital and Research Institute is recognized by National Board of Examination, New Delhi for conducting the following DNB/PG programmes for the doctors.',
    to: '/academics',
  },
  {
    id: 'school-of-nursing',
    title: 'School of Nursing',
    description:
      'Indo American School of Nursing is one of the best schools of nursing and an affiliate of Nandamuri Basavatarakam Indo-American Cancer Hospital and Research Institute, located in the sprawling eco-friendly and serene campus at Road No. 14, Banjara Hills, Hyderabad, India.',
    to: '/academics',
  },
  {
    id: 'college-of-nursing',
    title: 'College of Nursing',
    description: (
      <>
        <a
          href="http://www.indoamericancon.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#9B56B7] hover:underline"
        >
          Indo American College of Nursing
        </a>{' '}
        is one of the best Colleges of Nursing and an affiliate of Nandamuri Basavatarakam
        Indo-American Cancer Hospital and Research Institute, located in the sprawling
        eco-friendly and serene campus at Road No. 14, Banjara Hills, Hyderabad, India.
      </>
    ),
    to: '/academics',
  },
  {
    id: 'paramedical',
    title: 'Paramedical',
    description:
      'The following Paramedical courses are conducted regularly by the institute. The courses are recognized by the AP Paramedical Board – APPMB, and the Diploma in Radio Therapy Technician Course is recognized by BARC.',
    to: '/academics',
  },
  {
    id: 'rd',
    title: 'R&D',
    description:
      'R & D Division of Basavatarakam Indo-American Cancer Hospital & Research Institute is established with a vision to have a world-class translational cancer research institute to further the drive against cancer.',
    to: '/research',
  },
];

export function EducationResearchSection() {
  const [openId, setOpenId] = useState<string>('dnb');

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      className="w-full bg-white py-10 sm:py-14"
      aria-label="Education and Research"
    >
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-8 space-y-6">
        <div className="text-center">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
            Education &amp; Research
          </h2>
        </div>

        {/* Clean Centered FAQ-Style Accordion Stack */}
        <div className="space-y-3">
          {ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-xl border transition-colors ${
                  isOpen
                    ? 'border-[#9B56B7]/50 bg-white'
                    : 'border-slate-200 bg-white hover:border-[#9B56B7]/35'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span
                    className={`text-sm sm:text-base font-semibold ${
                      isOpen ? 'text-[#9B56B7]' : 'text-slate-900'
                    }`}
                  >
                    {item.title}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#9B56B7]' : 'text-slate-400'
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-0 space-y-3">
                    <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                    <div>
                      <Link
                        to={item.to}
                        className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#9B56B7] hover:text-[#8342A0] transition-colors"
                      >
                        <span>Details</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
