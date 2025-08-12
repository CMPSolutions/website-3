import React from 'react';
import { ArrowLeft, Users, Globe, CheckCircle, Search, Target, Award } from 'lucide-react';

const GlobalTalentSourcing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg shadow-sm">
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <button onClick={() => window.location.hash = ''} className="text-gray-700 hover:text-blue-600 transition-colors flex items-center px-3 py-2">
                <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                <span className="text-sm sm:text-base">Back to Home</span>
              </button>
            </div>
            <div className="flex items-center">
              <span className="text-base sm:text-lg lg:text-xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                F & B Services Australia
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20">
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <div className="bg-gradient-to-r from-blue-600 to-teal-600 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl flex items-center justify-center text-white mx-auto mb-4 sm:mb-6">
              <Users className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" />
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
              Global Talent<br />
              <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Sourcing</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Access pre-vetted international professionals across all industries with skills that match your needs.
            </p>
          </div>

          {/* Services Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-12 lg:mb-16">
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="bg-blue-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Search className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-blue-600 mb-3">Talent Identification</h3>
              <p className="text-gray-600 mb-4">We identify and assess international professionals who meet your specific requirements.</p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-blue-600 mr-2 flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Skills-based matching</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-blue-600 mr-2 flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Cultural fit assessment</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-blue-600 mr-2 flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Professional background verification</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="bg-teal-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-teal-600 mb-3">Global Network</h3>
              <p className="text-gray-600 mb-4">Our extensive international network connects you with talent worldwide.</p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-teal-600 mr-2 flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Multi-country sourcing</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-teal-600 mr-2 flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Industry-specific expertise</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-teal-600 mr-2 flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Quality pre-screening</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="bg-indigo-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-indigo-600 mb-3">Quality Assurance</h3>
              <p className="text-gray-600 mb-4">Every candidate undergoes rigorous assessment before being presented to you.</p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-indigo-600 mr-2 flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Comprehensive interviews</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-indigo-600 mr-2 flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Reference verification</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-indigo-600 mr-2 flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Qualification validation</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Process Section */}
          <div className="bg-white rounded-2xl p-4 sm:p-6 lg:p-8 shadow-xl mb-8 sm:mb-12 lg:mb-16 border border-gray-100">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Our Sourcing<br />
                <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Process</span>
              </h2>
              <p className="text-xl text-gray-600">From requirements to successful placement</p>
            </div>
            
            <div className="space-y-6">
              <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
                <div className="flex items-start">
                  <div className="bg-blue-600 w-10 h-10 rounded-full flex items-center justify-center text-white font-bold mr-4 flex-shrink-0">1</div>
                  <div>
                    <h3 className="text-lg font-bold text-blue-600 mb-2">Requirements Analysis</h3>
                    <p className="text-gray-700">We work closely with you to understand your specific needs, company culture, and role requirements.</p>
                  </div>
                </div>
              </div>

              <div className="bg-teal-50 rounded-xl p-6 border border-teal-100">
                <div className="flex items-start">
                  <div className="bg-teal-600 w-10 h-10 rounded-full flex items-center justify-center text-white font-bold mr-4 flex-shrink-0">2</div>
                  <div>
                    <h3 className="text-lg font-bold text-teal-600 mb-2">Global Search</h3>
                    <p className="text-gray-700">Our team conducts comprehensive searches across our international network to identify suitable candidates.</p>
                  </div>
                </div>
              </div>

              <div className="bg-indigo-50 rounded-xl p-6 border border-indigo-100">
                <div className="flex items-start">
                  <div className="bg-indigo-600 w-10 h-10 rounded-full flex items-center justify-center text-white font-bold mr-4 flex-shrink-0">3</div>
                  <div>
                    <h3 className="text-lg font-bold text-indigo-600 mb-2">Candidate Presentation</h3>
                    <p className="text-gray-700">We present you with a curated shortlist of pre-qualified candidates with detailed profiles and assessments.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Industry Focus */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-12 lg:mb-16">
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="bg-blue-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-blue-600 mb-3">High-Demand Sectors</h3>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-blue-600 mr-2" />
                  <span className="text-gray-700 text-sm">Information Technology & Software Development</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-blue-600 mr-2" />
                  <span className="text-gray-700 text-sm">Healthcare & Medical Professionals</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-blue-600 mr-2" />
                  <span className="text-gray-700 text-sm">Engineering & Construction</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-blue-600 mr-2" />
                  <span className="text-gray-700 text-sm">Hospitality & Tourism Management</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="bg-teal-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-teal-600 mb-3">Specialized Roles</h3>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-teal-600 mr-2" />
                  <span className="text-gray-700 text-sm">Executive & Management Positions</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-teal-600 mr-2" />
                  <span className="text-gray-700 text-sm">Skilled Trades & Technical Roles</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-teal-600 mr-2" />
                  <span className="text-gray-700 text-sm">Finance & Accounting Professionals</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-teal-600 mr-2" />
                  <span className="text-gray-700 text-sm">Education & Training Specialists</span>
                </li>
              </ul>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <a 
              href="mailto:fandbservicesau@gmail.com?subject=Global%20Talent%20Sourcing%20Inquiry"
              className="inline-flex items-center bg-gradient-to-r from-blue-600 to-teal-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold text-base sm:text-lg"
            >
              Start Your Talent Search
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GlobalTalentSourcing;