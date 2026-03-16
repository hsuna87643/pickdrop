import React from 'react';
import FareCalculator from './FareCalculator';

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gray-900 pt-20 pb-20 lg:pt-32 lg:pb-32">
      {/* Decorative Background Gradients */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-primary/30 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-8 items-center">
          
          <div className="text-center lg:text-left text-white space-y-8 lg:pr-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Safe • Reliable • <br className="hidden lg:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-yellow-300">
                Premium
              </span> Transport
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed">
              Experience the highest standard of pick & drop services in Harunabad. Whether it's the daily school/office commute, family transport, or priority hospital rides, we redefine your journey.
            </p>
            
            <div className="hidden lg:inline-flex items-center gap-8 py-5 px-8 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 shadow-xl">
              <div className="flex flex-col">
                <span className="text-3xl font-black text-white">Rs 50</span>
                <span className="text-xs text-gray-400 font-semibold uppercase tracking-widest mt-1">Starting At</span>
              </div>
              <div className="h-12 w-px bg-white/20"></div>
              <div className="flex flex-col">
                <span className="text-3xl font-black text-white">24/7</span>
                <span className="text-xs text-gray-400 font-semibold uppercase tracking-widest mt-1">Availability</span>
              </div>
              <div className="h-12 w-px bg-white/20"></div>
              <div className="flex flex-col">
                <span className="text-3xl font-black text-accent">A+</span>
                <span className="text-xs text-gray-400 font-semibold uppercase tracking-widest mt-1">Comfort</span>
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
