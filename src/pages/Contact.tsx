import React from 'react';
import ContactSection from './Home/ContactSection';
import OfficeLocation from '../components/OfficeLocation';
import Footer from '../components/Footer';

const Contact: React.FC = () => {
  return (
    <div className="pt-20 bg-slate-50 min-h-screen">
      <ContactSection />
      <OfficeLocation />
      <Footer />
    </div>
  );
};

export default Contact;

