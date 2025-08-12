import React from 'react';
import { ArrowLeft, FileCheck, Shield, Clock, CheckCircle, AlertCircle } from 'lucide-react';

const VisaSponsorship = () => {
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
              <FileCheck className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" />
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
              Visa Sponsorship<br />
              <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Services</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Navigate the complex world of Australian visa sponsorship with expert guidance and full compliance assurance.
            </p>
          </div>

          {/* Visa Types */}
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl mb-16 border border-gray-100">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">Visa Pathways We Handle</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="border rounded-lg p-6">
                <h3 className="font-bold text-blue-600 mb-3">Temporary Skill Shortage (TSS) Visa (Subclass 482)</h3>
                <p className="text-gray-600 mb-3">For skilled workers in occupations on the skilled occupation list</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Short-term stream (2 years)</li>
                  <li>• Medium-term stream (4 years)</li>
                  <li>• Labour Agreement stream</li>
                </ul>
              </div>
              
              <div className="border rounded-lg p-6">
                <h3 className="font-bold text-teal-600 mb-3">Employer Nomination Scheme (ENS) Visa (Subclass 186)</h3>
                <p className="text-gray-600 mb-3">Permanent residency for skilled workers nominated by employers</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Direct Entry stream</li>
                  <li>• Temporary Residence Transition stream</li>
                  <li>• Agreement stream</li>
                </ul>
              </div>

              <div className="border rounded-lg p-6">
                <h3 className="font-bold text-indigo-600 mb-3">Regional Sponsored Migration Scheme (RSMS) Visa (Subclass 187)</h3>
                <p className="text-gray-600 mb-3">For skilled workers in regional Australia</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Direct Entry stream</li>
                  <li>• Temporary Residence Transition stream</li>
                </ul>
              </div>

              <div className="border rounded-lg p-6">
                <h3 className="font-bold text-purple-600 mb-3">Other Visa Options</h3>
                <p className="text-gray-600 mb-3">Specialized pathways for unique circumstances</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Global Talent Visa (GTI)</li>
                  <li>• Distinguished Talent Visa</li>
                  <li>• Working Holiday arrangements</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Our Process */}
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl mb-16 border border-gray-100">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">Our Sponsorship Process</h2>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-blue-100 w-8 h-8 rounded-full flex items-center justify-center text-blue-600 font-bold mr-4 flex-shrink-0">1</div>
                <div>
                  <h3 className="font-semibold mb-2">Initial Assessment</h3>
                  <p className="text-gray-600">Evaluate your business needs and determine the most appropriate visa pathway for your requirements.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-teal-100 w-8 h-8 rounded-full flex items-center justify-center text-teal-600 font-bold mr-4 flex-shrink-0">2</div>
                <div>
                  <h3 className="font-semibold mb-2">Sponsor Approval</h3>
                  <p className="text-gray-600">Assist with obtaining or maintaining your status as an approved sponsor with the Department of Home Affairs.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-indigo-100 w-8 h-8 rounded-full flex items-center justify-center text-indigo-600 font-bold mr-4 flex-shrink-0">3</div>
                <div>
                  <h3 className="font-semibold mb-2">Nomination Lodgement</h3>
                  <p className="text-gray-600">Prepare and submit nomination applications with all required documentation and evidence.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-purple-100 w-8 h-8 rounded-full flex items-center justify-center text-purple-600 font-bold mr-4 flex-shrink-0">4</div>
                <div>
                  <h3 className="font-semibold mb-2">Visa Application Support</h3>
                  <p className="text-gray-600">Guide candidates through their visa application process and coordinate with all parties.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Requirements */}
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl mb-16 border border-gray-100">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">Key Requirements</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div>
                <h3 className="font-semibold mb-3 text-blue-600">For Employers</h3>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0 mt-1" />
                    <span className="text-gray-600 text-sm">Genuine need for the position</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0 mt-1" />
                    <span className="text-gray-600 text-sm">Salary meets market rates</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0 mt-1" />
                    <span className="text-gray-600 text-sm">Labour Market Testing compliance</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0 mt-1" />
                    <span className="text-gray-600 text-sm">Training benchmarks met</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-3 text-teal-600">For Candidates</h3>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0 mt-1" />
                    <span className="text-gray-600 text-sm">Relevant skills and experience</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0 mt-1" />
                    <span className="text-gray-600 text-sm">English language proficiency</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0 mt-1" />
                    <span className="text-gray-600 text-sm">Health and character requirements</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0 mt-1" />
                    <span className="text-gray-600 text-sm">Skills assessment (where required)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Important Notice */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-16">
            <div className="flex items-start">
              <AlertCircle className="w-6 h-6 text-amber-600 mr-3 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-amber-800 mb-2">Important Notice</h3>
                <p className="text-amber-700 text-sm">
                  Visa regulations change frequently. We stay updated with the latest requirements and processing times to ensure your applications have the best chance of success. All advice is tailored to current legislation and individual circumstances.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <a 
              href="mailto:fandbservicesau@gmail.com?subject=Visa%20Sponsorship%20Inquiry"
              className="inline-flex items-center bg-gradient-to-r from-blue-600 to-teal-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold text-base sm:text-lg"
            >
              Get Visa Sponsorship Assistance
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VisaSponsorship;