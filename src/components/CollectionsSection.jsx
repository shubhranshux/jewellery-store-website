import React, { useState, useEffect, useRef } from "react";
import { FadeInUp } from "../utils/animations";
import { ArrowRight } from "lucide-react";

const COLLECTIONS = [
  {
    title: "Satin\nCollection I",
    subtitle: "Smooth & Luxurious",
    desc: "Experience the smooth and luxurious feeling of our new satin collection. Carefully crafted for ultimate comfort and style.",
    img: "/assets/satin 1.png", 
    price: "₹1,20,000",
    material: "18K Yellow Gold",
    weight: "14.5g",
    features: ["Ethically Sourced Diamonds", "Handcrafted in Paris", "Lifetime Warranty"]
  },
  {
    title: "Satin\nCollection II",
    subtitle: "Elegance Redefined",
    desc: "Redefine your style with the elegant flow of satin. Our new collection brings sophistication to every outfit.",
    img: "/assets/satin 2.png", 
    price: "₹2,40,000",
    material: "Platinum & Diamonds",
    weight: "18.2g",
    features: ["Conflict-Free Stones", "Bespoke Fitting", "Complimentary Engraving"]
  },
  {
    title: "Satin\nCollection III",
    subtitle: "Timeless Beauty",
    desc: "Discover the timeless beauty of our premium satin fabrics. Designed to stand out and make a lasting impression.",
    img: "/assets/Sattin 3.png", 
    price: "₹1,85,000",
    material: "18K Rose Gold",
    weight: "12.0g",
    features: ["Sustainable Materials", "Artisan Polished", "Signature Packaging"]
  },
  {
    title: "Satin\nCollection IV",
    subtitle: "Modern Grace",
    desc: "A modern take on classic satin. Step into the future of fashion with our innovative designs and perfect fits.",
    img: "/assets/Satin 4.png", 
    price: "₹3,10,000",
    material: "18K White Gold",
    weight: "22.4g",
    features: ["Rare Gemstones", "Limited Edition", "Certificate of Authenticity"]
  }
];

const CollectionsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRefs = useRef([]);
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const idx = sectionRefs.current.indexOf(entry.target);
            if (idx !== -1) setActiveIndex(idx);
          }
        });
      },
      { root: null, rootMargin: "-40% 0px -40% 0px", threshold: 0.01 }
    );

    sectionRefs.current.forEach(el => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="collections" className="relative bg-[#F8F4EC] text-primary-text z-20">
      {/* ═══ Top Header ═══ */}
      <div className="relative text-center pt-24 md:pt-32 pb-16 md:pb-24 px-6 overflow-hidden z-20 bg-[#F8F4EC]">
        <FadeInUp className="relative z-10">
          <div className="inline-flex items-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-black/20" />
            <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-secondary-text">Discover</span>
            <div className="h-[1px] w-12 bg-black/20" />
          </div>
          <h2 className="font-['Bodoni_Moda'] text-4xl sm:text-5xl md:text-7xl font-bold uppercase text-primary-text leading-[1.05] tracking-tight mb-6">
            <span className="bg-[#e6dcc8] px-3 pt-1 pb-0.5 md:px-4 md:pt-2 md:pb-1 inline-block">OUR</span> COLLECTIONS.
          </h2>
          <p className="text-secondary-text text-[14px] md:text-[16px] font-light leading-[1.8] max-w-xl mx-auto tracking-wide">
            Explore our curated masterpieces, from the unparalleled brilliance of High Jewelry to the timeless elegance of Everyday wear.
          </p>
        </FadeInUp>
      </div>

      {/* ═══ Split Scroll Layout ═══ */}
      <div ref={containerRef} className="relative lg:grid lg:grid-cols-2">

        {/* ── LEFT: Sticky Image ── */}
        <div className="lg:col-start-1 lg:row-start-1 z-20 lg:z-10">
          <div className="w-full h-[50vh] lg:h-screen lg:sticky lg:top-0 relative" style={{ overflow: 'clip' }}>
            {COLLECTIONS.map((col, i) => (
              <div
                key={col.title}
                className="absolute inset-0 bg-[#F8F4EC]"
                style={{
                  transform: i < activeIndex 
                    ? 'translate3d(-100%, 0, 0)' 
                    : i === activeIndex 
                      ? 'translate3d(0, 0, 0)' 
                      : 'translate3d(100%, 0, 0)',
                  transition: 'transform 1.2s cubic-bezier(0.65, 0, 0.35, 1)',
                  willChange: 'transform',
                  backfaceVisibility: 'hidden',
                  zIndex: activeIndex === i ? 2 : 1,
                }}
              >
                <img 
                  src={col.img}
                  alt={col.title}
                  className="w-full h-full object-cover"
                  style={{ willChange: 'auto' }}
                />
                {/* Gradient overlay for mobile text visibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent lg:hidden" />
                
                {/* Mobile text over image */}
                <div className="absolute bottom-0 left-0 right-0 p-8 lg:hidden z-10 text-white">
                  <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/70 mb-2 block">
                    {col.subtitle}
                  </span>
                  <h4 className="font-['Bodoni_Moda'] text-[36px] font-bold uppercase leading-[1.1] whitespace-pre-line">
                    {col.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT: Scrolling Text Content ── */}
        <div className="lg:col-start-2 lg:row-start-1 relative z-10 bg-[#F8F4EC] lg:bg-transparent">
          {COLLECTIONS.map((col, i) => (
            <div
              key={col.title}
              ref={el => sectionRefs.current[i] = el}
              className="relative z-10 min-h-[70vh] lg:min-h-screen flex items-center justify-center px-4 sm:px-8 md:px-16 lg:px-24"
            >
              <div className="max-w-xl mx-auto py-12 lg:py-0 w-full">
                
                {/* Desktop Indicator */}
                <div className="hidden lg:flex items-center gap-6 mb-12">
                  <span className="text-[12px] font-sans tracking-[0.2em] text-secondary-text">0{i + 1}</span>
                  <div className="h-[1px] flex-1 bg-black/10 relative">
                    <div 
                      className="absolute top-0 left-0 h-full bg-gold-accent transition-all duration-1000 ease-out"
                      style={{ width: activeIndex === i ? '100%' : '0%' }}
                    />
                  </div>
                </div>

                <FadeInUp>
                  {/* Subtitle (Desktop) */}
                  <span className="hidden lg:block text-[10px] font-medium uppercase tracking-[0.25em] text-secondary-text mb-4">
                    {col.subtitle}
                  </span>

                  {/* Title (Hidden on mobile as it's on the image) */}
                  <h3 className="hidden lg:block font-['Bodoni_Moda'] text-[48px] xl:text-[64px] font-bold uppercase text-primary-text leading-[1.1] mb-8 tracking-tight whitespace-pre-line">
                    {col.title}
                  </h3>

                  {/* Description */}
                  <p className="text-black/70 text-[16px] md:text-[18px] font-normal leading-[1.8] tracking-wide mb-10">
                    {col.desc}
                  </p>
                </FadeInUp>

                <FadeInUp delay={200}>
                  {/* Details Card */}
                  <div className="bg-white/40 backdrop-blur-sm border border-black/5 p-6 mb-8 relative hover:bg-white/60 transition-colors duration-500">
                  {/* Corner accents */}
                  <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#b99653]" />
                  <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#b99653]" />
                  <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#b99653]" />
                  <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#b99653]" />

                  <div className="grid grid-cols-3 divide-x divide-black/10">
                    <div className="pr-2 sm:pr-4 text-center">
                      <span className="block text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.25em] text-black/50 mb-1 sm:mb-2">Price</span>
                      <span className="block text-[14px] sm:text-[16px] font-['Bodoni_Moda'] text-black/90">{col.price}</span>
                    </div>
                    <div className="px-2 sm:px-4 text-center">
                      <span className="block text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.25em] text-black/50 mb-1 sm:mb-2">Material</span>
                      <span className="block text-[14px] sm:text-[16px] font-['Bodoni_Moda'] text-black/90 text-balance leading-tight">{col.material}</span>
                    </div>
                    <div className="pl-2 sm:pl-4 text-center">
                      <span className="block text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.25em] text-black/50 mb-1 sm:mb-2">Weight</span>
                      <span className="block text-[14px] sm:text-[16px] font-['Bodoni_Moda'] text-black/90">{col.weight}</span>
                    </div>
                  </div>
                  
                  <div className="w-full h-[1px] bg-black/5 my-6" />

                  {/* Features List */}
                  <ul className="grid grid-cols-1 gap-4 mb-8">
                    {col.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-4 text-[12px] font-medium tracking-wider uppercase text-black/70">
                        <span className="flex items-center justify-center w-5 h-5 rounded-full border border-[#b99653]/30 bg-[#b99653]/10 flex-shrink-0">
                          <ArrowRight size={10} className="text-[#b99653]" strokeWidth={2.5} />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Action Button */}
                  <a href="#contact" className="w-full py-4 border border-black text-black text-[11px] font-bold uppercase tracking-[0.25em] hover:bg-black hover:text-white transition-colors duration-300 flex items-center justify-center gap-2">
                    Inquire Now
                    <ArrowRight size={12} />
                  </a>
                </div>
                </FadeInUp>              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CollectionsSection;
