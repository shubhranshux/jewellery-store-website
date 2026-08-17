import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QuoteSection from './components/QuoteSection';
import StatsShowcase from './components/StatsShowcase';
import ProductSection from './components/ProductSection';
import CollectionsSection from './components/CollectionsSection';
import EditorialSection from './components/EditorialSection';
import TestimonialsSection from './components/TestimonialsSection';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { NoiseOverlay, CursorGlow } from './utils/animations';
import SmoothScroll from './utils/SmoothScroll';

const App = () => {
  return (
    <SmoothScroll>
      <div className="min-h-screen bg-background text-primary-text font-sans">
        <NoiseOverlay />
        <CursorGlow />
        <Navbar />
        <main>
          <Hero />
          <QuoteSection />
          <StatsShowcase />
          <EditorialSection />
          <ProductSection />
          <CollectionsSection />
          <TestimonialsSection />
          <FAQSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
};

export default App;