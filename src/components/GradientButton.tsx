import React from 'react';
import { useContactModal } from '../contexts/ContactModalContext';

interface GradientButtonProps {
  text: string;
  className?: string;
  onClick?: () => void;
}

const GradientButton: React.FC<GradientButtonProps> = ({ text, className = '', onClick }) => {
  const { openModal } = useContactModal();

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      // Si no hay onClick personalizado, abrir el modal de contacto
      openModal();
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`bg-gradient-to-r from-[#4D5052] to-[#25282B] hover:from-[#5D6062] hover:to-[#35383B] text-white px-8 py-4 rounded-full text-lg font-medium transition-all duration-200 ${className}`}
    >
      {text}
    </button>
  );
};

export default GradientButton; 