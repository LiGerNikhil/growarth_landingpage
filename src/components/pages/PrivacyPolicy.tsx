import { useState } from 'react';

export default function PrivacyPolicy() {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const sections = [
    {
      id: "01",
      title: "Controllers of Personal Information",
      content:
        "Your personal information is collected and stored on servers located in India by Growarth Capita Consultants LLP, along with its authorized representatives, affiliates, and regulated business partners."
    },
    {
      id: "02",
      title: "Information We Gather",
      content:
        "We collect information to provide, personalize, and improve our services:",
      list: [
        "Voluntary Information: Information and documents you provide such as Name, Mobile Number, Email Address, Date of Birth, PAN, and City of Residence.",
        "Device & Media Access: With your explicit consent, we may request one-time access to camera, microphone, or location strictly for onboarding, verification, or KYC as per RBI Digital Lending Guidelines.",
        "Cookies & Tracking: We use cookies to enhance user experience, analyze traffic, and enable core website functionality."
      ]
    },
    {
      id: "03",
      title: "Use of Information",
      content:
        "The collected information is used to process loan applications, facilitate services, improve customer support, and communicate relevant service updates or promotional offers. By submitting your details, you authorize Growarth Capita and its partners to contact you via SMS, email, or calls, even if registered under DND/NCPR."
    },
    {
      id: "04",
      title: "Disclosure to Third Parties",
      content:
        "We do not sell or rent your personal information. Data may be shared strictly on a need-to-know basis with regulated Banks/NBFCs, service providers, and legal or regulatory authorities for verification, compliance, or service delivery purposes under confidentiality agreements."
    },
    {
      id: "05",
      title: "Data Storage and Retention",
      content:
        "All customer data is securely stored on servers located in India. Information related to digital lending services is retained for up to eight (8) years from the last interaction, in accordance with applicable regulatory and legal requirements."
    }
  ];

  return (
    <section
      id="privacy-policy"
      className="pt-32 pb-16 sm:pb-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-14 sm:mb-20">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-5">
            <span className="bg-gradient-to-r from-green-400 via-sky-500 to-blue-600 bg-clip-text text-transparent">
              Privacy Policy
            </span>
          </h1>
          <p className="text-sm sm:text-base text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Growarth Capita Consultants LLP values your privacy and is committed to
            protecting your personal data. This Privacy Policy outlines how your
            information is collected, used, and safeguarded in accordance with
            the Information Technology Act, 2000 and applicable RBI regulations.
          </p>
        </div>

        {/* Policy Sections */}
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

          {/* Grievance Section */}
          <div className="bg-gray-50 p-6 sm:p-10 rounded-2xl border border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold mb-6 bg-gradient-to-r from-green-500 to-blue-700 bg-clip-text text-transparent">
              Contact & Grievance Redressal
            </h2>

            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="font-semibold text-blue-600 mb-2">
                  Nodal Grievance Officer
                </h3>
                <p className="text-sm text-gray-700">Name: Deepak Adhikari</p>
                <p className="text-sm text-gray-700">
                  Email: support@growarthcapita.com
                </p>
                <p className="text-sm text-gray-700">
                  Address: A-48, Sec-2, Noida, Uttar Pradesh
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-blue-600 mb-2">
                  Data Protection Officer
                </h3>
                <p className="text-sm text-gray-700">Name: Deepak Adhikari</p>
                <p className="text-sm text-gray-700">
                  Email: support@growarthcapita.com
                </p>
                <p className="text-sm text-gray-700">
                  Last Updated: 25 January 2026
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
