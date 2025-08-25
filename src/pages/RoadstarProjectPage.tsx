import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import GetStartedSection from '../components/GetStartedSection';
import roadstar1Image from '../assets/roadstar-project/roadstar-1.jpg';
import roadstar2Image from '../assets/roadstar-project/roadstar-2.jpg';
import roadstar3Image from '../assets/roadstar-project/roadstar-3.jpg';
import roadstar4Image from '../assets/roadstar-project/roadstar-4.jpg';

const RoadstarProjectPage: React.FC = () => {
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
                
                <h1 className="text-6xl max-w-3xl font-regular leading-tight text-black mb-6">
                  Roadstar project case study
                </h1>

                <p className="text-xl text-gray-600 leading-relaxed mb-8 max-w-3xl">
                  Introducing Roadstar, our latest luxury ride-hailing app designed to redefine your travel experience. Roadstar puts the elegance of vehicles at your fingertips, offering you the convenience of booking high-end rides with just a few taps on your smartphone.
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
                  Roadstar, a leading urban mobility company, needed to modernize their ride-sharing platform to meet the growing demands of tech-savvy customers. Their existing systems were fragmented and lacked the user experience that modern transportation apps provide.
                </p>
                <p className="text-gray-600 leading-relaxed mb-6">
                  They required a comprehensive mobile solution that could streamline their ride-sharing operations, improve customer satisfaction, and provide real-time tracking and payment solutions for better user experience.
                </p>
                
                {/* View Project Button */}
                <a 
                  href="https://www.behance.net/gallery/206621771/Roadstar-where-luxury-meets-convenience-on-the-road"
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
                  Citivel developed a cutting-edge mobile transportation application for both iOS and Android platforms, featuring advanced GPS tracking, automated ride matching, and seamless payment processing tools.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  The solution included real-time location services, push notifications, and an intuitive user interface designed to enhance user engagement and operational efficiency in urban transportation.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Fourth Wrapper - Roadstar Project Image 1 */}
        <div className="mb-[2px]">
          <div className="relative">
            <img
              src={roadstar1Image}
              alt="Roadstar Project Screenshot 1"
              className="w-full h-auto rounded-[40px] shadow-lg"
            />
          </div>
        </div>

        {/* Fifth Wrapper - Roadstar Project Image 2 */}
        <div className="mb-[2px]">
          <div className="relative">
            <img
              src={roadstar2Image}
              alt="Roadstar Project Screenshot 2"
              className="w-full h-auto rounded-[40px] shadow-lg"
            />
          </div>
        </div>

        {/* Sixth Wrapper - Roadstar Project Image 3 */}
        <div className="mb-[2px]">
          <div className="relative">
            <img
              src={roadstar3Image}
              alt="Roadstar Project Screenshot 3"
              className="w-full h-auto rounded-[40px] shadow-lg"
            />
          </div>
        </div>

        {/* Seventh Wrapper - Roadstar Project Image 4 */}
        <div className="mb-[2px]">
          <div className="relative">
            <img
              src={roadstar4Image}
              alt="Roadstar Project Screenshot 4"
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

export default RoadstarProjectPage;
