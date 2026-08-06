import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { HowItWorks } from './components/HowItWorks';
import { InquiryForm } from './components/InquiryForm';
import { LocationCard } from './components/LocationCard';
import { CustomerDashboard } from './components/CustomerDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { AuthModal } from './components/AuthModal';
import { TermsModals } from './components/TermsModals';
import { SetupGuideModal } from './components/SetupGuideModal';
import { Footer } from './components/Footer';

export function AppContent() {
  const [activeView, setActiveView] = useState<'home' | 'dashboard' | 'admin'>('home');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [activeTermsModal, setActiveTermsModal] = useState<'privacy' | 'terms' | 'use' | null>(null);
  const [setupGuideOpen, setSetupGuideOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string>('');

  const scrollToInquiryForm = () => {
    setActiveView('home');
    setTimeout(() => {
      const elem = document.getElementById('inquiry-form');
      if (elem) {
        elem.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleSelectService = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    scrollToInquiryForm();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased flex flex-col justify-between selection:bg-cyan-500 selection:text-slate-950">
      
      {/* Top Navbar */}
      <Navbar
        onOpenAuth={() => setAuthModalOpen(true)}
        activeView={activeView}
        setActiveView={setActiveView}
        onOpenInquiry={scrollToInquiryForm}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {activeView === 'home' && (
          <>
            <Hero onOpenInquiry={scrollToInquiryForm} />
            <About />
            <Services onSelectService={handleSelectService} />
            <HowItWorks />
            <InquiryForm
              preselectedService={preselectedService}
              onOpenAuth={() => setAuthModalOpen(true)}
              onInquirySubmitted={() => {
                // Optional action after submission
              }}
            />
            <LocationCard />
          </>
        )}

        {activeView === 'dashboard' && (
          <CustomerDashboard
            onNewInquiryClick={scrollToInquiryForm}
          />
        )}

        {activeView === 'admin' && (
          <AdminDashboard />
        )}
      </main>

      {/* Footer */}
      <Footer
        onOpenPrivacy={() => setActiveTermsModal('privacy')}
        onOpenTerms={() => setActiveTermsModal('terms')}
        onOpenUse={() => setActiveTermsModal('use')}
        onOpenSetupGuide={() => setSetupGuideOpen(true)}
        onNavigateHome={() => {
          setActiveView('home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
      />

      {/* Terms & Policies Modals */}
      <TermsModals
        activeModal={activeTermsModal}
        onClose={() => setActiveTermsModal(null)}
      />

      {/* Netlify & Firebase Setup Guide Modal */}
      <SetupGuideModal
        isOpen={setupGuideOpen}
        onClose={() => setSetupGuideOpen(false)}
      />

    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
