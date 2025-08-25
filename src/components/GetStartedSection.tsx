import React from 'react';
import GradientButton from './GradientButton';

interface GetStartedSectionProps {
  className?: string;
}

const GetStartedSection: React.FC<GetStartedSectionProps> = ({ className = '' }) => {
  return (
    <section className={`bg-white rounded-[40px] p-8 lg:p-12 ${className}`}>
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between h-full min-h-[300px]">
        {/* Left Side - Text Content */}
        <div className="lg:w-1/2">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-regular text-black mb-6">
            Ready to transform your business?
          </h2>
          <p className="text-lg text-gray-600 mb-8 mt-8 max-w-2xl">
            Schedule a free virtual meeting with our experts to explore how our solutions can be tailored to your specific needs. At Citivel, we turn challenges into opportunities by offering tailored solutions that deliver a competitive advantage.
          </p>
        </div>

                  {/* Right Side - Button */}
          <div className="lg:w-1/2 flex justify-end mt-8 lg:mt-0">
            <GradientButton text="Get started now" />
          </div>
      </div>
    </section>
  );
};

export default GetStartedSection; 