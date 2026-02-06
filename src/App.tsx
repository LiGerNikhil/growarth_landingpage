import { useState, useEffect } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import LoanForm from './components/layout/LoanForm';
import QuoteForm from './components/layout/QuoteForm';
import PrivacyPolicy from './components/pages/PrivacyPolicy';
import TermsOfService from './components/pages/TermsOfService';
import Disclaimer from './components/pages/Disclaimer';
import AboutUsPage from './components/pages/AboutUsPage';
import BlogListPage from './components/pages/BlogListPage';
import BlogDetailPage from './components/pages/BlogDetailPage';
import HomeLoanPage from './components/pages/HomeLoanPage';
import BusinessLoanPage from './components/pages/BusinessLoanPage';
import VehicleLoanPage from './components/pages/VehicleLoanPage';
import EducationLoanPage from './components/pages/EducationLoanPage';
import PersonalLoanPage from './components/pages/PersonalLoanPage';
import LoanAgainstPropertyPage from './components/pages/LoanAgainstPropertyPage';
import OverdraftPage from './components/pages/OverdraftPage';
import EMICalculatorPage from './components/pages/EMICalculatorPage';
import HeroSection from './components/sections/HeroSection';
import ServicesSection from './components/sections/ServicesSection';
import ProcessSection from './components/sections/ProcessSection';
import WhyUsSection from './components/sections/WhyUsSection';
import ContactSection from './components/sections/ContactSection';
import Chatbot from './components/chatbot/Chatbot';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoanFormOpen, setIsLoanFormOpen] = useState(false);
  const [isQuoteFormOpen, setIsQuoteFormOpen] = useState(false);
  const [currentServicePage, setCurrentServicePage] = useState<string | null>(null);
  const [currentBlogSlug, setCurrentBlogSlug] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Show quote form after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsQuoteFormOpen(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerHeight = 80; // Approximate header height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  const navigateToPage = (page: string) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const openServicePage = (serviceType: string) => {
    setCurrentServicePage(serviceType);
    setCurrentPage('service');
    window.scrollTo(0, 0);
  };

  const closeServicePage = () => {
    setCurrentServicePage(null);
    setCurrentPage('home');
    // Scroll to services section instead of top
    setTimeout(() => {
      const servicesSection = document.getElementById('services');
      if (servicesSection) {
        const headerHeight = 80; // Approximate header height
        const elementPosition = servicesSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 100);
  };

  const openLoanForm = () => {
    setIsLoanFormOpen(true);
  };

  const openBlogDetail = (slug: string) => {
    setCurrentBlogSlug(slug);
    setCurrentPage('blog-detail');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header
        setCurrentPage={setCurrentPage}
        scrollToSection={scrollToSection}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        isScrolled={isScrolled}
      />

      {/* Page Content */}
      {currentPage === 'about' && <AboutUsPage onBack={() => setCurrentPage('home')} openLoanForm={openLoanForm} />}
      {currentPage === 'blog' && <BlogListPage openBlogDetail={openBlogDetail} setCurrentPage={setCurrentPage} />}
      {currentPage === 'blog-detail' && currentBlogSlug && (
        <BlogDetailPage 
          slug={currentBlogSlug} 
          openBlogDetail={openBlogDetail} 
          openLoanForm={openLoanForm}
        />
      )}
      {currentPage === 'privacy' && <PrivacyPolicy />}
      {currentPage === 'terms' && <TermsOfService />}
      {currentPage === 'disclaimer' && <Disclaimer />}
      {currentPage === 'emi-calculator' && <EMICalculatorPage />}

      {/* Service Pages */}
      {currentPage === 'service' && currentServicePage === 'home' && (
        <HomeLoanPage onBack={closeServicePage} openLoanForm={openLoanForm} />
      )}
      {currentPage === 'service' && currentServicePage === 'business' && (
        <BusinessLoanPage onBack={closeServicePage} openLoanForm={openLoanForm} />
      )}
      {currentPage === 'service' && currentServicePage === 'vehicle' && (
        <VehicleLoanPage onBack={closeServicePage} openLoanForm={openLoanForm} />
      )}
      {currentPage === 'service' && currentServicePage === 'education' && (
        <EducationLoanPage onBack={closeServicePage} openLoanForm={openLoanForm} />
      )}
      {currentPage === 'service' && currentServicePage === 'personal' && (
        <PersonalLoanPage onBack={closeServicePage} openLoanForm={openLoanForm} />
      )}
      {currentPage === 'service' && currentServicePage === 'property' && (
        <LoanAgainstPropertyPage onBack={closeServicePage} openLoanForm={openLoanForm} />
      )}
      {currentPage === 'service' && currentServicePage === 'overdraft' && (
        <OverdraftPage onBack={closeServicePage} openLoanForm={openLoanForm} />
      )}

      {currentPage === 'home' && (
        <>
          <HeroSection scrollToSection={scrollToSection} openLoanForm={openLoanForm} />
          <ServicesSection openServicePage={openServicePage} />
          <ProcessSection />
          <WhyUsSection />
          <ContactSection openLoanForm={openLoanForm} />
        </>
      )}

      <LoanForm isOpen={isLoanFormOpen} onClose={() => setIsLoanFormOpen(false)} />
      <QuoteForm isOpen={isQuoteFormOpen} onClose={() => setIsQuoteFormOpen(false)} />
      <Footer scrollToSection={scrollToSection} navigateToPage={navigateToPage} openServicePage={openServicePage} />
      <Chatbot />
    </div>
  );
}

export default App;
