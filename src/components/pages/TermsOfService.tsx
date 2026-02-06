import { useState } from 'react';

export default function TermsOfService() {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const sections = [
    {
      id: "1",
      title: "Description and Acceptance of Services",
      content: "Growarth Capita provides access to information primarily regarding financial products/services including, but not restricted to, loan facilities (Personal, Business, Home, etc.), and financial consultancy (collectively referred to as \"Services\").",
      subContent: "By using this Website, you agree to receive communications through emails, telephone, and/or SMS from the Company or its third-party business partners/banks regarding service updates and promotional announcements. You consent to receive these even if your number is registered under the DND/NCPR list."
    },
    {
      id: "2",
      title: "License and Website Access",
      content: "The contents of the Website, including text, graphics, logos, and \"look and feel,\" are the property of Growarth Capita Consultants LLP.",
      list: [
        "You are granted a limited license to access the site for personal use.",
        "You may not use the content for commercial purposes or use automated means (robots/scrapers) to copy data.",
        "Unauthorized use terminates the permission or license granted by the Company."
      ]
    },
    {
      id: "3",
      title: "Eligibility",
      content: "By availing of the Services, you declare and confirm that you are a resident of India, above 18 (Eighteen) years of age, and have the legal capacity to enter into a contract as specified under the Indian Contract Act, 1872."
    },
    {
      id: "4",
      title: "Customer Due Diligence (CDD)",
      content: "You acknowledge that for undertaking any financial transaction (Loan application, etc.), the Company may undertake customer due diligence measures. You are obliged to provide mandatory information required for KYC (Know Your Customer) purposes. This information may be shared with banks/financial institutions in accordance with the Prevention of Money Laundering Act (PMLA)."
    },
    {
      id: "5",
      title: "Payment and Fees",
      content: "Growarth Capita does not currently charge a membership or browsing fee. However, the Company reserves the right to charge fees for specific premium services in the future. Any such fees will be clearly intimated to the user before the transaction."
    },
    {
      id: "6",
      title: "Disclaimer of Warranty & Limitation of Liability",
      content: "The Services are provided on an \"as is\" and \"as available\" basis.",
      list: [
        "Growarth Capita is a facilitator and does not guarantee the approval of any loan or credit product, as the final decision rests solely with the lender (Bank/NBFC).",
        "The Company shall not be liable for any direct, indirect, or incidental damages resulting from the use or inability to use the Website.",
        "We are not responsible for the legitimacy of payment methods used by you or any decline in transactions by third-party banks."
      ]
    },
    {
      id: "7",
      title: "Indemnity",
      content: "You agree to indemnify and hold Growarth Capita Consultants LLP (including its partners, employees, and agents) harmless from any claims, losses, or expenses (including attorney fees) arising out of your breach of these Terms of Use or your violation of any law or rights of a third party."
    },
    {
      id: "8",
      title: "Arbitration and Jurisdiction",
      content: "Any dispute arising out of this Agreement shall be settled by a sole arbitrator appointed mutually by the Company and you, in accordance with the Arbitration and Conciliation Act, 1996.",
      list: [
        "Venue of Arbitration: Gurugram/Delhi NCR.",
        "Governing Law: The laws of India.",
        "Exclusive Jurisdiction: The courts in Gurugram/Delhi NCR shall have exclusive jurisdiction."
      ]
    }
  ];

  return (
    <section
      id="terms-of-service"
      className="pt-32 pb-16 sm:pb-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-14 sm:mb-20">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-5">
            <span className="bg-gradient-to-r from-green-400 via-sky-500 to-blue-600 bg-clip-text text-transparent">
              Terms of Use
            </span>
          </h1>
          <p className="text-sm sm:text-base text-gray-600 max-w-3xl mx-auto leading-relaxed mb-4">
            This Agreement sets forth the terms and conditions that apply to the access and use of the Website 
            "www.growarthcapita.com" (collectively referred to as the "Website"), which is managed and operated by 
            Growarth Capita Consultants LLP (hereinafter referred to as the "Company" / "Growarth Capita"), 
            incorporated under the laws of India.
          </p>
          <p className="text-xs sm:text-sm text-gray-500 max-w-3xl mx-auto leading-relaxed">
            This document is an electronic record in terms of the Information Technology Act, 2000 and generated by a 
            computer system and does not require any physical or digital signatures. This document is published in 
            accordance with the provisions of Rule 3 of the Information Technology (Intermediaries guidelines) 2011.
          </p>
        </div>

        {/* Terms Sections */}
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
                <p className="text-gray-600 leading-relaxed mb-4">
                  {section.content}
                </p>
                {section.subContent && (
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {section.subContent}
                  </p>
                )}
                {section.list && (
                  <ul className="list-disc ml-5 space-y-2 text-gray-600">
                    {section.list.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Mobile Accordion Content */}
              <div className={`md:hidden overflow-hidden transition-all duration-300 ${
                expandedSection === section.id ? 'max-h-96' : 'max-h-0'
              }`}>
                <div className="p-4 pt-0">
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {section.content}
                  </p>
                  {section.subContent && (
                    <p className="text-gray-600 leading-relaxed mb-4">
                      {section.subContent}
                    </p>
                  )}
                  {section.list && (
                    <ul className="list-disc ml-5 space-y-2 text-gray-600">
                      {section.list.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* Contact Information Section */}
          <div className="bg-gray-50 p-6 sm:p-10 rounded-2xl border border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold mb-6 bg-gradient-to-r from-green-500 to-blue-700 bg-clip-text text-transparent">
              Contact Information
            </h2>

            <div className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                For any questions regarding these Terms of Use or the Website, please contact us at:
              </p>
              
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="font-semibold text-blue-600 mb-2">
                    Company Details
                  </h3>
                  <p className="text-sm text-gray-700">
                    <strong>Growarth Capita Consultants LLP</strong>
                  </p>
                  <p className="text-sm text-gray-700">
                    Registered Office: A-48, Sec-2, Noida, Uttar Pradesh
                  </p>
                   <p className="text-sm text-gray-700">
                  
                     Director: Amit Soni
                  </p>
                  <p className="text-sm text-gray-700">
                  
                    Tel: +91 72176 44912
                  </p>
                 
                </div>

                <div>
                  <h3 className="font-semibold text-blue-600 mb-2">
                    Contact Emails
                  </h3>
                  <p className="text-sm text-gray-700">
                    General: support@growarthcapita.com
                  </p>
                  <p className="text-sm text-gray-700">
                    Last Updated: 27 January 2026
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
