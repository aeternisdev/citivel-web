import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import GetStartedSection from '../components/GetStartedSection';
import beyma1Image from '../assets/beyma-project/beyma-1.jpeg';
import beyma2Image from '../assets/beyma-project/beyma-2.jpeg';
import beyma3Image from '../assets/beyma-project/beyma-3.jpeg';
import beyma4Image from '../assets/beyma-project/beyma-4.jpeg';
import beyma5Image from '../assets/beyma-project/beyma-5.jpeg';
import beyma6Image from '../assets/beyma-project/beyma-6.jpeg';

const BeymaProjectPage: React.FC = () => {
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
                  Beyma project case study
                </h1>

                {/* Descriptive Paragraph */}
                <p className="text-xl text-gray-600 leading-relaxed mb-8 max-w-3xl">
                  Discover Beyma, our latest logistics and transportation platform designed to facilitate global trade for companies of all sizes. From efficient supply chain management to expert customs management, we excel at providing comprehensive logistics solutions. Beyma offers global solutions in foreign trade, putting the entire world of logistics at your fingertips with simplicity and efficiency.
                </p>
              </div>
            </section>
          </div>
        </div>

        {/* Third Wrapper - Other Case Studies */}
        <div className="bg-[#F1F2F4] rounded-[40px] mb-[2px]">
          <div className="px-8 lg:px-12 pt-32 pb-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-regular text-black mb-4">The Challenge</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Beyma, a leading logistics and freight forwarding company, needed to modernize their operations platform to meet the growing demands of global trade. Their existing systems were fragmented and lacked the digital integration that modern logistics operations require.
                </p>
                <p className="text-gray-600 leading-relaxed mb-6">
                  They required a comprehensive digital solution that could streamline their supply chain management, improve customer communication, and provide real-time tracking and customs management for better operational efficiency.
                </p>
                
              </div>

              <div>
                <h3 className="text-2xl font-regular text-black mb-4">Our Solution</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Citivel developed a cutting-edge logistics management platform for both web and mobile platforms, featuring advanced supply chain tracking, automated customs management, and seamless client communication tools.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  The solution included real-time shipment tracking, automated documentation processing, and an intuitive user interface designed to enhance operational efficiency and customer satisfaction in global logistics.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Fourth Wrapper - Beyma Project Image 1 */}
        <div className="mb-[2px]">
          <div className="relative">
            <img
              src={beyma1Image}
              alt="Beyma Project Screenshot 1"
              className="w-full h-auto rounded-[40px] shadow-lg"
            />
          </div>
        </div>

        {/* Fifth Wrapper - Beyma Project Image 2 */}
        <div className="mb-[2px]">
          <div className="relative">
            <img
              src={beyma2Image}
              alt="Beyma Project Screenshot 2"
              className="w-full h-auto rounded-[40px] shadow-lg"
            />
          </div>
        </div>

        {/* Sixth Wrapper - Beyma Project Image 3 */}
        <div className="mb-[2px]">
          <div className="relative">
            <img
              src={beyma3Image}
              alt="Beyma Project Screenshot 3"
              className="w-full h-auto rounded-[40px] shadow-lg"
            />
          </div>
        </div>

        {/* Seventh Wrapper - Beyma Project Image 4 */}
        <div className="mb-[2px]">
          <div className="relative">
            <img
              src={beyma4Image}
              alt="Beyma Project Screenshot 4"
              className="w-full h-auto rounded-[40px] shadow-lg"
            />
          </div>
        </div>

        {/* Eighth Wrapper - Beyma Project Image 5 */}
        <div className="mb-[2px]">
          <div className="relative">
            <img
              src={beyma5Image}
              alt="Beyma Project Screenshot 5"
              className="w-full h-auto rounded-[40px] shadow-lg"
            />
          </div>
        </div>

        {/* Ninth Wrapper - Beyma Project Image 6 */}
        <div className="mb-[2px]">
          <div className="relative">
            <img
              src={beyma6Image}
              alt="Beyma Project Screenshot 6"
              className="w-full h-auto rounded-[40px] shadow-lg"
            />
          </div>
        </div>

        {/* Get Started Section */}
        <div className="mb-[2px]">
          <GetStartedSection />
        </div>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default BeymaProjectPage;
