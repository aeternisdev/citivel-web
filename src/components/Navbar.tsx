import React, { useState } from 'react';
import logoFull from '../assets/logo-full-citivel.svg';
import { useContactModal } from '../contexts/ContactModalContext';

interface NavbarProps {
  className?: string;
}

const Navbar: React.FC<NavbarProps> = ({ className = '' }) => {
  const { openModal } = useContactModal();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false); // Cerrar menú móvil al hacer click
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className={`bg-white/80 backdrop-blur-md rounded-[20px] fixed top-0 left-0 right-0 mt-3 z-50 mx-5 ${className}`}>
      <div className="w-[100%] mx-auto px-6 py-4 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center h-14">
          {/* Logo */}
          <div className="flex items-center">
            <img 
              src={logoFull} 
              alt="Citivel" 
              className="h-8 w-auto"
            />
          </div>

          {/* Desktop Navigation Links and Action Buttons */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Home Link */}
            <a 
              href="/" 
              className="text-black hover:text-gray-700 px-2 py-1.5 text-sm font-medium transition-colors"
            >
              Home
            </a>

            {/* Services Link */}
            <button 
              onClick={() => scrollToSection('services')}
              className="text-black hover:text-gray-700 px-2 py-1.5 text-sm font-medium transition-colors"
            >
              Services
            </button>

            {/* Cases Link */}
            <a 
              href="/case-studies" 
              className="text-black hover:text-gray-700 px-2 py-1.5 text-sm font-medium transition-colors"
            >
              Cases
            </a>

            {/* FAQ Link */}
            <button 
              onClick={() => scrollToSection('faq')}
              className="text-black hover:text-gray-700 px-2 py-1.5 text-sm font-medium transition-colors"
            >
              FAQ
            </button>

            {/* Action Buttons */}
            <div className="flex items-center space-x-3 ml-6">
              <button 
                onClick={openModal}
                className="bg-gradient-to-b from-[#4D5052] to-[#25282B] text-white hover:from-[#5D6062] hover:to-[#35383B] px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200"
              >
                Get in Touch
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMobileMenu}
              className="text-black hover:text-gray-700 p-2 transition-colors"
              aria-label="Toggle mobile menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 pt-4 pb-4">
            <div className="flex flex-col space-y-4">
              {/* Home Link */}
              <a 
                href="/" 
                className="text-black hover:text-gray-700 px-2 py-2 text-sm font-medium transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </a>

              {/* Services Link */}
              <button 
                onClick={() => scrollToSection('services')}
                className="text-black hover:text-gray-700 px-2 py-2 text-sm font-medium transition-colors text-left"
              >
                Services
              </button>

              {/* Cases Link */}
              <a 
                href="/case-studies" 
                className="text-black hover:text-gray-700 px-2 py-2 text-sm font-medium transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Cases
              </a>

              {/* FAQ Link */}
              <button 
                onClick={() => scrollToSection('faq')}
                className="text-black hover:text-gray-700 px-2 py-2 text-sm font-medium transition-colors text-left"
              >
                FAQ
              </button>

              {/* Mobile Action Button */}
              <div className="pt-2">
                <button 
                  onClick={() => {
                    openModal();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full bg-gradient-to-b from-[#4D5052] to-[#25282B] text-white hover:from-[#5D6062] hover:to-[#35383B] px-5 py-3 rounded-full text-sm font-medium transition-all duration-200"
                >
                  Get in Touch
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar; 