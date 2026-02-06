import { Phone, Mail, MapPin, ChevronRight } from 'lucide-react';
import logo2 from '../../assets/logo2.png';

interface FooterProps {
  scrollToSection: (id: string) => void;
  navigateToPage: (page: string) => void;
  openServicePage: (serviceType: string) => void;
}

export default function Footer({ scrollToSection, navigateToPage, openServicePage }: FooterProps) {
  const quickLinks = [
    { label: 'Home', action: () => {navigateToPage('home'); window.scrollTo(0, 0);} },
    { label: 'Blog', action: () => navigateToPage('blog') },
    { label: 'Services', action: () => {navigateToPage('home'); scrollToSection('services');} },
    { label: 'Process', action: () => {navigateToPage('home'); scrollToSection('process');} },
    { label: 'Why Us', action: () => {navigateToPage('home'); scrollToSection('why-us');} },
  ];

  const services = [
    { label: 'Personal Loans', action: () => openServicePage('personal') },
    { label: 'Home Loans', action: () => openServicePage('home') },
    { label: 'Overdraft (OD)', action: () => openServicePage('overdraft') },
    { label: 'Business Loans', action: () => openServicePage('business') },
    { label: 'Vehicle Loans', action: () => openServicePage('vehicle') },
    { label: 'Education Loans', action: () => openServicePage('education') },
    { label: 'Loan Against Property', action: () => openServicePage('property') }
  ];

  const legalLinks = [
    { label: 'Privacy Policy', action: () => navigateToPage('privacy') },
    { label: 'Terms of Service', action: () => navigateToPage('terms') },
    { label: 'Disclaimer', action: () => navigateToPage('disclaimer') },
  ];

  return (
    <footer className="bg-gray-900 text-gray-200 py-6 sm:py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mobile Compact View */}
        <div className="md:hidden space-y-6">
          {/* Logo and Description */}
          <div className="text-center">
            <img src={logo2} alt="Growarth Capita Logo" className="w-24 h-auto mx-auto mb-2" />
            <h3 className="text-white font-bold text-sm">Growarth Capita</h3>
            <p className="text-xs text-gray-400">Consultants LLP</p>
            <p className="text-xs mt-2 px-4">
              Your trusted partner for all loan and financial consultancy needs.
            </p>
          </div>

          {/* Contact Info */}
          <div className="bg-gray-800 rounded-lg p-4">
            <h4 className="text-white font-semibold text-sm mb-3">Contact Us</h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <Phone className="w-3 h-3 text-blue-400" />
                <a href="tel:+919267976023" className="hover:text-blue-400 transition-colors">
                  +91 92679 76023
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3 h-3 text-blue-400" />
                <a href="mailto:info@growarthcapita.com" className="hover:text-blue-400 transition-colors">
                  info@growarthcapita.com
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3 h-3 text-blue-400 mt-0.5" />
                <span className="text-gray-400">A-48, Sec-2, Noida, Uttar Pradesh, India</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {quickLinks.map((link, index) => (
                <button
                  key={index}
                  onClick={link.action}
                  className="flex items-center gap-1 hover:text-blue-400 transition-colors text-left"
                >
                  <ChevronRight className="w-3 h-3" />
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Our Services</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {services.map((service, index) => (
                <button
                  key={index}
                  onClick={service.action}
                  className="flex items-center gap-1 hover:text-blue-400 transition-colors text-left"
                >
                  <ChevronRight className="w-3 h-3" />
                  {service.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop Grid View */}
        <div className="hidden md:grid md:grid-cols-4 gap-6 md:gap-8 mb-6 md:mb-8">
          <div>
            <img src={logo2} alt="Growarth Capita Logo" className="w-28 h-auto mb-3" />
            <h3 className="text-white font-bold">Growarth Capita</h3>
            <p className="text-xs text-gray-400">Consultants LLP</p>
            <p className="text-sm mt-2">
              Your trusted partner for all loan and financial consultancy needs.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">Quick Links</h4>
            <ul className="space-y-1 text-sm">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button 
                    onClick={link.action}
                    className="hover:text-blue-400 transition-colors flex items-center gap-1"
                  >
                    <ChevronRight className="w-3 h-3" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">Our Services</h4>
            <ul className="space-y-1 text-sm">
              {services.map((service, index) => (
                <li key={index}>
                  <button 
                    onClick={service.action}
                    className="hover:text-blue-400 transition-colors flex items-center gap-1"
                  >
                    <ChevronRight className="w-3 h-3" />
                    {service.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">Contact Us</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-1 flex-shrink-0 text-blue-400" />
                <div>
                  <a href="tel:+919876543210" className="hover:text-blue-400">+91 92679 76023</a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-1 flex-shrink-0 text-blue-400" />
                <div>
                  <a href="mailto:info@growarthcapita.com" className="hover:text-blue-400">info@growarthcapita.com</a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0 text-blue-400" />
                <div className="text-gray-400">A-48, Sec-2, Noida, Uttar Pradesh, India</div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-4 sm:pt-6 md:pt-8">
          {/* Mobile */}
          <div className="md:hidden text-center space-y-3">
            <p className="text-xs">© 2025 Growarth Capita Consultants LLP. All rights reserved.</p>
            <div className="flex justify-center gap-4 text-xs">
              {legalLinks.map((link, index) => (
                <button 
                  key={index}
                  onClick={link.action}
                  className="hover:text-blue-400 transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Desktop */}
          <div className="hidden md:flex md:flex-col md:items-center md:gap-4 lg:flex-row lg:justify-between">
            <p className="text-sm">© 2025 Growarth Capita Consultants LLP. All rights reserved.</p>
            <div className="flex gap-6 text-sm">
              {legalLinks.map((link, index) => (
                <button 
                  key={index}
                  onClick={link.action}
                  className="hover:text-blue-400 transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
