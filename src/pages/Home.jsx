import React from 'react';
import Navigation from '@/components/landing/Navigation';
import PulsingBackground from '@/components/landing/PulsingBackground';
import HeroSection from '@/components/landing/HeroSection';
import BenefitsSection from '@/components/landing/BenefitsSection';
import HowItWorksSection from '@/components/landing/HowItWorksSection';
import FreeContentSection from '@/components/landing/FreeContentSection';
import DownloadSection from '@/components/landing/DownloadSection';
import PricingSection from '@/components/landing/PricingSection';
import WaitlistSection from '@/components/landing/WaitlistSection';
import AppScreenshotsSection from '@/components/landing/AppScreenshotsSection';
import ContactSection from '@/components/landing/ContactSection';
import Footer from '@/components/landing/Footer';
import SectionDivider from '@/components/landing/SectionDivider';
import NewsTicker from '@/components/landing/NewsTicker';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <PulsingBackground />
      <Navigation />
      <HeroSection />
      <NewsTicker />
      <SectionDivider />
      <HowItWorksSection />
      <SectionDivider />
      <AppScreenshotsSection />
      <SectionDivider />
      <PricingSection />
      <NewsTicker />
      <BenefitsSection />
      <SectionDivider />
      <FreeContentSection />
      <SectionDivider />

      <DownloadSection />
      <SectionDivider />
      <WaitlistSection />
      <NewsTicker />
      <ContactSection />
      <Footer />
    </div>
  );
}