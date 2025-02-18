import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import CTABanner from './components/CTABanner';
import Footer from './components/Footer';
import AnimatedSection from './components/AnimatedSection';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <AnimatedSection>
        <Features />
      </AnimatedSection>
      <AnimatedSection delay={0.1}>
        <HowItWorks />
      </AnimatedSection>
      <AnimatedSection delay={0.2}>
        <Testimonials />
      </AnimatedSection>
      <AnimatedSection delay={0.3}>
        <Pricing />
      </AnimatedSection>
      <AnimatedSection delay={0.4}>
        <CTABanner />
      </AnimatedSection>
      <Footer />
    </div>
  );
}

export default App;