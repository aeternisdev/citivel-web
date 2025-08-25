import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Card from '../components/Card';
import SecondarySection from '../components/SecondarySection';
import StartNow from '../components/GetStartedSection';
import stripePartner from '../assets/patners/stripe-patner.svg';
import digitaloceanPartner from '../assets/patners/digitalocean-patner.svg';
import openaiPartner from '../assets/patners/openai-patner.svg';
import awsPartner from '../assets/patners/aws-patner.svg';
import githubPartner from '../assets/patners/github-patner.svg';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#E3E5E8]">
      <div className="w-[100%] mx-auto">
        {/* Navbar */}
        <div className="bg-white rounded-[40px] mb-[2px]">
          <Navbar />
          <div className="px-8 lg:px-12 pb-8 pt-24">
            {/* First Wrapper - Title and Subtitle */}
            <section className="pt-0 pb-12 h-[400px] flex flex-col justify-end">
              <div className="">
                {/* Main Headline */}
                <h1 className="text-6xl max-w-3xl font-regular leading-tight text-black mb-6">
                  We're helping accelerate the SMB economy
                </h1>

                {/* Descriptive Paragraph */}
                <p className="text-xl text-gray-600 leading-relaxed mb-8 max-w-3xl">
                  We're a team of fintech builders and software makers, who helped build products loved by millions today and that have moved billions in payments.
                </p>
              </div>
            </section>
          </div>
        </div>

        {/* Second Wrapper - Image */}
        <div className="mb-[2px]">
          <SecondarySection />
        </div>

        {/* Third Wrapper - Mission Statement */}
        <div className="bg-white rounded-[40px] mb-[2px]">
          <div className="px-8 lg:px-12 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Left Side - Title */}
              <div>
                <h2 className="text-6xl font-regular text-black">
                  Our mission
                </h2>
              </div>
              
              {/* Right Side - Mission Text */}
              <div className="space-y-6">
                <p className="text-xl text-gray-600 leading-relaxed">
                  We develop custom software and apps for iOS and Android, at the best price and with a high return on investment.
                </p>
                
                <p className="text-gray-600 leading-relaxed">
                  At Citivel, we are the software and app development company impacting the daily lives of more than 10 million users. With over 15 years of experience in the technology sector, we work as a strategic partner to carry out digital projects of all kinds and scales.
                </p>
                
                <p className="text-gray-600 leading-relaxed">
                  Our team acts as your strategic partner, driving growth and enabling your business to excel in a competitive landscape. Our innovative products and solutions have empowered companies worldwide to enhance productivity, differentiate from the competition, add value to customer interactions, and uncover new business opportunities.
                </p>
              </div>
            </div>
          </div>
        </div>

                {/* Fourth Wrapper - Vision Statement */}
                <div className="bg-white rounded-[40px] mb-[2px]">
          <div className="px-8 lg:px-12 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Left Side - Title */}
              <div>
                <h2 className="text-6xl font-regular text-black">
                  Our vision
                </h2>
              </div>
              
              {/* Right Side - Vision Text */}
              <div className="space-y-6">
                <p className="text-xl text-gray-600 leading-relaxed">
                  Pioneering Tomorrow's Innovations Since 2016
                </p>
                
                <p className="text-gray-600 leading-relaxed">
                  Since our inception in 2016, we've been at the forefront of technological innovation, consistently pushing the boundaries of what's possible. Our commitment to excellence and passion for technology have driven us to create cutting-edge solutions that empower clients, transform industries, and set new standards.
                </p>
                
                <p className="text-gray-600 leading-relaxed">
                  With relentless focus on innovation, we help businesses achieve success through smart, efficient, and forward-thinking technology. We turn challenges into opportunities by offering tailored solutions that deliver a competitive advantage.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Fourth Wrapper - Partners Carousel */}
        <div className="bg-[#F1F2F4] rounded-[40px] mb-[2px] overflow-hidden">
          <div className="py-32">
            {/* Carousel Container */}
            <div className="relative overflow-hidden">
              <div className="flex animate-scroll">
                {/* First set of partners */}
                <div className="flex space-x-8 px-8">
                  {/* Stripe Partner */}
                  <div className="w-[200px] h-[200px] rounded-[40px] flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#635AFF' }}>
                    <img src={stripePartner} alt="Stripe" className="w-28 h-28 brightness-0 invert" />
                  </div>
                  
                  {/* DigitalOcean Partner */}
                  <div className="w-[200px] h-[200px] rounded-[40px] flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#0069FF' }}>
                    <img src={digitaloceanPartner} alt="DigitalOcean" className="w-28 h-28 brightness-0 invert" />
                  </div>
                  
                  {/* OpenAI Partner */}
                  <div className="w-[200px] h-[200px] rounded-[40px] flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#0F5A6E' }}>
                    <img src={openaiPartner} alt="OpenAI" className="w-28 h-28" style={{ filter: 'brightness(0) saturate(100%) invert(67%) sepia(11%) saturate(1234%) hue-rotate(118deg) brightness(95%) contrast(86%)' }} />
                  </div>
                  
                  {/* AWS Partner */}
                  <div className="w-[200px] h-[200px] rounded-[40px] flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#252F3E' }}>
                    <img src={awsPartner} alt="AWS" className="w-28 h-28 brightness-0 invert" />
                  </div>
                  
                  {/* GitHub Partner */}
                  <div className="w-[200px] h-[200px] rounded-[40px] flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#1E1E1E' }}>
                    <img src={githubPartner} alt="GitHub" className="w-28 h-28 brightness-0 invert" />
                  </div>
                </div>
                
                {/* Duplicate set for seamless loop */}
                <div className="flex space-x-8 px-8">
                  {/* Stripe Partner */}
                  <div className="w-[200px] h-[200px] rounded-[40px] flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#635AFF' }}>
                    <img src={stripePartner} alt="Stripe" className="w-28 h-28 brightness-0 invert" />
                  </div>
                  
                  {/* DigitalOcean Partner */}
                  <div className="w-[200px] h-[200px] rounded-[40px] flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#0069FF' }}>
                    <img src={digitaloceanPartner} alt="DigitalOcean" className="w-28 h-28 brightness-0 invert" />
                  </div>
                  
                  {/* OpenAI Partner */}
                  <div className="w-[200px] h-[200px] rounded-[40px] flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#0F5A6E' }}>
                    <img src={openaiPartner} alt="OpenAI" className="w-28 h-28" style={{ filter: 'brightness(0) saturate(100%) invert(67%) sepia(11%) saturate(1234%) hue-rotate(118deg) brightness(95%) contrast(86%)' }} />
                  </div>
                  
                  {/* AWS Partner */}
                  <div className="w-[200px] h-[200px] rounded-[40px] flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#252F3E' }}>
                    <img src={awsPartner} alt="AWS" className="w-28 h-28 brightness-0 invert" />
                  </div>
                  
                  {/* GitHub Partner */}
                  <div className="w-[200px] h-[200px] rounded-[40px] flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#1E1E1E' }}>
                    <img src={githubPartner} alt="GitHub" className="w-28 h-28 brightness-0 invert" />
                  </div>
                </div>
              </div>
            </div>
            
            {/* Title and Subtitle below carousel */}
            <div className="px-8 lg:px-12 mt-32">
              <h2 className="text-5xl font-regular text-black mb-6">Backed by top Partners</h2>
              <div className="max-w-3xl">
                <p className="text-gray-600 leading-relaxed">
                  We're backed by investment firms behind the world's most popular technology brands. With a track record spanning decades, we have access to some of the worlds most innovative ideas and experienced talent.
                </p>
              </div>
            </div>
          </div>
        </div>


        <div>
          <StartNow/>
        </div>
        
        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default AboutPage; 