import { Users, Shield, Clock } from 'lucide-react';
import axisLogo from '../../assets/axis.png';
import bandhanLogo from '../../assets/bandhan.png';
import hdfcLogo from '../../assets/hdfc.png';
import iciciLogo from '../../assets/icici.png';
import idfcLogo from '../../assets/idfc.png';
import indusindLogo from '../../assets/indusind.png';
import kotakLogo from '../../assets/kotak.png';
import adityaLogo from '../../assets/Aditya_left.png';
import axisFinanceLogo from '../../assets/axis-finance.jpg';
import bajajLogo from '../../assets/bajaj.png';
import capitalLogo from '../../assets/capital.jpg';
import finnableLogo from '../../assets/finnable.png';
import cholamandalamLogo from '../../assets/cholamandalam.png';
import incredLogo from '../../assets/incred.jpg';
import smfgLogo from '../../assets/smfg.png';
import yesBankLogo from '../../assets/YESBANKLOGO.png';

export default function WhyUsSection() {
  const features = [
    { icon: Users, title: 'Expert Guidance', desc: 'Dedicated consultants with years of industry experience' },
    { icon: Shield, title: 'Best Rates', desc: 'Access to competitive interest rates from multiple banks' },
    { icon: Shield, title: 'Secure Process', desc: '100% secure and confidential handling of your documents' },
    { icon: Clock, title: 'Quick Approval', desc: 'Fast processing and timely loan disbursement' },
  ];

  return (
    <>
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 45s linear infinite;
        }
      `}</style>
    <section id="why-us" className="scroll-mt-20 py-8 sm:py-12 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6 sm:mb-8 md:mb-16">
          <h2 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-extrabold mb-2 sm:mb-3 md:mb-4 tracking-tight">
  <span className="bg-gradient-to-r from-green-400 via-sky-500 to-blue-600 bg-clip-text text-transparent drop-shadow-sm">
   Why Choose Growarth Capita?
  </span>
</h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            We make your loan journey simple, transparent, and hassle-free
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3 md:mb-4 shadow-md">
                <feature.icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-blue-700" />
              </div>
              <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-900 mb-1 sm:mb-2">{feature.title}</h3>
              <p className="text-xs sm:text-sm text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Bank Partners Section */}
        <div className="mt-8 sm:mt-12 md:mt-20">
          <div className="text-center mb-6 sm:mb-8 md:mb-12">
            <h2 className="text-lg sm:text-xl md:text-5xl font-extrabold mb-2 sm:mb-3 md:mb-4 tracking-tight">
  <span className="bg-gradient-to-r from-green-400 via-sky-500 to-blue-600 bg-clip-text text-transparent drop-shadow-sm">
   Our Trusted Bank Partners
  </span>
</h2>
            <p className="text-xs sm:text-sm md:text-lg text-gray-600">
              We work with leading banks and financial institutions to get you the best deals
            </p>
          </div>
          
          <div className="relative bg-gray-50 rounded-2xl py-6 sm:py-8 md:py-16 overflow-hidden">
            <div className="flex animate-scroll min-w-max">
              {/* First set of bank logos */}
              <div className="flex space-x-2 sm:space-x-4 md:space-x-8 px-1 sm:px-2 md:px-4">
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={hdfcLogo} alt="HDFC Bank" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={iciciLogo} alt="ICICI Bank" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={axisLogo} alt="Axis Bank" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={kotakLogo} alt="Kotak Bank" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={indusindLogo} alt="IndusInd Bank" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={idfcLogo} alt="IDFC Bank" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={bandhanLogo} alt="Bandhan Bank" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={adityaLogo} alt="Aditya" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={axisFinanceLogo} alt="Axis Finance" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={bajajLogo} alt="Bajaj" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={capitalLogo} alt="Capital" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={finnableLogo} alt="Finnable" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={cholamandalamLogo} alt="Cholamandalam" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={incredLogo} alt="Incred" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={smfgLogo} alt="SMFG" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={yesBankLogo} alt="YES Bank" className="w-full h-full object-contain" />
                </div>
              </div>
              {/* Duplicate set for seamless scrolling */}
              <div className="flex space-x-2 sm:space-x-4 md:space-x-8 px-1 sm:px-2 md:px-4">
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={hdfcLogo} alt="HDFC Bank" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={iciciLogo} alt="ICICI Bank" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={axisLogo} alt="Axis Bank" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={kotakLogo} alt="Kotak Bank" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={indusindLogo} alt="IndusInd Bank" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={idfcLogo} alt="IDFC Bank" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={bandhanLogo} alt="Bandhan Bank" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={adityaLogo} alt="Aditya" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={axisFinanceLogo} alt="Axis Finance" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={bajajLogo} alt="Bajaj" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={capitalLogo} alt="Capital" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={finnableLogo} alt="Finnable" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={cholamandalamLogo} alt="Cholamandalam" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={incredLogo} alt="Incred" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={smfgLogo} alt="SMFG" className="w-full h-full object-contain" />
                </div>
                <div className="flex-shrink-0 flex items-center justify-center w-24 h-16 sm:w-32 sm:h-20 md:w-44 md:h-28 bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6">
                  <img src={yesBankLogo} alt="YES Bank" className="w-full h-full object-contain" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
