import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FadeInUp, TextReveal } from '../utils/animations';

const FAQS = [
  {
    question: "Do you offer bespoke or custom jewelry design?",
    answer: "Yes, our Parisian atelier specializes in bespoke creations. You can book a consultation with our master jewelers to bring your unique vision to life, from initial sketches to the final polishing."
  },
  {
    question: "Are your diamonds ethically sourced?",
    answer: "Absolutely. Terona is committed to the highest standards of ethical sourcing. All our diamonds are conflict-free and strictly adhere to the Kimberley Process."
  },
  {
    question: "How should I care for my Terona pieces?",
    answer: "We recommend cleaning your jewelry with a soft brush and mild soapy water, avoiding harsh chemicals. When not worn, store your pieces in the provided Terona satin pouch or box to prevent scratching."
  },
  {
    question: "What is your return and exchange policy?",
    answer: "We offer complimentary returns and exchanges within 30 days of delivery for all unworn pieces in their original condition. Please note that bespoke or engraved items are final sale."
  },
  {
    question: "Do you provide complimentary resizing?",
    answer: "Yes, we offer one complimentary resizing for all rings within 90 days of purchase. Simply visit one of our boutiques or contact our concierge to arrange secure shipping."
  }
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="relative py-32 bg-[#111111] overflow-hidden text-white z-20 border-t border-white/5">
      <div className="max-w-[1600px] mx-auto px-6 relative z-10">
        
        {/* Header Centered */}
        <div className="text-center mb-20 flex flex-col items-center">
          <FadeInUp>
            <div className="inline-flex items-center gap-4 mb-6">
              <div className="h-[1px] w-8 bg-white/20" />
              <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/50">Client Care</span>
              <div className="h-[1px] w-8 bg-white/20" />
            </div>
            
            <TextReveal delay={100}>
              <h2 className="font-['Bodoni_Moda'] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold uppercase mb-8 leading-[1.1] tracking-tight">
                Any <span className="bg-[#b99653] text-[#111111] px-3 pt-1 pb-0.5 md:px-4 md:pt-2 md:pb-1 inline-block">Questions?</span>
              </h2>
            </TextReveal>

            <p className="text-white/60 text-[15px] leading-[1.8] font-light max-w-xl mx-auto mt-4">
              Discover everything you need to know about our craftsmanship, services, and policies. If you can't find your answer here, our concierge is always available.
            </p>
          </FadeInUp>
        </div>

        {/* Grid 5 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 items-start">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <FadeInUp key={index} delay={200 + index * 100}>
                <div 
                  className={`min-h-[240px] border border-white/10 bg-[#1a1a1a] p-8 cursor-pointer transition-all duration-500 hover:border-[#b99653]/50 group relative flex flex-col ${isOpen ? 'shadow-[0_20px_40px_rgba(0,0,0,0.5)] border-[#b99653]' : ''}`}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  {/* Decorative Corner accents on Hover/Open */}
                  <div className={`absolute top-0 left-0 w-2 h-2 border-t border-l transition-colors duration-300 ${isOpen ? 'border-[#b99653]' : 'border-transparent group-hover:border-[#b99653]/50'}`} />
                  <div className={`absolute bottom-0 right-0 w-2 h-2 border-b border-r transition-colors duration-300 ${isOpen ? 'border-[#b99653]' : 'border-transparent group-hover:border-[#b99653]/50'}`} />

                  {/* Top part: Question & Icon */}
                  <div className="flex flex-col gap-6 mb-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-sans font-bold uppercase tracking-[0.25em] text-[#b99653]">0{index + 1}</span>
                      <div className="relative w-5 h-5 flex-shrink-0">
                        <Plus 
                          size={18} 
                          className={`absolute text-white/30 transition-transform duration-500 ${isOpen ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'}`} 
                        />
                        <Minus 
                          size={18} 
                          className={`absolute text-[#b99653] transition-transform duration-500 ${isOpen ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'}`} 
                        />
                      </div>
                    </div>
                    <h3 className={`font-['Bodoni_Moda'] text-[24px] leading-[1.3] tracking-tight transition-colors duration-300 ${isOpen ? 'text-[#b99653]' : 'text-white group-hover:text-[#b99653]'}`}>
                      {faq.question}
                    </h3>
                  </div>

                  {/* Expanding Answer */}
                  <div 
                    className={`grid transition-all duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${
                      isOpen ? 'grid-rows-[1fr] opacity-100 mt-6' : 'grid-rows-[0fr] opacity-0 mt-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="w-8 h-[1px] bg-[#b99653]/40 mb-6" />
                      <p className="text-white/60 text-[15px] font-light leading-[1.8] tracking-wide">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeInUp>
            );
          })}
        </div>
        
      </div>
    </section>
  );
};

export default FAQSection;
