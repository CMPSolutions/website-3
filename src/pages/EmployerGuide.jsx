import React from 'react';
import { ArrowLeft, FileText, Users, DollarSign, Clock, AlertCircle, CheckCircle, Calendar, Star } from 'lucide-react';

const EmployerGuide = () => {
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
              <FileText className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" />
            </div>
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
              Employer's Guide to<br />
              <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Sponsoring International Workers</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Everything you need to know about sponsoring skilled international workers in Australia in 2025.
            </p>
          </div>

          {/* Key Facts Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10 mb-12 sm:mb-16 lg:mb-20">
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 text-center">
              <div className="bg-blue-600 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Min. Salary (TSS)</h3>
              <p className="text-2xl font-bold text-blue-600">$70,000</p>
              <p className="text-sm text-gray-600">AUD per year</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 text-center">
              <div className="bg-teal-600 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Processing Time</h3>
              <p className="text-2xl font-bold text-teal-600">2-6</p>
              <p className="text-sm text-gray-600">months</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 text-center">
              <div className="bg-indigo-600 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Training Levy</h3>
              <p className="text-2xl font-bold text-indigo-600">1-2%</p>
              <p className="text-sm text-gray-600">of payroll</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 text-center">
              <div className="bg-purple-600 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">LMT Period</h3>
              <p className="text-2xl font-bold text-purple-600">4 weeks</p>
              <p className="text-sm text-gray-600">minimum</p>
            </div>
          </div>

          {/* Step-by-Step Process */}
          <div className="bg-white rounded-2xl p-6 md:p-8 lg:p-10 shadow-xl mb-12 sm:mb-16 lg:mb-20 border border-gray-100">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Step-by-Step<br />
                <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Sponsorship Process</span>
              </h2>
              <p className="text-xl text-gray-600">Your complete roadmap to sponsoring international workers</p>
            </div>
            
            <div className="space-y-10 sm:space-y-12">
              {/* Step 1 */}
              <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
                <div className="flex items-start">
                  <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold mr-6 flex-shrink-0">1</div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-blue-600 mb-3">Become an Approved Sponsor</h3>
                    <p className="text-gray-700 mb-4">Apply for Standard Business Sponsorship (SBS) approval if you're not already approved.</p>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">Business must be actively trading</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">Meet training benchmarks (1% of payroll for small business, 2% for larger)</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">Demonstrate commitment to employing Australian workers</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">Application fee: $540 AUD</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="bg-teal-50 rounded-xl p-6 border border-teal-100">
                <div className="flex items-start">
                  <div className="bg-teal-600 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold mr-6 flex-shrink-0">2</div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-teal-600 mb-3">Labour Market Testing (LMT)</h3>
                    <p className="text-gray-700 mb-4">Advertise the position to test the local job market first.</p>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-teal-600 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">Minimum 4 weeks advertising</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-teal-600 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">Must include JobSearch.gov.au</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-teal-600 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">At least one other method (newspaper, online job board, professional association)</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-teal-600 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">Salary must meet Australian market rates</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="bg-indigo-50 rounded-xl p-6 border border-indigo-100">
                <div className="flex items-start">
                  <div className="bg-indigo-600 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold mr-6 flex-shrink-0">3</div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-indigo-600 mb-3">Lodge Nomination</h3>
                    <p className="text-gray-700 mb-4">Nominate the specific position and overseas worker.</p>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-indigo-600 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">Position must be on relevant skilled occupation list</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-indigo-600 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">Meet minimum salary requirements ($70,000 or market rate, whichever is higher)</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-indigo-600 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">Application fee: $540 AUD</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-indigo-600 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">Skilling Australians Fund levy: $1,200-$5,000 depending on business size</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Step 4 */}
              <div className="bg-purple-50 rounded-xl p-6 border border-purple-100">
                <div className="flex items-start">
                  <div className="bg-purple-600 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold mr-6 flex-shrink-0">4</div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-purple-600 mb-3">Employee Visa Application</h3>
                    <p className="text-gray-700 mb-4">Your nominee applies for their visa once nomination is approved.</p>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-purple-600 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">Employee pays visa application fees</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-purple-600 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">Health and character assessments required</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-purple-600 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">English language requirements may apply</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-purple-600 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">Processing time: 2-6 months</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Occupation Lists */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 lg:gap-12 mb-12 sm:mb-16 lg:mb-20">
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="bg-blue-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-blue-600 mb-3">Short-term Skilled Occupation List (STSOL)</h3>
              <p className="text-gray-600 mb-4">For TSS visa short-term stream (2 years, no pathway to PR)</p>
              <div className="space-y-2">
                <p className="font-semibold text-gray-700 mb-3">Popular occupations include:</p>
                <div className="space-y-1">
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-blue-600 mr-2" />
                    <span className="text-sm text-gray-600">Cook (351411)</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-blue-600 mr-2" />
                    <span className="text-sm text-gray-600">Cafe or Restaurant Manager (141111)</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-blue-600 mr-2" />
                    <span className="text-sm text-gray-600">Marketing Specialist (225113)</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-blue-600 mr-2" />
                    <span className="text-sm text-gray-600">Web Developer (261212)</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-blue-600 mr-2" />
                    <span className="text-sm text-gray-600">Graphic Designer (232411)</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="bg-teal-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Star className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-teal-600 mb-3">Medium and Long-term Strategic Skills List (MLTSSL)</h3>
              <p className="text-gray-600 mb-4">For TSS visa medium-term stream (4 years, pathway to PR available)</p>
              <div className="space-y-2">
                <p className="font-semibold text-gray-700 mb-3">Popular occupations include:</p>
                <div className="space-y-1">
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-teal-600 mr-2" />
                    <span className="text-sm text-gray-600">Software Engineer (261313)</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-teal-600 mr-2" />
                    <span className="text-sm text-gray-600">Registered Nurse (254411)</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-teal-600 mr-2" />
                    <span className="text-sm text-gray-600">Accountant (221111)</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-teal-600 mr-2" />
                    <span className="text-sm text-gray-600">Chef (351311)</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-teal-600 mr-2" />
                    <span className="text-sm text-gray-600">Civil Engineer (233211)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <a 
              href="mailto:fandbservicesau@gmail.com?subject=Employer%20Guide%20-%20Need%20Sponsorship%20Assistance"
              className="inline-flex items-center bg-gradient-to-r from-blue-600 to-teal-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold text-base sm:text-lg"
            >
              Get Expert Sponsorship Assistance
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EmployerGuide;