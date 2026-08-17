import React from 'react';
import { StaggerChildren } from '../utils/animations';
import {
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  MapPin,
  Phone,
  Mail,
  Heart,
  Sparkles
} from 'lucide-react';

const FOOTER_LINKS = {
  'The House': [
    { label: 'Our Story', href: '#' },
    { label: 'Craftsmanship', href: '#' },
    { label: 'Sustainability', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press', href: '#' },
  ],
  'Collections': [
    { label: 'High Jewelry', href: '#' },
    { label: 'Bridal', href: '#' },
    { label: 'Everyday Elegance', href: '#' },
    { label: 'New Arrivals', href: '#' },
    { label: 'Limited Editions', href: '#' },
  ],
  'Client Care': [
    { label: 'Contact Us', href: '#' },
    { label: 'FAQs', href: '#' },
    { label: 'Shipping & Returns', href: '#' },
    { label: 'Ring Size Guide', href: '#' },
    { label: 'Care & Repair', href: '#' },
  ],
};



const SOCIAL_LINKS = [
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Youtube, label: 'YouTube', href: '#' },
];

const Footer = () => {
  return (
    <footer className="relative bg-[#111111] text-[#F8F4EC] overflow-hidden pt-20">
      
      {/* ═══ TOP GRID SECTION ═══ */}
      <div className="max-w-[1500px] mx-auto px-8 md:px-12 pb-16">
        <StaggerChildren delay={0.2} stagger={0.1} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_auto_1.2fr] gap-x-12 gap-y-12 md:gap-y-16">
          
          {/* Col 1: Brand Info & Socials */}
          <div className="flex flex-col">
            <h2 className="font-['Bodoni_Moda'] font-bold text-5xl tracking-widest text-white mb-6">
              TERONA
            </h2>
            
            <div className="flex items-center gap-3 mb-8 w-2/3">
              <div className="h-px flex-1 bg-[#C7A246]/50" />
              <Sparkles size={12} className="text-[#C7A246] flex-shrink-0" fill="#C7A246" />
              <div className="h-px flex-1 bg-[#C7A246]/50" />
            </div>

            <p className="text-white/40 text-[13px] font-light leading-loose mb-12 pr-4">
              Since 1847, the House of TERONA has crafted exceptional jewelry that transcends time. Each piece is a testament to our unwavering pursuit of perfection.
            </p>

            <h4 className="text-[11px] font-sans font-bold uppercase tracking-[0.25em] text-[#C7A246] mb-6">
              FOLLOW US
            </h4>
            <div className="flex items-center gap-4">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full border border-[#C7A246]/30 hover:border-[#C7A246] flex items-center justify-center transition-all duration-300 group"
                >
                  <social.icon
                    size={15}
                    strokeWidth={1.5}
                    className="text-[#C7A246]/70 group-hover:text-[#C7A246] transition-colors duration-300"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2, 3, 4: Links */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category} className="flex flex-col">
              <h4 className="text-[11px] font-sans font-bold uppercase tracking-[0.25em] text-[#C7A246] mb-8">
                {category}
              </h4>
              <ul className="flex flex-col w-full">
                {links.map((link) => (
                  <li key={link.label} className="w-full">
                    <a
                      href={link.href}
                      className="block py-4 text-white/60 hover:text-white text-[13px] font-light transition-colors duration-300 border-b border-white/10 w-[90%]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Vertical Divider */}
          <div className="hidden lg:block w-px bg-white/10 h-full" />

          {/* Col 5: Contact Info */}
          <div className="flex flex-col pl-0 lg:pl-4">
            <h4 className="text-[11px] font-sans font-bold uppercase tracking-[0.25em] text-[#C7A246] mb-8">
              CONTACT US
            </h4>
            <div className="flex flex-col gap-6">
              <a href="tel:+33145012300" className="flex items-center gap-4 text-white/60 hover:text-white transition-colors duration-300 text-[14px] font-light group">
                <span className="w-10 h-10 rounded-full border border-[#C7A246]/30 flex justify-center items-center group-hover:border-[#C7A246] transition-colors">
                  <Phone size={14} className="text-[#C7A246]" strokeWidth={1.5} />
                </span>
                +33 1 45 01 23 00
              </a>
              <a href="mailto:contact@terona.com" className="flex items-center gap-4 text-white/60 hover:text-white transition-colors duration-300 text-[14px] font-light group">
                <span className="w-10 h-10 rounded-full border border-[#C7A246]/30 flex justify-center items-center group-hover:border-[#C7A246] transition-colors">
                  <Mail size={14} className="text-[#C7A246]" strokeWidth={1.5} />
                </span>
                contact@terona.com
              </a>
            </div>
          </div>

        </StaggerChildren>
      </div>



      {/* ═══ BOTTOM BAR (Copyright) ═══ */}
      <div className="border-t border-white/10">
        <div className="max-w-[1500px] mx-auto px-6 md:px-12 py-8 lg:py-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-6 text-center lg:text-left">
            
            {/* Left */}
            <div className="text-white/40 text-[11px] font-light tracking-wide order-3 lg:order-1 mt-4 lg:mt-0">
              © {new Date().getFullYear()} TERONA. All rights reserved.
            </div>

            {/* Center */}
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 text-white/40 text-[11px] font-light tracking-wide order-1 lg:order-2">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <span className="hidden sm:inline">|</span>
              <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
              <span className="hidden sm:inline">|</span>
              <a href="#" className="hover:text-white transition-colors">Cookies Policy</a>
            </div>

            {/* Right */}
            <div className="flex items-center justify-center gap-2 text-white/40 text-[11px] font-light tracking-wide order-2 lg:order-3">
              Made with passion in Paris
              <Heart size={12} className="text-[#C7A246]" />
            </div>

          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
