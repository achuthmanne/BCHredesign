import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, PhoneCall, X } from 'lucide-react';

interface AppointmentDoctorRow {
  sno: string;
  doctorId?: string;
  doctor: string;
  department: string;
  timing: string;
  contact: string;
}

interface AppointmentDesk {
  id: string;
  title: string;
  prompt: string;
  note?: string;
  rows?: AppointmentDoctorRow[];
}

const SURGICAL_APPOINTMENT_ROWS: AppointmentDoctorRow[] = [
  { sno: '01', doctorId: 'dr-t-subramanyeshwar-rao', doctor: 'Dr. T. Subramanyeshwar Rao', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '02', doctorId: 'dr-l-m-chandra-shekara-rao-s', doctor: 'Dr. L.M. Chandra Shekara Rao.S', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '03', doctorId: 'dr-chandra-c-k-naidu', doctor: 'Dr. Chandra C.K.Naidu', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '04', doctorId: 'dr-sujit-c-patnaik', doctor: 'Dr. Sujit.C.Patnayak', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '05', doctorId: 'dr-r-rajagopalan', doctor: 'Dr. R. Rajagopalan', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '06', doctorId: 'dr-hemant-kumar-onkar-nemade', doctor: 'Dr. Hemant Kumar Onkar Nemade', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '07', doctorId: 'dr-k-venkateswara-rao', doctor: 'Dr. K. Venkateswara Rao', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '08', doctorId: 'dr-rakesh-m-sharma', doctor: 'Dr. Rakesh Sharma Manilal', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '09', doctorId: 'dr-madiraju-ramanuja-rao', doctor: 'Dr. Madiraju Ramanuja Rao', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '10', doctorId: 'dr-sai-rajendra', doctor: 'Dr. Sai Rajendra', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '11', doctorId: 'dr-g-t-jonathan', doctor: 'Dr. G. T. Jonathan', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '12', doctorId: 'dr-sravan-kumar-ch', doctor: 'Dr. Sravan Kumar Ch.', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '13', doctorId: 'dr-pratap-reddy', doctor: 'Dr. Pratap Reddy', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '14', doctorId: 'dr-nuvvula-rambabu', doctor: 'Dr. Nuvvula Rambabu', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '15', doctorId: 'dr-syed-nusrath', doctor: 'Dr. Syed Nusrath', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '16', doctorId: 'dr-pradeep-keshri', doctor: 'Dr. Pradeep Keshri', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '17', doctorId: 'dr-rajesh-yellinedi', doctor: 'Dr. Rajesh Yellinedi', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '18', doctorId: 'dr-srijan-shukla', doctor: 'Dr. Srijan Shukla', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '19', doctor: 'Dr. Rahul Surapaneni', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '20', doctorId: 'dr-nisha-hariharan', doctor: 'Dr. Nisha Hariharan', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '21', doctorId: 'dr-srinath-m-gupta', doctor: 'Dr. Srinath Gupta', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '22', doctorId: 'dr-musali-siddartha-reddy', doctor: 'Dr. Musali Siddartha Reddy', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '23', doctorId: 'dr-zeeba-usofi', doctor: 'Dr. Zeeba Usofi', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '24', doctorId: 'dr-n-n-v-ranjit-kumar', doctor: 'Dr. Nelukurthi Naga Venkata Ranjit Kumar', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '25', doctorId: 'dr-m-nikhil', doctor: 'Dr. M. Nikhil', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '26', doctorId: 'dr-janaki', doctor: 'Dr. Janaki', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '27', doctor: 'Dr. Prathima Kanumuri', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '28', doctorId: 'dr-anil-kumar-a', doctor: 'Dr. Anil Kumar. A', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '29', doctor: 'Dr. D.Mukunda Reddy', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
  { sno: '30', doctor: 'Dr. M.Vishnu Swaroop Reddy', department: 'Surgical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90105 07439' },
];

const MEDICAL_APPOINTMENT_ROWS: AppointmentDoctorRow[] = [
  { sno: '01', doctorId: 'dr-senthil-j-rajappa', doctor: 'Dr. Senthil J. Rajappa', department: 'Medical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '9912223613' },
  { sno: '02', doctorId: 'dr-a-santa', doctor: 'Dr. A. Santa', department: 'Medical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '9912223614' },
  { sno: '03', doctorId: 'dr-veerendra-patil', doctor: 'Dr. Veerendra Patil', department: 'Medical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '9912223614' },
  { sno: '04', doctorId: 'dr-krishna-mohan', doctor: 'Dr. Krishna Mohan', department: 'Medical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '9912223614' },
  { sno: '05', doctorId: 'dr-rakesh-pinninti', doctor: 'Dr. Rakesh Pinninti', department: 'Medical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '9912223614' },
  { sno: '06', doctorId: 'dr-pallavi-s-ladda', doctor: 'Dr. Pallavi S Ladda', department: 'Medical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '9912223614' },
  { sno: '07', doctorId: 'dr-sanath-k', doctor: 'Dr.Sanath.K', department: 'Medical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '9912223613' },
  { sno: '08', doctorId: 'dr-nikhil-pathi', doctor: 'Dr. Nikhil Pathi', department: 'Medical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '9912223614' },
  { sno: '09', doctorId: 'dr-kinjal-shah', doctor: 'Dr. Kinjal Shah', department: 'Medical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '9912223614' },
  { sno: '10', doctorId: 'dr-rohan-t', doctor: 'Dr. Rohan .T', department: 'Medical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '9912223614' },
  { sno: '11', doctorId: 'dr-raveena-gullapalli', doctor: 'Dr. Raveena Gullapalli', department: 'Medical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '9912223614' },
  { sno: '12', doctorId: 'dr-divya-gandrala', doctor: 'Dr. Divya Gandrala', department: 'Medical Oncology', timing: 'Between 9:00am – 4:00pm', contact: '9912223614' },
];

const BREAST_APPOINTMENT_ROWS: AppointmentDoctorRow[] = [
  { sno: '01', doctorId: 'dr-chandra-c-k-naidu', doctor: 'Dr. Chandra C.K.Naidu', department: 'Breast Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90594 63300' },
  { sno: '02', doctorId: 'dr-madiraju-ramanuja-rao', doctor: 'Dr. M Ramanuja Rao', department: 'Breast Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90594 63300' },
  { sno: '03', doctorId: 'dr-nisha-hariharan', doctor: 'Dr. Nisha Hariharan', department: 'Breast Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90594 63300' },
  { sno: '04', doctor: 'Dr. Prathima Kanumuri', department: 'Breast Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90594 63300' },
];

const URO_APPOINTMENT_ROWS: AppointmentDoctorRow[] = [
  { sno: '01', doctorId: 'dr-rakesh-m-sharma', doctor: 'Dr. Rakesh Sharma Manilal', department: 'Uro Oncology', timing: 'Between 9:00am – 4:00pm', contact: '77021 00673' },
];

const HEAD_NECK_APPOINTMENT_ROWS: AppointmentDoctorRow[] = [
  { sno: '01', doctorId: 'dr-l-m-chandra-shekara-rao-s', doctor: 'Dr. L.M. Chandra Shekara Rao.S', department: 'Head & Neck', timing: 'Between 9:00am – 4:00pm', contact: '91543 63633' },
  { sno: '02', doctorId: 'dr-g-t-jonathan', doctor: 'Dr. G. T. Jonathan', department: 'Head & Neck', timing: 'Between 9:00am – 4:00pm', contact: '91543 63633' },
  { sno: '03', doctorId: 'dr-sravan-kumar-ch', doctor: 'Dr. Sravan Kumar Ch.', department: 'Head & Neck', timing: 'Between 9:00am – 4:00pm', contact: '91543 63633' },
  { sno: '04', doctorId: 'dr-hemant-kumar-onkar-nemade', doctor: 'Dr. HEMANTKUMAR ONKAR NEMADE', department: 'Head & Neck', timing: 'Between 9:00am – 4:00pm', contact: '91543 63633' },
  { sno: '05', doctor: 'Dr.Thaduri Abhinav', department: 'Head & Neck', timing: 'Between 9:00am – 4:00pm', contact: '91543 63633' },
  { sno: '06', doctor: 'Dr Akula Anil Kumar', department: 'Head & Neck', timing: 'Between 9:00am – 4:00pm', contact: '91543 63633' },
  { sno: '07', doctorId: 'dr-pradeep-keshri', doctor: 'Dr. Pradeep Keshri', department: 'Head & Neck', timing: 'Between 9:00am – 4:00pm', contact: '91543 63633' },
];

const RADIATION_APPOINTMENT_ROWS: AppointmentDoctorRow[] = [
  { sno: '01', doctorId: 'dr-deleep-kumar-gudipudi', doctor: 'Dr. Deleep Kumar Gudipudi', department: 'Radiation Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90327 02200' },
  { sno: '02', doctorId: 'dr-a-krishnam-raju', doctor: 'Dr. A.Krishnam Raju', department: 'Radiation Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90327 02200' },
  { sno: '03', doctorId: 'dr-sudhakar-kumar-v', doctor: 'Dr. Sudhakar Kumar. V', department: 'Radiation Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90327 02200' },
  { sno: '04', doctorId: 'dr-tasneem-rushdi', doctor: 'Dr.Tasneem Rushdi', department: 'Radiation Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90327 02200' },
  { sno: '05', doctorId: 'dr-rohith-singareddy', doctor: 'Dr Rohith Singareddy', department: 'Radiation Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90327 02200' },
  { sno: '06', doctorId: 'dr-ashwini-gopal', doctor: 'Dr. Ashwini Gopal', department: 'Radiation Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90327 02200' },
  { sno: '07', doctorId: 'dr-heena-kauser', doctor: 'Dr. Heena Kauser', department: 'Radiation Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90327 02200' },
  { sno: '08', doctorId: 'dr-akkineni-naga-prasanthi', doctor: 'Dr. Akkineni Naga Prasanthi', department: 'Radiation Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90327 02200' },
  { sno: '09', doctorId: 'dr-p-vaishnavi-reddy', doctor: 'Dr. P. Vaishnavi Reddy', department: 'Radiation Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90327 02200' },
  { sno: '10', doctorId: 'dr-madhuri-kavikondala', doctor: 'Dr. Madhuri Kavikondala', department: 'Radiation Oncology', timing: 'Between 9:00am – 4:00pm', contact: '90327 02200' },
];

const OTHER_APPOINTMENT_ROWS: AppointmentDoctorRow[] = [
  { sno: '01', doctor: 'Supportive Facilities', department: 'Any Other', timing: 'Between 9:00am – 4:00pm', contact: '81438 49008' },
  { sno: '02', doctor: 'Supportive Facilities', department: 'Any Other', timing: 'Between 9:00am – 4:00pm', contact: '81438 79008' },
];

const APPOINTMENT_DESKS: AppointmentDesk[] = [
  {
    id: 'surgical-oncology',
    title: 'Surgical Oncology Appointment',
    prompt: 'For Surgical Oncology Appointments Please Click Details for more information',
    note: 'Note: Surgical Oncology Appointments will be confirmed by Phone. Payment to be made at the time of visit to the hospital.',
    rows: SURGICAL_APPOINTMENT_ROWS,
  },
  {
    id: 'medical-oncology',
    title: 'Medical Oncology Appointment',
    prompt: 'For Medical Oncology Appointments Please Click Details for more information',
    note: 'Note: Medical Oncology Appointments will be confirmed by Phone. Payment to be made at the time of visit to the hospital.',
    rows: MEDICAL_APPOINTMENT_ROWS,
  },
  {
    id: 'breast-oncology',
    title: 'Breast Oncology Appointment',
    prompt: 'For Breast Oncology Appointments Please Click Details for more information',
    note: 'Note: Breast Oncology Appointments will be confirmed by Phone. Payment to be made at the time of visit to the hospital.',
    rows: BREAST_APPOINTMENT_ROWS,
  },
  {
    id: 'uro-oncology',
    title: 'Uro Oncology Appointment',
    prompt: 'For Uro Oncology Appointments Please Click Details for more information',
    note: 'Note: Uro Oncology Appointments will be confirmed by Phone. Payment to be made at the time of visit to the hospital.',
    rows: URO_APPOINTMENT_ROWS,
  },
  {
    id: 'head-neck',
    title: 'Head & Neck Appointment',
    prompt: 'For Head & Neck Appointments Please Click Details for more information',
    note: 'Note: Head & Neck Appointments will be confirmed by Phone. Payment to be made at the time of visit to the hospital.',
    rows: HEAD_NECK_APPOINTMENT_ROWS,
  },
  {
    id: 'radiation-oncology',
    title: 'Radiation Oncology Appointment',
    prompt: 'For Radiation Oncology Appointments Please Click Details for more information',
    note: 'Note: Radiation Oncology Appointments will be confirmed by Phone. Payment to be made at the time of visit to the hospital.',
    rows: RADIATION_APPOINTMENT_ROWS,
  },
  {
    id: 'other',
    title: 'Other Appointments',
    prompt: 'For Any Other Appointments',
    note: 'Note: Any Other Appointments will be confirmed by Phone. Payment to be made at the time of visit to the hospital.',
    rows: OTHER_APPOINTMENT_ROWS,
  },
];

function findDeskForDoctor(doctorId: string, deptId: string): string | null {
  if (doctorId) {
    const deskByRow = APPOINTMENT_DESKS.find((desk) =>
      desk.rows?.some((row) => row.doctorId === doctorId)
    );
    if (deskByRow) return deskByRow.id;
  }
  if (deptId && APPOINTMENT_DESKS.some((d) => d.id === deptId)) {
    return deptId;
  }
  if (deptId || doctorId) {
    return 'other';
  }
  return null;
}

export function BookAppointmentPage() {
  const [searchParams] = useSearchParams();
  const docParam = searchParams.get('doctor') ?? '';
  const deptParam = searchParams.get('dept') ?? '';

  const [activeDeskId, setActiveDeskId] = useState<string | null>(() =>
    findDeskForDoctor(docParam, deptParam)
  );
  const highlightedRowRef = useRef<HTMLTableRowElement | null>(null);

  useEffect(() => {
    const matched = findDeskForDoctor(docParam, deptParam);
    if (matched) setActiveDeskId(matched);
  }, [docParam, deptParam]);

  useEffect(() => {
    if (!activeDeskId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveDeskId(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeDeskId]);

  useEffect(() => {
    if (activeDeskId && highlightedRowRef.current) {
      highlightedRowRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [activeDeskId, docParam]);

  const activeDesk = APPOINTMENT_DESKS.find((d) => d.id === activeDeskId) ?? null;

  return (
    <div className="w-full bg-white text-slate-900">
      <section className="w-full bg-white py-8 sm:py-12" aria-label="Book Appointment">
        <div className="w-full px-4 sm:px-8 lg:px-12 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
              Book Appointment
            </h1>

            <Link
              to="/doctors"
              className="inline-flex items-center gap-1.5 rounded-none border border-slate-300 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 transition-colors hover:border-[#9B56B7] hover:text-[#9B56B7]"
            >
              <ArrowLeft className="h-4 w-4" />
              All Doctors
            </Link>
          </div>

          {/* Full-Width Specialty Appointment Rows */}
          <div className="divide-y divide-slate-200 border border-slate-200 bg-white rounded-none">
            {APPOINTMENT_DESKS.map((desk) => (
              <div
                key={desk.id}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-5 py-4"
              >
                <p className="text-sm sm:text-base font-medium text-slate-800">{desk.prompt}</p>

                <button
                  type="button"
                  onClick={() => setActiveDeskId(desk.id)}
                  className="inline-flex items-center justify-center rounded-none bg-[#9B56B7] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#8342A0] cursor-pointer shrink-0"
                >
                  DETAILS
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment Details Overlay Modal */}
      {activeDesk && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={activeDesk.title}
          onClick={() => setActiveDeskId(null)}
        >
          <div
            className="w-full max-w-5xl max-h-[88vh] flex flex-col rounded-none border border-slate-200 bg-white overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4 bg-white">
              <div className="space-y-1">
                <h2 className="text-lg sm:text-xl font-semibold text-slate-900">
                  {activeDesk.title}
                </h2>
                {activeDesk.note && (
                  <p className="text-xs sm:text-sm text-slate-600">{activeDesk.note}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setActiveDeskId(null)}
                aria-label="Close overlay"
                className="flex h-9 w-9 items-center justify-center rounded-none text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Table Body */}
            <div className="overflow-y-auto p-4 sm:p-6">
              {activeDesk.rows && activeDesk.rows.length > 0 ? (
                <div className="overflow-x-auto border border-slate-200">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-600">
                        <th className="px-4 py-3 w-16">S.No</th>
                        <th className="px-4 py-3">Doctor</th>
                        <th className="px-4 py-3">Department</th>
                        <th className="px-4 py-3">Timing</th>
                        <th className="px-4 py-3">Contact No</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {activeDesk.rows.map((row) => {
                        const isMatched = Boolean(docParam && row.doctorId === docParam);
                        return (
                          <tr
                            key={row.sno}
                            ref={isMatched ? highlightedRowRef : undefined}
                            className={
                              isMatched
                                ? 'bg-[#F7EFFB] border-l-4 border-l-[#9B56B7]'
                                : 'bg-white'
                            }
                          >
                            <td className="px-4 py-3 font-sharp-num text-slate-600">
                              {row.sno}
                            </td>
                            <td className="px-4 py-3 font-medium text-slate-900">
                              {row.doctor}
                            </td>
                            <td className="px-4 py-3 text-slate-600">{row.department}</td>
                            <td className="px-4 py-3 text-slate-600">{row.timing}</td>
                            <td className="px-4 py-3">
                              <a
                                href={`tel:${row.contact.replace(/\s+/g, '')}`}
                                className="inline-flex items-center gap-1.5 font-sharp-num font-semibold text-[#9B56B7] hover:underline"
                              >
                                <PhoneCall className="h-3.5 w-3.5 shrink-0" />
                                {row.contact}
                              </a>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="py-8 text-center space-y-2 text-sm text-slate-600">
                  <p>Appointment schedule &amp; contact numbers will be added here next.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
