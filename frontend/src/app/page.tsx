"use client";

import HeroSection from '@/components/landing/HeroSection';
import FeaturesSection from '@/components/landing/FeaturesSection';
import PreviewSection from '@/components/landing/PreviewSection';
import Footer from '@/components/landing/Footer';

const LandingPage = () => {
  return (
    <div className="bg-white">
      <HeroSection />
      <FeaturesSection />
      <PreviewSection />
      <Footer />
    </div>
  );
};

export default LandingPage