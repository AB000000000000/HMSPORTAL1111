import React, { useState } from 'react';
import { Header } from './components/layout/Header';
import { HeroSection } from './components/hero/HeroSection';
import { SolutionsSection } from './components/solutions/SolutionsSection';
import { ModulesSection } from './components/modules/ModulesSection';
import { ProductShowcase } from './components/showcase/ProductShowcase';
import { PatientJourney } from './components/journey/PatientJourney';
import { BenefitsSection } from './components/benefits/BenefitsSection';
import { SecuritySection } from './components/security/SecuritySection';
import { PricingSection } from './components/pricing/PricingSection';
import { GettingStartedSection } from './components/onboarding/GettingStartedSection';
import { FAQSection } from './components/faq/FAQSection';
import { FinalCtaSection } from './components/cta/FinalCtaSection';
import { Footer } from './components/layout/Footer';
import { DemoModal } from './components/modals/DemoModal';
import { LoginModal } from './components/modals/LoginModal';

export default function App() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [selectedPlanForDemo, setSelectedPlanForDemo] = useState<string | undefined>(undefined);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  const handleOpenDemo = (planId?: string) => {
    setSelectedPlanForDemo(planId);
    setDemoModalOpen(true);
  };

  const handleOpenLogin = () => {
    // If external login URL is provided in env, redirect; otherwise open informative modal
    const loginUrl = import.meta.env.VITE_HMS_LOGIN_URL;
    if (loginUrl) {
      window.location.href = loginUrl;
    } else {
      setLoginModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F8FA] text-[#102D4F]">
      {/* SECTION 01: HEADER */}
      <Header
        onOpenDemo={() => handleOpenDemo()}
        onOpenLogin={handleOpenLogin}
      />

      <main className="flex-1">
        {/* SECTION 02: HERO SECTION (with Dashboard Preview) */}
        <HeroSection onOpenDemo={() => handleOpenDemo()} />

        {/* SECTION 03: SOLUTIONS FOR EVERY HEALTHCARE FACILITY */}
        <SolutionsSection />

        {/* SECTION 04: PRODUCT MODULES (Bento Grid + 19 Modules) */}
        <ModulesSection />

        {/* SECTION 05: INTERACTIVE PRODUCT SHOWCASE */}
        <ProductShowcase />

        {/* SECTION 06: CONNECTED PATIENT JOURNEY */}
        <PatientJourney />

        {/* SECTION 07: WHY HMS CURA? */}
        <BenefitsSection />

        {/* SECTION 08: SECURITY AND INTEROPERABILITY */}
        <SecuritySection />

        {/* SECTION 09 & 10: PRICING & PRICING CALCULATOR */}
        <PricingSection onOpenDemo={(planId) => handleOpenDemo(planId)} />

        {/* SECTION 11: GETTING STARTED */}
        <GettingStartedSection onOpenDemo={() => handleOpenDemo()} />

        {/* SECTION 12: FAQ */}
        <FAQSection />

        {/* SECTION 13: FINAL CALL TO ACTION */}
        <FinalCtaSection onOpenDemo={() => handleOpenDemo()} />
      </main>

      {/* SECTION 14: FOOTER */}
      <Footer
        onOpenDemo={() => handleOpenDemo()}
        onOpenLogin={handleOpenLogin}
      />

      {/* Interactive Modals */}
      <DemoModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        selectedPlanId={selectedPlanForDemo}
      />

      <LoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onOpenDemo={() => handleOpenDemo()}
      />
    </div>
  );
}
