import React, { useState, useEffect } from 'react';
import { Home, Monitor, Heart, Wrench, Briefcase, FileText } from 'lucide-react';
import ImmigrationWebsite from './App';
import GlobalTalentSourcing from './pages/GlobalTalentSourcing';
import VisaSponsorship from './pages/VisaSponsorship';
import ComplianceManagement from './pages/ComplianceManagement';
import PrivacyPolicy from './pages/PrivacyPolicy';
import EmployerGuide from './pages/EmployerGuide';
import VisaRequirements from './pages/VisaRequirements';

// Simple placeholder components for the remaining pages
const SimplePage = ({ title, content, email_subject, icon }) => (
  <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50">
    <header className="bg-white/80 backdrop-blur-lg shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <button 
              onClick={() => window.location.hash = ''}
              className="text-gray-700 hover:text-blue-600 transition-colors flex items-center"
            >
              ← Back to Home
            </button>
          </div>
          <div className="flex items-center">
            <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
              F & B Services Australia
            </span>
          </div>
        </div>
      </div>
    </header>
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="bg-gradient-to-r from-blue-600 to-teal-600 w-16 h-16 rounded-xl flex items-center justify-center text-white mx-auto mb-6">
            {icon}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">{title}</h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Professional services tailored to your specific industry needs.
          </p>
        </div>
        <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100 mb-16">
          <div className="prose max-w-none text-left">
            {content}
          </div>
        </div>
        <div className="text-center">
          <a 
            href={`mailto:fandbservicesau@gmail.com?subject=${encodeURIComponent(email_subject)}`}
            className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-8 py-4 rounded-full hover:shadow-xl transform hover:scale-105 transition-all duration-300 inline-flex items-center text-lg font-semibold"
          >
            Contact Us About {title}
          </a>
        </div>
      </div>
    </section>
  </div>
);

