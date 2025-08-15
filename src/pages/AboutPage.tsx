import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Users, Award, Clock, CheckCircle, Star, MapPin } from 'lucide-react';

const AboutPage = () => {
  const teamMembers = [
    {
      name: "Gary Johnson",
      role: "Founder & Lead Engineer",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300",
      qualifications: ["Gas Safe Registered", "15+ Years Experience", "Commercial Gas Qualified"]
    },
    {
      name: "Steve Williams",
      role: "Senior Plumber",
      image: "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=300",
      qualifications: ["City & Guilds Qualified", "Emergency Response Specialist", "10+ Years Experience"]
    },
    {
      name: "James Mitchell",
      role: "Heating Engineer",
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=300",
      qualifications: ["Gas Safe Registered", "Boiler Installation Expert", "8+ Years Experience"]
    }
  ];

  const achievements = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "2000+ Happy Customers",
      description: "Successfully served over 2000 customers across London"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "15+ Years Experience",
      description: "Over 15 years of professional plumbing and heating expertise"
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: "5-Star Rating",
      description: "Consistently rated 5 stars by our customers"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Fully Insured",
      description: "Comprehensive insurance coverage for peace of mind"
    }
  ];

  const serviceAreas = [
    "Central London", "North London", "South London", "East London", "West London",
    "Camden", "Westminster", "Kensington", "Chelsea", "Islington", "Hackney",
    "Tower Hamlets", "Southwark", "Lambeth", "Wandsworth", "Hammersmith", "Fulham",
    "Croydon", "Bromley", "Greenwich", "Lewisham", "Bexley", "Richmond", "Kingston"
  ];

  return (
    <div className="pt-32">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">About GSJ Plumbing & Heating</h1>
            <p className="text-xl text-gray-300 mb-8">
              London's trusted plumbing and heating specialists with over 15 years of experience 
              serving residential and commercial customers across Greater London.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-custom-blue-300 hover:bg-custom-blue-400 text-[#1c2c44] px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
              >
                Get Free Quote
              </Link>
              <Link
                to="/services"
                className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300"
              >
                View Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 mb-6">
                Founded in 2008 by Gary Johnson, GSJ Plumbing & Heating began as a small family business 
                with a simple mission: to provide reliable, professional plumbing and heating services 
                to the people of London.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                What started as a one-man operation has grown into a trusted team of Gas Safe registered 
                engineers, serving thousands of satisfied customers across Greater London. Our commitment 
                to excellence, transparency, and customer satisfaction has made us one of London's most 
                trusted plumbing and heating companies.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Today, we continue to uphold our founding values while embracing modern technology and 
                techniques to deliver the best possible service to our customers.
              </p>
              <div className="flex items-center space-x-6">
                <div className="flex items-center">
                  <Shield className="w-6 h-6 text-custom-blue-300 mr-2" />
                  <span className="font-semibold">Gas Safe Registered</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-6 h-6 text-custom-blue-300 mr-2" />
                  <span className="font-semibold">24/7 Emergency Service</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/8831170/pexels-photo-8831170.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="GSJ Plumbing team at work"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">
              All our engineers are Gas Safe registered and highly experienced professionals
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-lg p-8 text-center shadow-md">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-6 object-cover"
                />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{member.name}</h3>
                <p className="text-orange-500 font-medium mb-4">{member.role}</p>
                <div className="space-y-2">
                  {member.qualifications.map((qualification, idx) => (
                    <div key={idx} className="flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      <span className="text-sm text-gray-600">{qualification}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Mission & Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Mission & Values</h2>
              <p className="text-xl text-gray-600">
                We're committed to providing exceptional service with integrity and professionalism
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">Our Mission</h3>
                <p className="text-gray-600 mb-6">
                  To provide reliable, professional plumbing and heating services to the people of London, 
                  ensuring their comfort, safety, and peace of mind through expert workmanship and 
                  exceptional customer service.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span>Professional, reliable service</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span>Transparent, upfront pricing</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span>Continuous professional development</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">Our Values</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-2">Integrity</h4>
                    <p className="text-gray-600 text-sm">We always do what we say we'll do, when we say we'll do it.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-2">Excellence</h4>
                    <p className="text-gray-600 text-sm">We strive for the highest standards in everything we do.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-2">Customer Focus</h4>
                    <p className="text-gray-600 text-sm">Our customers' satisfaction is our top priority.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-2">Safety</h4>
                    <p className="text-gray-600 text-sm">We never compromise on safety standards or regulations.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Achievements</h2>
            <p className="text-xl text-gray-300">
              Proud of what we've accomplished serving London's plumbing and heating needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className="bg-custom-blue-300 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  {achievement.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{achievement.title}</h3>
                <p className="text-gray-300">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Areas We Serve</h2>
              <p className="text-xl text-gray-600">
                Proudly serving customers across Greater London with fast response times
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
              {serviceAreas.map((area, index) => (
                <div key={index} className="flex items-center">
                  <MapPin className="w-4 h-4 text-custom-blue-300 mr-2" />
                  <span className="text-gray-700">{area}</span>
                </div>
              ))}
            </div>
            
            <div className="text-center">
              <p className="text-gray-600 mb-6">
                Don't see your area listed? Contact us - we may still be able to help!
              </p>
              <Link
                to="/contact"
                className="bg-custom-blue-300 hover:bg-custom-blue-400 text-[#1c2c44] px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Check Our Coverage
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-custom-blue-300 to-custom-blue-400 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Experience the GSJ Difference?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust GSJ Plumbing & Heating for all their plumbing and heating needs.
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

export default AboutPage;