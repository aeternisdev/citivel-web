import React from 'react';
import { Link } from 'react-router-dom';
import aptibankHomeImage from '../assets/aptibank-home.png';
import beymaHomeImage from '../assets/beyma-home.png';
import citivelHomeImage from '../assets/citivel-home.png';
import roadstarHomeImage from '../assets/roadstar-home.png';

interface TestimonialsSectionProps {
  className?: string;
}

interface Testimonial {
  id: number;
  quote: string;
  name: string;
  title: string;
  company: string;
  label: string;
  rightBgColor: string;
  products: Array<{
    name: string;
    color: string;
    tags: string[];
  }>;
}

const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ className = '' }) => {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      quote: "Citivel's custom software solution streamlined our entire workflow. The automation features saved us countless hours and improved our accuracy by 85%.",
      name: "Aptibank Project",
      title: "Fintech Solutions",
      company: "Aptibank",
      label: "Fintech",
      rightBgColor: "bg-green-400",
      products: [
        { name: "Custom Software", color: "bg-green-500", tags: ["AUTOMATION", "WORKFLOW"] },
        { name: "Process Optimization", color: "bg-blue-500", tags: ["85% ACCURACY", "EFFICIENCY"] },
        { name: "Time Management", color: "bg-orange-500", tags: ["SAVINGS", "PRODUCTIVITY"] }
      ]
    },
    {
      id: 2,
      quote: "The AI-powered insights platform Citivel built has transformed how we make decisions. We now have real-time data analysis that gives us a competitive edge.",
      name: "Roadstar Project",
      title: "AI & Logistics",
      company: "Roadstar Logistics",
      label: "Logistics",
      rightBgColor: "bg-orange-400",
      products: [
        { name: "AI Platform", color: "bg-orange-500", tags: ["INSIGHTS", "ANALYTICS"] },
        { name: "Real-time Data", color: "bg-blue-500", tags: ["DECISION MAKING", "COMPETITIVE"] },
        { name: "Logistics Optimization", color: "bg-green-500", tags: ["EFFICIENCY", "SCALABILITY"] }
      ]
    },
    {
      id: 3,
      quote: "Citivel's blockchain solution provided the security and transparency we needed. Our customers now trust our platform completely, leading to increased adoption.",
      name: "Beyma Project",
      title: "Blockchain Security",
      company: "Beyma Tech",
      label: "Blockchain",
      rightBgColor: "bg-purple-400",
      products: [
        { name: "Blockchain Security", color: "bg-purple-500", tags: ["SECURITY", "TRANSPARENCY"] },
        { name: "Customer Trust", color: "bg-green-500", tags: ["ADOPTION", "CONFIDENCE"] },
        { name: "Platform Security", color: "bg-blue-500", tags: ["PROTECTION", "RELIABILITY"] }
      ]
    },
    {
      id: 4,
      quote: "The SaaS platform Citivel developed has scaled perfectly with our growth. We've onboarded 500+ new clients without any performance issues.",
      name: "Citivel Project",
      title: "SaaS Platform",
      company: "Citivel",
      label: "SaaS",
      rightBgColor: "bg-red-400",
      products: [
        { name: "SaaS Platform", color: "bg-red-500", tags: ["SCALABILITY", "GROWTH"] },
        { name: "Client Onboarding", color: "bg-blue-500", tags: ["500+ CLIENTS", "PERFORMANCE"] },
        { name: "Platform Reliability", color: "bg-green-500", tags: ["ZERO ISSUES", "STABILITY"] }
      ]
    }
  ];

  return (
    <section className={`${className}`}>
      {/* Top Section */}
      <div className='bg-white rounded-[40px] p-10 lg:p-12 h-[400px] flex flex-col lg:flex-row lg:items-end sm:items-end'>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-regular text-black mb-6">
          Our success stories
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl lg:mx-auto">
          Discover how Citivel has helped businesses transform their operations through innovative technology solutions. Our custom software and mobile applications have delivered measurable results across various industries.
        </p>
      </div>

      {/* Horizontal Carousel Section */}
      <div className='mt-[2px] overflow-hidden'>
        <div className="flex animate-scroll">
          {/* Primera copia de los case studies */}
          {testimonials.map((testimonial, index) => (
            <div key={`first-${testimonial.id}`} className="flex gap-[2px] h-[600px] flex-shrink-0">
              {/* Left Card - Testimonial */}
              <div className="w-[600px] md:w-[600px] w-[400px] bg-white rounded-[40px] p-8 flex flex-col justify-between h-[600px]">
                {/* Label - Top */}
                <div className="flex justify-start">
                  <div className="bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium flex items-center">
                    <span>{testimonial.label}</span>
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>

                {/* Testimonial Content - Bottom */}
                <div className="text-left">
                  <blockquote className="text-lg sm:text-xl lg:text-3xl md:text-xl text-3xl text-[#A26B0C] mb-4">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="flex items-center">
                    <div>
                      {testimonial.name === "Aptibank Project" && (
                        <Link to="/case-studies/aptibank" className="font-regular text-[#A26B0C] hover:underline cursor-pointer text-lg">
                          {testimonial.name}
                        </Link>
                      )}
                      {testimonial.name === "Beyma Project" && (
                        <Link to="/case-studies/beyma" className="font-regular text-[#A26B0C] hover:underline cursor-pointer text-lg">
                          {testimonial.name}
                        </Link>
                      )}
                      {testimonial.name === "Citivel Project" && (
                        <Link to="/case-studies/citivel-stock" className="font-regular text-[#A26B0C] hover:underline cursor-pointer text-lg">
                          {testimonial.name}
                        </Link>
                      )}
                      {testimonial.name === "Roadstar Project" && (
                        <Link to="/case-studies/roadstar" className="font-regular text-[#A26B0C] hover:underline cursor-pointer text-lg">
                          {testimonial.name}
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Card - Project Image */}
              <div className={`${testimonial.rightBgColor} w-[600px] rounded-[40px] overflow-hidden relative flex-1`}>
                {/* Project Image - Full Wrapper */}
                {testimonial.name === "Aptibank Project" && (
                  <img 
                    src={aptibankHomeImage} 
                    alt="Aptibank Project" 
                    className="w-full h-full object-cover"
                  />
                )}
                {testimonial.name === "Beyma Project" && (
                  <img 
                    src={beymaHomeImage} 
                    alt="Beyma Project" 
                    className="w-full h-full object-cover"
                  />
                )}
                {testimonial.name === "Citivel Project" && (
                  <img 
                    src={citivelHomeImage} 
                    alt="Citivel Project" 
                    className="w-full h-full object-cover"
                  />
                )}
                {testimonial.name === "Roadstar Project" && (
                  <img 
                    src={roadstarHomeImage} 
                    alt="Roadstar Project" 
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
            </div>
          ))}
          
          {/* Segunda copia de los case studies para el loop infinito */}
          {testimonials.map((testimonial, index) => (
            <div key={`second-${testimonial.id}`} className="flex gap-[2px] h-[600px] flex-shrink-0">
              {/* Left Card - Testimonial */}
              <div className="w-[600px] md:w-[600px] w-[400px] bg-white rounded-[40px] p-8 flex flex-col justify-between h-[600px]">
                {/* Label - Top */}
                <div className="flex justify-start">
                  <div className="bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium flex items-center">
                    <span>{testimonial.label}</span>
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>

                {/* Testimonial Content - Bottom */}
                <div className="text-left">
                  <blockquote className="text-lg md:text-xl text-3xl text-gray-700 mb-4">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="flex items-center">
                    <div>
                      {testimonial.name === "Aptibank Project" && (
                        <Link to="/case-studies/aptibank" className="font-semibold text-gray-900 hover:underline cursor-pointer text-lg">
                          {testimonial.name}
                        </Link>
                      )}
                      {testimonial.name === "Beyma Project" && (
                        <Link to="/case-studies/beyma" className="font-semibold text-gray-900 hover:underline cursor-pointer text-lg">
                          {testimonial.name}
                        </Link>
                      )}
                      {testimonial.name === "Citivel Project" && (
                        <Link to="/case-studies/citivel-stock" className="font-semibold text-gray-900 hover:underline cursor-pointer text-lg">
                          {testimonial.name}
                        </Link>
                      )}
                      {testimonial.name === "Roadstar Project" && (
                        <Link to="/case-studies/roadstar" className="font-semibold text-gray-900 hover:underline cursor-pointer text-lg">
                          {testimonial.name}
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Card - Project Image */}
              <div className={`${testimonial.rightBgColor} w-[600px] rounded-[40px] overflow-hidden relative flex-1`}>
                {/* Project Image - Full Wrapper */}
                {testimonial.name === "Aptibank Project" && (
                  <img 
                    src={aptibankHomeImage} 
                    alt="Aptibank Project" 
                    className="w-full h-full object-cover"
                  />
                )}
                {testimonial.name === "Beyma Project" && (
                  <img 
                    src={beymaHomeImage} 
                    alt="Beyma Project" 
                    className="w-full h-full object-cover"
                  />
                )}
                {testimonial.name === "Citivel Project" && (
                  <img 
                    src={citivelHomeImage} 
                    alt="Citivel Project" 
                    className="w-full h-full object-cover"
                  />
                )}
                {testimonial.name === "Roadstar Project" && (
                  <img 
                    src={roadstarHomeImage} 
                    alt="Roadstar Project" 
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
            </div>
          ))}
          
          {/* Tercera copia para asegurar el loop infinito */}
          {testimonials.map((testimonial, index) => (
            <div key={`third-${testimonial.id}`} className="flex gap-[2px] h-[600px] flex-shrink-0">
              {/* Left Card - Testimonial */}
              <div className="w-[600px] md:w-[600px] w-[400px] bg-white rounded-[40px] p-8 flex flex-col justify-between h-[600px]">
                {/* Label - Top */}
                <div className="flex justify-start">
                  <div className="bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium flex items-center">
                    <span>{testimonial.label}</span>
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>

                {/* Testimonial Content - Bottom */}
                <div className="text-left">
                  <blockquote className="text-lg md:text-xl text-3xl text-gray-700 mb-4">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="flex items-center">
                    <div>
                      {testimonial.name === "Aptibank Project" && (
                        <Link to="/case-studies/aptibank" className="font-semibold text-gray-900 hover:underline cursor-pointer text-lg">
                          {testimonial.name}
                        </Link>
                      )}
                      {testimonial.name === "Beyma Project" && (
                        <Link to="/case-studies/beyma" className="font-semibold text-gray-900 hover:underline cursor-pointer text-lg">
                          {testimonial.name}
                        </Link>
                      )}
                      {testimonial.name === "Citivel Project" && (
                        <Link to="/case-studies/citivel-stock" className="font-semibold text-gray-900 hover:underline cursor-pointer text-lg">
                          {testimonial.name}
                        </Link>
                      )}
                      {testimonial.name === "Roadstar Project" && (
                        <Link to="/case-studies/roadstar" className="font-semibold text-gray-900 hover:underline cursor-pointer text-lg">
                          {testimonial.name}
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Card - Project Image */}
              <div className={`${testimonial.rightBgColor} w-[600px] rounded-[40px] overflow-hidden relative flex-1`}>
                {/* Project Image - Full Wrapper */}
                {testimonial.name === "Aptibank Project" && (
                  <img 
                    src={aptibankHomeImage} 
                    alt="Aptibank Project" 
                    className="w-full h-full object-cover"
                  />
                )}
                {testimonial.name === "Beyma Project" && (
                  <img 
                    src={beymaHomeImage} 
                    alt="Beyma Project" 
                    className="w-full h-full object-cover"
                  />
                )}
                {testimonial.name === "Citivel Project" && (
                  <img 
                    src={citivelHomeImage} 
                    alt="Citivel Project" 
                    className="w-full h-full object-cover"
                  />
                )}
                {testimonial.name === "Roadstar Project" && (
                  <img 
                    src={roadstarHomeImage} 
                    alt="Roadstar Project" 
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll {
          animation: scroll 90s linear infinite;
          width: fit-content;
        }
        
        @media (max-width: 768px) {
          .animate-scroll {
            animation: scroll 60s linear infinite;
          }
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default TestimonialsSection; 