const SimpleRouter = () => {
  const [currentPage, setCurrentPage] = useState('');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(window.location.hash.slice(1));
    };

    // Set initial page
    setCurrentPage(window.location.hash.slice(1));

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  // Route components
  const routes = {
    '': <ImmigrationWebsite />,
    'global-talent-sourcing': <GlobalTalentSourcing />,
    'visa-sponsorship': <VisaSponsorship />,
    'compliance-management': <ComplianceManagement />,
    'privacy-policy': <PrivacyPolicy />,
    'relocation-support': (
      <SimplePage 
        title="Relocation Support"
        email_subject="Relocation Support Inquiry"
        icon={<Home className="w-8 h-8" />}
        content={
          <div>
            <p className="mb-4">Comprehensive support to help your international hires settle successfully in Australia.</p>
            <h3 className="font-bold mb-2">Our Relocation Services Include:</h3>
            <ul className="list-disc list-inside space-y-1 mb-4">
              <li>Pre-arrival planning and preparation</li>
              <li>Accommodation assistance</li>
              <li>Banking and financial setup</li>
              <li>School enrollment for families</li>
              <li>Healthcare registration</li>
              <li>Cultural orientation programs</li>
            </ul>
            <p>We understand that relocating to a new country can be overwhelming. Our personalized support ensures a smooth transition for your valued employees and their families.</p>
          </div>
        }
      />
    ),
    'technology': (
      <SimplePage 
        title="Technology Recruitment"
        email_subject="Technology Recruitment Inquiry"
        icon={<Monitor className="w-8 h-8" />}
        content={
          <div>
            <p className="mb-4">Specialized recruitment for Australia's booming technology sector.</p>
            <h3 className="font-bold mb-2">In-Demand Tech Roles:</h3>
            <ul className="list-disc list-inside space-y-1 mb-4">
              <li>Software Developers & Engineers</li>
              <li>Data Scientists & Analysts</li>
              <li>Cybersecurity Specialists</li>
              <li>Cloud Architects</li>
              <li>DevOps Engineers</li>
              <li>Product Managers</li>
            </ul>
            <p>With Australia's digital transformation accelerating, skilled technology professionals are in high demand. We connect you with qualified candidates ready to contribute to your tech initiatives.</p>
          </div>
        }
      />
    ),
    'healthcare': (
      <SimplePage 
        title="Healthcare Recruitment"
        email_subject="Healthcare Recruitment Inquiry"
        icon={<Heart className="w-8 h-8" />}
        content={
          <div>
            <p className="mb-4">Critical healthcare recruitment services for Australia's medical sector.</p>
            <h3 className="font-bold mb-2">Healthcare Professionals:</h3>
            <ul className="list-disc list-inside space-y-1 mb-4">
              <li>Registered Nurses</li>
              <li>Medical Practitioners</li>
              <li>Allied Health Professionals</li>
              <li>Healthcare Managers</li>
              <li>Medical Specialists</li>
              <li>Mental Health Professionals</li>
            </ul>
            <p>Australia's healthcare system requires qualified international professionals. We navigate the complex registration and visa requirements specific to healthcare roles.</p>
          </div>
        }
      />
    ),
    'employer-guide': <EmployerGuide />,
    'visa-requirements': <VisaRequirements />,
    'terms-of-service': (
      <SimplePage 
        title="Terms of Service"
        email_subject="Terms of Service Inquiry"
        icon={<FileText className="w-8 h-8" />}
        content={
          <div>
            <p className="mb-4"><strong>Effective Date:</strong> August 10, 2025</p>
            <h3 className="font-bold mb-2">Service Agreement</h3>
            <p className="mb-4">By engaging F & B Services Australia for immigration recruitment services, you agree to these terms and conditions.</p>
            
            <h3 className="font-bold mb-2">Our Services</h3>
            <p className="mb-4">We provide immigration recruitment services including talent sourcing, visa sponsorship assistance, and compliance management. All services are subject to current Australian immigration law.</p>
            
            <h3 className="font-bold mb-2">Client Responsibilities</h3>
            <p className="mb-4">Clients must provide accurate information, comply with all legal requirements, and maintain confidentiality of candidate information.</p>
            
            <h3 className="font-bold mb-2">Fees and Payment</h3>
            <p className="mb-4">Service fees are outlined in individual service agreements. Payment terms are net 30 days unless otherwise specified.</p>
            
            <h3 className="font-bold mb-2">Contact</h3>
            <p>For questions about these terms, contact us at <a href="mailto:fandbservicesau@gmail.com?subject=Terms%20of%20Service%20Inquiry" className="text-blue-600 hover:text-blue-700">fandbservicesau@gmail.com</a></p>
          </div>
        }
      />
    ),
    'engineering': (
      <SimplePage 
        title="Engineering Recruitment"
        email_subject="Engineering Recruitment Inquiry"
        icon={<Wrench className="w-8 h-8" />}
        content={
          <div>
            <p className="mb-4">Professional engineering recruitment for Australia's infrastructure and construction boom.</p>
            <h3 className="font-bold mb-2">Engineering Disciplines:</h3>
            <ul className="list-disc list-inside space-y-1 mb-4">
              <li>Civil & Structural Engineers</li>
              <li>Mechanical Engineers</li>
              <li>Electrical Engineers</li>
              <li>Environmental Engineers</li>
              <li>Project Engineers</li>
              <li>Mining Engineers</li>
            </ul>
            <p>With major infrastructure projects underway across Australia, qualified engineers are essential. We help match international engineering talent with leading Australian firms.</p>
          </div>
        }
      />
    ),
    'hospitality': (
      <SimplePage 
        title="Hospitality Recruitment"
        email_subject="Hospitality Recruitment Inquiry"
        icon={<Briefcase className="w-8 h-8" />}
        content={
          <div>
            <p className="mb-4">Specialized recruitment for Australia's thriving hospitality and tourism industry.</p>
            <h3 className="font-bold mb-2">Hospitality Roles:</h3>
            <ul className="list-disc list-inside space-y-1 mb-4">
              <li>Chefs & Kitchen Staff</li>
              <li>Restaurant Managers</li>
              <li>Hotel Management</li>
              <li>Event Coordinators</li>
              <li>Tourism Specialists</li>
              <li>Food Service Supervisors</li>
            </ul>
            <p>Australia's hospitality sector offers exciting opportunities for international professionals. We connect skilled candidates with premier establishments across the country.</p>
          </div>
        }
      />
    )
  };

  return routes[currentPage] || routes[''];
};

export default SimpleRouter;