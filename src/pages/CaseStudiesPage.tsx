import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import GetStartedSection from '../components/GetStartedSection';
import voltProjectImage from '../assets/volt-project.jpeg';
import aptibankProjectImage from '../assets/aptibank-project.png';
import roadstarProjectImage from '../assets/roadstar-project.png';
import beymaProjectImage from '../assets/beyma-project.png';
import citivelProjectImage from '../assets/citivel-project.png';

const CaseStudiesPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#E3E5E8]">
      <div className="w-[100%] mx-auto">
        {/* Navbar */}
        <div className="bg-white rounded-[40px] mb-[2px]">
          <Navbar />
          <div className="px-8 lg:px-12 pb-8">
            {/* First Wrapper - Title and Subtitle */}
            <section className="pt-24 lg:pt-32 pb-12 h-[600px] flex flex-col justify-center">
              <div className="">
                {/* Main Headline */}
                <h1 className="text-6xl max-w-3xl font-regular leading-tight text-black mb-6">
                  Our success stories
                </h1>

                {/* Descriptive Paragraph */}
                <p className="text-xl text-gray-600 leading-relaxed mb-8 max-w-3xl">
                  Discover how Citivel has helped businesses transform their operations through innovative technology solutions. Our custom software and mobile applications have delivered measurable results across various industries.
                </p>
              </div>
            </section>
          </div>
        </div>

        {/* Second Wrapper - Image Panel */}
        <div className="mb-[2px]">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-[2px]">
            {/* Left Panel - Image (60% width) */}
            <div className="lg:col-span-3">
              <div className="relative">
                <img 
                  src={voltProjectImage} 
                  alt="Volt Project" 
                  className="w-full h-auto rounded-[40px] shadow-lg"
                />
              </div>
            </div>
            
            {/* Right Panel - Text (40% width) */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-[40px] w-100 h-[100%] p-8">
                <div className="flex flex-col justify-between h-[100%]">
                  {/* Featured Tag */}
                  <div className="inline-block bg-yellow-100 w-fit rounded-full px-5 py-2">
                    <span className="text-sm font-medium" style={{ color: '#92400D' }}>
                      Featured
                    </span>
                  </div>
                  
                  {/* Quote */}
                  <blockquote className="text-4xl font-regular leading-tight" style={{ color: '#92400D' }}>
                    "Get paid faster, unlock cash flow, and pay suppliers on your terms—all from one seamless platform."
                  </blockquote>
                  
                  {/* Attribution */}
                  <div className="flex items-center gap-2">
                    <Link to="/case-studies/volt" className="text-lg font-regular hover:underline" style={{ color: '#92400D' }}>
                      Volt Project
                    </Link>
                    <svg 
                      className="w-5 h-5 mt-[1px]" 
                      style={{ color: '#92400D' }}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M7 17L17 7M17 7H7M17 7V17"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Third Wrapper - Other Case Studies */}
        <div className="bg-[#F1F2F4] rounded-[40px] mb-[2px]">
          <div className="px-8 lg:px-12 pt-32 pb-5">
            <h2 className="text-5xl font-regular text-black mb-4">
              Other Case Studies
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-8 max-w-3xl">
              Explore how our innovative solutions have transformed businesses across different sectors, delivering high ROI and measurable business impact.
            </p>
            
          </div>
        </div>

        {/* Fourth Wrapper - Aptibank Project */}
        <div className="mb-[2px]">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-[2px]">
            {/* Left Panel - Text (40% width) */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-[40px] w-100 h-[100%] p-8">
                <div className="flex flex-col justify-between h-[100%]">
                  {/* Featured Tag */}
                  <div className="inline-block bg-yellow-100 w-fit rounded-full px-5 py-2">
                    <span className="text-sm font-medium" style={{ color: '#92400D' }}>
                      Featured
                    </span>
                  </div>
                  
                  {/* Quote */}
                  <blockquote className="text-4xl font-regular leading-tight" style={{ color: '#92400D' }}>
                    "Aptibank's mobile banking app, designed by Citivel, simplifies finances, enabling users to manage balances, transfer funds, and pay bills conveniently."
                  </blockquote>
                  
                  {/* Attribution */}
                  <div className="flex items-center gap-2">
                    <Link to="/case-studies/aptibank" className="text-lg font-regular hover:underline" style={{ color: '#92400D' }}>
                      Aptibank Project
                    </Link>
                    <svg 
                      className="w-5 h-5 mt-[1px]" 
                      style={{ color: '#92400D' }}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M7 17L17 7M17 7H7M17 7V17"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right Panel - Image (60% width) */}
            <div className="lg:col-span-3">
              <div className="relative">
                <img 
                  src={aptibankProjectImage} 
                  alt="Aptibank Project" 
                  className="w-full h-auto rounded-[40px] shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Fifth Wrapper - Roadstar Project */}
        <div className="mb-[2px]">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-[2px]">
            {/* Left Panel - Text (40% width) */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-[40px] w-[100%] h-[100%] p-8">
                <div className="flex flex-col justify-between h-[100%]">
                  {/* Featured Tag */}
                  <div className="inline-block bg-yellow-100 w-fit rounded-full px-5 py-2">
                    <span className="text-sm font-medium" style={{ color: '#92400D' }}>
                      Featured
                    </span>
                  </div>
                  
                  {/* Quote */}
                  <blockquote className="text-4xl font-regular leading-tight" style={{ color: '#92400D' }}>
                    "Roadstar redefines luxury travel through a ride-hailing app offering convenient high-end bookings and an elegant user experience."
                  </blockquote>
                  
                  {/* Attribution */}
                  <div className="flex items-center gap-2">
                    <Link to="/case-studies/roadstar" className="text-lg font-regular hover:underline" style={{ color: '#92400D' }}>
                      Roadstar Project
                    </Link>
                    <svg 
                      className="w-5 h-5 mt-[1px]" 
                      style={{ color: '#92400D' }}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M7 17L17 7M17 7H7M17 7V17"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right Panel - Image (60% width) */}
            <div className="lg:col-span-3">
              <div className="relative">
                <img 
                  src={roadstarProjectImage} 
                  alt="Roadstar Project" 
                  className="w-full h-auto rounded-[40px] shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Sixth Wrapper - Beyma Project */}
        <div className="mb-[2px]">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-[2px]">
            {/* Left Panel - Text (40% width) */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-[40px] w-100 h-[100%] p-8">
                <div className="flex flex-col justify-between h-[100%]">
                  {/* Featured Tag */}
                  <div className="inline-block bg-yellow-100 w-fit rounded-full px-5 py-2">
                    <span className="text-sm font-medium" style={{ color: '#92400D' }}>
                      Featured
                    </span>
                  </div>
                  
                  {/* Quote */}
                  <blockquote className="text-4xl font-regular leading-tight" style={{ color: '#92400D' }}>
                    "Beyma's logistics platform, developed by Citivel, streamlines global trade with efficient supply chain and customs management for worldwide solutions."
                  </blockquote>
                  
                  {/* Attribution */}
                  <div className="flex items-center gap-2">
                    <Link to="/case-studies/beyma" className="text-lg font-regular hover:underline" style={{ color: '#92400D' }}>
                      Beyma Project
                    </Link>
                    <svg 
                      className="w-5 h-5 mt-[1px]" 
                      style={{ color: '#92400D' }}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M7 17L17 7M17 7H7M17 7V17"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right Panel - Image (60% width) */}
            <div className="lg:col-span-3">
              <div className="relative">
                <img 
                  src={beymaProjectImage} 
                  alt="Beyma Project" 
                  className="w-full h-auto rounded-[40px] shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Seventh Wrapper - Citivel Project */}
        <div className="mb-[2px]">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-[2px]">
            {/* Left Panel - Text (40% width) */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-[40px] w-100 h-[100%] p-8">
                <div className="flex flex-col justify-between h-[100%]">
                  {/* Featured Tag */}
                  <div className="inline-block bg-yellow-100 w-fit rounded-full px-5 py-2">
                    <span className="text-sm font-medium" style={{ color: '#92400D' }}>
                      Featured
                    </span>
                  </div>
                  
                  {/* Quote */}
                  <blockquote className="text-4xl font-regular leading-tight" style={{ color: '#92400D' }}>
                    "Citivel developed a mobile app for stock trading and investing, available on iOS and Android, making trading simple and accessible for everyone."
                  </blockquote>
                  
                  {/* Attribution */}
                  <div className="flex items-center gap-2">
                    <Link to="/case-studies/citivel-stock" className="text-lg font-regular hover:underline" style={{ color: '#92400D' }}>
                      Citivel Project
                    </Link>
                    <svg 
                      className="w-5 h-5 mt-[1px]" 
                      style={{ color: '#92400D' }}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M7 17L17 7M17 7H7M17 7V17"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right Panel - Image (60% width) */}
            <div className="lg:col-span-3">
              <div className="relative">
                <img 
                  src={citivelProjectImage} 
                  alt="Citivel Project" 
                  className="w-full h-auto rounded-[40px] shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>

        <div>
            <GetStartedSection/>
        </div>
        
        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default CaseStudiesPage;
