import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import GetStartedSection from '../components/GetStartedSection';
import volt1Image from '../assets/volt-project/volt-1.png'; // Added import for the new image
import volt2Image from '../assets/volt-project/volt-2.jpeg';
import volt3Image from '../assets/volt-project/volt-3.png';
import volt4Image from '../assets/volt-project/volt-4.png';

const VoltProjectPage: React.FC = () => {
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
                  Crypto payments, reinvented
                </h1>

                {/* Descriptive Paragraph */}
                <p className="text-xl text-gray-600 leading-relaxed mb-8 max-w-3xl">
                  Volt is a revolutionary wallet for crypto payments. Get paid faster, unlock cash flow, and pay suppliers on your terms—all from one seamless platform. Enjoy instant, feeless transactions with zero fees and real-time finality. Utilize Passkey Biometric Payments with Face ID or Touch ID for instant, secure payments.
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
                  Volt, a leading energy management company, was struggling with customer engagement and operational efficiency. Their existing systems were fragmented, leading to poor user experience and inefficient internal processes.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  They needed a comprehensive mobile solution that could streamline their operations, improve customer satisfaction, and provide real-time insights for better decision-making.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-regular text-black mb-4">Our Solution</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Citivel developed a cutting-edge mobile application for both iOS and Android platforms, featuring advanced energy monitoring, automated reporting, and seamless customer communication tools.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  The solution included real-time data analytics, push notifications, and an intuitive user interface designed to enhance user engagement and operational efficiency.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Fourth Wrapper - Volt Project Image 1 */}
        <div className="mb-[2px]">
          <div className="relative">
            <img
              src={volt1Image}
              alt="Volt Project Screenshot 1"
              className="w-full h-auto rounded-[40px] shadow-lg"
            />
          </div>
        </div>

        {/* Fifth Wrapper - Volt Project Image 2 */}
        <div className="mb-[2px]">
          <div className="relative">
            <img
              src={volt2Image}
              alt="Volt Project Screenshot 2"
              className="w-full h-auto rounded-[40px] shadow-lg"
            />
          </div>
        </div>

        <div className="mb-[2px]">
          <div className="relative">
            <img
              src={volt3Image}
              alt="Volt Project Screenshot 2"
              className="w-full h-auto rounded-[40px] shadow-lg"
            />
          </div>
        </div>

        <div className="mb-[2px]">
          <div className="relative">
            <img
              src={volt4Image}
              alt="Volt Project Screenshot 2"
              className="w-full h-auto rounded-[40px] shadow-lg"
            />
          </div>
        </div>
    

        <div className="mb-[2px]">
            <GetStartedSection />
        </div>


        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default VoltProjectPage;
