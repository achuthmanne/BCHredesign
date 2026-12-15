import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Heart, MapPin, Menu, Phone, Search, X } from 'lucide-react';

interface NavSubItem {
  label: string;
  to: string;
  desc?: string;
}

interface NavItem {
  id: string;
  label: string;
  to: string;
  children?: NavSubItem[];
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', to: '/' },
  {
    id: 'about',
    label: 'About',
    to: '/about',
    children: [
      { label: 'About Us & Heritage', to: '/about', desc: 'Trust legacy, leadership & accreditations' },
      { label: 'Addlife', to: '/addlife', desc: 'Holistic wellness, Ayurveda & Naturopathy' },
      { label: 'Gallery', to: '/gallery', desc: 'Hospital campus, events & milestones' },
      { label: 'Virtual Tour', to: '/virtual-tour', desc: 'Interactive walkthrough of facilities' },
      { label: 'Careers', to: '/careers', desc: 'Clinical, nursing & research openings' },
      { label: 'How You Can Help', to: '/donate', desc: 'Support patient care & philanthropy' },
    ],
  },
  {
    id: 'departments',
    label: 'Departments',
    to: '/departments',
    children: [
      { label: 'All Departments', to: '/departments', desc: 'Complete oncology & diagnostic services' },
      { label: 'Surgical Oncology & Robotics', to: '/departments?dept=surgical', desc: '9 modular OTs & organ-conserving surgery' },
      { label: 'Medical Oncology & BMT', to: '/departments?dept=medical', desc: 'Chemotherapy, immunotherapy & stem cell BMT' },
      { label: 'Radiation Oncology', to: '/departments?dept=radiation', desc: '6 Linacs, Novalis Tx, Tomotherapy & Versa HD' },
      { label: 'Nuclear Medicine & Cyclotron', to: '/departments?dept=nuclear', desc: 'In-house PET-CT, DOTANOC & theranostics' },
      { label: 'Radiology, Lab & Palliative', to: '/departments?dept=support', desc: 'NABL labs, IR & ESMO palliative care' },
    ],
  },
  { id: 'doctors', label: 'Doctors', to: '/doctors' },
  {
    id: 'patient-care',
    label: 'Patient Care',
    to: '/patient-care',
    children: [
      { label: 'Patient Care & Free Aid', to: '/patient-care', desc: 'Inpatient guide & Social Work free treatment' },
      { label: 'International Patients', to: '/international-patients', desc: 'Visa assistance, coordinator & travel care' },
      { label: 'Cancer Risk Assessment WebApp', to: '/cancer-risk-assessment', desc: 'Quick preventive screening self-check' },
      { label: 'Feedback', to: '/feedback', desc: 'Share your care experience with us' },
      { label: 'Grievance Redressal', to: '/grievance-redressal', desc: 'Dedicated patient concern resolution' },
    ],
  },
  {
    id: 'academics-rd',
    label: 'Academics & R&D',
    to: '/academics',
    children: [
      { label: 'Academics', to: '/academics', desc: 'DNB super-specialty, Nursing & Paramedical' },
      { label: 'Research & Development (R&D)', to: '/research', desc: 'Clinical trials, registries & innovation' },
      { label: 'Blogs', to: '/blogs', desc: 'Oncology awareness & doctor insights' },
      { label: 'Bio-Medical Waste Report', to: '/biomedical-waste-report', desc: 'Environmental compliance disclosures' },
    ],
  },
  { id: 'contact', label: 'Contact Us', to: '/contact' },
];

const LOCATIONS = [
  { id: 'hyderabad', name: 'Hyderabad', sub: 'Banjara Hills, Road No. 10' },
  { id: 'amaravati', name: 'Amaravati (Thulluru)', sub: 'AP Capital Region Campus' },
] as const;

interface NavbarProps {
  onOpenSearch: () => void;
}

