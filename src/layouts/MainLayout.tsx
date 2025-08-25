import React from 'react';
import { Outlet } from 'react-router-dom';
import MainWrapper from '../components/MainWrapper';

interface MainLayoutProps {
  children?: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#E3E5E8]">
      {/* Main Wrapper with Navbar and Hero */}
      <div className="w-[100%] mx-auto">
        <MainWrapper>
          {children || <Outlet />}
        </MainWrapper>
      </div>
    </div>
  );
};

export default MainLayout; 