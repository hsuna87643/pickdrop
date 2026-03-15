import React from 'react';
import FareCalculator from './FareCalculator';

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-primary pt-10 pb-20 lg:pt-20 lg:pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          <div className="text-center lg:text-left text-white space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Safe • Reliable • <span className="text-accent">Professional</span> Transport Service
            </h1>
            <p className="text-lg md:text-xl text-teal-50 max-w-2xl mx-auto lg:mx-0 font-light">
              Premium pick & drop services in Harunabad. Whether it's daily school runs, family monthly packages, or priority hospital visits, we've got you covered.
            </p>
            
            <div className="hidden lg:flex items-center gap-6 pt-4">
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-accent">Rs 50</span>
                <span className="text-sm text-teal-100 uppercase tracking-wider">Per Kilometer</span>
              </div>
              <div className="h-12 w-px bg-teal-600"></div>
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-accent">24/7</span>
                <span className="text-sm text-teal-100 uppercase tracking-wider">Availability</span>
              </div>
            </div>
          </div>

          <div className="w-full flex justify-center lg:justify-end">
            <FareCalculator />
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;
