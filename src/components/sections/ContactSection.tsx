import { Phone, Mail, MapPin } from 'lucide-react';

interface ContactSectionProps {
  openLoanForm: () => void;
}

export default function ContactSection({ openLoanForm }: ContactSectionProps) {
  return (
    <section id="contact" className="scroll-mt-20 py-8 sm:py-12 md:py-24 bg-gradient-to-br from-emerald-400 via-teal-500 to-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6 sm:mb-8 md:mb-16">
          <h2 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-extrabold mb-2 sm:mb-3 md:mb-4 tracking-tight">
            <span className="bg-gradient-to-r from-white to-emerald-100 bg-clip-text text-transparent drop-shadow-lg">
              Get Started Today
            </span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-emerald-50 max-w-2xl mx-auto leading-relaxed font-medium">
            Ready to take the next step in your financial journey? Contact us now!
          </p>
        </div>

        {/* Mobile Compact View */}
        <div className="md:hidden space-y-4 mb-6">
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 bg-white/30 rounded-lg flex items-center justify-center">
                <Phone className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Call Us</h3>
                <a href="tel:+919267976023" className="text-emerald-50 text-xs hover:text-white transition-colors">
                  +91 92679 76023
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 bg-white/30 rounded-lg flex items-center justify-center">
                <Mail className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Email Us</h3>
                <a href="mailto:info@growarthcapita.com" className="text-emerald-50 text-xs hover:text-white transition-colors">
                  info@growarthcapita.com
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/30 rounded-lg flex items-center justify-center">
                <MapPin className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Visit Us</h3>
                <p className="text-emerald-50 text-xs">A-48, Sec-2, Noida, Uttar Pradesh, India</p>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Grid View */}
        <div className="hidden md:grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-8 mb-6 sm:mb-8 md:mb-12">
          <div className="group text-center transform transition-all duration-300 hover:scale-105">
            <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-2 sm:mb-3 md:mb-4 group-hover:bg-white/30 group-hover:shadow-xl transition-all duration-300">
              <Phone className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-white group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-white mb-1 sm:mb-2 group-hover:text-emerald-100 transition-colors">Call Us</h3>
            <a href="tel:+919267976023" className="text-emerald-50 hover:text-white transition-colors font-medium text-xs sm:text-sm md:text-base lg:text-lg">
              +91 9267976023
            </a>
          </div>

          <div className="group text-center transform transition-all duration-300 hover:scale-105">
            <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-2 sm:mb-3 md:mb-4 group-hover:bg-white/30 group-hover:shadow-xl transition-all duration-300">
              <Mail className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-white group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-white mb-1 sm:mb-2 group-hover:text-emerald-100 transition-colors">Email Us</h3>
            <a href="mailto:info@growarthcapita.com" className="text-emerald-50 hover:text-white transition-colors font-medium text-xs sm:text-sm md:text-base lg:text-lg">
              info@growarthcapita.com
            </a>
          </div>

          <div className="group text-center transform transition-all duration-300 hover:scale-105 sm:col-span-2 lg:col-span-1">
            <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-2 sm:mb-3 md:mb-4 group-hover:bg-white/30 group-hover:shadow-xl transition-all duration-300">
              <MapPin className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-white group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-white mb-1 sm:mb-2 group-hover:text-emerald-100 transition-colors">Visit Us</h3>
            <p className="text-emerald-50 font-medium text-xs sm:text-sm md:text-base lg:text-lg">A-48, Sec-2, Noida, Uttar Pradesh, India</p>
          </div>
        </div>

        <div className="text-center">
          <button 
            onClick={openLoanForm}
            className="group relative bg-white text-blue-600 px-4 sm:px-6 md:px-8 py-2 sm:py-2.5 md:py-3 rounded-xl font-bold text-xs sm:text-sm md:text-base lg:text-lg hover:bg-gradient-to-r hover:from-emerald-50 hover:to-blue-50 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-emerald-500/25"
          >
            <span className="relative z-10 flex items-center gap-1 sm:gap-2 md:gap-3">
              Apply for Loan
              <svg className="w-3 h-3 sm:w-3 sm:h-3 md:w-4 md:h-4 lg:w-5 lg:h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 to-blue-600/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
      </div>
    </section>
  );
}
