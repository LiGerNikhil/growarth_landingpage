import { useState, useEffect, useRef } from 'react';
import { Menu, X, Home, Briefcase, FileText, Shield, Phone, ArrowRight, Building, BookOpen, ChevronDown, Calculator } from 'lucide-react';
// import logo from '../../assets/logo.jpeg';
import logo from '../../assets/logo2.png';

interface HeaderProps {
  setCurrentPage: (page: string) => void;
  scrollToSection: (id: string) => void;
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  isScrolled: boolean;
}

export default function Header({ 
  setCurrentPage, 
  scrollToSection, 
  isMenuOpen, 
  setIsMenuOpen, 
  isScrolled 
}: HeaderProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [isLegalDropdownOpen, setIsLegalDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const navigateToPage = (page: string) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const handleMenuToggle = () => {
    if (isMenuOpen) {
      setIsAnimating(true);
      setTimeout(() => {
        setIsMenuOpen(false);
        setIsAnimating(false);
      }, 300);
    } else {
      setIsMenuOpen(true);
    }
  };

  const handleNavClick = (action: () => void) => {
    setIsAnimating(true);
    setTimeout(() => {
      action();
      setIsAnimating(false);
    }, 200);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsLegalDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const menuItems = [
    { icon: Home, label: 'Home', action: () => {setCurrentPage('home'); window.scrollTo(0, 0);} },
    { icon: Calculator, label: 'EMI Calculator', action: () => navigateToPage('emi-calculator') },
    { icon: Building, label: 'About Us', action: () => navigateToPage('about') },
    { icon: BookOpen, label: 'Blog', action: () => navigateToPage('blog') },
    { icon: Briefcase, label: 'Services', action: () => {setCurrentPage('home'); scrollToSection('services');} },
    { icon: FileText, label: 'Process', action: () => {setCurrentPage('home'); scrollToSection('process');} },
    { icon: Shield, label: 'Why Us', action: () => {setCurrentPage('home'); scrollToSection('why-us');} },
    { icon: Phone, label: 'Get Started', action: () => {setCurrentPage('home'); scrollToSection('contact');}, isPrimary: true },
  ];

  const legalItems = [
    { label: 'Privacy Policy', action: () => navigateToPage('privacy') },
    { label: 'Terms of Service', action: () => navigateToPage('terms') },
    { label: 'Disclaimer', action: () => navigateToPage('disclaimer') },
  ];

  return (
    <>
      <header className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/50 backdrop-blur-sm shadow-md border-b border-gray-100' 
          : 'bg-gradient-to-br from-slate-50/95 to-blue-50/95 backdrop-blur-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center">
              <img src={logo} alt="Logo" className="w-20 h-20 sm:w-20 sm:h-20" />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {menuItems.slice(0, -1).map((item, index) => (
                <button
                  key={index}
                  onClick={() => handleNavClick(item.action)}
                  className="bg-gradient-to-r from-green-400 via-blue-500 to-blue-600 bg-clip-text text-transparent font-medium hover:scale-105 transition-all duration-300 transform"
                >
                  {item.label}
                </button>
              ))}
              
              {/* Legal Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button 
                  onClick={() => setIsLegalDropdownOpen(!isLegalDropdownOpen)}
                  onMouseEnter={() => setIsLegalDropdownOpen(true)}
                  className="flex items-center gap-1 bg-gradient-to-r from-green-400 via-blue-500 to-blue-600 bg-clip-text text-transparent font-medium hover:scale-105 transition-all duration-300 transform"
                >
                  Legal
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isLegalDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isLegalDropdownOpen && (
                  <div 
                    className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-50"
                    onMouseLeave={() => setIsLegalDropdownOpen(false)}
                  >
                    {legalItems.map((item, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          item.action();
                          setIsLegalDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-green-50 hover:to-blue-50 hover:text-blue-600 transition-colors duration-200 border-b border-gray-100 last:border-b-0"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Get Started Button */}
              <button 
                onClick={() => handleNavClick(menuItems[menuItems.length - 1].action)}
                className="bg-gradient-to-r from-green-400 via-blue-500 to-blue-600 text-white px-6 py-2.5 rounded-lg font-medium hover:scale-105 transition-all duration-300 transform shadow-lg hover:shadow-xl"
              >
                {menuItems[menuItems.length - 1].label}
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden relative z-50 hover:scale-110 transition-all duration-300 transform p-2 rounded-lg hover:bg-blue-50"
              onClick={handleMenuToggle}
            >
              <div className={`relative w-6 h-6 transform transition-all duration-300 ${isMenuOpen ? 'rotate-180' : ''}`}>
                {isMenuOpen ? (
                  <X className={`w-6 h-6 stroke-blue-600 ${isAnimating ? 'scale-0' : 'scale-100'} transition-transform duration-300`} strokeWidth={2.5} />
                ) : (
                  <Menu className={`w-6 h-6 stroke-blue-600 ${isAnimating ? 'scale-0' : 'scale-100'} transition-transform duration-300`} strokeWidth={2.5} />
                )}
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar */}
      <div className={`fixed inset-0 z-40 md:hidden ${isMenuOpen ? 'block' : 'hidden'}`}>
        {/* Backdrop */}
        <div 
          className={`absolute inset-0 bg-black transition-opacity duration-300 ${
            isMenuOpen && !isAnimating ? 'opacity-50' : 'opacity-0'
          }`}
          onClick={handleMenuToggle}
        />
        
        {/* Sidebar */}
        <div className={`absolute top-0 left-0 h-full w-72 sm:w-80 bg-white shadow-2xl transform transition-transform duration-300 ease-out ${
          isMenuOpen && !isAnimating ? 'translate-x-0' : '-translate-x-full'
        }`}>
          {/* Sidebar Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6">
            <div className="flex items-center justify-between">
              <img src={logo} alt="Logo" className="w-12 h-12" />
              <button
                onClick={handleMenuToggle}
                className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {/* <p className="text-white/90 text-sm mt-3">Growarth Capita</p>
            <p className="text-white/70 text-xs mt-1">Your Financial Partner</p> */}
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 overflow-y-auto p-4">
            <div className="space-y-2">
              {menuItems.map((item, index) => (
                <button
                  key={index}
                  onClick={() => handleNavClick(item.action)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                    item.isPrimary 
                      ? 'bg-blue-500 text-white hover:bg-blue-600 shadow-md hover:shadow-lg' 
                      : 'text-gray-700 hover:bg-blue-50 hover:text-blue-700'
                  }`}
                  style={{
                    animationDelay: isMenuOpen ? `${index * 50}ms` : '0ms'
                  }}
                >
                  <item.icon className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${
                    item.isPrimary ? 'text-white' : 'text-blue-600'
                  }`} />
                  <span className="font-medium">{item.label}</span>
                  {!item.isPrimary && (
                    <ArrowRight className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-all duration-200 transform translate-x-2 group-hover:translate-x-0" />
                  )}
                </button>
              ))}
              
              {/* Legal Section in Mobile Menu */}
              <div className="pt-4 mt-4 border-t border-gray-200">
                <div className="px-4 py-2">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Legal</p>
                  <div className="space-y-1">
                    {legalItems.map((item, index) => (
                      <button
                        key={index}
                        onClick={() => handleNavClick(item.action)}
                        className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-600 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-all duration-200"
                      >
                        <FileText className="w-4 h-4" />
                        <span>{item.label}</span>
                        <ArrowRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-all duration-200 transform translate-x-1 group-hover:translate-x-0" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar Footer */}
            <div className="mt-8 p-4 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-600 text-center">
                © 2024 Growarth Capita<br />
                All rights reserved
              </p>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
