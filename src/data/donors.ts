export interface DonorEntry {
  name: string;
  category: 'Trust & Foundation' | 'Healthcare & Technology' | 'Philanthropist' | 'Banking & Corporate';
}

export const DONORS_LIST: DonorEntry[] = [
  { name: 'Dorabji Tata Trust', category: 'Trust & Foundation' },
  { name: 'Dr. Tulsi Devi & Dr. Raghava Rao Polavarapu', category: 'Philanthropist' },
  { name: 'Rotary Club International', category: 'Trust & Foundation' },
  { name: 'Varian Medical Systems', category: 'Healthcare & Technology' },
  { name: 'G.V.K Foundation', category: 'Trust & Foundation' },
  { name: 'Indo American Cancer Organisation (U.S.A)', category: 'Healthcare & Technology' },
  { name: 'Dr. Subhadra & Dr. Dattatreyudu Nori', category: 'Philanthropist' },
  { name: 'Sri G.V. Krishna Reddy', category: 'Philanthropist' },
  { name: 'Mrs. Kasthuri & Mr. Prasad Rao', category: 'Philanthropist' },
  { name: 'Kirloskar Theratronic', category: 'Healthcare & Technology' },
  { name: 'Sri Nama Nageshwar Rao, MP', category: 'Philanthropist' },
  { name: 'Penna Cement Industries Ltd.', category: 'Banking & Corporate' },
  { name: 'Rotary Club of Secunderabad', category: 'Trust & Foundation' },
  { name: 'Mrs. Sadhana & Dr. Malla Reddy Pailla', category: 'Philanthropist' },
  { name: 'TANA Foundation', category: 'Trust & Foundation' },
  { name: 'Andhra Bank', category: 'Banking & Corporate' },
  { name: 'State Bank of India', category: 'Banking & Corporate' },
  { name: 'Kakinada Seaports', category: 'Banking & Corporate' },
  { name: 'Rekha Rajasekhar Foundation', category: 'Trust & Foundation' },
  { name: 'Prolifics India Pvt. Ltd.', category: 'Banking & Corporate' },
  { name: 'Deevyashakti India Pvt. Ltd.', category: 'Banking & Corporate' },
  { name: 'LIC Golden Jubilee Foundation', category: 'Trust & Foundation' },
];
