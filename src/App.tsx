import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import CaseStudiesPage from './pages/CaseStudiesPage';
import VoltProjectPage from './pages/VoltProjectPage';
import AptibankProjectPage from './pages/AptibankProjectPage';
import RoadstarProjectPage from './pages/RoadstarProjectPage';
import BeymaProjectPage from './pages/BeymaProjectPage';
import CitivelStockProjectPage from './pages/CitivelStockProjectPage';
import ContactModal from './components/ContactModal';
import { ContactModalProvider, useContactModal } from './contexts/ContactModalContext';
import './App.css';

// Componente que renderiza el modal global
const GlobalContactModal = () => {
  const { isOpen, closeModal } = useContactModal();
  return <ContactModal isOpen={isOpen} onClose={closeModal} />;
};

// Componente principal de la aplicación
const AppContent = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <MainLayout>
            <HomePage />
          </MainLayout>
        } />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/case-studies" element={<CaseStudiesPage />} />
        <Route path="/case-studies/volt" element={<VoltProjectPage />} />
        <Route path="/case-studies/aptibank" element={<AptibankProjectPage />} />
        <Route path="/case-studies/roadstar" element={<RoadstarProjectPage />} />
        <Route path="/case-studies/beyma" element={<BeymaProjectPage />} />
        <Route path="/case-studies/citivel-stock" element={<CitivelStockProjectPage />} />
        <Route path="/contact" element={
          <MainLayout>
            <ContactPage />
          </MainLayout>
        } />
      </Routes>
      <GlobalContactModal />
    </Router>
  );
};

function App() {
  return (
    <ContactModalProvider>
      <AppContent />
    </ContactModalProvider>
  );
}

export default App;
