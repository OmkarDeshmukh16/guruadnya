import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { TrustProvider } from './context/TrustContext.jsx';
import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { AboutPage } from './pages/AboutPage.jsx';
import { WorkPage } from './pages/WorkPage.jsx';
import { SanctuaryPage } from './pages/SanctuaryPage.jsx';
import { StoriesPage } from './pages/StoriesPage.jsx';
import { VolunteerPage } from './pages/VolunteerPage.jsx';
import { ReportPage } from './pages/ReportPage.jsx';
import { ContactPage } from './pages/ContactPage.jsx';
import { DonatePage } from './pages/DonatePage.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <TrustProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/sanctuary" element={<SanctuaryPage />} />
            <Route path="/stories" element={<StoriesPage />} />
            <Route path="/volunteer" element={<VolunteerPage />} />
            <Route path="/report" element={<ReportPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/donate" element={<DonatePage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </TrustProvider>
  );
}

export default App;
