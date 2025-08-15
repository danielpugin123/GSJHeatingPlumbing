import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Shield, Facebook, Twitter, Instagram } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-blue-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img
                src="/Untitled_design__2___1_-removebg-preview.png"
                alt="GSJ Plumbing & Heating Logo"
                className="w-12 h-12 object-contain"
              />
              <div>
                <h3 className="text-lg font-bold">GSJ Plumbing & Heating</h3>
                <p className="text-custom-blue-300 text-sm">{t('gasSafeRegistered')}</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm mb-4">
              {t('footerDescription')}
            </p>
            <div className="flex items-center space-x-2 mb-2">
              <Shield className="w-4 h-4 text-custom-blue-300" />
              <span className="text-sm">{t('gasSafeRegistered')}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Shield className="w-4 h-4 text-custom-blue-300" />
              <span className="text-sm">{t('fullyInsuredGuaranteed')}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('quickLinks')}</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="text-gray-300 hover:text-custom-blue-300 transition-colors">{t('home')}</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-custom-blue-300 transition-colors">{t('allServices')}</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-custom-blue-300 transition-colors">{t('about')}</Link></li>
              <li><Link to="/testimonials" className="text-gray-300 hover:text-custom-blue-300 transition-colors">{t('testimonials')}</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-custom-blue-300 transition-colors">{t('contact')}</Link></li>
              <li><Link to="/admin" className="text-gray-300 hover:text-custom-blue-300 transition-colors">{t('admin')}</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('ourServices')}</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/services/boiler-installation" className="text-gray-300 hover:text-custom-blue-300 transition-colors">{t('boilerInstallation')}</Link></li>
              <li><Link to="/services/emergency-plumbing" className="text-gray-300 hover:text-custom-blue-300 transition-colors">{t('emergencyPlumbing')}</Link></li>
              <li><Link to="/services/commercial-gas" className="text-gray-300 hover:text-custom-blue-300 transition-colors">{t('commercialGas')}</Link></li>
              <li><Link to="/services/heating-radiators" className="text-gray-300 hover:text-custom-blue-300 transition-colors">{t('heatingRadiators')}</Link></li>
              <li><Link to="/services/gas-safety" className="text-gray-300 hover:text-custom-blue-300 transition-colors">{t('gasSafetyCertificates')}</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('contactInfo')}</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-custom-blue-300" />
                <span>+44 771 234 5678</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-custom-blue-300" />
                <span>info@gsjplumbing.co.uk</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-custom-blue-300" />
                <span>{t('locationLondon')}</span>
              </div>
            </div>
            
            <div className="mt-4">
              <p className="text-sm text-gray-300 mb-2">{t('followUs')}:</p>
              <div className="flex space-x-3">
                <a href="#" className="text-gray-300 hover:text-custom-blue-300 transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-300 hover:text-custom-blue-300 transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-300 hover:text-custom-blue-300 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-800 mt-8 pt-8 text-center">
          <p className="text-gray-300 text-sm">
            © 2025 GSJ Plumbing & Heating Ltd. {t('allRightsReserved')} | 
            <span className="text-custom-blue-300"> {t('footerTagline')}</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;