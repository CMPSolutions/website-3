import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, Globe, Users, FileText, Briefcase, Phone, Mail, MapPin, CheckCircle, ArrowRight, Star, Shield, Clock, Building, TrendingUp, Award, MessageSquare, FileCheck } from 'lucide-react';

const ImmigrationWebsite = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    {
      icon: <Users className="w-6 h-6" />,
      title: "Global Talent Sourcing",
      description: "Access pre-vetted international professionals across all industries with skills that match your needs",
      features: ["Technical Specialists", "Healthcare Professionals", "Engineering Talent", "IT & Digital Experts"]
    },
    {
      icon: <FileCheck className="w-6 h-6" />,
      title: "Visa & Compliance Management",
      description: "End-to-end visa sponsorship and compliance support to ensure smooth, legal hiring",
      features: ["Employer Sponsorship", "Labour Market Testing", "Visa Applications", "Compliance Monitoring"]
    },
    {
      icon: <Briefcase className="w-6 h-6" />,
      title: "Recruitment Process Outsourcing",
      description: "Complete recruitment solutions from sourcing to onboarding international talent",
      features: ["Candidate Screening", "Skills Assessment", "Interview Coordination", "Reference Checks"]
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Relocation & Integration",
      description: "Comprehensive support to ensure your international hires settle in successfully",
      features: ["Relocation Planning", "Cultural Training", "Settlement Support", "Ongoing HR Support"]
    }
  ];

  const industries = [
    { name: "Technology", icon: "💻", demand: "High" },
    { name: "Healthcare", icon: "🏥", demand: "Critical" },
    { name: "Engineering", icon: "🏗️", demand: "High" },
    { name: "Hospitality", icon: "🏨", demand: "Medium" },
    { name: "Agriculture", icon: "🌾", demand: "Seasonal" },
    { name: "Education", icon: "🎓", demand: "Growing" }
  ];

  const stats = [
    { number: "15+", label: "Years of Experience" },
    { number: "100%", label: "Compliance Rate" },
    { number: "24/7", label: "Support Available" },
    { number: "48hr", label: "Response Time" }
  ];

  const benefits = [
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: "Cost-Effective Solutions",
      description: "Competitive pricing with transparent fee structures"
    },
    {
      icon: <Clock className="w-5 h-5" />,
      title: "Dedicated Support",
      description: "Personal attention to every recruitment need"
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: "Full Compliance",
      description: "Expert navigation of immigration requirements"
    },
    {
      icon: <Award className="w-5 h-5" />,
      title: "Proven Experience",
      description: "Years of workforce management expertise"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50">
      {/* Mobile-First Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-lg shadow-lg' : 'bg-white/80 backdrop-blur-sm'}`}>
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                F & B Services Australia
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors font-medium px-3 py-2">Home</a>
              <a href="#solutions" className="text-gray-700 hover:text-blue-600 transition-colors font-medium px-3 py-2">Solutions</a>
              <a href="#industries" className="text-gray-700 hover:text-blue-600 transition-colors font-medium px-3 py-2">Industries</a>
              <a href="#process" className="text-gray-700 hover:text-blue-600 transition-colors font-medium px-3 py-2">Process</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors font-medium px-3 py-2">Contact</a>
              <a 
                href="mailto:fandbservicesau@gmail.com"
                className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-6 py-3 rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-300 font-medium ml-4"
              >
                Contact Us
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-lg border-t border-gray-200">
            <div className="px-4 py-4 space-y-2">
              {['Home', 'Solutions', 'Industries', 'Process', 'Contact'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`} 
                  className="block px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <div className="pt-2">
                <a 
                  href="mailto:fandbservicesau@gmail.com"
                  className="block w-full text-center bg-gradient-to-r from-blue-600 to-teal-600 text-white px-4 py-3 rounded-lg font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section - Mobile First */}
      <section id="home" className="pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20">
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <div className="inline-flex items-center bg-blue-100 text-blue-700 px-3 py-2 rounded-full mb-4 sm:mb-6 text-sm">
              <Building className="w-4 h-4 mr-2" />
              <span className="font-medium">Experienced Team from Grounds of Alexandria</span>
            </div>
            
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
              Professional Immigration
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                Recruitment Services
              </span>
            </h1>
            
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed">
              Bringing years of experience from managing workforce solutions at the Grounds of Alexandria, we now offer specialized immigration recruitment services to help Australian businesses find the right international talent.
            </p>
            
            <a 
              href="mailto:fandbservicesau@gmail.com?subject=Start%20Hiring%20International%20Talent"
              className="inline-flex items-center bg-gradient-to-r from-blue-600 to-teal-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold text-base sm:text-lg"
            >
              Start Hiring <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
            </a>
          </div>

          {/* Why Choose Us Card - Mobile Optimized */}
          <div className="bg-white rounded-2xl p-4 sm:p-6 lg:p-8 shadow-xl border border-gray-100 max-w-2xl mx-auto">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-4 sm:mb-6 text-gray-900 text-center">Why Choose Us?</h3>
            <ul className="space-y-3 sm:space-y-4">
              {[
                "Proven track record with the Grounds of Alexandria",
                "Deep understanding of Australian workplace culture", 
                "Personalized service for every client",
                "Full compliance with immigration regulations"
              ].map((item, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-teal-600 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm sm:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8 sm:py-12 lg:py-16 bg-white/50 backdrop-blur-sm">
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent mb-1 sm:mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 text-xs sm:text-sm lg:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Why Choose <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">F & B Services Australia</span>
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
              Leverage our expertise from years of workforce management at the Grounds of Alexandria to find your ideal international talent
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="bg-gradient-to-r from-blue-600 to-teal-600 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl flex items-center justify-center text-white mx-auto mb-3 sm:mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-base sm:text-lg font-semibold mb-2">{benefit.title}</h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              End-to-End Recruitment Solutions
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
              From sourcing to settlement, we handle every aspect of international recruitment
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 sm:p-6 lg:p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                <div className="bg-gradient-to-r from-blue-600 to-teal-600 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl flex items-center justify-center text-white mb-4 sm:mb-6">
                  {service.icon}
                </div>
                <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900 mb-3 sm:mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base leading-relaxed">{service.description}</p>
                <ul className="space-y-2 sm:space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-teal-600 mr-2 sm:mr-3 flex-shrink-0" />
                      <span className="text-sm sm:text-base">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section id="industries" className="py-12 sm:py-16 lg:py-20">
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Industries We Serve
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized recruitment solutions across high-demand sectors
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {industries.map((industry, index) => (
              <div key={index} className="bg-white rounded-xl p-4 sm:p-6 hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 sm:mb-4 gap-3">
                  <div className="flex items-center">
                    <span className="text-2xl sm:text-3xl lg:text-4xl mr-3 sm:mr-4">{industry.icon}</span>
                    <h3 className="text-base sm:text-lg lg:text-xl font-semibold">{industry.name}</h3>
                  </div>
                  <span className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium self-start sm:self-center ${
                    industry.demand === 'Critical' ? 'bg-red-100 text-red-700' :
                    industry.demand === 'High' ? 'bg-orange-100 text-orange-700' :
                    industry.demand === 'Growing' ? 'bg-green-100 text-green-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {industry.demand} Demand
                  </span>
                </div>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">Access qualified professionals ready to contribute to your {industry.name.toLowerCase()} operations.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-blue-600 to-teal-600 text-white">
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">Our Streamlined Process</h2>
            <p className="text-base sm:text-lg lg:text-xl opacity-90 max-w-3xl mx-auto">
              From job posting to employee arrival in just 4 simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              { step: "1", title: "Define Requirements", desc: "Share your hiring needs and we'll create a targeted recruitment strategy" },
              { step: "2", title: "Source & Screen", desc: "We tap into our global network to find pre-qualified candidates" },
              { step: "3", title: "Handle Immigration", desc: "Complete visa sponsorship and compliance management" },
              { step: "4", title: "Onboard & Support", desc: "Ensure smooth integration with ongoing support services" }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-white/20 backdrop-blur-sm w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 text-lg sm:text-xl lg:text-2xl font-bold">
                  {item.step}
                </div>
                <h3 className="text-base sm:text-lg lg:text-xl font-semibold mb-2 sm:mb-3">{item.title}</h3>
                <p className="opacity-90 text-sm sm:text-base leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 sm:p-8 lg:p-12 shadow-2xl">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
              Ready to Build Your <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Global Team?</span>
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-6 sm:mb-8">
              Let us help you navigate the complexities of international recruitment with our personalized approach
            </p>
            
            {/* What We Need for Quote */}
            <div className="bg-gray-50 rounded-2xl p-4 sm:p-6 lg:p-8 mb-6 sm:mb-8 text-left border border-gray-200">
              <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-gray-900 mb-4 sm:mb-6 text-center">To Provide You with a Comprehensive Quote, We'll Need:</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-6 text-sm sm:text-base">
                {[
                  { title: "Position Details", desc: "Job title, responsibilities, required qualifications" },
                  { title: "Salary Range", desc: "Budget for the role (helps determine visa pathway)" },
                  { title: "Location & Work Arrangement", desc: "Where they'll be based, remote options" },
                  { title: "Timeline", desc: "When you need the position filled" },
                  { title: "Company Info", desc: "Size, industry, current sponsorship status" },
                  { title: "Candidate Preferences", desc: "Specific countries, experience level, language requirements" }
                ].map((item, index) => (
                  <div key={index} className="flex items-start p-3 bg-white rounded-lg border border-gray-100">
                    <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-teal-600 mr-2 sm:mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700"><strong>{item.title}:</strong> {item.desc}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-gray-200">
                <p className="text-xs sm:text-sm text-gray-500 text-center italic">This information helps us determine the best visa pathway and provide accurate cost estimates</p>
              </div>
            </div>
            
            <a 
              href="mailto:fandbservicesau@gmail.com?subject=Immigration%20Recruitment%20Inquiry"
              className="inline-flex items-center bg-gradient-to-r from-blue-600 to-teal-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold text-base sm:text-lg"
            >
              Get Started Today <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            
            <p className="mt-4 sm:mt-6 text-xs sm:text-sm text-gray-500">
              Personal service • Expert guidance • Full compliance
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">Get in Touch</h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600">Start building your global workforce today</p>
          </div>

          <div className="flex justify-center">
            <div className="max-w-2xl w-full">
              <div className="bg-white rounded-2xl p-4 sm:p-6 lg:p-8 shadow-lg text-center">
                <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold mb-6 sm:mb-8">Contact Information</h3>
                <div className="space-y-8 sm:space-y-10">
                  <div className="flex flex-col items-center">
                    <div className="bg-gradient-to-r from-blue-600 to-teal-600 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full flex items-center justify-center text-white mb-3 sm:mb-4">
                      <Phone className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" />
                    </div>
                    <div className="text-center">
                      <h4 className="font-semibold mb-2 sm:mb-3 text-base sm:text-lg">Phone</h4>
                      <p className="text-gray-600 mb-3 sm:mb-4">Coming Soon</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-center">
                    <div className="bg-gradient-to-r from-blue-600 to-teal-600 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full flex items-center justify-center text-white mb-3 sm:mb-4">
                      <Mail className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" />
                    </div>
                    <div className="text-center">
                      <h4 className="font-semibold mb-2 sm:mb-3 text-base sm:text-lg">Email</h4>
                      <p className="text-gray-600 mb-3 sm:mb-4">
                        <a 
                          href="mailto:fandbservicesau@gmail.com" 
                          className="text-blue-600 hover:text-blue-700 transition-colors text-sm sm:text-base lg:text-lg break-all"
                        >
                          fandbservicesau@gmail.com
                        </a>
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-center">
                    <div className="bg-gradient-to-r from-blue-600 to-teal-600 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full flex items-center justify-center text-white mb-3 sm:mb-4">
                      <MapPin className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" />
                    </div>
                    <div className="text-center">
                      <h4 className="font-semibold mb-2 sm:mb-3 text-base sm:text-lg">Office Location</h4>
                      <p className="text-gray-600 text-sm sm:text-base mb-1">Sydney, NSW</p>
                      <p className="text-gray-500 text-xs sm:text-sm">(Exact address available upon inquiry)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 sm:py-12">
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="sm:col-span-2 lg:col-span-1">
              <h3 className="text-lg sm:text-xl lg:text-2xl font-bold bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent mb-3 sm:mb-4">
                F & B Services Australia
              </h3>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-3 sm:mb-4">Your new partner in building global teams through compliant international recruitment. Bringing expertise from the Grounds of Alexandria to your business.</p>
              <div className="mt-3 sm:mt-4 lg:mt-6">
                <a 
                  href="mailto:fandbservicesau@gmail.com"
                  className="inline-flex items-center text-white hover:text-blue-300 transition-colors text-sm sm:text-base break-all"
                >
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
                  fandbservicesau@gmail.com
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base lg:text-lg text-white">Services</h4>
              <ul className="space-y-2 text-xs sm:text-sm lg:text-base">
                <li><a href="#global-talent-sourcing" className="text-gray-300 hover:text-white transition-colors">Global Talent Sourcing</a></li>
                <li><a href="#visa-sponsorship" className="text-gray-300 hover:text-white transition-colors">Visa Sponsorship</a></li>
                <li><a href="#compliance-management" className="text-gray-300 hover:text-white transition-colors">Compliance Management</a></li>
                <li><a href="#relocation-support" className="text-gray-300 hover:text-white transition-colors">Relocation Support</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base lg:text-lg text-white">Industries</h4>
              <ul className="space-y-2 text-xs sm:text-sm lg:text-base">
                <li><a href="#technology" className="text-gray-300 hover:text-white transition-colors">Technology</a></li>
                <li><a href="#healthcare" className="text-gray-300 hover:text-white transition-colors">Healthcare</a></li>
                <li><a href="#engineering" className="text-gray-300 hover:text-white transition-colors">Engineering</a></li>
                <li><a href="#hospitality" className="text-gray-300 hover:text-white transition-colors">Hospitality</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base lg:text-lg text-white">Resources</h4>
              <ul className="space-y-2 text-xs sm:text-sm lg:text-base">
                <li><a href="#employer-guide" className="text-gray-300 hover:text-white transition-colors">Employer Guide</a></li>
                <li><a href="#visa-requirements" className="text-gray-300 hover:text-white transition-colors">Visa Requirements</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center text-xs sm:text-sm">
            <p className="text-gray-300">&copy; 2025 F & B Services Australia. All rights reserved. | 
              <a href="#privacy-policy" className="text-gray-300 hover:text-white ml-2 transition-colors">Privacy Policy</a> | 
              <a href="#terms-of-service" className="text-gray-300 hover:text-white ml-2 transition-colors">Terms of Service</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ImmigrationWebsite;