import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Calendar, User } from 'lucide-react';
import { supabase } from '../lib/supabase';

const TestimonialsPage = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      location: "Camden, London",
      service: "Boiler Repair",
      rating: 5,
      date: "March 2024",
      text: "Fantastic service – fixed our boiler same day! The engineer arrived on time, was very professional, and explained everything clearly. Gary was knowledgeable and efficient. Our boiler is now running perfectly. Highly recommended!",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      id: 2,
      name: "Mike Thompson",
      location: "Croydon, London",
      service: "Central Heating Installation",
      rating: 5,
      date: "February 2024",
      text: "GSJ installed our new central heating system from start to finish. The work was completed to the highest standard, on time and within budget. The team was courteous and cleaned up after themselves. Excellent workmanship and very competitive prices. Will definitely use again.",
      image: "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      id: 3,
      name: "Emma Davis",
      location: "Westminster, London",
      service: "Emergency Plumbing",
      rating: 5,
      date: "January 2024",
      text: "Emergency call-out at 11pm when our pipe burst - they came within an hour and fixed the problem quickly. The engineer was friendly and helpful, explaining what caused the issue. Lifesavers! Thank you GSJ team.",
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      id: 4,
      name: "David Wilson",
      location: "Islington, London",
      service: "Bathroom Installation",
      rating: 5,
      date: "December 2023",
      text: "Complete bathroom renovation by GSJ. From initial consultation to final installation, everything was handled professionally. The quality of work is outstanding and the project was completed exactly as promised. Couldn't be happier with the result.",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      id: 5,
      name: "Lisa Martinez",
      location: "Kensington, London",
      service: "Gas Safety Certificate",
      rating: 5,
      date: "November 2023",
      text: "Quick and efficient gas safety inspection for my rental property. The engineer was thorough and provided the certificate the same day. Great communication throughout the process. Will use GSJ for all future landlord requirements.",
      image: "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      id: 6,
      name: "James Roberts",
      location: "Wandsworth, London",
      service: "Commercial Boiler Service",
      rating: 5,
      date: "October 2023",
      text: "GSJ services our office building's commercial boiler system. They're always reliable, professional, and cost-effective. The maintenance contract gives us peace of mind knowing our heating system is in good hands.",
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      id: 7,
      name: "Amy Chen",
      location: "Tower Hamlets, London",
      service: "Radiator Installation",
      rating: 5,
      date: "September 2023",
      text: "Had three new radiators installed in our home. The work was done efficiently with minimal disruption. The engineer was clean and tidy, and the heating system now works perfectly. Fair pricing and excellent service.",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      id: 8,
      name: "Robert Taylor",
      location: "Hammersmith, London",
      service: "Blocked Drain Repair",
      rating: 5,
      date: "August 2023",
      text: "Called GSJ about a severely blocked drain. The engineer arrived within 2 hours and had it cleared quickly using professional equipment. No mess, no fuss, just efficient service. Reasonably priced too.",
      image: "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      id: 9,
      name: "Sophie Anderson",
      location: "Greenwich, London",
      service: "Shower Installation",
      rating: 5,
      date: "July 2023",
      text: "New shower installation exceeded our expectations. The engineer was skilled and professional, completing the job in the timeframe promised. The new shower works perfectly and looks great. Highly recommend GSJ.",
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      id: 10,
      name: "Mark Phillips",
      location: "Southwark, London",
      service: "Boiler Installation",
      rating: 5,
      date: "June 2023",
      text: "Full boiler replacement done expertly by GSJ. They helped us choose the right boiler for our needs and budget. Installation was completed in one day with minimal disruption. The new boiler is much more efficient. Great service from start to finish.",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150"
    }
  ];

  const caseStudies = [
    {
      title: "Commercial Office Building - Central London",
      challenge: "Complete heating system overhaul for 5-story office building",
      solution: "Installed new commercial boiler system with zone controls and smart thermostats",
      result: "40% reduction in heating costs and improved comfort for all tenants",
      image: "https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      title: "Victorian Terrace House - North London",
      challenge: "Modernize heating system while preserving period features",
      solution: "Custom radiator installation with concealed pipework and period-appropriate fittings",
      result: "Efficient heating system that maintains the home's character",
      image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600"
    }
  ];

  return (
    <div className="pt-32">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">Customer Testimonials</h1>
            <p className="text-xl text-gray-300 mb-8">
              Don't just take our word for it - hear from our satisfied customers across London 
              who have experienced our professional plumbing and heating services.
            </p>
            <div className="flex items-center justify-center space-x-8 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-400">5.0</div>
                <div className="flex items-center justify-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <div className="text-sm text-gray-300">Average Rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-400">200+</div>
                <div className="text-sm text-gray-300">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-400">100%</div>
                <div className="text-sm text-gray-300">Satisfaction Rate</div>
              </div>
            </div>
            <Link
              to="/contact"
              className="bg-custom-blue-300 hover:bg-custom-blue-400 text-[#1c2c44] px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
            >
              Get Your Free Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-gray-600">
              Real reviews from real customers across London
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-800">{testimonial.name}</h3>
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="w-4 h-4 mr-1" />
                      {testimonial.location}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center mb-4">
                  <div className="flex items-center mr-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm text-gray-500">{testimonial.date}</span>
                </div>
                
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                
                <div className="border-t pt-4">
                  <span className="text-sm font-medium text-custom-blue-300">{testimonial.service}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Case Studies</h2>
            <p className="text-xl text-gray-600">
              Detailed examples of our work across London
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {caseStudies.map((study, index) => (
              <div key={index} className="bg-gray-50 rounded-lg overflow-hidden shadow-md">
                <img
                  src={study.image}
                  alt={study.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">{study.title}</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-700 mb-2">Challenge:</h4>
                      <p className="text-gray-600">{study.challenge}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-700 mb-2">Solution:</h4>
                      <p className="text-gray-600">{study.solution}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-700 mb-2">Result:</h4>
                      <p className="text-gray-600">{study.result}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Review CTA */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Had a Great Experience?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            We'd love to hear about your experience with GSJ Plumbing & Heating. 
            Your feedback helps us continue to provide excellent service to customers across London.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://www.google.com/business/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-custom-blue-300 hover:bg-custom-blue-400 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
              className="bg-custom-blue-300 hover:bg-custom-blue-400 text-[#1c2c44] px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
            >
              Leave a Google Review
            </a>
            <Link
              to="/contact"
              className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300"
            >
              Share Your Experience
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-custom-blue-300 to-custom-blue-400 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Join Our Happy Customers?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Experience the GSJ difference for yourself. Contact us today for professional plumbing 
            and heating services across London.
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
              className="border-2 border-white text-white hover:bg-white hover:text-custom-blue-300 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300"
            >
              Call: +44 771 234 5678
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TestimonialsPage;