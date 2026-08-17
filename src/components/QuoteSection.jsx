import React from 'react';
import { ScrubTextReveal } from '../utils/animations';

const QuoteSection = () => {
  return (
    <section className="relative w-full bg-background py-32 px-4 flex justify-center items-center z-20">
      <div className="w-full max-w-7xl mx-auto text-center flex flex-col items-center px-4 md:px-8">
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[4.5rem] xl:text-[5.5rem] font-bold uppercase leading-[1.2] lg:leading-[1.15] tracking-tight w-full max-w-[90vw]">
          <ScrubTextReveal className="text-primary-text block mb-2 sm:mb-4 whitespace-normal lg:whitespace-nowrap">
            <span className="bg-[#e6dcc8] px-3 sm:px-5 pt-2 sm:pt-3 pb-0.5 sm:pb-1 inline-block">"WEARABLE</span> JEWELLERY,
          </ScrubTextReveal>
          <ScrubTextReveal className="text-2xl sm:text-3xl md:text-4xl lg:text-[4rem] xl:text-[4.5rem] text-secondary-text block whitespace-normal lg:whitespace-nowrap">
            CRAFTED FOR THE MODERN SOUL."
          </ScrubTextReveal>
        </h2>
      </div>
    </section>
  );
};

export default QuoteSection;
