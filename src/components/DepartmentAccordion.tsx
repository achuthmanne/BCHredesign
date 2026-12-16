import { useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

export interface AccordionSectionItem {
  id: string;
  title: string;
  content: ReactNode;
}

interface DepartmentAccordionProps {
  items: AccordionSectionItem[];
}

/**
 * Shared one-by-one sharp accordion for department sub-specialties & BMT guides.
 * Active item uses brand purple header fill per site guidelines.
 */
export function DepartmentAccordion({ items }: DepartmentAccordionProps) {
  const [openId, setOpenId] = useState<string>(items[0]?.id ?? '');

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <div className="space-y-2.5 pt-2">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className="rounded-none border border-slate-200 bg-white overflow-hidden"
          >
            <button
              type="button"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              className={`flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors cursor-pointer ${
                isOpen
                  ? 'bg-[#9B56B7] text-white'
                  : 'bg-white text-slate-900 hover:bg-[#F7EFFB] hover:text-[#9B56B7]'
              }`}
            >
              <span className="text-sm sm:text-base font-semibold">{item.title}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-white' : 'text-[#9B56B7]'
                }`}
              />
            </button>

            {isOpen && (
              <div className="p-5 sm:p-6 border-t border-slate-200 bg-white text-sm sm:text-base leading-relaxed text-slate-600">
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
