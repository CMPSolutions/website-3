import React from 'react';
import { ArrowLeft, Shield, FileText, AlertTriangle, CheckCircle } from 'lucide-react';

const ComplianceManagement = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50">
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

      <section className="pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20">
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <div className="bg-gradient-to-r from-blue-600 to-teal-600 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl flex items-center justify-center text-white mx-auto mb-4 sm:mb-6">
              <Shield className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" />
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
              Compliance<br />
              <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Management</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Ensure full compliance with Australian immigration laws and maintain your sponsorship obligations with our expert guidance.
            </p>
          </div>

          {/* Compliance Areas */}
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl mb-16 border border-gray-100">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">Key Compliance Areas</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-bold mb-2">Sponsor Obligations</h3>
                <p className="text-gray-600 text-sm mb-2">Maintain approved sponsor status and meet ongoing requirements</p>
                <ul className="text-xs text-gray-500 space-y-1">
                  <li>• Annual reporting requirements</li>
                  <li>• Training benchmark compliance</li>
                  <li>• Record keeping obligations</li>
                </ul>
              </div>
              
              <div className="border-l-4 border-teal-500 pl-4">
                <h3 className="font-bold mb-2">Employment Conditions</h3>
                <p className="text-gray-600 text-sm mb-2">Ensure visa holders receive proper terms and conditions</p>
                <ul className="text-xs text-gray-500 space-y-1">
                  <li>• Market salary rates</li>
                  <li>• Superannuation compliance</li>
                  <li>• Working conditions monitoring</li>
                </ul>
              </div>

              <div className="border-l-4 border-indigo-500 pl-4">
                <h3 className="font-bold mb-2">Monitoring & Reporting</h3>
                <p className="text-gray-600 text-sm mb-2">Track visa holder activities and report changes</p>
                <ul className="text-xs text-gray-500 space-y-1">
                  <li>• Cessation of employment notifications</li>
                  <li>• Change of circumstances reporting</li>
                  <li>• Regular compliance audits</li>
                </ul>
              </div>

              <div className="border-l-4 border-purple-500 pl-4">
                <h3 className="font-bold mb-2">Documentation</h3>
                <p className="text-gray-600 text-sm mb-2">Maintain proper records and documentation</p>
                <ul className="text-xs text-gray-500 space-y-1">
                  <li>• Employment contracts</li>
                  <li>• Payroll records</li>
                  <li>• Training expenditure evidence</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Our Services */}
          <div className="bg-white rounded-2xl p-8 shadow-xl mb-16 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">How We Help</h2>
            <div className="space-y-4">
              <div className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold">Compliance Audits</h3>
                  <p className="text-gray-600 text-sm">Regular reviews of your sponsorship compliance to identify and address potential issues</p>
                </div>
              </div>
              <div className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold">Policy Development</h3>
                  <p className="text-gray-600 text-sm">Create internal policies and procedures to ensure ongoing compliance</p>
                </div>
              </div>
              <div className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold">Training & Education</h3>
                  <p className="text-gray-600 text-sm">Staff training on immigration compliance requirements and best practices</p>
                </div>
              </div>
              <div className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold">Issue Resolution</h3>
                  <p className="text-gray-600 text-sm">Immediate support when compliance issues arise or investigations occur</p>
                </div>
              </div>
            </div>
          </div>

          {/* Warning */}
          <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-16">
            <div className="flex items-start">
              <AlertTriangle className="w-6 h-6 text-red-600 mr-3 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-red-800 mb-2">Consequences of Non-Compliance</h3>
                <p className="text-red-700 text-sm">
                  Failure to meet sponsorship obligations can result in sponsor cancellation, civil penalties, and being barred from future sponsorship. We help you avoid these serious consequences.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <a 
              href="mailto:fandbservicesau@gmail.com?subject=Compliance%20Management%20Inquiry"
              className="inline-flex items-center bg-gradient-to-r from-blue-600 to-teal-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold text-base sm:text-lg"
            >
              Ensure Your Compliance
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ComplianceManagement;