import React from 'react';
import GradientButton from './GradientButton';
import stripePartner from '../assets/patners/stripe-patner.svg';
import digitaloceanPartner from '../assets/patners/digitalocean-patner.svg';
import openaiPartner from '../assets/patners/openai-patner.svg';
import awsPartner from '../assets/patners/aws-patner.svg';
import githubPartner from '../assets/patners/github-patner.svg';

interface HeroProps {
  className?: string;
}

const Hero: React.FC<HeroProps> = ({ className = '' }) => {
  return (
    <section className={`pt-0 pb-12 h-auto min-h-[600px] flex flex-col justify-end ${className}`}>
      <div className="">
        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl max-w-3xl font-regular leading-tight text-black mb-6">
          Transforming the future, impacting the present
        </h1>

        {/* Descriptive Paragraph */}
        <p className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-8 max-w-3xl">
          Since 2016, Citivel has been pushing the boundaries of software innovation. We develop custom software and apps for iOS and Android, at the best price and with a high return on investment.
        </p>

        {/* Call-to-Action Button */}
        <div className="mb-12">
          <GradientButton text="Schedule a free meeting" />
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
          {/* Legal/Banking Information */}
          <div className="text-sm text-black space-y-1">
            <p>Impacting the daily lives of more than 10 million users.</p>
            <p>15+ years of experience in custom software development.</p>
          </div>

          {/* Investor Logos */}
          <div className="rounded-xl border p-4 w-fit lg:w-auto">
            <p className="text-sm text-gray-500 mb-3">Backed by top Partners</p>
            <div className="flex space-x-2">
              {/* Stripe Partner */}
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#635AFF' }}>
                <img src={stripePartner} alt="Stripe" className="w-5 h-5 brightness-0 invert" />
              </div>
              
              {/* DigitalOcean Partner */}
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#0069FF' }}>
                <img src={digitaloceanPartner} alt="DigitalOcean" className="w-5 h-5 brightness-0 invert" />
              </div>
              
              {/* OpenAI Partner */}
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#0F5A6E' }}>
                <img src={openaiPartner} alt="OpenAI" className="w-5 h-5" style={{ filter: 'brightness(0) saturate(100%) invert(67%) sepia(11%) saturate(1234%) hue-rotate(118deg) brightness(95%) contrast(86%)' }} />
              </div>
              
              {/* AWS Partner */}
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#252F3E' }}>
                <img src={awsPartner} alt="AWS" className="w-5 h-5 brightness-0 invert" />
              </div>
              
              {/* GitHub Partner */}
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#1E1E1E' }}>
                <img src={githubPartner} alt="GitHub" className="w-5 h-5 brightness-0 invert" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero; 