import React, { useState } from 'react';
import { FadeInUp, TextReveal } from '../utils/animations';
import { Quote, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const TESTIMONIALS = [
  {
    text: "The craftsmanship is unparalleled. I've never felt so elegant wearing jewelry. It's truly a piece of art.",
    author: "Elena Rossi",
    location: "Milan, Italy",
    img: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    text: "Terona pieces don't just accessorize; they define the moment. Absolutely stunning quality.",
    author: "Sophia Chen",
    location: "New York, USA",
    img: "https://randomuser.me/api/portraits/women/68.jpg"
  },
  {
    text: "A breathtaking collection. The satin gold finish is exquisite and captures the light beautifully.",
    author: "Amelie Laurent",
    location: "Paris, France",
    img: "https://randomuser.me/api/portraits/women/32.jpg"
  }
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c === TESTIMONIALS.length - 1 ? 0 : c + 1));
  const prev = () => setCurrent((c) => (c === 0 ? TESTIMONIALS.length - 1 : c - 1));

  return (
    <section id="testimonials" className="relative py-24 md:py-32 bg-white overflow-hidden text-primary-text z-20">
      <div className="max-w-[1200px] mx-auto px-6 relative z-10 flex flex-col md:flex-row gap-16 md:gap-24 items-center">
        
        {/* Left: Heading & Controls */}
        <div className="w-full md:w-1/3 flex flex-col items-center md:items-start text-center md:text-left">
          <FadeInUp>
            <div className="inline-flex items-center gap-4 mb-6">
              <div className="h-[1px] w-8 bg-gold-accent" />
              <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-gold-accent">Voices</span>
            </div>
            <TextReveal delay={100}>
              <h2 className="font-['Bodoni_Moda'] text-4xl sm:text-5xl lg:text-6xl font-bold uppercase mb-8 leading-[1.1] tracking-tight">
                Words of <br/><span className="text-black/40">Elegance</span>
              </h2>
            </TextReveal>
            
            {/* Custom Controls */}
            <div className="flex gap-4">
              <button onClick={prev} className="w-12 h-12 rounded-full border border-black/10 flex justify-center items-center hover:bg-[#b99653] hover:border-[#b99653] hover:text-white transition-all duration-300">
                <ChevronLeft size={20} strokeWidth={1.5} />
              </button>
              <button onClick={next} className="w-12 h-12 rounded-full border border-black/10 flex justify-center items-center hover:bg-[#b99653] hover:border-[#b99653] hover:text-white transition-all duration-300">
                <ChevronRight size={20} strokeWidth={1.5} />
              </button>
            </div>
          </FadeInUp>
        </div>

        {/* Right: Testimonial Carousel */}
        <div className="w-full md:w-2/3 relative h-[300px] flex items-center">
          <Quote size={120} className="absolute -top-10 -left-10 text-[#F8F4EC] -z-10 rotate-180" />
          
          <div className="relative w-full h-full">
            {TESTIMONIALS.map((t, i) => (
              <div 
                key={i}
                className={`absolute inset-0 flex flex-col justify-center transition-all duration-1000 ease-[cubic-bezier(0.65,0,0.35,1)] ${
                  i === current ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-8 pointer-events-none'
                }`}
              >
                <p className="font-['Bodoni_Moda'] text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-[1.4] text-primary-text mb-8 md:mb-10 italic">
                  "{t.text}"
                </p>
                
                <div className="flex items-center gap-4">
                  <img src={t.img} alt={t.author} className="w-12 h-12 rounded-full object-cover border border-[#b99653]" />
                  <div>
                    <span className="block text-[13px] font-bold tracking-[0.2em] uppercase text-black mb-1">{t.author}</span>
                    <span className="block text-[11px] font-medium tracking-wider uppercase text-secondary-text">{t.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default TestimonialsSection;
