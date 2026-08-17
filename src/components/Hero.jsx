import React, { useRef, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { TextReveal, FadeInUp, MagneticButton, ParallaxLayer } from '../utils/animations';
import SectionDivider from './SectionDivider';
import { gsap } from '../lib/gsap-setup';

const Hero = () => {
  const necklaceRef = useRef(null);

  useEffect(() => {
    // Elegant entrance animation for the necklace
    if (necklaceRef.current) {
      gsap.fromTo(necklaceRef.current, 
        { y: -100, opacity: 0, rotate: -5 },
        { y: 0, opacity: 1, rotate: 0, duration: 2, ease: "power3.out", delay: 0.5 }
      );
    }
  }, []);

  return (
    <section className="relative w-full h-[100vh] lg:h-[120vh] overflow-hidden lg:overflow-visible flex flex-col justify-center z-20">
      
      {/* Red Satin Background with Parallax */}
      <ParallaxLayer speed={-0.2} className="absolute inset-0 z-0 w-full h-[130vh] -top-[10%]">
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat scale-[1.05]"
          style={{ backgroundImage: 'url("/assets/Red Satin Sheet.png")' }}
        >
          {/* Subtle vignette/dark overlay for text readability */}
          <div className="absolute inset-0 bg-black/10 bg-gradient-to-t from-black/30 to-transparent"></div>
        </div>
      </ParallaxLayer>
      
      {/* Hero Content */}
      <div className="relative z-20 px-8 md:px-[6%] xl:px-[10%] w-full flex items-center h-full pt-28 pb-20 lg:pb-32 mt-0">
        
        {/* Left Side Content */}
        <div className="max-w-[800px] text-white">
          <TextReveal delay={400} className="mb-8 md:mb-10">
            <h1 className="font-['Bodoni_Moda'] text-4xl sm:text-5xl md:text-6xl lg:text-[5rem] xl:text-[6.5rem] leading-[1.05] tracking-tight font-bold text-white drop-shadow-lg uppercase">
              <span className="block pr-4 whitespace-nowrap mb-4">
                <span className="bg-[#e6dcc8] text-[#171614] px-4 pt-2 pb-0.5 md:px-5 md:pt-3 md:pb-1 inline-block">LIGHT,</span>
              </span>
              <span className="block pr-4 whitespace-nowrap">RENDERED</span>
              <span className="block pr-4">ETERNAL.</span>
            </h1>
          </TextReveal>
          
          <FadeInUp delay={1200} duration={1000}>
            <p className="text-lg md:text-xl lg:text-2xl font-sans mb-12 max-w-lg leading-relaxed text-white/90 font-light tracking-wide">
              Hand-set diamonds and 18K gold, composed by our atelier in Paris.
            </p>

            <MagneticButton strength={0.1}>
              <a href="#contact" className="group inline-flex items-center gap-8 bg-[#e6dcc8] text-[#171614] px-8 py-[18px] text-[11px] font-bold uppercase tracking-[0.2em] transition-all duration-500 hover:bg-white hover:text-black shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
                Discover the Collection
                <ArrowRight size={17} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-1" />
              </a>
            </MagneticButton>
          </FadeInUp>
        </div>

      </div>

      {/* Hanging Necklace - Positioned dynamically */}
      <div className="absolute top-[0%] md:top-[2%] right-[-40%] sm:right-[-30%] md:right-[-20%] lg:right-[-10%] xl:right-[-5%] w-[450px] sm:w-[500px] md:w-[800px] lg:w-[1050px] xl:w-[1150px] z-50 pointer-events-none">
        <ParallaxLayer speed={0.15}>
          <img 
            ref={necklaceRef}
            src="/assets/gold jewellery necklace (2).png" 
            alt="Gold and Ruby Pendant" 
            className="w-full h-auto object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)] will-change-transform" 
            style={{ 
              WebkitMaskImage: "linear-gradient(to bottom, black 96%, transparent 100%)", 
              maskImage: "linear-gradient(to bottom, black 96%, transparent 100%)" 
            }}
          />
        </ParallaxLayer>
      </div>

      {/* Ultra-smooth Section Divider mapping to the next section's color (#F8F4EC) */}
      <div className="absolute bottom-0 left-0 w-full z-40">
        <SectionDivider 
          variant="wave" 
          height={180} 
          topColor="transparent" 
          bottomColor="#F8F4EC" 
        />
      </div>

    </section>
  );
};

export default Hero;
