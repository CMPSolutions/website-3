import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ImmigrationWebsite from './App';
import GlobalTalentSourcing from './pages/GlobalTalentSourcing';
import VisaSponsorship from './pages/VisaSponsorship';
import ComplianceManagement from './pages/ComplianceManagement';
import PrivacyPolicy from './pages/PrivacyPolicy';

// Simple placeholder components for the remaining pages
const SimplePage = ({ title, content, email_subject }) => (
  <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50">
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center">
          <a href="/" className="flex items-center text-blue-600 hover:text-blue-700 transition-colors">
            ← Back to Home
          </a>
        </div>
      </div>
    </header>
    <section className="py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">{title}</h1>
          <div className="prose max-w-none text-left">
            {content}
          </div>
          <div className="mt-8">
            <a 
              href={`mailto:fandbservicesau@gmail.com?subject=${encodeURIComponent(email_subject)}`}
              className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-8 py-4 rounded-full hover:shadow-xl transform hover:scale-105 transition-all duration-300 inline-flex items-center"
            >
              Contact Us About {title}
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
);

const AppRouter = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ImmigrationWebsite />} />
        <Route path="/global-talent-sourcing" element={<GlobalTalentSourcing />} />
        <Route path="/visa-sponsorship" element={<VisaSponsorship />} />
        <Route path="/compliance-management" element={<ComplianceManagement />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        
        {/* Simple pages for remaining links */}
        <Route 
          path="/relocation-support" 
          element={
            <SimplePage 
              title="Relocation Support"
              email_subject="Relocation Support Inquiry"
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
          } 
        />

        <Route 
          path="/technology" 
          element={
            <SimplePage 
              title="Technology Recruitment"
              email_subject="Technology Recruitment Inquiry"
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
          } 
        />

        <Route 
          path="/healthcare" 
          element={
            <SimplePage 
              title="Healthcare Recruitment"
              email_subject="Healthcare Recruitment Inquiry"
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
          } 
        />

        <Route 
          path="/terms-of-service" 
          element={
            <SimplePage 
              title="Terms of Service"
              email_subject="Terms of Service Inquiry"
              content={
                <div>
                  <p className="mb-4"><strong>Effective Date:</strong> January 1, 2024</p>
                  <h3 className="font-bold mb-2">Service Agreement</h3>
                  <p className="mb-4">By engaging F & B Services Australia for immigration recruitment services, you agree to these terms and conditions.</p>
                  
                  <h3 className="font-bold mb-2">Our Services</h3>
                  <p className="mb-4">We provide immigration recruitment services including talent sourcing, visa sponsorship assistance, and compliance management. All services are subject to current Australian immigration law.</p>
                  
                  <h3 className="font-bold mb-2">Client Responsibilities</h3>
                  <p className="mb-4">Clients must provide accurate information, comply with all legal requirements, and maintain confidentiality of candidate information.</p>
                  
                  <h3 className="font-bold mb-2">Fees and Payment</h3>
                  <p className="mb-4">Service fees are outlined in individual service agreements. Payment terms are net 30 days unless otherwise specified.</p>
                  
                  <h3 className="font-bold mb-2">Contact</h3>
                  <p>For questions about these terms, contact us at fandbservicesau@gmail.com</p>
                </div>
              }
            />
          } 
        />

        {/* Add more routes as needed */}
      </Routes>
    </Router>
  );
};

export default AppRouter;