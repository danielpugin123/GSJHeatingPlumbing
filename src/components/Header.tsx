import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X, ChevronDown } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

const Header = () => {
  const { t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      setIsScrolled(currentScrollY > 0);
      
      // Show/hide header based on scroll direction
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down - hide header
        setIsVisible(false);
      } else {
        // Scrolling up - show header
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const services = [
    { id: 'boiler-installation', name: 'Boiler Installation & Repair' },
    { id: 'emergency-plumbing', name: 'Emergency Plumbing' },
    { id: 'commercial-gas', name: 'Commercial Gas Engineering' },
    { id: 'heating-radiators', name: 'Heating & Radiators' },
    { id: 'bathroom-installation', name: 'Bathroom Installation' },
    { id: 'gas-safety', name: 'Gas Safety Certificates' },
  ];

  // Hide header completely on admin page
  const isAdminPage = location.pathname === '/admin';

  return (
    <header className={`fixed w-full top-0 z-50 transition-all duration-300 transform ${
      isScrolled ? 'bg-blue-900 shadow-lg' : 'bg-blue-900'
    } ${
      isVisible && !isAdminPage ? 'translate-y-0' : isAdminPage ? 'translate-y-0' : '-translate-y-full'
    }`}>
      <div className="container mx-auto px-4">
        {/* Top bar with phone and quote button */}
        <div className="flex justify-between items-center py-2 border-b border-blue-800">
          <div className="flex items-center space-x-4">
            <a href="tel:+447712345678" className="flex items-center text-white hover:text-orange-400 transition-colors">
              <Phone className="w-4 h-4 mr-2" />
            </a>
            <span className="text-custom-blue-300 text-sm">{t('emergencyService')}</span>
          </div>
          <div className="flex items-center space-x-4">
            <LanguageSwitcher />
            <Link
              to="/contact"
              className="bg-custom-blue-300 hover:bg-custom-blue-400 text-[#1c2c44] px-4 py-2 rounded-lg font-semibold transition-colors text-sm"
            >
              {t('requestQuote')}
            </Link>
          </div>
        </div>

        {/* Main navigation */}
        <nav className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center space-x-3">
            <img
              src="/Untitled_design__2___1_-removebg-preview.png"
              alt="GSJ Plumbing & Heating Logo"
              className="w-16 h-16 object-contain"
            />
            <div>
              <h1 className="text-white text-xl font-bold">GSJ Plumbing & Heating</h1>
              <p className="text-custom-blue-300 text-sm">Gas Safe Registered Engineers</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`text-white hover:text-orange-400 transition-colors ${
                location.pathname === '/' ? 'text-custom-blue-300' : ''
              }`}
            >
              {t('home')}
            </Link>

            <div className="relative">
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className={`flex items-center text-white hover:text-orange-400 transition-colors ${
                  location.pathname.includes('/services') ? 'text-custom-blue-300' : ''
                }`}
              >
                {t('services')}
                <ChevronDown className="w-4 h-4 ml-1" />
              </button>
              
              {isServicesOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg py-2 z-10">
                  <Link
                    to="/services"
                    className="block px-4 py-2 text-gray-700 hover:bg-custom-blue-50 hover:text-custom-blue-300"
                    onClick={() => setIsServicesOpen(false)}
                  >
                    {t('allServices')}
                  </Link>
                  <div className="border-t border-gray-200 mt-2 pt-2">
                    {services.map((service) => (
                      <Link
                        key={service.id}
                        to={`/services/${service.id}`}
                        className="block px-4 py-2 text-sm text-gray-600 hover:bg-custom-blue-50 hover:text-custom-blue-300"
                        onClick={() => setIsServicesOpen(false)}
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/about"
              className={`text-white hover:text-orange-400 transition-colors ${
                location.pathname === '/about' ? 'text-custom-blue-300' : ''
              }`}
            >
              {t('about')}
            </Link>
            <Link
              to="/testimonials"
              className={`text-white hover:text-orange-400 transition-colors ${
                location.pathname === '/testimonials' ? 'text-custom-blue-300' : ''
              }`}
            >
              {t('testimonials')}
            </Link>
            <Link
              to="/contact"
              className={`text-white hover:text-orange-400 transition-colors ${
                location.pathname === '/contact' ? 'text-custom-blue-300' : ''
              }`}
            >
              {t('contact')}
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white hover:text-custom-blue-300 transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-blue-800 rounded-lg mb-4 p-4">
            <div className="space-y-4">
              <div className="pb-4 border-b border-blue-700">
                <LanguageSwitcher />
              </div>
              <Link
                to="/"
                className="block text-white hover:text-custom-blue-300 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('home')}
              </Link>
              <Link
                to="/services"
                className="block text-white hover:text-custom-blue-300 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('services')}
              </Link>
              <Link
                to="/about"
                className="block text-white hover:text-custom-blue-300 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('about')}
              </Link>
              <Link
                to="/testimonials"
                className="block text-white hover:text-custom-blue-300 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('testimonials')}
              </Link>
              <Link
                to="/contact"
                className="block text-white hover:text-custom-blue-300 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('contact')}
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;