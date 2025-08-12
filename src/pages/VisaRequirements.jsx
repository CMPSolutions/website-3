import React from 'react';
import { ArrowLeft, FileCheck, Globe, Clock, DollarSign, AlertCircle, CheckCircle, Star, Users } from 'lucide-react';

const VisaRequirements = () => {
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
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
              Australian Work Visa Requirements<br />
              <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">2025</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Your comprehensive guide to visa requirements for skilled international workers seeking employment in Australia.
            </p>
          </div>

          {/* TSS Visa Overview */}
          <div className="bg-white rounded-2xl p-8 shadow-xl mb-16 border border-gray-100">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Temporary Skill Shortage (TSS) Visa<br />
                <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Subclass 482</span>
              </h2>
              <p className="text-xl text-gray-600">The most common pathway for skilled workers to work temporarily in Australia</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12">
              <div className="bg-blue-50 rounded-xl p-6 border border-blue-100 text-center">
                <div className="bg-blue-600 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-blue-600 mb-3">Short-term Stream</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-blue-600 mr-2" />
                    <span>Up to 2 years</span>
                  </li>
                  <li className="flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-blue-600 mr-2" />
                    <span>STSOL occupations</span>
                  </li>
                  <li className="flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-blue-600 mr-2" />
                    <span>No pathway to PR</span>
                  </li>
                  <li className="flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-blue-600 mr-2" />
                    <span>One onshore renewal</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-teal-50 rounded-xl p-6 border border-teal-100 text-center">
                <div className="bg-teal-600 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-teal-600 mb-3">Medium-term Stream</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-teal-600 mr-2" />
                    <span>Up to 4 years</span>
                  </li>
                  <li className="flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-teal-600 mr-2" />
                    <span>MLTSSL occupations</span>
                  </li>
                  <li className="flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-teal-600 mr-2" />
                    <span>Pathway to ENS visa</span>
                  </li>
                  <li className="flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-teal-600 mr-2" />
                    <span>Can renew onshore</span>
                  </li>
                </ul>
              </div>

              <div className="bg-indigo-50 rounded-xl p-6 border border-indigo-100 text-center">
                <div className="bg-indigo-600 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-indigo-600 mb-3">Labour Agreement</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-indigo-600 mr-2" />
                    <span>Up to 4 years</span>
                  </li>
                  <li className="flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-indigo-600 mr-2" />
                    <span>Any occupation</span>
                  </li>
                  <li className="flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-indigo-600 mr-2" />
                    <span>Specific agreements</span>
                  </li>
                  <li className="flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-indigo-600 mr-2" />
                    <span>Flexible conditions</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Requirements Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              <div className="bg-green-50 rounded-xl p-6 border border-green-100">
                <div className="bg-green-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-xl font-bold text-green-600 mb-4">Eligibility Criteria</h4>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0 mt-1" />
                    <span className="text-gray-700 text-sm">Nominated by approved Australian employer</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0 mt-1" />
                    <span className="text-gray-700 text-sm">Skills and qualifications for nominated occupation</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0 mt-1" />
                    <span className="text-gray-700 text-sm">At least 2 years relevant work experience</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0 mt-1" />
                    <span className="text-gray-700 text-sm">English language competency</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0 mt-1" />
                    <span className="text-gray-700 text-sm">Health and character requirements</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-orange-50 rounded-xl p-6 border border-orange-100">
                <div className="bg-orange-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-xl font-bold text-orange-600 mb-4">Application Fees (2025)</h4>
                <div className="space-y-3">
                  <div className="bg-white rounded-lg p-3 flex justify-between items-center">
                    <span className="text-gray-700 text-sm">Primary applicant:</span>
                    <span className="font-bold text-orange-600">$1,455</span>
                  </div>
                  <div className="bg-white rounded-lg p-3 flex justify-between items-center">
                    <span className="text-gray-700 text-sm">Adult dependent:</span>
                    <span className="font-bold text-orange-600">$725</span>
                  </div>
                  <div className="bg-white rounded-lg p-3 flex justify-between items-center">
                    <span className="text-gray-700 text-sm">Child dependent:</span>
                    <span className="font-bold text-orange-600">$365</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-3">Additional costs may apply for health exams, police checks</p>
                </div>
              </div>

              <div className="bg-purple-50 rounded-xl p-6 border border-purple-100">
                <div className="bg-purple-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-xl font-bold text-purple-600 mb-4">Processing Times</h4>
                <div className="space-y-3">
                  <div className="bg-white rounded-lg p-3 flex justify-between items-center">
                    <span className="text-gray-700 text-sm">75% processed:</span>
                    <span className="font-bold text-purple-600">2-4 months</span>
                  </div>
                  <div className="bg-white rounded-lg p-3 flex justify-between items-center">
                    <span className="text-gray-700 text-sm">90% processed:</span>
                    <span className="font-bold text-purple-600">4-6 months</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-3">Complex cases may take longer</p>
                </div>
              </div>
            </div>
          </div>

          {/* English Language Requirements */}
          <div className="bg-white rounded-2xl p-8 shadow-xl mb-16 border border-gray-100">
            <div className="text-center mb-8">
              <div className="bg-gradient-to-r from-blue-600 to-teal-600 w-16 h-16 rounded-xl flex items-center justify-center text-white mx-auto mb-6">
                <Globe className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                English Language<br />
                <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Requirements</span>
              </h2>
              <p className="text-xl text-gray-600">Minimum English proficiency standards for visa applications</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 md:p-6 mb-6 md:mb-8">
              <div className="overflow-x-auto">
                <table className="w-full text-xs md:text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 font-semibold text-gray-900">Test</th>
                      <th className="text-center py-3 font-semibold text-gray-900">Speaking</th>
                      <th className="text-center py-3 font-semibold text-gray-900">Listening</th>
                      <th className="text-center py-3 font-semibold text-gray-900">Reading</th>
                      <th className="text-center py-3 font-semibold text-gray-900">Writing</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-200">
                      <td className="py-3 font-medium text-gray-700">IELTS General</td>
                      <td className="py-3 text-center text-gray-600">5.0</td>
                      <td className="py-3 text-center text-gray-600">5.0</td>
                      <td className="py-3 text-center text-gray-600">5.0</td>
                      <td className="py-3 text-center text-gray-600">5.0</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-3 font-medium text-gray-700">TOEFL iBT</td>
                      <td className="py-3 text-center text-gray-600">14</td>
                      <td className="py-3 text-center text-gray-600">5</td>
                      <td className="py-3 text-center text-gray-600">4</td>
                      <td className="py-3 text-center text-gray-600">14</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-3 font-medium text-gray-700">PTE Academic</td>
                      <td className="py-3 text-center text-gray-600">36</td>
                      <td className="py-3 text-center text-gray-600">36</td>
                      <td className="py-3 text-center text-gray-600">36</td>
                      <td className="py-3 text-center text-gray-600">36</td>
                    </tr>
                    <tr>
                      <td className="py-3 font-medium text-gray-700">Cambridge (CAE)</td>
                      <td className="py-3 text-center text-gray-600">154</td>
                      <td className="py-3 text-center text-gray-600">154</td>
                      <td className="py-3 text-center text-gray-600">154</td>
                      <td className="py-3 text-center text-gray-600">154</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              <div className="bg-green-50 rounded-xl p-6 border border-green-100">
                <h4 className="text-lg font-bold text-green-600 mb-3">Exemptions Available</h4>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">Citizens of UK, Ireland, USA, Canada, NZ</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">Completed 5+ years study in English</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">Completed secondary education in English</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">Annual salary of $96,400+ AUD</span>
                  </li>
                </ul>
              </div>

              <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
                <h4 className="text-lg font-bold text-blue-600 mb-3">Test Validity</h4>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">Results valid for 3 years</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">Must be from approved test provider</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">All four skills must meet minimum</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">No averaging across skills allowed</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Skills Assessment */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="bg-blue-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-xl font-bold text-blue-600 mb-3">IT & Engineering</h4>
              <p className="text-sm text-gray-600 mb-3">Australian Computer Society (ACS) / Engineers Australia</p>
              <ul className="space-y-1">
                <li className="flex items-center">
                  <CheckCircle className="w-3 h-3 text-blue-600 mr-2" />
                  <span className="text-xs text-gray-600">Degree assessment</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-3 h-3 text-blue-600 mr-2" />
                  <span className="text-xs text-gray-600">Work experience verification</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-3 h-3 text-blue-600 mr-2" />
                  <span className="text-xs text-gray-600">Skills demonstration</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-3 h-3 text-blue-600 mr-2" />
                  <span className="text-xs text-gray-600">Processing: 6-12 weeks</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="bg-teal-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-xl font-bold text-teal-600 mb-3">Healthcare</h4>
              <p className="text-sm text-gray-600 mb-3">Australian Health Practitioner Regulation Agency (AHPRA)</p>
              <ul className="space-y-1">
                <li className="flex items-center">
                  <CheckCircle className="w-3 h-3 text-teal-600 mr-2" />
                  <span className="text-xs text-gray-600">Registration with AHPRA</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-3 h-3 text-teal-600 mr-2" />
                  <span className="text-xs text-gray-600">English competency</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-3 h-3 text-teal-600 mr-2" />
                  <span className="text-xs text-gray-600">Criminal history check</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-3 h-3 text-teal-600 mr-2" />
                  <span className="text-xs text-gray-600">Processing: 4-8 weeks</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="bg-indigo-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Star className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-xl font-bold text-indigo-600 mb-3">Trades</h4>
              <p className="text-sm text-gray-600 mb-3">TRA (Trades Recognition Australia)</p>
              <ul className="space-y-1">
                <li className="flex items-center">
                  <CheckCircle className="w-3 h-3 text-indigo-600 mr-2" />
                  <span className="text-xs text-gray-600">Qualification assessment</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-3 h-3 text-indigo-600 mr-2" />
                  <span className="text-xs text-gray-600">Work experience evidence</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-3 h-3 text-indigo-600 mr-2" />
                  <span className="text-xs text-gray-600">Skills assessment</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-3 h-3 text-indigo-600 mr-2" />
                  <span className="text-xs text-gray-600">Processing: 10-12 weeks</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Important Updates */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-16">
            <div className="flex items-start mb-4">
              <AlertCircle className="w-6 h-6 text-amber-600 mr-3 flex-shrink-0 mt-1" />
              <h3 className="text-xl font-bold text-amber-800">Important Updates for 2025</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <ul className="space-y-2">
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-amber-600 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-amber-700 text-sm"><strong>Salary Thresholds:</strong> TSS minimum salary increased to $70,000 AUD</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-amber-600 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-amber-700 text-sm"><strong>Processing Times:</strong> Increased due to higher application volumes</span>
                </li>
              </ul>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-amber-600 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-amber-700 text-sm"><strong>Priority Processing:</strong> Critical sectors may receive faster processing</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-amber-600 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-amber-700 text-sm"><strong>Skills Lists:</strong> Regular updates to occupation lists based on labour market needs</span>
                </li>
              </ul>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <a 
              href="mailto:fandbservicesau@gmail.com?subject=Visa%20Requirements%20-%20Need%20Assistance%20with%20Application"
              className="inline-flex items-center bg-gradient-to-r from-blue-600 to-teal-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold text-base sm:text-lg"
            >
              Get Help with Your Visa Application
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VisaRequirements;