import { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, MapPin, ArrowRight, Users, TrendingUp, Shield, Clock, Home, Building2, Car, GraduationCap, CreditCard, Briefcase } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Sticky Header */}
      <header className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-blue-800 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 leading-tight">Growarth Capita</h1>
                <p className="text-xs text-gray-600">Consultants LLP</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-blue-700 transition-colors">Home</button>
              <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-blue-700 transition-colors">Services</button>
              <button onClick={() => scrollToSection('process')} className="text-gray-700 hover:text-blue-700 transition-colors">Process</button>
              <button onClick={() => scrollToSection('why-us')} className="text-gray-700 hover:text-blue-700 transition-colors">Why Us</button>
              <button onClick={() => scrollToSection('contact')} className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2.5 rounded-lg transition-colors font-medium">
                Get Started
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-gray-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-4 space-y-3">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left py-2 text-gray-700 hover:text-blue-700">Home</button>
              <button onClick={() => scrollToSection('services')} className="block w-full text-left py-2 text-gray-700 hover:text-blue-700">Services</button>
              <button onClick={() => scrollToSection('process')} className="block w-full text-left py-2 text-gray-700 hover:text-blue-700">Process</button>
              <button onClick={() => scrollToSection('why-us')} className="block w-full text-left py-2 text-gray-700 hover:text-blue-700">Why Us</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full bg-blue-500 hover:bg-blue-600 text-white px-6 py-2.5 rounded-lg transition-colors font-medium text-center">
                Get Started
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                Trusted Loan Consultancy
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Your Gateway to <span className="text-blue-700">Financial Growth</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Expert loan consultancy services tailored to your needs. From home loans to business funding,
                we connect you with the best financial solutions at competitive rates.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => scrollToSection('contact')}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl"
                >
                  Apply Now <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => scrollToSection('services')}
                  className="border-2 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white px-8 py-4 rounded-lg font-semibold transition-all"
                >
                  Explore Services
                </button>
              </div>
              <div className="mt-12 grid grid-cols-3 gap-6">
                <div>
                  <div className="text-3xl font-bold text-blue-700">500+</div>
                  <div className="text-sm text-gray-600">Happy Clients</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-700">₹100Cr+</div>
                  <div className="text-sm text-gray-600">Loans Processed</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-700">15+</div>
                  <div className="text-sm text-gray-600">Bank Partners</div>
                </div>
              </div>
            </div>
            <div className="hidden md:block">
              <img
                src="https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Financial consultation"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Loan Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive loan solutions designed to meet every financial need
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Home, title: 'Home Loans', desc: 'Competitive rates for your dream home with flexible repayment options' },
              { icon: Building2, title: 'Business Loans', desc: 'Fuel your business growth with customized financing solutions' },
              { icon: Car, title: 'Vehicle Loans', desc: 'Drive your dream vehicle with easy EMI plans and quick approvals' },
              { icon: GraduationCap, title: 'Education Loans', desc: 'Invest in your future with education loans for India and abroad' },
              { icon: CreditCard, title: 'Personal Loans', desc: 'Quick personal loans for any urgent financial requirement' },
              { icon: Briefcase, title: 'Professional Loans', desc: 'Specialized loans for doctors, CAs, and other professionals' },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300 border border-transparent hover:border-blue-200 group"
              >
                <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-500 transition-colors">
                  <service.icon className="w-7 h-7 text-blue-700 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-us" className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Growarth Capita?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We make your loan journey simple, transparent, and hassle-free
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Users, title: 'Expert Guidance', desc: 'Dedicated consultants with years of industry experience' },
              { icon: TrendingUp, title: 'Best Rates', desc: 'Access to competitive interest rates from multiple banks' },
              { icon: Shield, title: 'Secure Process', desc: '100% secure and confidential handling of your documents' },
              { icon: Clock, title: 'Quick Approval', desc: 'Fast processing and timely loan disbursement' },
            ].map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                  <feature.icon className="w-8 h-8 text-blue-700" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Simple 4-Step Process</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Getting your loan approved has never been easier
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Apply Online', desc: 'Fill out a simple application form with your requirements' },
              { step: '02', title: 'Get Consultation', desc: 'Our expert will analyze and suggest the best options' },
              { step: '03', title: 'Submit Documents', desc: 'Upload required documents through our secure portal' },
              { step: '04', title: 'Loan Disbursed', desc: 'Get your loan approved and amount credited to your account' },
            ].map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-slate-50 rounded-xl p-6 h-full border-2 border-transparent hover:border-blue-200 transition-all">
                  <div className="text-5xl font-bold text-blue-100 mb-4">{step.step}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.desc}</p>
                </div>
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-blue-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Real stories from satisfied customers
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Rajesh Kumar', role: 'Business Owner', text: 'Growarth Capita helped me secure a business loan with minimal documentation. The process was smooth and the team was very supportive.' },
              { name: 'Priya Sharma', role: 'Homeowner', text: 'Got the best home loan rates in the market. Their expert guidance made my dream home a reality. Highly recommended!' },
              { name: 'Amit Patel', role: 'Professional', text: 'Quick approval and transparent process. They kept me informed at every step. Excellent service for personal loans.' },
            ].map((testimonial, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>
                <div>
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-16 md:py-24 bg-gradient-to-r from-blue-800 to-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Let's discuss your financial goals and find the perfect loan solution for you
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a
              href="tel:+919876543210"
              className="bg-white text-blue-700 hover:bg-blue-50 px-8 py-4 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all shadow-lg"
            >
              <Phone className="w-5 h-5" /> Call Now
            </a>
            <a
              href="mailto:info@growarthcapita.com"
              className="bg-gray-800 text-white hover:bg-gray-900 px-8 py-4 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all shadow-lg"
            >
              <Mail className="w-5 h-5" /> Email Us
            </a>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-white mb-6">Quick Inquiry Form</h3>
            <form className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 rounded-lg bg-white/90 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full px-4 py-3 rounded-lg bg-white/90 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
                />
              </div>
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-3 rounded-lg bg-white/90 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <select className="w-full px-4 py-3 rounded-lg bg-white/90 text-gray-900 focus:outline-none focus:ring-2 focus:ring-white">
                <option>Select Loan Type</option>
                <option>Home Loan</option>
                <option>Business Loan</option>
                <option>Vehicle Loan</option>
                <option>Education Loan</option>
                <option>Personal Loan</option>
                <option>Professional Loan</option>
              </select>
              <textarea
                placeholder="Brief description of your requirement"
                rows={3}
                className="w-full px-4 py-3 rounded-lg bg-white/90 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
              ></textarea>
              <button
                type="submit"
                className="w-full bg-gray-900 hover:bg-black text-white px-8 py-4 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all"
              >
                Submit Application <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold">Growarth Capita</h3>
                  <p className="text-xs">Consultants LLP</p>
                </div>
              </div>
              <p className="text-sm">
                Your trusted partner for all loan and financial consultancy needs.
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => scrollToSection('home')} className="hover:text-blue-400 transition-colors">Home</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-blue-400 transition-colors">Services</button></li>
                <li><button onClick={() => scrollToSection('process')} className="hover:text-blue-400 transition-colors">Process</button></li>
                <li><button onClick={() => scrollToSection('why-us')} className="hover:text-blue-400 transition-colors">Why Us</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Our Services</h4>
              <ul className="space-y-2 text-sm">
                <li className="hover:text-blue-400 transition-colors cursor-pointer">Home Loans</li>
                <li className="hover:text-blue-400 transition-colors cursor-pointer">Business Loans</li>
                <li className="hover:text-blue-400 transition-colors cursor-pointer">Vehicle Loans</li>
                <li className="hover:text-blue-400 transition-colors cursor-pointer">Education Loans</li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Contact Us</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <Phone className="w-4 h-4 mt-1 flex-shrink-0" />
                  <div>
                    <a href="tel:+919876543210" className="hover:text-blue-400">+91 98765 43210</a>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <Mail className="w-4 h-4 mt-1 flex-shrink-0" />
                  <div>
                    <a href="mailto:info@growarthcapita.com" className="hover:text-blue-400">info@growarthcapita.com</a>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                  <div>Mumbai, Maharashtra, India</div>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm">© 2024 Growarth Capita Consultants LLP. All rights reserved.</p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Disclaimer</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
