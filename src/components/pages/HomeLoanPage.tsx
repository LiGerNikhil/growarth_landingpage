import { useState } from 'react';
import { ArrowLeft, Home, TrendingUp, Shield, Clock, FileText } from 'lucide-react';

interface HomeLoanPageProps {
  onBack: () => void;
  openLoanForm: () => void;
}

export default function HomeLoanPage({ onBack, openLoanForm }: HomeLoanPageProps) {
  const [activeTab, setActiveTab] = useState('overview');

  const handleGetLoan = () => {
    openLoanForm();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 scroll-mt-20">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100 pt-28 sm:pt-28 md:pt-28 lg:pt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Services</span>
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-400 via-blue-500 to-blue-600 text-white py-8 sm:py-12 md:py-16 lg:py-20 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-300">
              <Home className="w-6 h-6 sm:w-8 sm:h-8" />
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center sm:text-left">Home Loans</h1>
          </div>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-green-50 max-w-3xl text-center sm:text-left">
            Turn your dream home into reality with competitive interest rates and flexible repayment options
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8 md:py-12">
        {/* Tabs */}
        <div className="flex flex-wrap gap-1 sm:gap-2 mb-6 sm:mb-8 border-b border-gray-200 overflow-x-auto">
          {['overview', 'features', 'eligibility', 'process'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-2 sm:px-4 text-xs sm:text-sm font-medium capitalize transition-all duration-300 whitespace-nowrap ${
                activeTab === tab
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 md:p-8 mb-6 sm:mb-8">
          {activeTab === 'overview' && (
            <div className="space-y-4 sm:space-y-6">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Home Loan Overview</h2>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Our home loans are designed to help you purchase your dream home with ease. We offer competitive 
                interest rates, flexible repayment tenure, and quick processing to ensure a smooth home buying experience.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="bg-green-50 p-3 sm:p-4 rounded-lg border border-green-200 transition-all duration-300">
                  <h3 className="font-semibold text-green-900 mb-2 text-sm sm:text-base">Interest Rates</h3>
                  <p className="text-green-700 text-sm sm:text-base">Starting from 8.5% per annum</p>
                </div>
                <div className="bg-blue-50 p-3 sm:p-4 rounded-lg border border-blue-200 transition-all duration-300">
                  <h3 className="font-semibold text-blue-900 mb-2 text-sm sm:text-base">Loan Amount</h3>
                  <p className="text-blue-700 text-sm sm:text-base">Up to 90% of property value</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'features' && (
            <div className="space-y-4 sm:space-y-6">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Key Features</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {[
                  { icon: TrendingUp, title: 'Low Interest Rates', desc: 'Competitive rates starting from 8.5%' },
                  { icon: Clock, title: 'Quick Approval', desc: 'Get approval within 48 hours' },
                  { icon: Shield, title: 'Flexible Tenure', desc: 'Repayment period up to 30 years' },
                  { icon: FileText, title: 'Minimal Documentation', desc: 'Simple and fast documentation process' }
                ].map((feature, index) => (
                  <div key={index} className="flex gap-3 p-3 sm:p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-all duration-300">
                    <feature.icon className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 flex-shrink-0 mt-0.5 sm:mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm sm:text-base">{feature.title}</h3>
                      <p className="text-gray-600 text-xs sm:text-sm mt-1">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'eligibility' && (
            <div className="space-y-4 sm:space-y-6">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Eligibility Criteria</h2>
              <div className="space-y-2 sm:space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-600 text-sm sm:text-base">Age: 21 to 65 years</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-600 text-sm sm:text-base">Minimum income: ₹25,000 per month</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-600 text-sm sm:text-base">Work experience: Minimum 2 years</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-600 text-sm sm:text-base">Credit score: 650 and above</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'process' && (
            <div className="space-y-4 sm:space-y-6">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Application Process</h2>
              <div className="space-y-3 sm:space-y-4">
                {[
                  'Submit application with required documents',
                  'Property verification and legal checks',
                  'Credit assessment and loan approval',
                  'Loan agreement and disbursal'
                ].map((step, index) => (
                  <div key={index} className="flex gap-3 sm:gap-4">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-green-400 to-blue-600 text-white rounded-full flex items-center justify-center font-semibold text-xs sm:text-sm transition-all duration-300 flex-shrink-0">
                      {index + 1}
                    </div>
                    <p className="text-gray-600 text-sm sm:text-base">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-green-400 via-blue-500 to-blue-600 rounded-xl p-4 sm:p-6 md:p-8 text-center text-white transition-all duration-300">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 md:mb-6">Ready to Apply for Home Loan?</h2>
          <p className="text-green-50 mb-4 sm:mb-6 max-w-2xl mx-auto text-sm sm:text-base">
            Take the first step towards owning your dream home. Our experts will guide you through the entire process.
          </p>
          <button
            onClick={handleGetLoan}
            className="w-full sm:w-auto bg-white text-blue-600 px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 text-sm sm:text-base"
          >
            Apply Now
          </button>
        </div>
      </div>
    </div>
  );
}
