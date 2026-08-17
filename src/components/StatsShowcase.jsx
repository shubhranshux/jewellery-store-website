import React from 'react';
import { FadeInUp, ScrollScale, StaggerChildren, AnimatedNumber } from '../utils/animations';

const StatsShowcase = () => {
  return (
    <section className="relative w-full min-h-screen bg-white flex flex-col justify-center items-center py-24 px-4 z-10 pt-32">
      {/* Full Width Absolute Image */}
      <div className="absolute inset-0 z-0 flex justify-center items-end md:items-center overflow-hidden pointer-events-none pb-0 pt-[20vh] md:pt-[10vh]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-gold-light/20 rounded-full blur-[150px] -z-20"></div>
        <ScrollScale from={0.8} to={1.05} className="w-full flex justify-center relative">
          
          {/* Decorative Circle Background */}
          <div className="absolute top-[40%] md:top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center -z-10">
            {/* Large circle */}
            <div className="w-[300px] md:w-[450px] lg:w-[600px] h-[300px] md:h-[450px] lg:h-[600px] bg-[#F1E4CB] rounded-full"></div>
          </div>

          <img 
            src="/assets/sandy bracelet.png" 
            alt="Emerald and Diamond Gold Ring on Sand" 
            className="w-[115vw] min-w-[115vw] scale-110 h-auto object-cover md:object-contain drop-shadow-2xl relative z-10" 
          />
        </ScrollScale>
      </div>

      <div className="max-w-[100rem] mx-auto w-full flex flex-col md:flex-row justify-between items-center relative z-10 pointer-events-none px-6 sm:px-8 lg:px-24 gap-12 md:gap-0">
        
        {/* Left Stats */}
        <StaggerChildren delay={0.2} stagger={0.15} className="flex flex-col gap-12 md:gap-24 items-center md:items-end text-center md:text-right">
          <div>
            <h2 className="font-['Bodoni_Moda'] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold uppercase mb-2 md:mb-3 tracking-tight text-primary-text">
              <AnimatedNumber value={3.5} suffix="k" decimals={1} duration={2} />
            </h2>
            <p className="font-sans text-secondary-text font-medium text-[10px] md:text-sm tracking-widest uppercase">Unique Jewelry</p>
          </div>
          <div>
            <h2 className="font-['Bodoni_Moda'] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold uppercase mb-2 md:mb-3 tracking-tight text-primary-text">
              <AnimatedNumber value={98} suffix="%" duration={2.5} />
            </h2>
            <p className="font-sans text-secondary-text font-medium text-[10px] md:text-sm tracking-widest uppercase">Satisfaction Rate</p>
          </div>
        </StaggerChildren>


        {/* Right Stats */}
        <StaggerChildren delay={0.2} stagger={0.15} className="flex flex-col gap-12 md:gap-24 items-center md:items-start text-center md:text-left">
          <div>
            <h2 className="font-['Bodoni_Moda'] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold uppercase mb-2 md:mb-3 tracking-tight text-primary-text">
              <AnimatedNumber value={49} suffix="k+" duration={2.5} />
            </h2>
            <p className="font-sans text-secondary-text font-medium text-[10px] md:text-sm tracking-widest uppercase">Happy Customers</p>
          </div>
          <div>
            <h2 className="font-['Bodoni_Moda'] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold uppercase mb-2 md:mb-3 tracking-tight text-primary-text">
              <AnimatedNumber value={1.7} suffix="k" decimals={1} duration={2} />
            </h2>
            <p className="font-sans text-secondary-text font-medium text-[10px] md:text-sm tracking-widest uppercase">Luxury Collections</p>
          </div>
        </StaggerChildren>

      </div>
    </section>
  );
};

export default StatsShowcase;
