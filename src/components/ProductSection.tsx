import React from 'react';
import appSvg from '../assets/volt-project/app.svg';
import softwareSvg from '../assets/volt-project/software.svg';
import aiSvg from '../assets/volt-project/ai.svg';
import blockchainSvg from '../assets/volt-project/blockchain.svg';

interface ProductSectionProps {
  className?: string;
}

const ProductSection: React.FC<ProductSectionProps> = ({ className = '' }) => {
  return (
    <section id="services" className={`bg-white rounded-[40px] p-10 lg:p-16 ${className}`}>
      {/* Top Section */}
      <div className="mb-12">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-regular text-black mb-6">
          Our Services
        </h2>
        <p className="text-lg text-gray-600 leading-relaxed max-w-4xl">
          Comprehensive solutions that transform businesses through technology innovation. We develop custom software and apps for iOS and Android, at the best price and with a high return on investment.
        </p>
      </div>

      {/* Separator Line */}
      <div className="border-t border-gray-200 mb-12"></div>

      {/* Bottom Section - Four Feature Blocks */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Mobile Application Development */}
        <div className="flex items-start space-x-4">
          <div className="w-10 h-10 bg-purple-200 rounded-lg flex items-center justify-center flex-shrink-0">
            <img 
              src={appSvg} 
              alt="Mobile App Icon" 
              className="w-5 h-5"
              style={{ 
                filter: 'brightness(0) saturate(100%) invert(27%) sepia(51%) saturate(2878%) hue-rotate(267deg) brightness(89%) contrast(101%) drop-shadow(0 0 0.5px currentColor)',
                strokeWidth: '2px'
              }}
            />
          </div>
          <div>
            <h3 className="font-regular text-black">Mobile Application Development</h3>
            <p className="text-gray-600 text-sm">Design and develop mobile applications for Android and iOS with competitive prices</p>
          </div>
        </div>

        {/* Custom Software Development */}
        <div className="flex items-start space-x-4">
          <div className="w-10 h-10 bg-orange-200 rounded-lg flex items-center justify-center flex-shrink-0">
            <img 
              src={softwareSvg} 
              alt="Software Development Icon" 
              className="w-5 h-5"
              style={{ 
                filter: 'brightness(0) saturate(100%) invert(48%) sepia(79%) saturate(2476%) hue-rotate(12deg) brightness(91%) contrast(86%) drop-shadow(0 0 0.5px currentColor)',
                strokeWidth: '2px'
              }}
            />
          </div>
          <div>
            <h3 className="font-regular text-black">Custom Software Development</h3>
            <p className="text-gray-600 text-sm">Expertise in software development, data analysis, algorithms, and deep learning</p>
          </div>
        </div>

        {/* Artificial Intelligence Solutions */}
        <div className="flex items-start space-x-4">
          <div className="w-10 h-10 bg-yellow-200 rounded-lg flex items-center justify-center flex-shrink-0">
            <img 
              src={aiSvg} 
              alt="AI Icon" 
              className="w-5 h-5"
              style={{ 
                filter: 'brightness(0) saturate(100%) invert(67%) sepia(31%) saturate(2878%) hue-rotate(359deg) brightness(91%) contrast(86%) drop-shadow(0 0 0.5px currentColor)',
                strokeWidth: '2px'
              }}
            />
          </div>
          <div>
            <h3 className="font-regular text-black">Artificial Intelligence Solutions</h3>
            <p className="text-gray-600 text-sm">Customer service automation and predictive models for decision-making</p>
          </div>
        </div>

        {/* Blockchain Solutions */}
        <div className="flex items-start space-x-4">
          <div className="w-10 h-10 bg-green-200 rounded-lg flex items-center justify-center flex-shrink-0">
            <img 
              src={blockchainSvg} 
              alt="Blockchain Icon" 
              className="w-5 h-5"
              style={{ 
                filter: 'brightness(0) saturate(100%) invert(76%) sepia(31%) saturate(1234%) hue-rotate(95deg) brightness(95%) contrast(86%) drop-shadow(0 0 0.5px currentColor)',
                strokeWidth: '2px'
              }}
            />
          </div>
          <div>
            <h3 className="font-regular text-black">Blockchain Solutions</h3>
            <p className="text-gray-600 text-sm">Digital asset creation, tokenization, and secure storage solutions</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductSection; 