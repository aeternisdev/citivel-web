import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import GetStartedSection from '../components/GetStartedSection';
import citivelStockImage from '../assets/trading-project/citivel-stock.jpg';

const CitivelStockProjectPage: React.FC = () => {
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
                  Citivel stock case study
                </h1>

                {/* Descriptive Paragraph */}
                <p className="text-xl text-gray-600 leading-relaxed mb-8 max-w-3xl">
                  Check out our latest mobile app for stock trading and investing, available on both iOS and Android. We've designed this app for a client that wants to make trading simple and accessible for everyone.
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
                  Citivel Stock Investing needed to create a modern, user-friendly mobile application that could compete with established financial platforms. The challenge was to develop an intuitive interface for portfolio management, real-time market data, and seamless trading capabilities.
                </p>
                <p className="text-gray-600 leading-relaxed mb-6">
                  They required a comprehensive solution that could handle complex financial data, provide real-time updates, and offer a secure, reliable platform for both novice and experienced investors.
                </p>
                
                {/* View Project Button */}
                <a 
                  href="https://dribbble.com/shots/24320121-Stocks-investing-app"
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
                  Citivel developed a cutting-edge mobile investing application for both iOS and Android platforms, featuring advanced portfolio tracking, real-time market data, and seamless trading execution tools.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  The solution included comprehensive portfolio analytics, push notifications for market updates, and an intuitive user interface designed to enhance user engagement and investment decision-making.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Fourth Wrapper - Video Demo */}
        <div className="mb-[2px]">
          <div className="relative">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-auto rounded-[40px] shadow-lg"
            >
              <source src="/src/assets/trading-project/citivel-stock.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>

        {/* Fifth Wrapper - Screenshot Image */}
        <div className="mb-[2px]">
          <div className="relative">
            <img
              src={citivelStockImage}
              alt="Citivel Stock Investing App Screenshot"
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

export default CitivelStockProjectPage;
