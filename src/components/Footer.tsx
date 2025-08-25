import React from 'react';
import { useContactModal } from '../contexts/ContactModalContext';

interface FooterProps {
  className?: string;
}

const Footer: React.FC<FooterProps> = ({ className = '' }) => {
  const { openModal } = useContactModal();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className={`bg-[#0C0D0E] text-white py-16 rounded-[40px] px-8 lg:px-12 ${className}`}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Company Logo and Info */}
        <div>
          <img 
            src="/src/assets/logo-full-citivel-white.svg" 
            alt="Citivel Logo" 
            className="h-8 mb-6"
          />
          <p className="text-white/50 text-regular text-sm">
            Transforming the Future, Impacting the Present
          </p>
        </div>

        {/* Navigation Links */}
        <div>
          <h4 className="text-white/50 text-sm font-regular mb-4">Navigation</h4>
          <ul className="space-y-3">
            <li className="text-white hover:text-gray-300 transition-colors cursor-pointer">
              <a href="/">Home</a>
            </li>
            <li className="text-white hover:text-gray-300 transition-colors cursor-pointer">
              <button 
                onClick={() => scrollToSection('services')}
                className="text-white hover:text-gray-300 transition-colors"
              >
                Services
              </button>
            </li>
            <li className="text-white hover:text-gray-300 transition-colors cursor-pointer">
              <a href="/case-studies">Cases</a>
            </li>
            <li className="text-white hover:text-gray-300 transition-colors cursor-pointer">
              <button 
                onClick={() => scrollToSection('faq')}
                className="text-white hover:text-gray-300 transition-colors"
              >
                FAQ
              </button>
            </li>
          </ul>
        </div>

        {/* Contact Information */}
        <div>
          <h4 className="text-white/50 text-sm font-regular mb-4">Contact</h4>
          <ul className="space-y-3">
            <li className="text-white hover:text-gray-300 transition-colors cursor-pointer text-sm">
              <button 
                onClick={openModal}
                className="text-white hover:text-gray-300 transition-colors"
              >
                Get in Touch
              </button>
            </li>
            <li className="text-white text-sm">info@citivel.com</li>
            <li className="text-white text-sm">2261 Market Street</li>
            <li className="text-white text-sm">San Francisco, CA 94114</li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h4 className="text-white/50 text-sm font-regular mb-4">Social</h4>
          <ul className="space-y-3">
            <li className="text-white hover:text-gray-300 transition-colors cursor-pointer text-sm">
              <a 
                href="https://www.linkedin.com/company/citivel/?originalSubdomain=uy" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-gray-300 transition-colors"
              >
                LinkedIn
              </a>
            </li>
            <li className="text-white hover:text-gray-300 transition-colors cursor-pointer text-sm">
              <a 
                href="https://www.instagram.com/citivel/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-gray-300 transition-colors"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright and Legal */}
      <div className="mt-12 pt-8 border-t border-gray-800 text-center">
        <p className="text-white/50 text-light text-sm">
          © 2025 Citivel. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer; 