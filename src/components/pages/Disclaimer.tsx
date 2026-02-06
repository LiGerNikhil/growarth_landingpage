import { useState } from 'react';

export default function Disclaimer() {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const sections = [
    {
      id: "1",
      title: "General Information",
      content: "All information provided on this portal is subject to the discretion of Growarth Capita and is likely to change without prior notice. We have maintained high standards in quality and clarity; however, Growarth Capita is not legally responsible for the same in any matter whatsoever. Employees, partners, and associated staff are not accountable for any loss or damage due to the usage of information from this portal. Customers are advised to use their own discretion."
    },
    {
      id: "2",
      title: "Intermediary Status",
      content: "Visitors and third parties are hereby informed that the owners of this Website are intermediaries of banks and financial institutions whose products are dealt with on this portal. It is made abundantly clear that Growarth Capita Consultants LLP, its directors, and employees are in no way responsible or liable for any individual's credit buy decision (availing loans through us). Every loan seeker or prospect shall be solely responsible for the consequences of their decisions."
    }
  ];

  const fraudSection = {
    title: "FRAUD RELATED DISCLAIMER",
    content: "BEWARE OF FRAUDULENT PHONE CALLS AND E-MAILS. Growarth Capita clarifies to the public that the Company or its officials will never ask customers to deposit cash or transfer money into personal bank accounts for our services. If you receive such calls or emails, please intimate us immediately at care@growarthcapita.com."
  };

  const loanSection = {
    title: "LOAN & CONSULTANCY DISCLAIMER",
    content: "Growarth Capita, to the best of its ability, takes into account various factors—both quantitative and qualitative—while recommending loan products or banks. However, these recommendations should not be the sole basis for your financial decisions.",
    list: [
      "No Guarantee: We do not guarantee loan approval, as the final authority lies with the lending Bank/NBFC.",
      "Market Risks: Any financial product or investment discussed is subject to market risks. Please read all scheme-related documents and loan agreements carefully before signing.",
      "Liability: The Company accepts no liability for any damages or losses, however caused, in connection with the use of, or reliance on, its product recommendations or related services."
    ]
  };

  return (
    <section
      id="disclaimer"
      className="pt-32 pb-16 sm:pb-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-14 sm:mb-20">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-5">
            <span className="bg-gradient-to-r from-green-400 via-sky-500 to-blue-600 bg-clip-text text-transparent">
              Disclaimer
            </span>
          </h1>
          <p className="text-sm sm:text-base text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Growarth Capita Consultants LLP ("Growarth Capita" / "Company") intends to provide clear and accurate 
            information about financial products and services. The information and data provided on www.growarthcapita.com 
            ("Website") are generic in nature. While we strive to offer accurate data, we are not responsible for any discrepancies.
          </p>
        </div>

        {/* Disclaimer Sections */}
        <div className="space-y-14">
          {sections.map((section) => (
            <div
              key={section.id}
              className="border-l-4 border-blue-600 md:pl-6 md:pl-8"
            >
              {/* Mobile Accordion Header */}
              <div 
                className="md:hidden flex items-center justify-between p-4 bg-gray-50 rounded-lg cursor-pointer"
                onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
              >
                <h2 className="text-lg font-bold text-gray-900">
                  {section.id}. {section.title}
                </h2>
                <svg 
                  className={`w-5 h-5 text-blue-600 transform transition-transform duration-200 ${
                    expandedSection === section.id ? 'rotate-180' : ''
                  }`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>

              {/* Desktop View - Always Open */}
              <div className="hidden md:block">
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">
                  {section.id}. {section.title}
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  {section.content}
                </p>
              </div>

              {/* Mobile Accordion Content */}
              <div className={`md:hidden overflow-hidden transition-all duration-300 ${
                expandedSection === section.id ? 'max-h-96' : 'max-h-0'
              }`}>
                <div className="p-4 pt-0">
                  <p className="text-gray-600 leading-relaxed">
                    {section.content}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {/* Fraud Related Disclaimer */}
          <div className="bg-red-50 border-2 border-red-200 p-6 sm:p-8 rounded-2xl">
            <h2 className="text-xl sm:text-2xl font-bold text-red-700 mb-4">
              {fraudSection.title}
            </h2>
            <p className="text-red-800 leading-relaxed font-medium">
              {fraudSection.content}
            </p>
          </div>

          {/* Loan & Consultancy Disclaimer */}
          <div className="bg-amber-50 border-2 border-amber-200 p-6 sm:p-8 rounded-2xl">
            <h2 className="text-xl sm:text-2xl font-bold text-amber-800 mb-4">
              {loanSection.title}
            </h2>
            <p className="text-amber-900 leading-relaxed mb-4">
              {loanSection.content}
            </p>
            {loanSection.list && (
              <ul className="list-disc ml-5 space-y-2 text-amber-900">
                {loanSection.list.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            )}
          </div>

          {/* Contact Information */}
          <div className="bg-gray-50 p-6 sm:p-10 rounded-2xl border border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold mb-6 bg-gradient-to-r from-green-500 to-blue-700 bg-clip-text text-transparent">
              Contact Information
            </h2>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="font-semibold text-blue-600 mb-2">
                  Report Fraud
                </h3>
                <p className="text-sm text-gray-700">
                  For fraudulent activities, please contact us immediately:
                </p>
                <p className="text-sm text-gray-700">
                  Email: support@growarthcapita.com
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-blue-600 mb-2">
                  General Inquiries
                </h3>
                <p className="text-sm text-gray-700">
                  <strong>Growarth Capita Consultants LLP</strong>
                </p>
                <p className="text-sm text-gray-700">
                  Website: www.growarthcapita.com
                </p>
                <p className="text-sm text-gray-700">
                  Last Updated: 27 January 2026
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
