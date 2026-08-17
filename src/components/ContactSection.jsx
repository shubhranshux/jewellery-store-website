import React from 'react';
import { FadeInUp, TextReveal } from '../utils/animations';

const ContactSection = () => {
  return (
    <section id="contact" className="relative bg-[#F8F4EC] text-primary-text z-20 border-t border-black/5">
      <div className="w-full flex flex-col lg:flex-row min-h-[700px]">
        
        {/* Left Content */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 md:p-24 relative">
          {/* Corner Brackets */}
          <div className="absolute top-12 left-12 w-6 h-6 border-t border-l border-[#b99653]" />
          <div className="absolute bottom-12 right-12 w-6 h-6 border-b border-r border-[#b99653]" />

          <div className="max-w-[500px] w-full">
            <FadeInUp>
              <div className="inline-flex items-center gap-4 mb-8">
                <div className="h-[1px] w-8 bg-black/20" />
                <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-secondary-text">Private Appointment</span>
              </div>
              
              <TextReveal delay={100}>
                <h2 className="font-['Bodoni_Moda'] text-4xl sm:text-5xl md:text-6xl font-bold uppercase mb-8 md:mb-10 leading-[1.1] tracking-tight">
                  BOOK A <br/><span className="text-[#b99653] italic font-normal">Consultation</span>
                </h2>
              </TextReveal>
              
              <p className="text-secondary-text text-[15px] leading-[1.8] mb-16 font-light">
                Whether you seek a bespoke creation or wish to view our high jewelry collections in person, our master jewelers are at your service in our Parisian flagship.
              </p>
              
              {/* Contact Info Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.25em] text-black/50 mb-4">Boutique</span>
                  <p className="font-['Bodoni_Moda'] text-xl leading-relaxed text-black/90">
                    24 Place Vendôme<br/>75001 Paris<br/>France
                  </p>
                </div>
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.25em] text-black/50 mb-4">Concierge</span>
                  <p className="font-['Bodoni_Moda'] text-xl leading-relaxed text-black/90 hover:text-[#b99653] transition-colors cursor-pointer mb-2">
                    concierge@terona.com
                  </p>
                  <p className="font-['Bodoni_Moda'] text-xl leading-relaxed text-black/90">
                    +33 1 23 45 67 89
                  </p>
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>

        {/* Right Map in a Frame */}
        <div className="w-full lg:w-1/2 h-[400px] sm:h-[500px] lg:h-auto relative flex items-center justify-center p-6 sm:p-8 md:p-16 lg:p-24 bg-[#F8F4EC]">
          <FadeInUp className="w-full h-full relative" delay={200}>
            <div className="w-full h-full relative group bg-white p-3 shadow-[0_20px_40px_rgba(0,0,0,0.08)]">
              {/* Corner brackets on the frame */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#b99653]" />
              <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#b99653]" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#b99653]" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#b99653]" />

              <div className="w-full h-full overflow-hidden border border-black/5 relative bg-[#1E1A17]">
                <iframe 
                  title="Terona Flagship Boutique"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.456100996117!2d2.327732276535541!3d48.86857140003058!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e31b67cc139%3A0x6424e4c9f13c6f4!2s24%20Pl.%20Vend%C3%B4me%2C%2075001%20Paris%2C%20France!5e0!3m2!1sen!2sus!4v1716301321200!5m2!1sen!2sus" 
                  className="absolute inset-0 w-full h-full filter grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 ease-in-out scale-105 group-hover:scale-100"
                  style={{ border: 0 }}
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </FadeInUp>
        </div>
        
      </div>
    </section>
  );
};

export default ContactSection;
