import React from 'react';
import { ShieldCheck, Clock, Heart, Activity } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      title: "Safe & Verified Drivers",
      description: "Every driver undergoes strict background checks to ensure maximum safety.",
      icon: <ShieldCheck className="w-7 h-7 text-white" />,
      bgColor: "bg-primary"
    },
    {
      title: "On-Time Service",
      description: "Punctuality is our guarantee. We value your time above all else.",
      icon: <Clock className="w-7 h-7 text-white" />,
      bgColor: "bg-accent"
    },
    {
      title: "Family Friendly",
      description: "Respectful and courteous drivers providing a secure environment for families.",
      icon: <Heart className="w-7 h-7 text-white" />,
      bgColor: "bg-teal-600"
    },
    {
      title: "Hospital Priority Support",
      description: "Urgent response and careful handling for medical-related transportation.",
      icon: <Activity className="w-7 h-7 text-white" />,
      bgColor: "bg-red-500"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Why Harunabad Trusts <span className="text-primary">Pick&Drive</span></h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We go beyond just getting you from A to B. Our commitment is to provide a seamless, secure, and professional experience every single time you ride with us.
            </p>
            
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4 items-start">
                  <div className={`flex-shrink-0 w-12 h-12 rounded-full ${feature.bgColor} flex items-center justify-center shadow-lg`}>
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-1">{feature.title}</h4>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-primary/5 rounded-3xl transform translate-x-4 translate-y-4"></div>
            <div className="relative bg-gray-50 rounded-3xl p-8 border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Ready to ride?</h3>
              <p className="text-center text-gray-600 mb-8">
                Book instantly via WhatsApp. No apps to download, no confusing process.
              </p>
              <div className="flex justify-center">
                <a 
                  href="https://wa.me/923704980700" 
                  target="_blank" 
                  rel="noreferrer"
                  className="bg-green-500 hover:bg-green-600 text-white font-bold text-xl py-4 px-10 rounded-full shadow-xl transition-all hover:scale-105 flex items-center gap-3"
                >
                  Book Ride Now
                </a>
              </div>
              <div className="mt-8 pt-8 border-t border-gray-200">
                <ul className="space-y-3 text-center text-sm font-medium text-gray-500">
                  <li>✅ Instant response</li>
                  <li>✅ Share location easily</li>
                  <li>✅ Direct driver communication</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
