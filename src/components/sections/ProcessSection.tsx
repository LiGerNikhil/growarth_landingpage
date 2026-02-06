export default function ProcessSection() {
  const steps = [
    {
      number: '01',
      title: 'Application',
      description: 'Submit your loan application with basic details and required documents.'
    },
    {
      number: '02',
      title: 'Document Verification',
      description: 'Our team reviews and verifies your documents for completeness and accuracy.'
    },
    {
      number: '03',
      title: 'Bank Matching',
      description: 'We match your profile with suitable banks and financial institutions.'
    },
    {
      number: '04',
      title: 'Approval & Disbursal',
      description: 'Get loan approval and quick disbursal directly to your account.'
    }
  ];

  return (
    <section id="process" className="scroll-mt-20 py-8 sm:py-12 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6 sm:mb-8 md:mb-16">
          <h2 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-extrabold mb-2 sm:mb-3 md:mb-4 tracking-tight">
            <span className="bg-gradient-to-r from-green-400 via-sky-500 to-blue-600 bg-clip-text text-transparent drop-shadow-sm">
              Our Process
            </span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Simple, transparent, and efficient loan processing in four easy steps
          </p>
        </div>

        {/* Mobile Timeline View */}
        <div className="md:hidden space-y-4">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-4 bg-white p-4 rounded-lg shadow-sm">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {step.number}
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-gray-900 mb-1">{step.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Grid View */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center group">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 text-sm sm:text-base md:text-xl font-bold group-hover:scale-110 transition-transform duration-300">
                {step.number}
              </div>
              <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-900 mb-1 sm:mb-2">{step.title}</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Compact Horizontal Timeline for Tablet */}
        <div className="hidden sm:hidden lg:hidden">
          <div className="relative">
            <div className="absolute left-0 right-0 top-8 h-0.5 bg-blue-200"></div>
            <div className="flex justify-between relative">
              {steps.map((step, index) => (
                <div key={index} className="flex flex-col items-center text-center px-2">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mb-2 relative z-10">
                    {step.number}
                  </div>
                  <h3 className="text-xs font-semibold text-gray-900 mb-1">{step.title}</h3>
                  <p className="text-xs text-gray-600 max-w-20">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
