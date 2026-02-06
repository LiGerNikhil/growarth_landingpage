import { useState } from 'react';
import { Home, Building2, Car, GraduationCap, CreditCard, FileText, ChevronDown, ChevronUp, ArrowRight, TrendingUp } from 'lucide-react';

interface ServicesSectionProps {
  openServicePage?: (serviceType: string) => void;
}

export default function ServicesSection({ openServicePage }: ServicesSectionProps) {
  const [expandedService, setExpandedService] = useState<number | null>(null);

  const services = [
    {
      icon: CreditCard,
      title: 'Personal Loans',
      serviceType: 'personal',
      description: 'Meet your immediate financial needs with quick personal loan approvals.',
      features: ['Instant approval', 'No collateral', 'Flexible usage', 'Quick disbursal']
    },
    {
      icon: Home,
      title: 'Home Loans',
      serviceType: 'home',
      description: 'Get the best home loan deals with competitive interest rates and flexible repayment options.',
      features: ['Low interest rates', 'Quick approval', 'Flexible tenure', 'Minimal documentation']
    },
    {
      icon: TrendingUp,
      title: 'Overdraft (OD)',
      serviceType: 'overdraft',
      description: 'Flexible overdraft facility for your working capital and business needs.',
      features: ['Instant credit', 'Interest on usage', 'Flexible repayment', 'Quick processing']
    },
    {
      icon: Building2,
      title: 'Business Loans',
      serviceType: 'business',
      description: 'Fuel your business growth with tailored loan solutions for working capital and expansion.',
      features: ['Working capital', 'Machinery loans', 'Business expansion', 'Collateral-free options']
    },
    {
      icon: Car,
      title: 'Vehicle Loans',
      serviceType: 'vehicle',
      description: 'Drive home your dream car with easy financing options from leading banks.',
      features: ['New & used cars', 'Quick processing', 'Competitive rates', '100% financing']
    },
    {
      icon: GraduationCap,
      title: 'Education Loans',
      serviceType: 'education',
      description: 'Invest in your future with education loans for domestic and international studies.',
      features: ['Study in India', 'Abroad education', 'Tax benefits', 'Easy repayment']
    },
    {
      icon: FileText,
      title: 'Loan Against Property',
      serviceType: 'property',
      description: 'Unlock the value of your property with competitive loan against property solutions.',
      features: ['High loan amounts', 'Low interest rates', 'Flexible tenure', 'Quick processing']
    }
  ];

  const toggleService = (index: number) => {
    setExpandedService(expandedService === index ? null : index);
  };

  const handleServiceClick = (serviceType: string) => {
    if (openServicePage) {
      openServicePage(serviceType);
    }
  };

  return (
    <section id="services" className="scroll-mt-20 py-8 sm:py-12 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6 sm:mb-8 md:mb-16">
          <h2 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-extrabold mb-2 sm:mb-3 md:mb-4 tracking-tight">
            <span className="bg-gradient-to-r from-green-400 via-sky-500 to-blue-600 bg-clip-text text-transparent drop-shadow-sm">
              Our Loan Services
            </span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive loan solutions designed to meet every financial need
          </p>
        </div>

        {/* Mobile Accordion View */}
        <div className="md:hidden space-y-3">
          {services.map((service, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg" data-service={service.serviceType}>
              <button
                onClick={() => toggleService(index)}
                className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <service.icon className="w-4 h-4 text-blue-600" />
                  </div>
                  <h3 className="text-sm font-bold text-gray-900">{service.title}</h3>
                </div>
                {expandedService === index ? (
                  <ChevronUp className="w-4 h-4 text-gray-500" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                )}
              </button>
              
              {expandedService === index && (
                <div className="px-4 pb-4 border-t border-gray-100">
                  <p className="text-xs text-gray-600 mt-3 mb-3">{service.description}</p>
                  <div className="space-y-1 mb-3">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-xs text-gray-600">
                        <div className="w-1 h-1 bg-blue-500 rounded-full mr-2"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => handleServiceClick(service.serviceType)}
                    className="w-full bg-blue-600 text-white px-3 py-2 rounded-lg text-xs font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                  >
                    Learn More
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Desktop Grid View */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow cursor-pointer group" onClick={() => handleServiceClick(service.serviceType)} data-service={service.serviceType}>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <service.icon className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <div className="space-y-2 mb-4">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center text-sm text-gray-600">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                    {feature}
                  </div>
                ))}
              </div>
              <div className="flex items-center text-blue-600 font-medium text-sm group-hover:text-blue-700 transition-colors">
                Learn More
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