export function Navbar({ onOpenSearch }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [locationOpen, setLocationOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<(typeof LOCATIONS)[number]>(LOCATIONS[0]);
  const locationDropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenuId(null);
    setLocationOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        locationDropdownRef.current &&
        !locationDropdownRef.current.contains(e.target as Node)
      ) {
        setLocationOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isItemActive = (item: NavItem) => {
    if (item.to === '/') return location.pathname === '/';
    if (location.pathname.startsWith(item.to)) return true;
    return item.children?.some((child) => location.pathname === child.to.split('?')[0]) ?? false;
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white">
      {/* Top Full-Width Logo + 25 Years Badge + Toll Free + Donate Bar */}
      <div className="w-full bg-white border-b border-slate-200 px-4 sm:px-8 lg:px-12">
        <div className="flex h-24 sm:h-28 items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <Link
              to="/"
              className="flex items-center focus-visible:rounded-lg shrink-0"
              aria-label="Basavatarakam Indo-American Cancer Hospital & Research Institute"
            >
              <img
                src="/images/logo.png"
                alt="Basavatarakam Indo-American Cancer Hospital & Research Institute"
                className="h-11 w-auto object-contain sm:h-18"
              />
            </Link>

            <span className="hidden md:block h-12 w-px bg-slate-200" aria-hidden="true" />

            <Link
              to="/about"
              className="hidden md:flex items-center gap-3 group focus-visible:rounded-xl"
              title="25 Years of Excellence in Cancer Care (2000 – 2025)"
            >
              <img
                src="/images/25-years-badge.jpg"
                alt="25 Years of Excellence in Cancer Care"
                className="h-20 w-20 lg:h-22 lg:w-22 rounded-full object-contain shrink-0 transition-transform duration-200 group-hover:scale-105"
              />
              <div className="hidden xl:flex flex-col leading-tight">
                <span className="font-sharp-num text-base font-semibold tracking-tight text-black">
                  25 Years
                </span>
                <span className="text-xs font-medium text-slate-900">
                  Excellence in Cancer Care
                </span>
                <span className="text-[11px] font-normal text-slate-600 mt-0.5">
                  Silver Jubilee &bull; Since 2000
                </span>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-4 sm:gap-6 shrink-0">
            <a
              href="tel:+180042536666"
              className="inline-flex items-center gap-2.5 text-[#9B56B7] hover:text-[#8342A0] transition-colors shrink-0"
            >
              <Phone className="h-5 w-5 shrink-0" />
              <div className="flex flex-col leading-tight whitespace-nowrap">
                <span className="hidden sm:block text-xs font-medium text-slate-500">
                  Toll Free
                </span>
                <span className="font-sharp-num text-base sm:text-xl font-semibold tracking-wider">
                  +1800-4253-6666
                </span>
              </div>
            </a>

            <span className="hidden sm:block h-9 w-px bg-slate-200" aria-hidden="true" />

            <Link
              to="/donate"
              className="group hidden sm:inline-flex items-center gap-2 rounded-xl bg-[#9B56B7] px-5 py-3 text-sm sm:text-base font-semibold text-white hover:bg-[#8342A0] transition-colors shrink-0"
            >
              <Heart
                className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:fill-white"
                strokeWidth={2.2}
              />
              <span>Donate</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Attached Slim Full-Width Purple Navigation Bar */}
      <nav className="w-full bg-[#9B56B7] text-white" aria-label="Primary navigation">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          {/* Desktop Slim Bar */}
          <div className="hidden lg:flex h-12 items-center justify-between gap-2">
            <ul className="flex h-full items-center gap-0.5 xl:gap-1">
              {NAV_ITEMS.map((item) => {
                const active = isItemActive(item);
                const hasChildren = Boolean(item.children?.length);
                const isOpen = openMenuId === item.id;

                return (
                  <li
                    key={item.id}
                    className="relative flex h-full items-center"
                    onMouseEnter={() => hasChildren && setOpenMenuId(item.id)}
                    onMouseLeave={() => hasChildren && setOpenMenuId(null)}
                  >
                    <Link
                      to={item.to}
                      onFocus={() => hasChildren && setOpenMenuId(item.id)}
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 xl:px-3.5 py-1.5 text-[13px] xl:text-sm font-medium tracking-wide text-white whitespace-nowrap transition-colors ${
                        active || isOpen ? 'bg-white/20 font-semibold' : 'hover:bg-white/15'
                      }`}
                    >
                      <span>{item.label}</span>
                      {hasChildren && (
                        <ChevronDown
                          className={`h-3.5 w-3.5 opacity-90 transition-transform duration-150 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      )}
                    </Link>

                    {/* Flush Attached Flat Dropdown Panel (Zero Gap, Zero Elevation) */}
                    {hasChildren && isOpen && item.children && (
                      <div className="absolute left-0 top-full w-76 z-50">
                        <div className="rounded-b-xl border-x border-b border-[#9B56B7]/25 bg-white p-2 text-slate-900">
                          {item.children.map((sub) => (
                            <Link
                              key={sub.to + sub.label}
                              to={sub.to}
                              onClick={() => setOpenMenuId(null)}
                              className="block rounded-lg px-3.5 py-2.5 hover:bg-[#F7EFFB] transition-colors group"
                            >
                              <div className="text-sm font-medium text-slate-900 group-hover:text-[#9B56B7]">
                                {sub.label}
                              </div>
                              {sub.desc && (
                                <div className="text-xs text-slate-500 mt-0.5 leading-snug">
                                  {sub.desc}
                                </div>
                              )}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}

              {/* Search Trigger right beside Contact Us */}
              <li className="flex h-full items-center pl-1">
                <button
                  type="button"
                  onClick={onOpenSearch}
                  className="inline-flex items-center gap-1.5 rounded-md px-2.5 xl:px-3.5 py-1.5 text-[13px] xl:text-sm font-medium tracking-wide text-white hover:bg-white/15 transition-colors whitespace-nowrap cursor-pointer"
                  aria-label="Open full-page search"
                >
                  <Search className="h-4 w-4 shrink-0" />
                  <span>Search</span>
                </button>
              </li>
            </ul>

            {/* Right End: Location Selector + Book Appointment */}
            <div className="flex h-full items-center gap-2 shrink-0">
              <div className="relative flex h-full items-center" ref={locationDropdownRef}>
                <button
                  type="button"
                  onClick={() => setLocationOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/40 bg-white/10 px-2.5 xl:px-3 py-1.5 text-[13px] xl:text-sm font-medium text-white hover:bg-white/20 transition-colors cursor-pointer"
                  aria-expanded={locationOpen}
                  aria-label="Select hospital location"
                >
                  <MapPin className="h-4 w-4 shrink-0" />
                  <span className="whitespace-nowrap">{selectedLocation.name}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      locationOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {locationOpen && (
                  <div className="absolute right-0 top-full w-68 rounded-b-xl border-x border-b border-[#9B56B7]/25 bg-white p-2 text-slate-900 z-50">
                    {LOCATIONS.map((loc) => {
                      const isSelected = loc.id === selectedLocation.id;
                      return (
                        <button
                          key={loc.id}
                          type="button"
                          onClick={() => {
                            setSelectedLocation(loc);
                            setLocationOpen(false);
                          }}
                          className={`flex w-full items-start gap-2.5 rounded-lg px-3 py-2.5 text-left transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#9B56B7] text-white'
                              : 'hover:bg-[#F7EFFB] text-slate-800'
                          }`}
                        >
                          <MapPin
                            className={`h-4 w-4 shrink-0 mt-0.5 ${
                              isSelected ? 'text-white' : 'text-[#9B56B7]'
                            }`}
                          />
                          <div>
                            <div className="text-sm font-semibold leading-tight">
                              {loc.name}
                            </div>
                            <div
                              className={`text-xs mt-0.5 ${
                                isSelected ? 'text-white/85' : 'text-slate-500'
                              }`}
                            >
                              {loc.sub}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <Link
                to="/book-appointment"
                className="inline-flex items-center rounded-md bg-white px-3.5 xl:px-4 py-1.5 text-[13px] xl:text-sm font-semibold tracking-wide text-[#9B56B7] hover:bg-purple-50 transition-colors whitespace-nowrap"
              >
                Book Appointment
              </Link>
            </div>
          </div>

          {/* Mobile Slim Bar Toggle */}
          <div className="flex lg:hidden h-12 items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span>{selectedLocation.name}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onOpenSearch}
                className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium text-white hover:bg-white/15"
                aria-label="Open search"
              >
                <Search className="h-4 w-4" />
                <span>Search</span>
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="inline-flex items-center justify-center rounded-md p-1.5 text-white hover:bg-white/15"
                aria-label="Toggle navigation menu"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu (All 21 Items Accessible) */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-white/20 bg-[#9B56B7] px-4 py-3 space-y-2 max-h-[75vh] overflow-y-auto">
            <div className="flex flex-wrap gap-2 pb-2.5 border-b border-white/20">
              {LOCATIONS.map((loc) => {
                const isSelected = loc.id === selectedLocation.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setSelectedLocation(loc)}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'bg-white text-[#9B56B7]'
                        : 'border border-white/40 text-white'
                    }`}
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{loc.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const active = isItemActive(item);
                const hasChildren = Boolean(item.children?.length);
                const expanded = mobileExpandedId === item.id;

                if (!hasChildren) {
                  return (
                    <Link
                      key={item.id}
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className={`block rounded-md px-3 py-2 text-sm font-medium text-white ${
                        active ? 'bg-white/20 font-semibold' : 'hover:bg-white/15'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                }

                return (
                  <div key={item.id} className="rounded-md overflow-hidden">
                    <button
                      type="button"
                      onClick={() =>
                        setMobileExpandedId((prev) => (prev === item.id ? null : item.id))
                      }
                      className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-white ${
                        active ? 'bg-white/20 font-semibold' : 'hover:bg-white/15'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          expanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {expanded && item.children && (
                      <div className="mt-1 ml-3 border-l border-white/30 pl-3 space-y-1 pb-1">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.to + sub.label}
                            to={sub.to}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-md px-2.5 py-1.5 text-xs font-medium text-white/90 hover:bg-white/15 hover:text-white"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="pt-2 border-t border-white/20 flex gap-2">
              <Link
                to="/book-appointment"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center rounded-md bg-white px-3 py-2 text-sm font-bold text-[#9B56B7]"
              >
                Book Appointment
              </Link>
              <Link
                to="/donate"
                onClick={() => setMobileOpen(false)}
                className="text-center rounded-md border border-white/50 px-4 py-2 text-sm font-semibold text-white"
              >
                Donate
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
