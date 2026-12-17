import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { HeroCarousel } from './components/HeroCarousel';
import { FreeCareNotice } from './components/FreeCareNotice';
import { FoundersTribute } from './components/FoundersTribute';
import { DonorMarquee } from './components/DonorMarquee';
import { NewsEventsSection } from './components/NewsEventsSection';
import { OncologyPillars } from './components/OncologyPillars';
import { WhyChooseUs } from './components/WhyChooseUs';
import { TestimonialsBand } from './components/TestimonialsBand';
import { AwardsSection } from './components/AwardsSection';
import { PatientsFeedback } from './components/PatientsFeedback';
import { CollaboratorsSection } from './components/CollaboratorsSection';
import { VisitorsCountBand } from './components/VisitorsCountBand';
import { EducationResearchSection } from './components/EducationResearchSection';
import { Footer } from './components/Footer';
import { SearchOverlay } from './components/SearchOverlay';
import { DonatePage } from './pages/DonatePage';
import { AboutPage } from './pages/AboutPage';
import { DepartmentsPage } from './pages/DepartmentsPage';
import { DoctorsPage } from './pages/DoctorsPage';
import { BookAppointmentPage } from './pages/BookAppointmentPage';
import { AddlifePage } from './pages/AddlifePage';
import { PatientCarePage } from './pages/PatientCarePage';
import { AcademicsPage } from './pages/AcademicsPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { CareersPage } from './pages/CareersPage';
import { InternationalPatientsPage } from './pages/InternationalPatientsPage';
import { CancerRiskAssessmentPage } from './pages/CancerRiskAssessmentPage';

function HomePage() {
  return (
    <>
      <HeroCarousel />
      <FreeCareNotice />
      <FoundersTribute />
      <DonorMarquee />
      <NewsEventsSection />
      <OncologyPillars />
      <WhyChooseUs />
      <TestimonialsBand />
      <AwardsSection />
      <PatientsFeedback />
      <CollaboratorsSection />
      <VisitorsCountBand />
      <EducationResearchSection />
    </>
  );
}

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar onOpenSearch={() => setSearchOpen(true)} />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/addlife" element={<AddlifePage />} />
          <Route path="/departments" element={<DepartmentsPage />} />
          <Route path="/doctors" element={<DoctorsPage />} />
          <Route path="/book-appointment" element={<BookAppointmentPage />} />
          <Route path="/patient-care" element={<PatientCarePage />} />
          <Route path="/academics" element={<AcademicsPage />} />
          <Route path="/donate" element={<DonatePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/international-patients" element={<InternationalPatientsPage />} />
          <Route path="/cancer-risk-assessment" element={<CancerRiskAssessmentPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
