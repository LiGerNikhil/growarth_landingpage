import { useState } from 'react';
import { ArrowLeft, TrendingUp, Shield, Clock, DollarSign } from 'lucide-react';

interface OverdraftPageProps {
  onBack: () => void;
  openLoanForm: () => void;
}

export default function OverdraftPage({ onBack, openLoanForm }: OverdraftPageProps) {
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
              <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8" />
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center sm:text-left">Overdraft (OD) Facility</h1>
          </div>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-green-50 max-w-3xl text-center sm:text-left">
            Flexible overdraft facility for your working capital and business needs with interest charged only on usage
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
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Overdraft Facility Overview</h2>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Our overdraft facility provides you with a flexible credit line that you can use as per your business needs. 
                Interest is charged only on the amount utilized, making it a cost-effective solution for managing working capital requirements.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="bg-green-50 p-3 sm:p-4 rounded-lg border border-green-200 transition-all duration-300">
                  <h3 className="font-semibold text-green-900 mb-2 text-sm sm:text-base">Interest Rates</h3>
                  <p className="text-green-700 text-sm sm:text-base">Starting from 11% per annum</p>
                </div>
                <div className="bg-blue-50 p-3 sm:p-4 rounded-lg border border-blue-200 transition-all duration-300">
                  <h3 className="font-semibold text-blue-900 mb-2 text-sm sm:text-base">Credit Limit</h3>
                  <p className="text-blue-700 text-sm sm:text-base">Up to ₹5 Crores based on business profile</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'features' && (
            <div className="space-y-4 sm:space-y-6">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Key Features</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {[
                  { icon: TrendingUp, title: 'Interest on Usage', desc: 'Pay interest only on the amount you utilize' },
                  { icon: Clock, title: 'Instant Credit', desc: 'Quick access to funds whenever needed' },
                  { icon: Shield, title: 'Flexible Repayment', desc: 'Repay as per your cash flow' },
                  { icon: DollarSign, title: 'Renewable Facility', desc: 'Credit limit can be renewed periodically' }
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
                  <p className="text-gray-600 text-sm sm:text-base">Business vintage: Minimum 2 years</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-600 text-sm sm:text-base">Annual turnover: Minimum ₹30 Lakhs</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-600 text-sm sm:text-base">ITR filing: Last 2 years</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-600 text-sm sm:text-base">Credit score: 650 and above</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-600 text-sm sm:text-base">Existing banking relationship: Minimum 1 year</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'process' && (
            <div className="space-y-4 sm:space-y-6">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Application Process</h2>
              <div className="space-y-3 sm:space-y-4">
                {[
                  'Submit business and financial documents',
                  'Credit assessment and business verification',
                  'Sanction of overdraft limit',
                  'Activation of credit facility'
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
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 md:mb-6">Need Flexible Working Capital?</h2>
          <p className="text-green-50 mb-4 sm:mb-6 max-w-2xl mx-auto text-sm sm:text-base">
            Get the overdraft facility you need to manage your business cash flow effectively.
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
