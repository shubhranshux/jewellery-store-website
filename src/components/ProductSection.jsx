import React from 'react';
import { FadeInUp, StaggerChildren } from '../utils/animations';

const products = [
  {
    id: 1,
    title: "Emerald Elegance",
    subtitle: "Emerald & Diamond",
    image: "/assets/Product 1.png"
  },
  {
    id: 2,
    title: "Sapphire Sparkle",
    subtitle: "Sapphire & Diamond",
    image: "/assets/Product 2.png"
  },
  {
    id: 3,
    title: "Ruby Radiance",
    subtitle: "Ruby & Diamond",
    image: "/assets/Product 3.png"
  },
  {
    id: 4,
    title: "Diamond Ear Ring",
    subtitle: "Solitaire & Pavé",
    image: "/assets/Product 4.png"
  },
  {
    id: 5,
    title: "Opal Oasis",
    subtitle: "Opal & Diamond",
    image: "/assets/Product 5.png"
  }
];

const ProductSection = () => {
  return (
    <section className="w-full bg-background pt-24 z-20 relative">
      <div className="w-full text-center mb-16 px-4">
        <FadeInUp delay={0.1}>
          <div className="inline-flex items-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-black/20" />
            <span className="font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-[#b99653]">Featured</span>
            <div className="h-[1px] w-12 bg-black/20" />
          </div>
          <h2 className="font-['Bodoni_Moda'] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold uppercase text-primary-text tracking-tight leading-[1.1]">
            <span className="bg-[#e6dcc8] px-3 pt-1 pb-0.5 md:px-4 md:pt-2 md:pb-1 inline-block">FOUR</span> MAISONS OF LIGHT.
          </h2>
        </FadeInUp>
      </div>

      <div className="w-full border-t border-b border-black/10 bg-gradient-to-b from-[#F1E4CB] to-transparent">
        <StaggerChildren delay={0.2} stagger={0.1} className="w-full max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5">
          {products.map((product, index) => (
            <a 
              href="#contact"
              key={product.id} 
              className={`flex flex-col group cursor-pointer border-b lg:border-b-0 border-black/10 block ${index !== products.length - 1 ? 'lg:border-r' : ''}`}
            >
              {/* Image Container */}
              <div className="w-full h-[400px] lg:h-[500px] flex justify-center items-end overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="h-[95%] w-auto object-contain object-bottom group-hover:scale-[1.03] transition-transform duration-700 origin-bottom"
                />
              </div>
              
              {/* Text Container */}
              <div className="w-full border-t border-black/10 py-8 text-center bg-background group-hover:bg-black/5 transition-colors duration-500">
                <h3 className="font-sans text-lg md:text-xl font-medium text-primary-text mb-2 tracking-wide">
                  {product.title}
                </h3>
                <p className="font-sans text-[10px] md:text-xs text-secondary-text uppercase tracking-widest">
                  {product.subtitle}
                </p>
              </div>
            </a>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
};

export default ProductSection;
