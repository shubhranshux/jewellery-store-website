import React, { useRef, useEffect } from "react";
import { ArrowUpRight, Diamond, Gem, Hammer } from "lucide-react";
import { TextReveal, FadeInUp, ParallaxLayer } from "../utils/animations";
import { gsap } from "../lib/gsap-setup";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function SlideInRight({ children, className = "", delay = 0, duration = 1.2 }) {
  const elRef = useRef(null);
  
  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    
    gsap.fromTo(el,
      { x: '100%' },
      {
        x: '0%',
        duration: duration,
        delay: delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true
        }
      }
    );
  }, [delay, duration]);
  
  return (
    <div ref={elRef} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

const features = [
  {
    icon: Gem,
    title: "18K SOLID GOLD",
    text: "We exclusively use recycled 18-karat solid gold. Designed to be passed down through generations.",
  },
  {
    icon: Diamond,
    title: "ETHICAL DIAMONDS & PRECISION",
    text: "Hand-selected diamonds, ethically sourced and cut for exceptional brilliance.",
  },
  {
    icon: Hammer,
    title: "MASTERFUL CRAFTSMANSHIP",
    text: "Each piece is meticulously crafted by our artisans with generations of expertise.",
  },
];

export default function EditorialSection() {
  return (
    <section id="about" className="relative w-full overflow-hidden bg-[#f5f1e9] text-[#171614]">

      {/* =====================================================
          TOP HEADING
      ====================================================== */}
      <div className="relative text-center pt-24 md:pt-32 pb-20 md:pb-32 px-6 z-20">
        <div className="inline-flex items-center gap-4 mb-6">
          <div className="h-[1px] w-12 bg-black/20" />
          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#b99653]">About Us</span>
          <div className="h-[1px] w-12 bg-black/20" />
        </div>
        <TextReveal>
          <h2 className="font-['Bodoni_Moda'] text-5xl md:text-7xl font-bold uppercase leading-[1.05] tracking-tight text-[#171614]">
            <span className="bg-[#e6dcc8] px-4 pt-2 pb-1 inline-block">OUR</span> STORY.
          </h2>
        </TextReveal>
      </div>

      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[46.5%_53.5%]">

        {/* =====================================================
            LEFT CONTENT
        ====================================================== */}

        <div className="relative z-10 flex min-h-[50vh] lg:min-h-screen flex-col justify-center bg-[#f5f1e9] px-6 md:px-12 lg:pl-[7vw] lg:pr-[10vw] xl:pr-[12vw] py-10 pb-20">

          {/* Decorative background */}
          <div className="pointer-events-none absolute -left-40 bottom-[-160px] h-[420px] w-[420px] rounded-full border border-[#b99653]/10" />

          {/* EYEBROW */}

          <div className="mb-10 flex items-center gap-5">

            <span className="h-px w-[56px] bg-[#b99653]" />

            <span className="text-[11px] font-medium uppercase tracking-[0.42em] text-[#b99653]">
              Brand Story
            </span>

          </div>


          {/* HEADING */}

          <FadeInUp delay={200}>
            <h2 className="max-w-[700px] font-['Bodoni_Moda'] text-[clamp(50px,4.5vw,80px)] font-bold uppercase leading-[1.05] tracking-tight text-[#171614]">

              <span className="block mb-2">
                <span className="bg-[#e6dcc8] px-3 pt-2 pb-0 inline-block">A LEGACY</span>
              </span>

              <span className="block">
                OF CRAFTSMANSHIP.
              </span>

            </h2>
          </FadeInUp>


          {/* DIVIDER */}

          <div className="mt-12 flex max-w-[620px] items-center gap-5">

            <div className="h-px flex-1 bg-[#b99653]/50" />

            <span className="font-['Bodoni_Moda'] text-[20px] text-[#b99653]">
              ✦
            </span>

            <div className="h-px flex-1 bg-[#b99653]/50" />

          </div>


          {/* DESCRIPTION */}

          <p className="mt-10 max-w-[610px] text-[18px] md:text-[20px] font-light leading-[1.8] tracking-[0.01em] text-[#55514b]">

            Founded on the principles of timeless elegance,
            <span className="text-[#b99653]"> TERONA </span>
            has spent decades mastering the art of high jewelry.
            From the first sketch in our Parisian atelier to the
            final mirror polish, every piece we create is a
            testament to our enduring dedication to beauty.

          </p>


          {/* FEATURES */}

          <div className="mt-14 grid max-w-[750px] grid-cols-1 md:grid-cols-3 border-t md:border-y border-black/10">

            {features.map((feature, index) => {

              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className={`
                    relative px-5 py-8
                    border-b md:border-b-0
                    ${index === 0 ? "md:pl-0" : ""}
                    ${index !== 2 ? "md:border-r border-[#b99653]/40" : "border-b-0"}
                  `}
                >

                  {/* ICON */}

                  <div className="mb-6 flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#b99653]">

                    <Icon
                      size={22}
                      strokeWidth={1.2}
                      className="text-[#b99653]"
                    />

                  </div>


                  {/* TITLE */}

                  <h3 className="font-['Bodoni_Moda'] text-[16px] md:text-[18px] font-bold uppercase leading-[1.3] tracking-[0.025em]">

                    {feature.title}

                  </h3>


                  {/* TEXT */}

                  <p className="mt-4 text-[13px] md:text-[14px] font-light leading-[1.7] text-[#716c64]">

                    {feature.text}

                  </p>

                </div>
              );
            })}

          </div>

        </div>


        {/* =====================================================
            RIGHT IMAGE
        ====================================================== */}

        <div className="relative min-h-[60vh] lg:min-h-screen overflow-hidden lg:overflow-visible">

          {/* GOLD ARCH (OUTSIDE) */}
          <div className="
            absolute
            -left-[24px]
            -top-[24px]
            h-[calc(100%+24px)]
            w-[calc(100%+24px)]
            rounded-tl-[224px]
            border-l
            border-t
            border-[#b99653]
            opacity-60
            z-0
          " />

          {/* IMAGE CONTAINER */}
          <SlideInRight className="absolute inset-0 overflow-hidden bg-[#151311] lg:rounded-tl-[200px] z-10" duration={1.6}>

            {/* MAIN IMAGE */}
            <ParallaxLayer speed={0.08} className="absolute inset-0 h-[120%] -top-[10%] w-full">
              <img
                src="/assets/brand-story.png"
                alt="Luxury jewellery"
                className="
                  absolute inset-0
                  h-full w-full
                  object-cover
                  object-center
                "
              />
            </ParallaxLayer>

            {/* DARK GRADIENT */}
            <div className="
              absolute inset-0
              bg-gradient-to-r
              from-black/25
              via-transparent
              to-black/20
            " />

            {/* MAGAZINE VERTICAL LINES */}
            <div className="absolute inset-y-0 left-[6%] w-px bg-white/15" />
            <div className="absolute inset-y-0 right-[8%] w-px bg-white/15" />

            {/* TOP RIGHT LABEL */}
            <div className="
              absolute
              right-[28px]
              top-[20px]
              z-10
              text-right
            ">
              <div className="font-['Bodoni_Moda'] text-[13px] uppercase tracking-[0.12em] text-white/70">
                Harper's Paris
              </div>
              <div className="mt-1 text-[8px] uppercase tracking-[0.3em] text-white/50">
                High Jewellery
              </div>
            </div>

            {/* VERTICAL GOLD TEXT */}
            <div className="
              absolute
              right-[25px]
              top-[120px]
              z-10
              flex
              flex-col
              items-center
              text-[#d2b16a]
            ">
              <span className="text-[10px] uppercase tracking-[0.25em] [writing-mode:vertical-rl]">
                Gold & Brilliance
              </span>
              <span className="my-7 h-[45px] w-px bg-[#b99653]" />
              <span className="text-[9px] uppercase tracking-[0.3em] [writing-mode:vertical-rl]">
                Luxury Redefined
              </span>
            </div>

            {/* QUOTE */}
            <div className="
              absolute
              bottom-[8%]
              left-0
              lg:left-[-75px]
              z-20
              flex
              w-[90%]
              lg:w-[355px]
              items-start
              gap-4
              lg:gap-5
              bg-black/75
              px-6
              py-5
              lg:px-7
              lg:py-6
              backdrop-blur-md
            ">
              <div className="
                flex
                h-[42px]
                w-[42px]
                shrink-0
                items-center
                justify-center
                rounded-full
                border
                border-[#c6a15b]
                font-['Bodoni_Moda']
                text-[23px]
                text-[#c6a15b]
              ">
                “
              </div>
              <p className="
                font-['Bodoni_Moda']
                text-[21px]
                font-normal
                italic
                leading-[1.2]
                text-[#eee7db]
              ">
                Where heritage meets
                modern elegance.
              </p>
            </div>

            {/* GOLD CIRCLE */}
            <div className="
              absolute
              bottom-[-75px]
              left-[-75px]
              h-[180px]
              w-[180px]
              rounded-full
              bg-[radial-gradient(circle_at_35%_30%,#efdba7,#b58a3c_50%,#79551d)]
            " />

          </SlideInRight>

        </div>

      </div>
    </section>
  );
}
