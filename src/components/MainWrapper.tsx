import React from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import SecondarySection from './SecondarySection';
import ProductSection from './ProductSection';
import AccountsModules from './AccountsModules';
import TestimonialsSection from './TestimonialsSection';
import FAQSection from './FAQSection';
import GetStartedSection from './GetStartedSection';
import Footer from './Footer';

interface MainWrapperProps {
  children?: React.ReactNode;
  className?: string;
}

const MainWrapper: React.FC<MainWrapperProps> = ({ children, className = '' }) => {
  return (
    <div className={className}>
      {/* Primer módulo: Navbar + Hero */}
      <div className="bg-white rounded-[40px] mb-[2px]">
        <Navbar />
        <div className="px-4 sm:px-8 lg:px-12 pb-8 pt-16 sm:pt-20 lg:pt-24">
          <Hero />
          {children}
        </div>
      </div>
      
      {/* Segundo módulo: SecondarySection */}
      <div className="mb-[2px]">
        <SecondarySection />
      </div>
      
      {/* Tercer módulo: ProductSection */}
      <div className="mb-[2px]">
        <ProductSection />
      </div>

      {/* Quinto módulo: TestimonialsSection */}
      <div className="mb-[2px]">
        <TestimonialsSection />
      </div>
      
      {/* Sexto módulo: FAQSection */}
      <div className="mb-[2px]">
        <FAQSection />
      </div>
      
      {/* Séptimo módulo: GetStartedSection */}
      <div className="mb-[2px]">
        <GetStartedSection />
      </div>
      
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default MainWrapper; 