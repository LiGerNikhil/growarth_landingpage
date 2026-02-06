import { useState, useEffect, useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import loanProperty from '../../assets/loan-against-property.jpg';
import personalLoan from '../../assets/Personal-Loans.webp';
import businessLoan from '../../assets/business.avif';

// Dynamic word changer component
function DynamicWordChanger() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  
  const words = [
    'Economic Success',
    'Low-Interest Loans', 
    'Easy Approvals',
    'Expert Guidance'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      
      setTimeout(() => {
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
        setIsVisible(true);
      }, 300);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <span 
      className="inline-block bg-gradient-to-r from-[#4ade80] to-[#0369a1] bg-clip-text text-transparent transition-opacity duration-300"
      style={{ opacity: isVisible ? 1 : 0 }}
    >
      {words[currentWordIndex]}
    </span>
  );
}

// Counter component for animated counting
function Counter({ end, duration = 2000, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
          setCount(0); // Reset counter when out of view
        }
      },
      { threshold: 0.1 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => {
      if (counterRef.current) {
        observer.unobserve(counterRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [isVisible, end, duration]);

  return (
    <div ref={counterRef}>
      {count}{suffix}
    </div>
  );
}

interface HeroSectionProps {
  scrollToSection: (id: string) => void;
  openLoanForm: () => void;
}

export default function HeroSection({ scrollToSection, openLoanForm }: HeroSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      image: loanProperty,
      title: "Loan Against Property",
      description: "Unlock the value of your property with our competitive loan solutions"
    },
    {
      image: personalLoan,
      title: "Personal Loans",
      description: "Quick and easy personal loans for all your financial needs"
    },
    {
      image: businessLoan,
      title: "Business Loans",
      description: "Fuel your business growth with our tailored financing solutions"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };
  return (
    <section id="home" className="scroll-mt-20 pt-32 sm:pt-40 md:pt-40 pb-12 sm:pb-16 md:pb-24 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
          <div>
            <div className="inline-block bg-blue-100 text-blue-800 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4 md:mb-6">
              Trusted Loan Consultancy
            </div>
            <h2 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight mb-3 sm:mb-4 md:mb-6">
              Your Gateway to <DynamicWordChanger />
            </h2>
            <p className="text-xs sm:text-sm md:text-lg text-gray-600 mb-4 sm:mb-6 md:mb-8 leading-relaxed">
              Expert loan consultancy services tailored to your needs. From home loans to business funding,
              we connect you with the best financial solutions at competitive rates.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-6">
              <button
                onClick={openLoanForm}
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 sm:px-8 md:px-10 py-3 sm:py-3.5 md:py-4 rounded-xl font-bold flex items-center justify-center gap-2 sm:gap-3 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 text-sm sm:text-base md:text-lg min-w-[140px] sm:min-w-[160px] md:min-w-[180px]"
              >
                Apply Now <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="border-2 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white px-6 sm:px-8 md:px-10 py-3 sm:py-3.5 md:py-4 rounded-xl font-bold transition-all duration-300 hover:scale-105 text-sm sm:text-base md:text-lg min-w-[140px] sm:min-w-[160px] md:min-w-[180px]"
              >
                Explore Services
              </button>
            </div>
            <div className="mt-6 sm:mt-8 md:mt-12 grid grid-cols-3 gap-2 sm:gap-4 md:gap-6">
              <div className="text-center">
                <div className="text-lg sm:text-xl md:text-3xl font-bold text-blue-500">
                  <Counter end={5000} suffix="+" />
                </div>
                <div className="text-xs sm:text-sm text-gray-600">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-lg sm:text-xl md:text-3xl font-bold text-blue-500">
                  ₹<Counter end={500} suffix="Cr+" />
                </div>
                <div className="text-xs sm:text-sm text-gray-600">Loans Processed</div>
              </div>
              <div className="text-center">
                <div className="text-lg sm:text-xl md:text-3xl font-bold text-blue-500">
                  <Counter end={15} suffix="+" />
                </div>
                <div className="text-xs sm:text-sm text-gray-600">Bank Partners & NBFCs</div>
              </div>
            </div>
          </div>
          <div className="md:hidden">
            {/* Mobile Slider */}
            <div className="relative group">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl bg-white">
                <div className="relative h-48 sm:h-56 md:h-64">
                  {slides.map((slide, index) => (
                    <div
                      key={index}
                      className={`absolute inset-0 transition-opacity duration-1000 ${
                        index === currentSlide ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <img
                        src={slide.image}
                        alt={slide.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                      <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 text-white">
                        <h3 className="text-sm sm:text-base md:text-lg font-bold mb-1">{slide.title}</h3>
                        <p className="text-xs sm:text-xs md:text-sm opacity-90">{slide.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Mobile Navigation Buttons */}
                <button
                  onClick={prevSlide}
                  className="absolute left-1 sm:left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-1 sm:p-1.5 md:p-2 rounded-full shadow-lg transition-all duration-200"
                >
                  <ChevronLeft className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5" />
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-1 sm:p-1.5 md:p-2 rounded-full shadow-lg transition-all duration-200"
                >
                  <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5" />
                </button>
              </div>
              
              {/* Mobile Slide Indicators */}
              <div className="flex justify-center mt-2 sm:mt-3 md:mt-4 space-x-1 sm:space-x-2">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all duration-300 ${
                      index === currentSlide 
                        ? 'bg-blue-600 w-4 sm:w-6 md:w-8' 
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="relative group">
              {/* Main Slider Container */}
              <div className="relative overflow-hidden rounded-2xl shadow-2xl bg-white">
                <div className="relative h-96">
                  {slides.map((slide, index) => (
                    <div
                      key={index}
                      className={`absolute inset-0 transition-opacity duration-1000 ${
                        index === currentSlide ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <img
                        src={slide.image}
                        alt={slide.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <h3 className="text-2xl font-bold mb-2">{slide.title}</h3>
                        <p className="text-sm opacity-90">{slide.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Navigation Buttons */}
                <button
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg transition-all duration-200 opacity-0 group-hover:opacity-100"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg transition-all duration-200 opacity-0 group-hover:opacity-100"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
              
              {/* Slide Indicators */}
              <div className="flex justify-center mt-4 space-x-2">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentSlide 
                        ? 'bg-blue-600 w-8' 
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
