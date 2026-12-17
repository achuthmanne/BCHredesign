export type JobCategory = 'Administration' | 'Doctor' | 'IT' | 'Nursing' | 'Technician';

export interface JobPosting {
  id: string;
  title: string;
  postedDate?: string;
  category?: JobCategory;
  jobType: 'Full Time';
  location: 'Hyderabad';
  details?: {
    position?: string;
    education?: string;
    qualification?: string;
    experience?: string;
    age?: string;
    postingLocation?: string;
    summary?: string[];
    responsibilities?: string[];
  };
}

export const JOB_CATEGORIES: JobCategory[] = [
  'Administration',
  'Doctor',
  'IT',
  'Nursing',
  'Technician',
];

export const JOB_POSTINGS: JobPosting[] = [
  {
    id: 'registrar',
    title: 'Registrar',
    postedDate: 'June 18, 2026',
    category: 'Doctor',
    jobType: 'Full Time',
    location: 'Hyderabad',
    details: {
      position: 'Registrar',
      education: 'MD/DNB in Palliative Medicine',
      experience:
        '2 Years (OR) MD/DNB in Anaesthesia / Radiotherapy / General Medicine / Pediatric',
    },
  },
  {
    id: 'front-office-executive',
    title: 'Front office executive',
    postedDate: 'April 9, 2026',
    category: 'Administration',
    jobType: 'Full Time',
    location: 'Hyderabad',
    details: {
      position: 'Front office executive',
      education: 'Graduation',
      experience: '0-5 Years',
    },
  },
  {
    id: 'duty-medical-officer',
    title: 'Duty Medical Officer',
    postedDate: 'April 9, 2026',
    category: 'Doctor',
    jobType: 'Full Time',
    location: 'Hyderabad',
    details: {
      position: 'Duty Medical Officer',
      education: 'MBBS with Telangana Medical Registration',
      experience: '0-5 Years',
    },
  },
  {
    id: 'ac-technician',
    title: 'AC Technician',
    postedDate: 'April 9, 2026',
    category: 'Technician',
    jobType: 'Full Time',
    location: 'Hyderabad',
    details: {
      position: 'AC Technician',
      education: 'ITI',
      experience: '2-5 Years',
    },
  },
  {
    id: 'nursing-educators',
    title: 'Nursing Educators',
    postedDate: 'April 9, 2026',
    category: 'Nursing',
    jobType: 'Full Time',
    location: 'Hyderabad',
    details: {
      position: 'Nursing Educators',
      education: 'B.sc or M.sc Nursing',
      experience: '3-5 Years',
    },
  },
  {
    id: 'pharmacy-procurement-senior-manager-or-agm',
    title: 'Pharmacy Procurement Senior Manager or AGM',
    postedDate: 'April 9, 2026',
    category: 'Administration',
    jobType: 'Full Time',
    location: 'Hyderabad',
    details: {
      position: 'Pharmacy Procurement Senior Manager or AGM',
      education: 'B pharm and M pharmacy',
      experience: '10-15 Years (Pharmacy Procurement)',
    },
  },
  {
    id: 'hr-ld-manager',
    title: 'HR – L&D Manager',
    postedDate: 'April 9, 2026',
    category: 'Administration',
    jobType: 'Full Time',
    location: 'Hyderabad',
    details: {
      position: 'HR – L&D Manager',
      education: 'Any postgraduate',
      experience: '5-10 Years',
    },
  },
  {
    id: 'civil-engineer',
    title: 'Civil engineer',
    postedDate: 'April 9, 2026',
    category: 'Administration',
    jobType: 'Full Time',
    location: 'Hyderabad',
    details: {
      position: 'Civil engineer',
      education: 'Diploma , B.tech in Civil',
      experience: '3-5 Years',
    },
  },
  {
    id: 'procurement-manager',
    title: 'Procurement Manager',
    postedDate: 'April 9, 2026',
    category: 'Administration',
    jobType: 'Full Time',
    location: 'Hyderabad',
    details: {
      position: 'Procurement Manager',
      education: 'Any graduation and post graduation',
      experience: '10-15 Years (Hospital)',
    },
  },
  {
    id: 'business-analyst',
    title: 'Business Analyst',
    postedDate: 'September 15, 2025',
    category: 'IT',
    jobType: 'Full Time',
    location: 'Hyderabad',
    details: {
      position: 'Business Analyst',
      education: 'B.Tech / M.Tech',
      experience: '4-8 yrs in Hospital as Business Analyst',
    },
  },
  {
    id: 'radiologist-medical-camps',
    title: 'Radiologist – Medical Camps',
    postedDate: 'September 15, 2025',
    category: 'Doctor',
    jobType: 'Full Time',
    location: 'Hyderabad',
    details: {
      position: 'Radiologist – Medical Camps',
      education: 'MBBS, MD/ DNB Radiodiagnosis',
      experience: '0-3 Yrs',
    },
  },
  {
    id: 'gynecologist-medical-camps',
    title: 'Gynecologist- Medical Camps',
    postedDate: 'September 15, 2025',
    category: 'Doctor',
    jobType: 'Full Time',
    location: 'Hyderabad',
    details: {
      position: 'Gynecologist- Medical Camps',
      education: 'MBBS, DGO',
      experience: '0-3 Yrs',
    },
  },
  {
    id: 'nursing-faculty',
    title: 'Nursing Faculty',
    postedDate: 'August 29, 2025',
    category: 'Nursing',
    jobType: 'Full Time',
    location: 'Hyderabad',
    details: {
      position: 'Nursing Faculty',
      qualification: 'M.Sc. Nursing (Specialty: Community Health/Pediatrics/Gynec.&OBG)',
      experience: 'Freshers / Experienced',
    },
  },
  {
    id: 'accountant',
    title: 'Accountant',
    postedDate: 'August 29, 2025',
    jobType: 'Full Time',
    location: 'Hyderabad',
    details: {
      position: 'Accountant (male)',
      education: 'B.Com / M.com / MBA (Fin.)',
      experience: '4 to 5 years',
      age: 'Below 35 yrs',
      postingLocation: 'Amaravathi, Andhra Pradesh',
    },
  },
];
