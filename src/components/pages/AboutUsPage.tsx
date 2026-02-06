import { useState } from 'react';
import { ArrowLeft, Users, Target, Award, TrendingUp, Handshake, Lightbulb, Shield } from 'lucide-react';
import logo from '../../assets/logo2.png';

interface AboutUsPageProps {
  onBack: () => void;
  openLoanForm: () => void;
}

export default function AboutUsPage({ onBack, openLoanForm }: AboutUsPageProps) {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { label: 'Years of Experience', value: '10+', icon: Award },
    { label: 'Happy Clients', value: '5000+', icon: Users },
    { label: 'Loan Amount Disbursed', value: '₹500Cr+', icon: TrendingUp },
    { label: 'Success Rate', value: '98%', icon: Target },
  ];

  const values = [
    {
      icon: Shield,
      title: 'Trust & Transparency',
      description: 'Building long-term relationships through honest communication and ethical practices.'
    },
    {
      icon: Users,
      title: 'Customer First',
      description: 'Your financial goals are our priority. We work tirelessly to find the best solutions.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Leveraging technology and creative thinking to provide cutting-edge financial solutions.'
    },
    {
      icon: Handshake,
      title: 'Partnership',
      description: 'Viewing clients as partners in their financial journey, offering guidance every step.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-white relative">
      {/* Background Logo */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-transparent to-green-400/5"></div>
        <img 
          src={logo} 
          alt="Background Logo" 
          className="absolute inset-0 w-full h-full object-contain opacity-5 scale-150"
        />
      </div>

      {/* Header */}
      <div className="relative bg-gradient-to-r from-green-400 via-blue-500 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="flex items-center justify-between mb-16">
            {/* <button
              onClick={onBack}
              className="flex items-center gap-2 text-white/90 hover:text-white transition-colors bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg backdrop-blur-sm"
            >
              <ArrowLeft className="w-5 h-5" />
              Back
            </button> */}
          </div>
          
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Us</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Your trusted financial partner dedicated to making dreams accessible through innovative loan solutions
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Company Logo and Name */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-block relative">
            <div className="absolute inset-0 bg-gradient-to-r from-green-400 via-blue-500 to-blue-600 rounded-full blur-3xl opacity-20"></div>
            <img 
              src={logo} 
              alt="Growarth Capita Logo" 
              className="relative w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 object-contain"
            />
          </div>
          {/* <div className="mt-4 md:mt-6">
            <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold bg-gradient-to-r from-green-400 via-blue-500 to-blue-600 bg-clip-text text-transparent mb-2">
              Growarth Capita Consultants LLP
            </h2>
            <p className="text-gray-600 text-sm md:text-base">Empowering Financial Dreams Since 2014</p>
          </div> */}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 mb-12 md:mb-16">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center p-4 sm:p-6 bg-gradient-to-br from-white/80 to-blue-50/50 backdrop-blur-sm rounded-xl border border-blue-100/50 hover:border-blue-200/50 transition-all duration-300"
            >
              <stat.icon className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 mx-auto mb-2 sm:mb-3" />
              <div className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-green-400 via-blue-500 to-blue-600 bg-clip-text text-transparent mb-1">
                {stat.value}
              </div>
              <p className="text-gray-600 text-xs sm:text-sm font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8 md:mb-12">
          {['overview', 'mission', 'values', 'team'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full font-medium transition-all duration-300 text-sm sm:text-base ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-green-400 via-blue-500 to-blue-600 text-white shadow-lg'
                  : 'bg-white/80 backdrop-blur-sm text-gray-700 hover:bg-blue-50/80 border border-gray-200/50'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Content Sections */}
        <div className="bg-gradient-to-br from-white/60 via-blue-50/30 to-white/60 backdrop-blur-md rounded-2xl border border-blue-100/50 p-6 sm:p-8 md:p-12 shadow-xl">
          {activeTab === 'overview' && (
            <div className="space-y-6 md:space-y-8">
              <div className="text-center">
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 md:mb-6">Our Story</h3>
                <p className="text-gray-600 leading-relaxed text-base sm:text-lg max-w-4xl mx-auto">
                  Growarth Capita Consultants LLP emerged from a simple vision: to make financial assistance accessible, transparent, and hassle-free for every aspiring individual and business. Founded in 2014, we began our journey with a small team of passionate financial experts who shared a common goal - to revolutionize the loan industry.
                </p>
                <p className="text-gray-600 leading-relaxed text-base sm:text-lg max-w-4xl mx-auto mt-4">
                  Over the years, we've grown into a trusted financial partner, serving thousands of clients across India. Our commitment to excellence, customer-centric approach, and innovative solutions have helped us build lasting relationships with our clients and partner financial institutions.
                </p>
              </div>
              
              <div className="text-center">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">What We Do</h3>
                <p className="text-gray-600 leading-relaxed text-base sm:text-lg max-w-4xl mx-auto">
                  We specialize in providing comprehensive loan solutions tailored to meet diverse financial needs. From personal loans to business financing, home loans to education funding, we act as a bridge between borrowers and leading financial institutions, ensuring the best possible terms and conditions for our clients.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'mission' && (
            <div className="space-y-8 md:space-y-12 text-center">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 md:mb-6">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed text-lg sm:text-xl max-w-3xl mx-auto">
                  To empower individuals and businesses by providing seamless access to financial resources, enabling them to achieve their dreams and contribute to economic growth.
                </p>
              </div>
              
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 md:mb-6">Our Vision</h3>
                <p className="text-gray-600 leading-relaxed text-lg sm:text-xl max-w-3xl mx-auto">
                  To become India's most trusted financial services platform, known for transparency, efficiency, and customer satisfaction.
                </p>
              </div>
              
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 md:mb-8">Our Objectives</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 max-w-4xl mx-auto">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-600 text-sm sm:text-base">Simplify the loan application process through technology</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-600 text-sm sm:text-base">Provide transparent and unbiased financial advice</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-600 text-sm sm:text-base">Build long-term relationships with clients and partners</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-600 text-sm sm:text-base">Maintain highest standards of ethics and compliance</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'values' && (
            <div className="space-y-6 md:space-y-8">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 text-center mb-8 md:mb-12">Our Core Values</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                {values.map((value, index) => (
                  <div key={index} className="text-center group">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-green-400 via-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                      <value.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                    </div>
                    <h4 className="font-semibold text-gray-800 text-lg sm:text-xl mb-2 sm:mb-3">{value.title}</h4>
                    <p className="text-gray-600 text-sm sm:text-base">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'team' && (
            <div className="space-y-6 md:space-y-8 text-center">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-8 md:mb-12">Our Team</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
                <div className="p-4 sm:p-6 bg-gradient-to-br from-blue-50/50 to-transparent rounded-xl">
                  <h4 className="font-semibold text-gray-800 text-lg sm:text-xl mb-2">Leadership Team</h4>
                  <p className="text-blue-600 font-medium mb-2 sm:mb-3 text-sm sm:text-base">Visionaries driving financial excellence</p>
                  <p className="text-gray-600 text-sm sm:text-base">Our leadership brings decades of combined experience in banking, finance, and technology.</p>
                </div>
                <div className="p-4 sm:p-6 bg-gradient-to-br from-green-50/50 to-transparent rounded-xl">
                  <h4 className="font-semibold text-gray-800 text-lg sm:text-xl mb-2">Financial Experts</h4>
                  <p className="text-blue-600 font-medium mb-2 sm:mb-3 text-sm sm:text-base">Specialized loan consultants</p>
                  <p className="text-gray-600 text-sm sm:text-base">Our team of certified financial experts ensures you get the best advice and loan options.</p>
                </div>
                <div className="p-4 sm:p-6 bg-gradient-to-br from-blue-50/50 to-transparent rounded-xl">
                  <h4 className="font-semibold text-gray-800 text-lg sm:text-xl mb-2">Customer Support</h4>
                  <p className="text-blue-600 font-medium mb-2 sm:mb-3 text-sm sm:text-base">Dedicated assistance team</p>
                  <p className="text-gray-600 text-sm sm:text-base">Available round the clock to help you with queries and application processes.</p>
                </div>
                <div className="p-4 sm:p-6 bg-gradient-to-br from-green-50/50 to-transparent rounded-xl">
                  <h4 className="font-semibold text-gray-800 text-lg sm:text-xl mb-2">Legal & Compliance</h4>
                  <p className="text-blue-600 font-medium mb-2 sm:mb-3 text-sm sm:text-base">Regulatory experts</p>
                  <p className="text-gray-600 text-sm sm:text-base">Ensuring all processes comply with the latest financial regulations and guidelines.</p>
                </div>
              </div>
              
              {/* <div className="mt-8 md:mt-12 p-6 sm:p-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl text-white">
                <h4 className="text-xl sm:text-2xl font-semibold mb-4">Join Our Team</h4>
                <p className="text-blue-100 mb-4 sm:mb-6 max-w-2xl mx-auto text-sm sm:text-base">
                  We're always looking for talented individuals who share our passion for helping others achieve their financial goals.
                </p>
                <button className="bg-white text-blue-600 px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors text-sm sm:text-base">
                  Explore Opportunities
                </button>
              </div> */}
            </div>
          )}
        </div>

        {/* Contact Section */}
        <div className="mt-12 md:mt-16 text-center bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 sm:p-8 text-white">
          <h3 className="text-xl sm:text-2xl font-bold mb-4">Ready to Start Your Financial Journey?</h3>
          <p className="text-blue-100 mb-4 sm:mb-6 max-w-2xl mx-auto text-sm sm:text-base">
            Take the first step towards securing your financial future. 
            Apply for a loan today and let our experts guide you through the process.
          </p>
          <button 
            onClick={openLoanForm}
            className="bg-white text-blue-600 px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors shadow-lg hover:shadow-xl text-sm sm:text-base"
          >
            Apply for Loan Now
          </button>
        </div>
      </div>
    </div>
  );
}
