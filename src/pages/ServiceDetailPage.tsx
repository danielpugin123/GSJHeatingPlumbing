import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Phone, 
  CheckCircle, 
  Clock, 
  Shield, 
  Star,
  ThermometerSun,
  Wrench,
  Flame,
  Droplets,
  Building,
  Users
} from 'lucide-react';

const ServiceDetailPage = () => {
  const { serviceId } = useParams();

  const serviceData = {
    'boiler-installation': {
      title: 'Boiler Installation & Repair in London',
      icon: <ThermometerSun className="w-12 h-12" />,
      hero: 'https://images.pexels.com/photos/8402273/pexels-photo-8402273.jpeg?auto=compress&cs=tinysrgb&w=1200',
      description: 'Professional boiler installation and repair services by Gas Safe registered engineers. We install, service, and repair all types of boilers across London with a comprehensive warranty.',
      expertise: 'Our Gas Safe registered engineers are specialists in boiler installation and repair, with qualifications in all major boiler brands including Worcester Bosch, Vaillant, Baxi, and Ideal.',
      included: [
        'Free boiler assessment and quotation',
        'Professional installation by Gas Safe engineers',
        'Full system commissioning and testing',
        'Warranty registration and documentation',
        'Annual service reminders',
        'Emergency repair callouts'
      ],
      commonIssues: [
        'No hot water or heating',
        'Boiler making unusual noises',
        'Low water pressure',
        'Pilot light problems',
        'Thermostat issues',
        'Leaking boiler'
      ],
      faqs: [
        {
          question: 'How long does a boiler installation take?',
          answer: 'A typical boiler installation takes 1-2 days, depending on the complexity of the job and any additional pipework required.'
        },
        {
          question: 'What warranty do you provide?',
          answer: 'We provide a comprehensive warranty on all installations, typically 5-10 years depending on the boiler manufacturer.'
        },
        {
          question: 'Do you offer boiler finance options?',
          answer: 'Yes, we offer flexible finance options to spread the cost of your new boiler installation over manageable monthly payments.'
        }
      ]
    },
    'emergency-plumbing': {
      title: 'Emergency Plumbing Services in London',
      icon: <Wrench className="w-12 h-12" />,
      hero: 'https://images.pexels.com/photos/8090138/pexels-photo-8090138.jpeg?auto=compress&cs=tinysrgb&w=1200',
      description: '24/7 emergency plumbing services across London. Fast response times guaranteed for urgent plumbing issues including burst pipes, blocked drains, and leaking taps.',
      expertise: 'Our emergency plumbers are available 24/7 with fully stocked vans to handle any plumbing emergency. We guarantee a rapid response time and carry most common parts for immediate repairs.',
      included: [
        '24/7 emergency response',
        'Fully stocked emergency vans',
        'Upfront pricing before work begins',
        'Temporary repairs to prevent damage',
        'Full permanent repairs',
        'Insurance claim assistance'
      ],
      commonIssues: [
        'Burst pipes and water leaks',
        'Blocked drains and toilets',
        'Leaking taps and faucets',
        'Toilet repairs and replacements',
        'Shower and bath problems',
        'Water heater issues'
      ],
      faqs: [
        {
          question: 'How quickly can you respond to emergencies?',
          answer: 'We aim to respond to emergency calls within 1 hour in central London, and within 2 hours for outer London areas.'
        },
        {
          question: 'Do you charge more for emergency callouts?',
          answer: 'We charge a standard callout fee for emergency visits, but our hourly rates remain competitive even for out-of-hours work.'
        },
        {
          question: 'What should I do while waiting for the plumber?',
          answer: 'Turn off the water supply if possible, move valuables away from the affected area, and try to contain any leaks with towels or buckets.'
        }
      ]
    },
    'commercial-gas': {
      title: 'Commercial Gas Engineering in London',
      icon: <Building className="w-12 h-12" />,
      hero: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=1200',
      description: 'Expert commercial gas engineering services for businesses across London. From commercial boiler installations to gas safety certificates, we handle all aspects of commercial gas work.',
      expertise: 'Our commercial gas engineers hold advanced qualifications for commercial gas work, including COCN1 (Commercial Gas Utilisation) and other relevant certifications for large-scale commercial installations.',
      included: [
        'Commercial gas appliance installation',
        'Commercial boiler services',
        'Gas pipework and connections',
        'Maintenance contracts',
        'Gas safety inspections',
        'Compliance documentation'
      ],
      commonIssues: [
        'Commercial boiler breakdowns',
        'Gas supply problems',
        'Ventilation system issues',
        'Gas safety compliance',
        'Meter and regulator problems',
        'Emergency gas disconnections'
      ],
      faqs: [
        {
          question: 'Do you provide maintenance contracts?',
          answer: 'Yes, we offer comprehensive maintenance contracts for commercial properties, including regular inspections and priority response times.'
        },
        {
          question: 'What commercial gas qualifications do you have?',
          answer: 'All our commercial engineers hold COCN1 qualifications and other relevant commercial gas certifications for safe commercial gas work.'
        },
        {
          question: 'Can you work outside normal hours?',
          answer: 'Yes, we can arrange out-of-hours work for commercial clients to minimize disruption to business operations.'
        }
      ]
    },
    'heating-radiators': {
      title: 'Heating & Radiators Installation in London',
      icon: <ThermometerSun className="w-12 h-12" />,
      hero: 'https://images.pexels.com/photos/7018391/pexels-photo-7018391.jpeg?auto=compress&cs=tinysrgb&w=1200',
      description: 'Professional central heating and radiator installation services across London. We install, repair, and maintain all types of heating systems and radiators.',
      expertise: 'Our heating engineers specialize in all aspects of central heating systems, from traditional radiators to modern underfloor heating and smart thermostats.',
      included: [
        'Central heating system design',
        'Radiator installation and replacement',
        'Thermostat installation and setup',
        'Power flushing services',
        'Heating system maintenance',
        'Energy efficiency assessments'
      ],
      commonIssues: [
        'Cold radiators',
        'Uneven heating',
        'Noisy heating system',
        'Thermostat problems',
        'Radiator leaks',
        'Poor circulation'
      ],
      faqs: [
        {
          question: 'How often should I service my heating system?',
          answer: 'We recommend annual servicing of your heating system to ensure optimal performance and prevent breakdowns.'
        },
        {
          question: 'Can you install smart thermostats?',
          answer: 'Yes, we install and configure all types of smart thermostats to help you control your heating more efficiently.'
        },
        {
          question: 'What is power flushing?',
          answer: 'Power flushing is a process that removes sludge and debris from your heating system, improving efficiency and extending its lifespan.'
        }
      ]
    },
    'gas-safety': {
      title: 'Gas Safety Certificates in London',
      icon: <Shield className="w-12 h-12" />,
      hero: 'https://images.pexels.com/photos/8402271/pexels-photo-8402271.jpeg?auto=compress&cs=tinysrgb&w=1200',
      description: 'Landlord gas safety certificates (CP12) and gas safety inspections across London. Legal requirement for all rental properties with gas appliances.',
      expertise: 'Our Gas Safe registered engineers provide comprehensive gas safety inspections and certificates, ensuring full compliance with current regulations for landlords and property managers.',
      included: [
        'Full gas safety inspection',
        'CP12 certificate issued',
        'Gas appliance safety checks',
        'Flue and ventilation inspection',
        'Gas meter and pipework checks',
        'Digital certificate delivery'
      ],
      commonIssues: [
        'Expired gas safety certificates',
        'Failed gas safety checks',
        'Faulty gas appliances',
        'Inadequate ventilation',
        'Gas leak detection',
        'Compliance documentation'
      ],
      faqs: [
        {
          question: 'How often do I need a gas safety certificate?',
          answer: 'Landlords must obtain a new gas safety certificate annually for all rental properties with gas appliances.'
        },
        {
          question: 'What happens if appliances fail the safety check?',
          answer: 'We will identify any issues and can provide quotes for necessary repairs or replacements to ensure compliance.'
        },
        {
          question: 'Do you provide digital certificates?',
          answer: 'Yes, we provide digital certificates via email for your records, as well as hard copies if required.'
        }
      ]
    },
    'bathroom-installation': {
      title: 'Bathroom Installation Services in London',
      icon: <Droplets className="w-12 h-12" />,
      hero: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200',
      description: 'Complete bathroom installation and fitting services across London. From full bathroom renovations to individual fixture installations.',
      expertise: 'Our bathroom specialists combine plumbing expertise with design knowledge to create functional and beautiful bathrooms, handling all aspects from planning to completion.',
      included: [
        'Full bathroom design consultation',
        'Complete bathroom installation',
        'Shower and bath installation',
        'Toilet and basin fitting',
        'Pipework and drainage',
        'Tiling and finishing work'
      ],
      commonIssues: [
        'Leaking shower or bath',
        'Poor water pressure',
        'Blocked drains',
        'Toilet problems',
        'Outdated bathroom fixtures',
        'Inadequate ventilation'
      ],
      faqs: [
        {
          question: 'How long does a bathroom installation take?',
          answer: 'A typical bathroom installation takes 5-7 days, depending on the complexity of the work and any structural changes required.'
        },
        {
          question: 'Do you handle all aspects of bathroom renovation?',
          answer: 'Yes, we provide a complete service including plumbing, tiling, electrical work, and project management from start to finish.'
        },
        {
          question: 'Can you work with my existing layout?',
          answer: 'We can work with existing layouts or suggest improvements. We\'ll discuss all options during your free consultation.'
        }
      ]
    }
  };

  const service = serviceData[serviceId];

  if (!service) {
    return (
      <div className="pt-32 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Service Not Found</h1>
          <p className="text-gray-600 mb-8">The service you're looking for doesn't exist.</p>
          <Link to="/services" className="bg-custom-blue-300 hover:bg-custom-blue-400 text-white px-8 py-3 rounded-lg font-semibold">
            View All Services
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-custom-blue-300 mb-4">{service.icon}</div>
              <h1 className="text-4xl font-bold mb-6">{service.title}</h1>
              <p className="text-xl text-gray-300 mb-8">{service.description}</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="bg-custom-blue-300 hover:bg-custom-blue-400 text-[#1c2c44] px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 text-center"
                >
                  Get Free Quote
                </Link>
                <a
                  href="tel:+447712345678"
                  className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now
                </a>
              </div>
            </div>
            <div className="relative">
              <img
                src={service.hero}
                alt={service.title}
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="mb-12">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Expertise</h2>
                <p className="text-gray-600 text-lg leading-relaxed">{service.expertise}</p>
              </div>

              <div className="mb-12">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">What's Included</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {service.included.map((item, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Common Issues We Solve</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {service.commonIssues.map((issue, index) => (
                    <div key={index} className="flex items-center">
                      <Wrench className="w-5 h-5 text-custom-blue-300 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{issue}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-blue-50 rounded-lg p-8 mb-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Book This Service</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Clock className="w-5 h-5 text-blue-600 mr-3" />
                    <span className="text-gray-700">24/7 Emergency Service</span>
                  </div>
                  <div className="flex items-center">
                    <Shield className="w-5 h-5 text-blue-600 mr-3" />
                    <span className="text-gray-700">Gas Safe Registered</span>
                  </div>
                  <div className="flex items-center">
                    <Star className="w-5 h-5 text-blue-600 mr-3" />
                    <span className="text-gray-700">5-Star Rating</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-blue-600 mr-3" />
                    <span className="text-gray-700">Fully Insured</span>
                  </div>
                </div>
                <div className="mt-6 space-y-3">
                  <Link
                    to="/contact"
                    className="w-full bg-custom-blue-300 hover:bg-custom-blue-400 text-[#1c2c44] py-3 rounded-lg font-semibold transition-colors text-center block"
                  >
                    Get Free Quote
                  </Link>
                  <a
                    href="tel:+447712345678"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors text-center block"
                  >
                    Call: +44 771 234 5678
                  </a>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-8">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Need Something Else?</h3>
                <p className="text-gray-600 mb-4">
                  We offer a full range of plumbing and heating services across London.
                </p>
                <Link
                  to="/services"
                  className="text-custom-blue-300 hover:text-custom-blue-400 font-semibold"
                >
                  View All Services →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {service.faqs.map((faq, index) => (
                <div key={index} className="bg-white rounded-lg p-6 shadow-sm">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">{faq.question}</h3>
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-custom-blue-300 to-custom-blue-400 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contact our Gas Safe registered engineers today for a free quote and professional service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-[#1c2c44] hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
            >
              Get Free Quote
            </Link>
            <a
              href="tel:+447712345678"
              className="border-2 border-white text-white hover:bg-white hover:text-custom-blue-300 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center"
            >
              <Phone className="w-5 h-5 mr-2" />
              Call: +44 771 234 5678
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetailPage;