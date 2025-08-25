import React from 'react';
import aboutMainImage from '../assets/about-main.jpg';

interface SecondarySectionProps {
  className?: string;
}

const SecondarySection: React.FC<SecondarySectionProps> = ({ className = '' }) => {
  return (
    <section 
      className={`h-screen rounded-[40px] bg-cover bg-center bg-no-repeat ${className}`}
      style={{ backgroundImage: `url(${aboutMainImage})` }}
    >
    </section>
  );
};

export default SecondarySection; 