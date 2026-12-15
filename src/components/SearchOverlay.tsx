import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

interface SearchRecord {
  title: string;
  category: string;
  to: string;
}

const SEARCH_RECORDS: SearchRecord[] = [
  { title: 'Surgical Oncology & Robotic Surgery', category: 'Department', to: '/departments?dept=surgical' },
  { title: 'Medical Oncology, Immunotherapy & BMT', category: 'Department', to: '/departments?dept=medical' },
  { title: 'Radiation Oncology & Radiosurgery', category: 'Department', to: '/departments?dept=radiation' },
  { title: 'Nuclear Medicine & In-House Cyclotron', category: 'Department', to: '/departments?dept=nuclear' },
  { title: 'Anaesthesiology & Peri-operative Care', category: 'Department', to: '/departments?dept=support' },
  { title: 'Laboratory Medicine', category: 'Department', to: '/departments?dept=support' },
  { title: 'Radiology & 3D Mammography', category: 'Department', to: '/departments?dept=support' },
  { title: 'Find a Doctor', category: 'Doctors', to: '/doctors' },
  { title: 'Book Online Appointment', category: 'Patient Care', to: '/book-appointment' },
  { title: 'Free & Subsidized Cancer Care', category: 'Patient Care', to: '/patient-care' },
  { title: 'International Patients Desk', category: 'Patient Care', to: '/international-patients' },
  { title: 'Cancer Risk Assessment WebApp', category: 'Patient Care', to: '/cancer-risk-assessment' },
  { title: 'Education & Research (DNB, Nursing, R&D)', category: 'Academics', to: '/academics' },
  { title: 'About & Heritage', category: 'About', to: '/about' },
  { title: 'How You Can Help / Donate', category: 'Donate', to: '/donate' },
  { title: 'Contact Us', category: 'Contact', to: '/contact' },
];

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setQuery('');
      document.body.style.overflow = 'hidden';
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return SEARCH_RECORDS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  if (!open) return null;

  const handleGo = (to: string) => {
    onClose();
    navigate(to);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (results.length > 0) {
      handleGo(results[0].to);
    } else if (query.trim()) {
      handleGo(`/doctors?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#9B56B7]/60 backdrop-blur-md px-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search"
    >
      {/* Center Search Line + Close Cross Right Beside Search */}
      <div className="w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
        <form onSubmit={handleSubmit}>
          <div className="flex items-center gap-3 border-b border-white/75 pb-2.5 focus-within:border-white transition-colors">
            <Search className="h-5 w-5 sm:h-6 sm:w-6 text-white/90 shrink-0" strokeWidth={1.75} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search doctors, departments, treatments..."
              className="w-full bg-transparent text-lg sm:text-2xl font-normal text-white placeholder:text-white/75 outline-none focus:outline-none focus-visible:outline-none"
              aria-label="Search Basavatarakam Cancer Hospital"
            />
            {query.trim() && (
              <button
                type="submit"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white/90 hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
                aria-label="Submit search"
              >
                <ArrowRight className="h-5 w-5" strokeWidth={1.75} />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white/90 hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
              aria-label="Close search"
            >
              <X className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.75} />
            </button>
          </div>
        </form>

        {/* Minimal Results List Only While Typing */}
        {query.trim() && (
          <div className="mt-4 space-y-1.5">
            {results.length === 0 ? (
              <p className="py-3 text-sm text-white/85">
                No matches found for &ldquo;{query}&rdquo;.
              </p>
            ) : (
              results.map((item) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => handleGo(item.to)}
                  className="flex w-full items-center justify-between gap-4 rounded-xl bg-white/15 px-4 py-3 text-left text-white hover:bg-white/25 transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-medium">{item.title}</span>
                  <span className="text-xs font-medium text-white/85 shrink-0">
                    {item.category}
                  </span>
                </button>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
