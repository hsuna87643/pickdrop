import React from 'react';
import { BookOpen, Users, Activity, Crown } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: "School Pick & Drop",
      icon: <BookOpen className="w-8 h-8 text-primary" />,
      description: "Safe and timely transportation for students. Peace of mind for parents with our verified and trustworthy drivers.",
    },
    {
      title: "Family Monthly Package",
      icon: <Users className="w-8 h-8 text-accent" />,
      description: "Dedicated transport solutions for your entire family's daily commuting needs. Reliable and cost-effective.",
    },
    {
      title: "Hospital Priority Ride",
      icon: <Activity className="w-8 h-8 text-red-500" />,
      description: "Fast, stress-free rides for medical appointments or emergencies. Priority dispatch and careful driving.",
    },
    {
      title: "Premium Ride",
      icon: <Crown className="w-8 h-8 text-yellow-500" />,
      description: "Luxurious, comfortable vehicles for special occasions, business meetings, or whenever you want to travel in style.",
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-lg text-gray-600">Tailored transportation solutions designed to meet your specific needs in Harunabad.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 group"
            >
              <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gray-50 group-hover:bg-primary/5 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                {service.description}
              </p>
              <button 
                className="text-primary font-semibold flex items-center gap-2 group-hover:text-accent transition-colors"
                onClick={() => window.open(`https://wa.me/923704980700?text=I'm interested in the ${service.title} service.`, '_blank')}
              >
                Learn More <span className="transform group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
