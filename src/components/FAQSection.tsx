import React, { useState } from 'react';

interface FAQSectionProps {
  className?: string;
}

interface FAQ {
  question: string;
  answer: string;
}

const FAQSection: React.FC<FAQSectionProps> = ({ className = '' }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQ[] = [
    {
      question: "What services does Citivel offer?",
      answer: "We offer comprehensive software development services including mobile app development for iOS and Android, custom software development, AI solutions, blockchain development, big data analytics, fintech solutions, SaaS platforms, and IT support services."
    },
    {
      question: "How long has Citivel been in business?",
      answer: "Citivel has been pioneering technological innovation since 2016. We have over 15 years of experience in the technology sector and have impacted the daily lives of more than 10 million users."
    },
    {
      question: "What is your development process?",
      answer: "Unlike other software companies, we provide a team of engineers, designers, and professionals exclusively dedicated to your project. This ensures faster timelines without compromising quality or attention to detail."
    },
    {
      question: "Do you offer free consultations?",
      answer: "Yes, we offer free virtual meetings with our experts to explore how our solutions can be tailored to your specific needs. We understand that every project is unique and comes with its own challenges."
    },
    {
      question: "What makes Citivel different from other software companies?",
      answer: "Our expertise in software development, data analysis, algorithms, and deep learning—combined with our engineering and operations experience—places us in a unique position to apply data intelligence in high-performance, tangible solutions for your business."
    },
    {
      question: "What industries do you serve?",
      answer: "We serve businesses across various sectors including fintech, logistics, energy management, blockchain, SaaS, and more. Our innovative solutions have transformed businesses worldwide to enhance productivity and uncover new opportunities."
    },
    {
      question: "How do you ensure project quality and delivery?",
      answer: "We use agile methodologies and provide a dedicated team exclusively for your project. Our commitment to excellence motivates our goals and guides every step we take, ensuring projects are completed on time and within budget without sacrificing quality."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className={`bg-white rounded-[40px] py-32 px-12 ${className}`}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left Side - Title */}
        <div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-regular text-black mb-6">
            Frequently asked questions
          </h2>
          <p className="text-lg text-gray-600 mt-8 max-w-2xl">
            Get answers to common questions about our services and how we can help transform your business through technology innovation.
          </p>
        </div>

        {/* Right Side - FAQ List */}
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index}>
              <div 
                className="flex items-center justify-between cursor-pointer"
                onClick={() => toggleFAQ(index)}
              >
                <p className="text-lg font-regular text-black/50 pr-4">
                  {faq.question}
                </p>
                <button className="text-black text-lg sm:text-xl lg:text-2xl font-light hover:text-gray-600 transition-colors">
                  {openIndex === index ? '−' : '+'}
                </button>
              </div>
              
              {/* Dropdown Answer with Animation */}
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="pb-4">
                  <p className="text-base text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection; 