import React from 'react';
import { ArrowLeft, Shield } from 'lucide-react';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50">
      <header className="bg-white/80 backdrop-blur-lg shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <button onClick={() => window.location.hash = ''} className="text-gray-700 hover:text-blue-600 transition-colors flex items-center">
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back to Home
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
              <Shield className="w-8 h-8" />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Privacy<br />
              <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Policy</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              How we collect, use, and protect your personal information.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl border border-gray-100 mb-16">
            <div className="prose max-w-none">
              <p className="text-gray-600 mb-6">
                <strong>Effective Date:</strong> August 10, 2025<br />
                <strong>Last Updated:</strong> August 10, 2025
              </p>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Information We Collect</h2>
                <p className="text-gray-600 mb-4">
                  F & B Services Australia collects information necessary to provide our immigration recruitment services, including:
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Personal contact information (name, email, phone number)</li>
                  <li>Professional information (CV, qualifications, work history)</li>
                  <li>Immigration status and visa information</li>
                  <li>Company information for employer clients</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">How We Use Your Information</h2>
                <p className="text-gray-600 mb-4">We use collected information to:</p>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Provide immigration recruitment services</li>
                  <li>Match candidates with suitable employers</li>
                  <li>Assist with visa applications and compliance</li>
                  <li>Communicate about our services</li>
                  <li>Comply with legal obligations</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Information Sharing</h2>
                <p className="text-gray-600 mb-4">
                  We may share your information with:
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Potential employers (with your consent)</li>
                  <li>Government agencies as required by law</li>
                  <li>Professional service providers assisting with our services</li>
                  <li>Legal advisors when necessary</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Security</h2>
                <p className="text-gray-600">
                  We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Rights</h2>
                <p className="text-gray-600 mb-4">You have the right to:</p>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Access your personal information</li>
                  <li>Correct inaccurate information</li>
                  <li>Request deletion of your information</li>
                  <li>Withdraw consent for processing</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us</h2>
                <p className="text-gray-600">
                  For privacy-related questions or requests, contact us at:<br />
                  <strong>Email:</strong> <a href="mailto:fandbservicesau@gmail.com?subject=Privacy%20Policy%20Inquiry" className="text-blue-600 hover:text-blue-700">fandbservicesau@gmail.com</a><br />
                  <strong>Subject:</strong> Privacy Policy Inquiry
                </p>
              </section>
            </div>
          </div>

          <div className="text-center">
            <a 
              href="mailto:fandbservicesau@gmail.com?subject=Privacy%20Policy%20Inquiry"
              className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-8 py-4 rounded-full hover:shadow-xl transform hover:scale-105 transition-all duration-300 inline-flex items-center text-lg font-semibold"
            >
              Contact Us About Privacy
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;