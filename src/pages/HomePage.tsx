import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  Wrench, 
  Flame, 
  Shield, 
  Clock, 
  Star, 
  Phone, 
  CheckCircle,
  MapPin,
  Users,
  Award,
  ThermometerSun
} from 'lucide-react';

const HomePage = () => {
  const { t } = useLanguage();
  
  const services = [
    {
      icon: <ThermometerSun className="w-8 h-8" />,
      title: t('boilerInstallation'),
      description: t('boilerDescription'),
      link: "/services/boiler-installation"
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: t('emergencyPlumbing'),
      description: t('emergencyDescription'),
      link: "/services/emergency-plumbing"
    },
    {
      icon: <Flame className="w-8 h-8" />,
      title: t('commercialGas'),
      description: t('commercialDescription'),
      link: "/services/commercial-gas"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: t('heatingRadiators'),
      description: t('heatingDescription'),
      link: "/services/heating-radiators"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      location: "Camden, London",
      rating: 5,
      text: "Fantastic service – fixed our boiler same day! The engineer was professional and explained everything clearly. Highly recommended!",
      service: "Boiler Repair"
    },
    {
      name: "Mike Thompson",
      location: "Croydon, London",
      rating: 5,
      text: "GSJ installed our new central heating system. Excellent workmanship and very competitive prices. Will definitely use again.",
      service: "Central Heating"
    },
    {
      name: "Emma Davis",
      location: "Westminster, London",
      rating: 5,
      text: "Emergency call-out at 11pm - they came within an hour and fixed our burst pipe. Lifesavers! Thank you GSJ team.",
      service: "Emergency Plumbing"
    }
  ];

  return (
    <div className="pt-32">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6">{t('heroTitle')}</h1>
              <p className="text-xl mb-8 text-gray-300">{t('heroSubtitle')}</p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link
                  to="/contact"
                  className="bg-custom-blue-300 hover:bg-custom-blue-400 text-[#1c2c44] px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 text-center"
                >
                  {t('getFreeQuote')}
                </Link>
                <a
                  href="tel:+447712345678"
                  className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  {t('callNow')}
                </a>
              </div>
              <div className="flex items-center space-x-6 text-sm">
                <div className="flex items-center">
                  <Shield className="w-5 h-5 text-custom-blue-300 mr-2" />
                  <span>{t('gasSafeRegistered')}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-5 h-5 text-custom-blue-300 mr-2" />
                  <span>{t('emergencyCallout')}</span>
                </div>
                <div className="flex items-center">
                  <Award className="w-5 h-5 text-custom-blue-300 mr-2" />
                  <span>{t('yearsExperience')}</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/8831170/pexels-photo-8831170.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt=""
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">{t('servicesTitle')}</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">{t('servicesSubtitle')}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-8 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
                <div className="text-custom-blue-300 mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <Link
                  to={service.link}
                  className="text-custom-blue-300 hover:text-custom-blue-400 font-semibold inline-flex items-center"
                >
                  {t('learnMore')} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">{t('whyChooseTitle')}</h2>
            <p className="text-xl text-gray-300">{t('whyChooseSubtitle')}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-custom-blue-300 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{t('gasSafeCertified')}</h3>
              <p className="text-gray-300">{t('gasSafeDesc')}</p>
            </div>
            
            <div className="text-center">
              <div className="bg-custom-blue-300 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{t('experienceTitle')}</h3>
              <p className="text-gray-300">{t('experienceDesc')}</p>
            </div>
            
            <div className="text-center">
              <div className="bg-custom-blue-300 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{t('emergencyCallouts')}</h3>
              <p className="text-gray-300">{t('emergencyDesc')}</p>
            </div>
            
            <div className="text-center">
              <div className="bg-custom-blue-300 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{t('fullyInsured')}</h3>
              <p className="text-gray-300">{t('insuredDesc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">{t('testimonialsTitle')}</h2>
            <p className="text-xl text-gray-600">{t('testimonialsSubtitle')}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-md">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <div className="border-t pt-4">
                  <p className="font-semibold text-gray-800">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.location}</p>
                  <p className="text-sm text-custom-blue-300">{testimonial.service}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              to="/testimonials"
              className="bg-custom-blue-300 hover:bg-custom-blue-400 text-[#1c2c44] px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              {t('readMoreReviews')}
            </Link>
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">{t('serviceAreaTitle')}</h2>
              <p className="text-xl text-gray-600 mb-8">{t('serviceAreaDesc')}</p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-custom-blue-300 mr-2" />
                  <span>{t('centralLondon')}</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-custom-blue-300 mr-2" />
                  <span>{t('northLondon')}</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-custom-blue-300 mr-2" />
                  <span>{t('southLondon')}</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-custom-blue-300 mr-2" />
                  <span>{t('eastLondon')}</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-custom-blue-300 mr-2" />
                  <span>{t('westLondon')}</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-custom-blue-300 mr-2" />
                  <span>{t('greaterLondon')}</span>
                </div>
              </div>
              <Link
                to="/contact"
                className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                {t('checkCoverage')}
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/220887/pexels-photo-220887.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="London city skyline"
                className="rounded-lg shadow-lg"
              />
              <div className="absolute inset-0 bg-blue-900 bg-opacity-20 rounded-lg flex items-center justify-center">
                <div className="text-white text-center">
                  <MapPin className="w-16 h-16 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold">All London Boroughs</h3>
                  <p className="text-lg">Fast Response Times</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="py-20 bg-gradient-to-r from-custom-blue-300 to-custom-blue-400 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">{t('finalCtaTitle')}</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">{t('finalCtaDesc')}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-[#1c2c44] hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
            >
              {t('getFreeQuote')}
            </Link>
            <a
              href="tel:+447712345678"
              className="border-2 border-white text-white hover:bg-white hover:text-custom-blue-300 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center"
            >
              <Phone className="w-5 h-5 mr-2" />
              {t('callNow')}: +44 771 234 5678
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;