import React from 'react';

import { FadeInUp } from '../utils/animations';

const Navbar = () => {
  return (
    <nav className="absolute top-0 w-full z-50 text-white/90 border-b border-white/10 bg-white/5 backdrop-blur-md shadow-sm">
      <FadeInUp duration={1000} delay={200}>
        <div className="flex justify-between items-center h-20 max-w-[1600px] mx-auto px-6 lg:grid lg:grid-cols-3">
          
          {/* Left Links - Hidden on smaller screens */}
          <div className="hidden md:flex gap-4 lg:gap-8 text-[10px] lg:text-xs uppercase tracking-widest font-sans font-medium h-full items-center">
            <a href="#collections" className="hover:text-[#b99653] transition-colors duration-300">Collections</a>
            <a href="#about" className="hover:text-[#b99653] transition-colors duration-300">About</a>
            <a href="#contact" className="hover:text-[#b99653] transition-colors duration-300">Contact</a>
          </div>

          {/* Center Logo */}
          <div className="flex justify-start md:justify-center items-center h-full md:border-x border-white/10">
            <a href="/" className="font-['Bodoni_Moda'] text-2xl lg:text-3xl tracking-[0.1em] font-bold text-white drop-shadow-md">
              TERONA
            </a>
          </div>

          {/* Right Section */}
          <div className="flex items-center justify-end gap-6 h-full">
            <a href="#contact" className="px-4 py-2 lg:px-5 lg:py-2.5 border border-white/30 text-[9px] lg:text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-colors duration-300 whitespace-nowrap">
              Consultation
            </a>
          </div>
          
        </div>
      </FadeInUp>
    </nav>
  );
};

export default Navbar;
