import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Wrench, 
  Flame, 
  Shield, 
  ThermometerSun, 
  Droplets, 
  Building, 
  Home,
  Users,
  CheckCircle,
  Clock
} from 'lucide-react';

const ServicesPage = () => {
  const residentialServices = [
    {
      id: 'boiler-installation',
      icon: <ThermometerSun className="w-8 h-8" />,
      title: 'Boiler Installation & Repair',
      description: 'Professional boiler installation, repair, and maintenance services.',
      features: ['New boiler installation', 'Boiler repairs', 'Annual servicing', 'Emergency callouts']
    },
    {
      id: 'emergency-plumbing',
      icon: <Wrench className="w-8 h-8" />,
      title: 'Emergency Plumbing',
      description: '24/7 emergency plumbing services for urgent repairs.',
      features: ['Burst pipes', 'Blocked drains', 'Leaking taps', 'Toilet repairs']
    },
    {
      id: 'heating-radiators',
      icon: <ThermometerSun className="w-8 h-8" />,
      title: 'Heating & Radiators',
      description: 'Central heating installation and radiator services.',
      features: ['Central heating systems', 'Radiator installation', 'Thermostat setup', 'Power flushing']
    },
    {
      id: 'bathroom-installation',
      icon: <Droplets className="w-8 h-8" />,
      title: 'Bathroom Installation',
      description: 'Complete bathroom fitting and plumbing services.',
      features: ['Full bathroom installation', 'Shower installation', 'Toilet fitting', 'Pipe work']
    }
  ];

  const commercialServices = [
    {
      id: 'commercial-gas',
      icon: <Building className="w-8 h-8" />,
      title: 'Commercial Gas Engineering',
      description: 'Expert gas engineering services for businesses.',
      features: ['Commercial boilers', 'Gas appliance installation', 'Gas pipework', 'Maintenance contracts']
    },
    {
      id: 'gas-safety',
      icon: <Shield className="w-8 h-8" />,
      title: 'Gas Safety Certificates',
      description: 'Landlord gas safety certificates and inspections.',
      features: ['CP12 certificates', 'Gas safety inspections', 'Landlord services', 'Compliance checks']
    },
    {
      id: 'commercial-plumbing',
      icon: <Wrench className="w-8 h-8" />,
      title: 'Commercial Plumbing',
      description: 'Professional plumbing services for commercial properties.',
      features: ['Office plumbing', 'Restaurant services', 'Retail properties', 'Industrial plumbing']
    },
    {
      id: 'maintenance-contracts',
      icon: <Clock className="w-8 h-8" />,
      title: 'Maintenance Contracts',
      description: 'Ongoing maintenance contracts for peace of mind.',
      features: ['Regular inspections', 'Preventive maintenance', 'Priority response', 'Fixed pricing']
    }
  ];

  return (
    <div className="pt-32">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">
              Professional Plumbing & Heating Services
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Comprehensive plumbing and heating services for residential and commercial properties across London. 
              Gas Safe registered engineers with over 15 years of experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-custom-blue-300 hover:bg-custom-blue-400 text-[#1c2c44] px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
              >
                Get Free Quote
              </Link>
              <a
                href="tel:+447712345678"
                className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center"
              >
                Emergency Call: +44 771 234 5678
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            <div className="bg-blue-50 rounded-lg p-8">
              <div className="flex items-center mb-6">
                <Home className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-800">Residential Services</h2>
              </div>
              <p className="text-gray-600 text-lg mb-6">
                Professional plumbing and heating services for homeowners across London. 
                From emergency repairs to full installations, we've got you covered.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  24/7 Emergency Response
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  Gas Safe Registered Engineers
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  Fixed Price Quotes
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  Workmanship Guarantee
                </li>
              </ul>
            </div>

            <div className="bg-orange-50 rounded-lg p-8">
              <div className="flex items-center mb-6">
                <Building className="w-8 h-8 text-custom-blue-300 mr-3" />
                <h2 className="text-3xl font-bold text-gray-800">Commercial Services</h2>
              </div>
              <p className="text-gray-600 text-lg mb-6">
                Comprehensive commercial plumbing and gas engineering services for businesses, 
                landlords, and property managers across London.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  Commercial Gas Engineering
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  Landlord Gas Safety Certificates
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  Maintenance Contracts
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  Compliance & Regulations
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Residential Services */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Residential Services</h2>
            <p className="text-xl text-gray-600">
              Professional plumbing and heating services for your home
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {residentialServices.map((service) => (
              <div key={service.id} className="bg-white rounded-lg p-8 shadow-md hover:shadow-lg transition-shadow">
                <div className="text-blue-600 mb-4">{service.icon}</div>
                <h3 className="text-2xl font-semibold mb-4 text-gray-800">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-800 mb-3">What's Included:</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <Link
                  to={`/services/${service.id}`}
                  className="bg-custom-blue-300 hover:bg-custom-blue-400 text-[#1c2c44] px-6 py-3 rounded-lg font-semibold transition-colors inline-block"
                >
                  Learn More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commercial Services */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Commercial Services</h2>
            <p className="text-xl text-gray-600">
              Professional services for businesses and commercial properties
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {commercialServices.map((service) => (
              <div key={service.id} className="bg-white rounded-lg p-8 shadow-md hover:shadow-lg transition-shadow border">
                <div className="text-custom-blue-300 mb-4">{service.icon}</div>
                <h3 className="text-2xl font-semibold mb-4 text-gray-800">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-800 mb-3">Services Include:</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <Link
                  to={`/services/${service.id}`}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors inline-block"
                >
                  Learn More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contact our Gas Safe registered engineers today for a free quote on any of our services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-custom-blue-300 hover:bg-custom-blue-400 text-[#1c2c44] px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
            >
              Get Free Quote
            </Link>
            <a
              href="tel:+447712345678"
              className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center"
            >
              Emergency: +44 771 234 5678
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;