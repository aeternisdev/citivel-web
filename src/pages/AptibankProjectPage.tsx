import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import GetStartedSection from '../components/GetStartedSection';
import aptibank1Image from '../assets/aptibank-project/aptibank-1.jpg';
import aptibank2Image from '../assets/aptibank-project/aptibank-2.jpg';
import aptibank3Image from '../assets/aptibank-project/aptibank-3.jpg';
import aptibank4Image from '../assets/aptibank-project/aptibank-4.jpg';

const AptibankProjectPage: React.FC = () => {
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
                  Aptibank project case study
                </h1>

                {/* Descriptive Paragraph */}
                <p className="text-xl text-gray-600 leading-relaxed mb-8 max-w-3xl">
                  Discover AptiBank, our latest mobile banking app designed to make managing your finances easier than ever. AptiBank puts your entire bank at your fingertips, allowing you to check balances, transfer funds, pay bills, and much more—all from the convenience of your smartphone. Whether you're at home or on the go, AptiBank is here to help you take control of your financial future with simplicity and ease.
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
                  Aptibank, a leading financial institution, needed to modernize their digital banking platform to meet the growing demands of tech-savvy customers. Their existing systems were outdated and lacked the user experience that modern banking apps provide.
                </p>
                <p className="text-gray-600 leading-relaxed mb-6">
                  They required a comprehensive mobile solution that could streamline their banking operations, improve customer satisfaction, and provide real-time financial insights for better decision-making.
                </p>
                
                {/* View Project Button */}
                <a 
                  href="https://www.behance.net/gallery/206456099/Aptibank-Citivel-App-Development?tracking_source=search_projects|aptibank&l=0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-8 py-4 bg-gradient-to-r from-[#4D5052] to-[#25282B] hover:from-[#5D6062] hover:to-[#35383B] text-white font-medium rounded-full transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  View Project
                </a>
              </div>

              <div>
                <h3 className="text-2xl font-regular text-black mb-4">Our Solution</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Citivel developed a cutting-edge mobile banking application for both iOS and Android platforms, featuring advanced financial monitoring, automated reporting, and seamless customer communication tools.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  The solution included real-time transaction data, push notifications, and an intuitive user interface designed to enhance user engagement and operational efficiency in banking operations.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Fourth Wrapper - Aptibank Project Image 1 */}
        <div className="mb-[2px]">
          <div className="relative">
            <img
              src={aptibank1Image}
              alt="Aptibank Project Screenshot 1"
              className="w-full h-auto rounded-[40px] shadow-lg"
            />
          </div>
        </div>

        {/* Fifth Wrapper - Aptibank Project Image 2 */}
        <div className="mb-[2px]">
          <div className="relative">
            <img
              src={aptibank2Image}
              alt="Aptibank Project Screenshot 2"
              className="w-full h-auto rounded-[40px] shadow-lg"
            />
          </div>
        </div>

        {/* Sixth Wrapper - Aptibank Project Image 3 */}
        <div className="mb-[2px]">
          <div className="relative">
            <img
              src={aptibank3Image}
              alt="Aptibank Project Screenshot 3"
              className="w-full h-auto rounded-[40px] shadow-lg"
            />
          </div>
        </div>

        {/* Seventh Wrapper - Aptibank Project Image 4 */}
        <div className="mb-[2px]">
          <div className="relative">
            <img
              src={aptibank4Image}
              alt="Aptibank Project Screenshot 4"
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

export default AptibankProjectPage;
